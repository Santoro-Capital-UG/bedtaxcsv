#!/usr/bin/env node
/**
 * BedTaxCSV — End-to-End Automated Verification Suite
 * Run: node workspace/tests/verify.mjs
 */

import {temporaryLicenses} from './temporary-licenses.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  DEFAULT_CONFIG,
  allocateCentsExact,
  calculateTaxCents,
  formatCents,
  generateFilingPdf,
  generateFilingXlsx,
  normalizeBookingsFromCsv,
  parseConfigProfile,
  parseCsv,
  parseDateYMD,
  parseMoneyToCents,
  prorateBookingByMonth,
  reconcileOccupancyTax,
  serializeConfigProfile,
  verifyLicenseKey,
} from '../site/core.js';
import { SAMPLE_CSVS } from '../site/samples_bundle.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '..');
const SITE_DIR = path.join(WORKSPACE, 'site');
const SAMPLES_DIR = path.join(SITE_DIR, 'samples');


let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log('=== BedTaxCSV Automated Verification Suite ===\n');

// 1. RFC-4180 CSV Parser & Money/Date Parsing
await test('RFC-4180 CSV parser handles BOM, CRLF, quotes, escaped quotes, and semicolons', () => {
  const bomCsv = '\uFEFF"ID","Guest, Name","Notes","Price"\r\n"1","Doe, ""Jane""","Line1\nLine2","$1,234.56"\r\n';
  const res = parseCsv(bomCsv);
  assert.equal(res.delimiter, ',');
  assert.deepEqual(res.headers, ['ID', 'Guest, Name', 'Notes', 'Price']);
  assert.equal(res.rows.length, 1);
  assert.equal(res.rows[0][1], 'Doe, "Jane"');
  assert.equal(res.rows[0][2], 'Line1\nLine2');
  assert.equal(parseMoneyToCents(res.rows[0][3]), 123456n);

  // European semicolon & comma decimal
  const euCsv = 'Book number;Check-in;Check-out;Price\n991;28.12.2026;04.01.2027;€1.250,50\n';
  const eu = parseCsv(euCsv);
  assert.equal(eu.delimiter, ';');
  assert.equal(parseMoneyToCents(eu.rows[0][3]), 125050n);
  assert.equal(parseDateYMD(eu.rows[0][1]).iso, '2026-12-28');
  assert.equal(parseDateYMD(eu.rows[0][2]).iso, '2027-01-04');

  // Accounting negatives
  assert.equal(parseMoneyToCents('($180.00)'), -18000n);
  assert.equal(parseMoneyToCents('-$42.50'), -4250n);
  assert.equal(formatCents(-18000n, 'USD'), '-$180.00');
});

// 2. Sample CSVs match samples_bundle.js & Multi-OTA Auto-Detection
const airbnbText = fs.readFileSync(path.join(SAMPLES_DIR, 'airbnb_q4_2026.csv'), 'utf8');
const vrboText = fs.readFileSync(path.join(SAMPLES_DIR, 'vrbo_q4_2026.csv'), 'utf8');
const bookingText = fs.readFileSync(path.join(SAMPLES_DIR, 'booking_q4_2026.csv'), 'utf8');

await test('Bundled sample CSVs match disk files identically (zero-fetch parity)', () => {
  assert.equal(SAMPLE_CSVS['airbnb_q4_2026.csv'], airbnbText);
  assert.equal(SAMPLE_CSVS['vrbo_q4_2026.csv'], vrboText);
  assert.equal(SAMPLE_CSVS['booking_q4_2026.csv'], bookingText);
});

const dsAirbnb = normalizeBookingsFromCsv({ text: airbnbText, filename: 'airbnb_q4_2026.csv' });
const dsVrbo = normalizeBookingsFromCsv({ text: vrboText, filename: 'vrbo_q4_2026.csv' });
const dsBooking = normalizeBookingsFromCsv({ text: bookingText, filename: 'booking_q4_2026.csv' });

await test('Multi-OTA Auto-Detection identifies Airbnb, Vrbo & Booking.com and excludes Payout/Cancelled rows', () => {
  assert.equal(dsAirbnb.platform, 'airbnb');
  assert.equal(dsAirbnb.needsManualMapping, false);
  assert.equal(dsAirbnb.bookings.length, 5);
  assert.equal(dsAirbnb.ignoredRows.length, 2); // 2 Payout summary rows ignored

  assert.equal(dsVrbo.platform, 'vrbo');
  assert.equal(dsVrbo.needsManualMapping, false);
  assert.equal(dsVrbo.bookings.length, 4); // 3 booked + 1 partial refund
  assert.equal(dsVrbo.ignoredRows.length, 1); // 1 $0 cancelled row ignored

  assert.equal(dsBooking.platform, 'booking');
  assert.equal(dsBooking.needsManualMapping, false);
  assert.equal(dsBooking.bookings.length, 3);
  assert.equal(dsBooking.ignoredRows.length, 1); // 1 cancelled_by_guest ignored
});

// 3. Interactive Column Mapper Fallback
await test('Unrecognized CSV headers trigger Column Mapper fallback and parse cleanly with mappingOverride', () => {
  const weirdCsv = 'CodeX,ColA,ColB,ColC,ColFee\nDIR-1,2026-12-28,2027-01-04,700.00,70.00\n';
  const auto = normalizeBookingsFromCsv({ text: weirdCsv, filename: 'custom_pms.csv' });
  assert.equal(auto.needsManualMapping, true);
  assert.equal(auto.bookings.length, 0);

  const mapped = normalizeBookingsFromCsv({
    text: weirdCsv,
    filename: 'custom_pms.csv',
    platformOverride: 'direct',
    mappingOverride: {
      reservationId: 0,
      checkIn: 1,
      checkOut: 2,
      accommodation: 3,
      cleaningFee: 4,
    },
  });
  assert.equal(mapped.needsManualMapping, false);
  assert.equal(mapped.platform, 'direct');
  assert.equal(mapped.bookings.length, 1);
  assert.equal(mapped.bookings[0].grossCents, 77000n);
  assert.equal(mapped.bookings[0].totalNights, 7);
});

// 4. Exact BigInt Cent Proration Across Month Boundaries (Dec + Jan === Original!)
await test('BigInt Hamilton night-by-night cross-month proration has ZERO cent drift', () => {
  // Stress test 100 prime/awkward positive & negative amounts
  for (let amt = -100003n; amt <= 100003n; amt += 1997n) {
    for (const weights of [[4, 3], [2, 5], [1, 1, 1], [3, 2], [16, 18], [1, 30, 2]]) {
      const splits = allocateCentsExact(amt, weights);
      const sum = splits.reduce((a, b) => a + b, 0n);
      assert.equal(sum, amt, `Mismatch for amt=${amt} weights=${weights}`);
    }
  }

  // Verify specific NYE Airbnb booking HM2NYE2027: Dec 28 - Jan 4 = 4n Dec + 3n Jan, $2100 + $175 = $2275
  const nyeAirbnb = dsAirbnb.bookings.find((b) => b.reservationId === 'HM2NYE2027');
  const nyeSlices = prorateBookingByMonth(nyeAirbnb);
  assert.equal(nyeSlices.length, 2);
  assert.equal(nyeSlices[0].period, '2026-12');
  assert.equal(nyeSlices[0].periodNights, 4);
  assert.equal(nyeSlices[0].accommodationCents, 120000n); // $1,200.00
  assert.equal(nyeSlices[0].cleaningFeeCents, 10000n);    // $100.00
  assert.equal(nyeSlices[0].grossCents, 130000n);         // $1,300.00
  assert.equal(nyeSlices[1].period, '2027-01');
  assert.equal(nyeSlices[1].periodNights, 3);
  assert.equal(nyeSlices[1].accommodationCents, 90000n);  // $900.00
  assert.equal(nyeSlices[1].cleaningFeeCents, 7500n);     // $75.00
  assert.equal(nyeSlices[1].grossCents, 97500n);          // $975.00
  assert.equal(nyeSlices[0].grossCents + nyeSlices[1].grossCents, nyeAirbnb.grossCents);

  // Verify Booking.com repeating decimal split 4439901122: Dec 30 - Jan 2 (2n Dec + 1n Jan), $640 + $90
  const bkNye = dsBooking.bookings.find((b) => b.reservationId === '4439901122');
  const bkSlices = prorateBookingByMonth(bkNye);
  assert.equal(bkSlices[0].period, '2026-12');
  assert.equal(bkSlices[0].periodNights, 2);
  assert.equal(bkSlices[0].accommodationCents, 42667n); // $426.67
  assert.equal(bkSlices[0].cleaningFeeCents, 6000n);    // $60.00
  assert.equal(bkSlices[1].period, '2027-01');
  assert.equal(bkSlices[1].periodNights, 1);
  assert.equal(bkSlices[1].accommodationCents, 21333n); // $213.33
  assert.equal(bkSlices[1].cleaningFeeCents, 3000n);    // $30.00
  assert.equal(bkSlices[0].accommodationCents + bkSlices[1].accommodationCents, 64000n);
  assert.equal(bkSlices[0].grossCents + bkSlices[1].grossCents, bkNye.grossCents);

  // Verify Prime-number Airbnb stay HM8Q77NDEC ($1,000 over 2n Nov + 5n Dec)
  const primeAirbnb = dsAirbnb.bookings.find((b) => b.reservationId === 'HM8Q77NDEC');
  const pSlices = prorateBookingByMonth(primeAirbnb);
  assert.equal(pSlices[0].accommodationCents + pSlices[1].accommodationCents, 100000n);
  assert.equal(pSlices[0].cleaningFeeCents + pSlices[1].cleaningFeeCents, 12500n);
  assert.equal(pSlices[0].grossCents + pSlices[1].grossCents, primeAirbnb.grossCents);
});

// 5. Full Reconciliation: 30-Night Exemption, Partial Refund, Cleaning/Pet Fees & Facilitator Deduction
const reportDec = reconcileOccupancyTax([dsAirbnb, dsVrbo, dsBooking], DEFAULT_CONFIG, '2026-12');
const reportAll = reconcileOccupancyTax([dsAirbnb, dsVrbo, dsBooking], DEFAULT_CONFIG, 'ALL');

await test('30-Night Long-Term Exemption applies to BOTH monthly slices of a 34-night cross-month stay', () => {
  const ltSlices = reportAll.allSlices.filter((s) => s.reservationId === 'HM7L34LONG');
  assert.equal(ltSlices.length, 2);
  assert.equal(ltSlices[0].period, '2026-11');
  assert.equal(ltSlices[0].periodNights, 16);
  assert.equal(ltSlices[1].period, '2026-12');
  assert.equal(ltSlices[1].periodNights, 18);
  assert.equal(ltSlices[0].isLongTermExempt, true);
  assert.equal(ltSlices[1].isLongTermExempt, true);
  assert.equal(ltSlices[0].netTaxableCents, 0n);
  assert.equal(ltSlices[1].netTaxableCents, 0n);
  assert.equal(ltSlices[0].longTermExemptCents + ltSlices[1].longTermExemptCents, 535000n); // $5,100 + $250 exact!
});

await test('4-Number Filing Identity, Partial Refund, Fee Toggles & Marketplace Facilitator Deduction are exact', () => {
  const s = reportDec.summary;
  // Accounting identity: Line 1 - Line 2 - Line 3 === Line 4
  assert.equal(s.line1GrossCents - s.line2ExemptCents - s.line3FacilitatorCents, s.line4NetTaxableCents);
  assert.equal(s.taxDueCents, calculateTaxCents(s.line4NetTaxableCents, DEFAULT_CONFIG.taxRatePercent));

  // Verify Airbnb is deducted as facilitator in Dec (short-term stays only; 34n stay is on Line 2!)
  const airbnbSum = reportDec.platformSummaries.find((p) => p.platform === 'airbnb');
  assert.equal(airbnbSum.isFacilitator, true);
  assert.equal(airbnbSum.netTaxableCents, 0n);
  assert.equal(airbnbSum.taxDueCents, 0n);
  assert.ok(airbnbSum.facilitatorCents > 0n);
  assert.ok(airbnbSum.exemptCents > 0n);

  // Verify Vrbo Dec includes partial refund (-$180.00 on HA-904218):
  // HA-904218 booked: $1,320 + $160 = $1,480; refund -$180 => $1,300
  // HA-915502 NYE 3/5 of ($1,375 + $160 + $75 = $1,610) = $825 + $96 + $45 = $966
  // Total Vrbo Dec gross = $2,266.00 = 226600n cents!
  const vrboSum = reportDec.platformSummaries.find((p) => p.platform === 'vrbo');
  assert.equal(vrboSum.grossCents, 226600n);
  assert.equal(vrboSum.netTaxableCents, 226600n);

  // Verify Booking.com Dec gross:
  // 4431829044: $1,160 + $120 = $1,280.00
  // 4439901122: 2/3 of $640 ($426.67) + 2/3 of $90 ($60.00) = $486.67
  // Total Booking Dec = $1,766.67 = 176667n cents!
  const bkSum = reportDec.platformSummaries.find((p) => p.platform === 'booking');
  assert.equal(bkSum.grossCents, 176667n);
  assert.equal(bkSum.netTaxableCents, 176667n);

  // Combined Dec Net Taxable = Vrbo + Booking = 226600n + 176667n = 403267n ($4,032.67)
  assert.equal(s.line4NetTaxableCents, 403267n);
  // 10.5% of $4,032.67 = $423.43035 -> $423.43 (42343n)
  assert.equal(s.taxDueCents, 42343n);

  // Toggle Cleaning & Pet fees non-taxable: must NOT double-deduct the 34n exempt stay's cleaning fee!
  const noFeeConfig = { ...DEFAULT_CONFIG, cleaningFeeTaxable: false, petFeeTaxable: false };
  const repNoFees = reconcileOccupancyTax([dsAirbnb, dsVrbo, dsBooking], noFeeConfig, '2026-12');
  assert.equal(
    repNoFees.summary.line1GrossCents - repNoFees.summary.line2ExemptCents - repNoFees.summary.line3FacilitatorCents,
    repNoFees.summary.line4NetTaxableCents
  );
  assert.equal(repNoFees.summary.longTermExemptCents, reportDec.summary.longTermExemptCents);
  assert.ok(repNoFees.summary.nonTaxableFeesCents > 0n);
  assert.ok(repNoFees.summary.line4NetTaxableCents < reportDec.summary.line4NetTaxableCents);

  // All-platform Facilitator mode triggers zero estimate
  const allFacConfig = {
    ...DEFAULT_CONFIG,
    facilitators: { airbnb: true, vrbo: true, booking: true, direct: false },
  };
  const repZero = reconcileOccupancyTax([dsAirbnb, dsVrbo, dsBooking], allFacConfig, '2026-12');
  assert.equal(repZero.summary.line4NetTaxableCents, 0n);
  assert.equal(repZero.summary.taxDueCents, 0n);
  assert.equal(repZero.summary.isMandatoryZeroFiling, true);

  // All Cross-Month Conflicts pass exactMatch === true
  assert.ok(reportDec.crossMonthConflicts.length >= 4);
  for (const c of reportDec.crossMonthConflicts) {
    assert.equal(c.exactMatch, true, `Cross-month exactMatch failed for ${c.reservationId}`);
  }
});

// 6. JSON Profile Serialization Roundtrip
await test('Jurisdiction JSON profile export & import preserves all 4 rules', () => {
  const custom = {
    ...DEFAULT_CONFIG,
    jurisdictionName: 'Test County, CO',
    taxRatePercent: '8.375',
    cleaningFeeTaxable: false,
    petFeeTaxable: true,
    longTermMinNights: 60,
    facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
  };
  const json = serializeConfigProfile(custom);
  const loaded = parseConfigProfile(json);
  assert.deepEqual(loaded, custom);
});

// 7. Zero-Dep Worksheet PDF
await test('Zero-Dep Filing PDF generates valid PDF 1.4 structure with 4-number summary & a zero estimate', () => {
  const pdfBytes = generateFilingPdf(reportDec, DEFAULT_CONFIG);
  assert.ok(pdfBytes instanceof Uint8Array && pdfBytes.length > 2000);
  const pdfStr = Buffer.from(pdfBytes).toString('latin1');
  assert.ok(pdfStr.startsWith('%PDF-1.4\n'), 'Missing %PDF-1.4 header');
  assert.ok(pdfStr.includes('xref\n'), 'Missing xref table');
  assert.ok(pdfStr.includes('startxref\n'), 'Missing startxref');
  assert.ok(pdfStr.trimEnd().endsWith('%%EOF'), 'Missing %%EOF trailer');
  assert.ok(pdfStr.includes('OCCUPANCY TAX ESTIMATE'), 'Missing filing summary heading');
  assert.ok(pdfStr.includes('$423.43'), 'Missing exact Dec tax due figure $423.43');
  assert.ok(pdfStr.includes('2027-01  3n  $975.00'), 'Missing January allocation for the 7-night example');
  assert.ok(!pdfStr.includes('-- SAMPLE'));
  assert.ok(Buffer.from(generateFilingPdf({...reportDec,isSample:true})).toString('latin1').includes('-- SAMPLE'));
  assert.ok(pdfStr.includes('Calculation & reconciliation aid -- not official tax advice.'), 'Missing legal disclaimer');

  // Verify zero estimate appears when all active channels are facilitators
  const allFacConfig = {
    ...DEFAULT_CONFIG,
    facilitators: { airbnb: true, vrbo: true, booking: true, direct: false },
  };
  const repZero = reconcileOccupancyTax([dsAirbnb, dsVrbo, dsBooking], allFacConfig, '2026-12');
  const zeroPdfStr = Buffer.from(generateFilingPdf(repZero, allFacConfig)).toString('latin1');
  assert.ok(zeroPdfStr.includes('ZERO ESTIMATE'), 'Missing zero-estimate review banner in PDF');
});

await test('Reject malformed or over-precise rates instead of using a fallback in receipts', () => {
  for (const rate of ['', '-1', '1e1', '2%0', '8.12345', '12.3.4', '101', '1,0.2']) {
    assert.throws(() => reconcileOccupancyTax([], { ...DEFAULT_CONFIG, taxRatePercent:rate }), /rate/);
    assert.throws(() => parseConfigProfile(JSON.stringify({taxRatePercent:rate})), /rate|profile/);
  }
  for (const [input,expected] of [['8,375','8.375'],['.5','.5'],['0','0'],['100','100']]) {
    assert.equal(parseConfigProfile(JSON.stringify({taxRatePercent:input})).taxRatePercent,expected);
  }
  for(const n of [0, -1, 366, 3.2]) assert.throws(() => reconcileOccupancyTax([], { ...DEFAULT_CONFIG, longTermMinNights:n }), /nights/);
});

await test('Period tax rounds only once across channels, ledger rates and totals follow the summary', () => {
  const datasets = [
    normalizeBookingsFromCsv({filename:'vrbo.csv',text:'Reservation ID,Property Name,Guest Name,Check-in,Check-out,Nights,Rental Revenue,Cleaning Fee,Pet Fee,Lodging Tax Collected,Status\nHA-test,Inn,Ada,2026-12-01,2026-12-02,1,0.05,0,0,0,Booked'}),
    normalizeBookingsFromCsv({filename:'booking.csv',text:'Book number,Property,Guest name,Check-in,Check-out,Room nights,Price,Cleaning fee,Other fees,City tax,Status\n1234,Inn,Ada,2026-12-01,2026-12-02,1,0.05,0,0,0,ok'}),
  ];
  const report = reconcileOccupancyTax(datasets,{ ...DEFAULT_CONFIG, taxRatePercent:'10' },'2026-12');
  assert.equal(report.summary.taxDueCents, 1n);
  assert.equal(report.platformSummaries.reduce((a,p)=>a+p.taxDueCents,0n), 2n);
  const check = `
import io, sys, zipfile, xml.etree.ElementTree as ET
with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())) as zf:
    def check(n, ref, formula, cached):
        root = ET.fromstring(zf.read(f'xl/worksheets/sheet{n}.xml'))
        cell = root.find(".//{*}c[@r='%s']" % ref)
        assert cell.find('{*}f').text == formula, ref
        assert float(cell.find('{*}v').text) == cached, ref
    check(1, 'C13', 'ROUND(C12*D5,2)', 0.01)
    check(1, 'H21', 'C13', 0.01)
    check(2, 'R4', "'Filing Summary'!C13", 0.01)
    for r in [2,3]:
        check(2, f'Q{r}', "'Filing Summary'!$D$5", 0.1)
        check(2, f'R{r}', f'ROUND(P{r}*Q{r},2)', 0.01)
`;
  execFileSync('python3',['-c',check],{input:generateFilingXlsx(report)});
});

// 8. Real OOXML .xlsx Workbook — Python zipfile.ZipFile.testzip() == None + XML <f>SUM(...) Formula Check!
await test('Zero-Dep .xlsx passes Python zipfile.testzip() == None and XML <f>SUM(...) formula inspection', () => {
  const xlsxBytes = generateFilingXlsx(reportDec, DEFAULT_CONFIG);
  assert.ok(xlsxBytes instanceof Uint8Array && xlsxBytes.length > 3000);

  const tmpXlsx = path.join(__dirname, '.tmp_verify_bedtaxcsv.xlsx');
  fs.writeFileSync(tmpXlsx, xlsxBytes);

  try {
    const pyScript = `
import sys, zipfile, xml.etree.ElementTree as ET
path = sys.argv[1]
with zipfile.ZipFile(path, 'r') as zf:
    bad = zf.testzip()
    assert bad is None, f"Corrupt ZIP entry: {bad}"
    names = set(zf.namelist())
    required = {
        '[Content_Types].xml',
        '_rels/.rels',
        'xl/workbook.xml',
        'xl/_rels/workbook.xml.rels',
        'xl/styles.xml',
        'xl/worksheets/sheet1.xml',
        'xl/worksheets/sheet2.xml',
        'xl/worksheets/sheet3.xml',
    }
    missing = required - names
    assert not missing, f"Missing OOXML parts: {missing}"

    ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    sum_formulas = 0
    total_formulas = 0
    for name in sorted(names):
        if name.endswith('.xml') or name.endswith('.rels'):
            root = ET.fromstring(zf.read(name))
            if name.startswith('xl/worksheets/sheet'):
                for f_el in root.findall('.//s:f', ns):
                    txt = (f_el.text or '').strip()
                    assert not txt.startswith('='), f"Illegal leading '=' in OOXML formula: {txt}"
                    total_formulas += 1
                    if 'SUM(' in txt:
                        sum_formulas += 1
    assert sum_formulas >= 10, f"Expected >= 10 SUM(...) formulas, found {sum_formulas}"
    print(f"ZIP_OK total_formulas={total_formulas} sum_formulas={sum_formulas}")
`;
    const out = execFileSync('python3', ['-c', pyScript, tmpXlsx], { encoding: 'utf8' }).trim();
    assert.ok(out.startsWith('ZIP_OK'), `Unexpected python verifier output: ${out}`);
  } finally {
    if (fs.existsSync(tmpXlsx)) fs.unlinkSync(tmpXlsx);
  }
});

// 9. Offline WebCrypto Ed25519 License Key Verification (Accept & Reject)
await test('WebCrypto Ed25519 license gate accepts isolated Pro fixture and rejects tampered/expired keys', async () => {
  const tmp=temporaryLicenses();
  const validKey=tmp.fixture('BTXPRO',{p:'PRO',plan:'quarterly_pass',id:'fixture',exp:'2027-12-31'});
  const verifyFixture=(key,options={})=>verifyLicenseKey(key,{...options,publicKeyB64Url:tmp.rawUrl});
  assert.equal((await verifyLicenseKey(validKey,{nowIso:'2026-12-01'})).valid,false);
  // Accept valid signed key
  const okRes = await verifyFixture(validKey, { nowIso: '2026-12-01' });
  assert.equal(okRes.valid, true, `Expected valid key, got: ${okRes.reason}`);
  assert.equal(okRes.payload.p, 'PRO');
  assert.equal(okRes.payload.plan, 'quarterly_pass');

  // Reject tampered payload (flip 1 char inside base64url payload)
  const [prefixAndPayload, sig] = validKey.split('.');
  const flipChar = (ch) => (ch === 'A' ? 'B' : 'A');
  const tamperedPayload = prefixAndPayload.slice(0, -1) + flipChar(prefixAndPayload.at(-1)) + '.' + sig;
  const badPayloadRes = await verifyFixture(tamperedPayload, { nowIso: '2026-12-01' });
  assert.equal(badPayloadRes.valid, false);

  // Reject tampered signature (flip 1 char inside signature)
  const tamperedSig = prefixAndPayload + '.' + flipChar(sig[0]) + sig.slice(1);
  const badSigRes = await verifyFixture(tamperedSig, { nowIso: '2026-12-01' });
  assert.equal(badSigRes.valid, false);

  // Reject expired key
  const expiredRes = await verifyFixture(validKey, { nowIso: '2029-01-01' });
  assert.equal(expiredRes.valid, false);

  // Reject malformed key
  const malformedRes = await verifyFixture('NOT-A-KEY');
  assert.equal(malformedRes.valid, false);
});

// 10. Zero-Upload CSP, Zero-CDN, Zero-fetch(), Accessibility, Social Cards, SEO Guides, Sitemap & Strict Anonymity Check
await test('Strict Zero-Upload CSP, zero fetch(), zero external CDNs, accessible <dialog closedby="any"> & anonymity', async () => {
  const html = fs.readFileSync(path.join(SITE_DIR, 'index.html'), 'utf8');
  const exactCsp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' blob: data:; connect-src 'none';">`;
  const ogImgUrl = 'https://santoro-capital-ug.github.io/bedtaxcsv/assets/og-card.png';

  assert.ok(html.includes(exactCsp), 'Exact Zero-Upload CSP meta tag missing from index.html');
  assert.ok(html.includes('<meta name="color-scheme" content="light dark">'), 'Missing color-scheme meta tag in index.html');
  assert.ok(html.includes('closedby="any"'), 'Missing <dialog closedby="any"> attribute');
  assert.ok(html.includes('Calculation &amp; reconciliation aid — not official tax advice.'), 'Missing tax disclaimer in index.html');

  // Verify OG social share card asset exists locally
  const ogCardPath = path.join(SITE_DIR, 'assets', 'og-card.png');
  assert.ok(fs.existsSync(ogCardPath) && fs.statSync(ogCardPath).size > 50000, 'Missing site/assets/og-card.png');

  // Verify index.html + ALL 4 SEO guide pages for CSP, OG/Twitter large image tags, color-scheme & legal disclaimer
  const allHtmlPages = [
    'index.html',
    'airbnb-vrbo-cross-month-occupancy-tax-split.html',
    'airbnb-occupancy-tax-calculator-by-county.html',
    'vrbo-booking-com-tot-tax-reconciliation.html',
    'zero-dollar-occupancy-tax-filing-proof.html',
  ];

  for (const pageName of allHtmlPages) {
    const pagePath = path.join(SITE_DIR, pageName);
    assert.ok(fs.existsSync(pagePath), `Missing HTML page ${pageName}`);
    const pageHtml = fs.readFileSync(pagePath, 'utf8');
    assert.ok(pageHtml.includes(exactCsp), `Exact Zero-Upload CSP meta tag missing from ${pageName}`);
    assert.ok(pageHtml.includes('<meta name="color-scheme" content="light dark">'), `Missing color-scheme meta tag in ${pageName}`);
    assert.ok(pageHtml.includes('Calculation &amp; reconciliation aid — not official tax advice.'), `Missing tax disclaimer in ${pageName}`);
    assert.ok(pageHtml.includes(`<meta property="og:image" content="${ogImgUrl}">`), `Missing og:image tag in ${pageName}`);
    assert.ok(pageHtml.includes('<meta property="og:image:width" content="1280">'), `Missing og:image:width=1280 in ${pageName}`);
    assert.ok(pageHtml.includes('<meta property="og:image:height" content="720">'), `Missing og:image:height=720 in ${pageName}`);
    assert.ok(pageHtml.includes('<meta name="twitter:card" content="summary_large_image">'), `Missing twitter:card=summary_large_image in ${pageName}`);
    assert.ok(pageHtml.includes(`<meta name="twitter:image" content="${ogImgUrl}">`), `Missing twitter:image tag in ${pageName}`);
  }

  for (const pageName of allHtmlPages) {
    const page = fs.readFileSync(path.join(SITE_DIR, pageName), 'utf8');
    assert.doesNotMatch(page, /mandatory zero-filing|official (?:county |pdf )?return|Gumroad license key|in 60 seconds/i);
    assert.doesNotThrow(() => JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]));
  }

  // Verify new SEO pages have JSON-LD FAQPage + HowTo & direct CTA to index.html?demo=1
  const newSeoPages = [
    'airbnb-occupancy-tax-calculator-by-county.html',
    'vrbo-booking-com-tot-tax-reconciliation.html',
    'zero-dollar-occupancy-tax-filing-proof.html',
  ];
  for (const seoName of newSeoPages) {
    const seoHtml = fs.readFileSync(path.join(SITE_DIR, seoName), 'utf8');
    assert.ok(seoHtml.includes('"@type": "FAQPage"'), `Missing FAQPage JSON-LD in ${seoName}`);
    assert.ok(seoHtml.includes('"@type": "HowTo"'), `Missing HowTo JSON-LD in ${seoName}`);
    assert.ok(seoHtml.includes('index.html?demo=1'), `Missing index.html?demo=1 CTA in ${seoName}`);
  }

  // Sitemap, Robots & llms.txt check (all 5 public URLs)
  const sitemapPath = path.join(SITE_DIR, 'sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'Missing sitemap.xml');
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  assert.ok(sitemapContent.includes('https://santoro-capital-ug.github.io/bedtaxcsv/</loc>'), 'Missing base URL in sitemap.xml');
  for (const guide of allHtmlPages.slice(1)) {
    assert.ok(sitemapContent.includes(`https://santoro-capital-ug.github.io/bedtaxcsv/${guide}</loc>`), `Missing ${guide} in sitemap.xml`);
  }

  const llmsPath = path.join(SITE_DIR, 'llms.txt');
  assert.ok(fs.existsSync(llmsPath), 'Missing llms.txt');
  const llmsContent = fs.readFileSync(llmsPath, 'utf8');
  for (const guide of allHtmlPages.slice(1)) {
    assert.ok(llmsContent.includes(guide), `Missing ${guide} citation in llms.txt`);
  }

  const robotsPath = path.join(SITE_DIR, 'robots.txt');
  assert.ok(fs.existsSync(robotsPath), 'Missing robots.txt');
  const robotsContent = fs.readFileSync(robotsPath, 'utf8');
  assert.ok(robotsContent.includes('Sitemap: https://santoro-capital-ug.github.io/bedtaxcsv/sitemap.xml'), 'Missing sitemap directive in robots.txt');

  const siteFiles = [
    ...allHtmlPages,
    'styles.css',
    'core.js',
    'app.js',
    'samples_bundle.js',
    'sitemap.xml',
    'robots.txt',
    'llms.txt',
  ];

  const isAllowedUrl = (u) =>
    u.startsWith('http://schemas.openxmlformats.org/') ||
    u.startsWith('http://www.sitemaps.org/schemas/sitemap/0.9') ||
    u === 'https://www.countyofmonterey.gov/government/departments-i-z/treasurer-tax-collector/transient-occupancy-tax/frequently-asked-questions' ||
    u.startsWith('https://schema.org') ||
    u.startsWith('http://schema.org') ||
    u.startsWith('https://santorocapital.gumroad.com/') ||
    u.startsWith('https://santoro-capital-ug.github.io/') ||
    u.startsWith('https://github.com/Santoro-Capital-UG/') ||
    u.startsWith('https://colony-gumroad-hub.andreas-santoro.workers.dev/');

  for (const fname of siteFiles) {
    const content = fs.readFileSync(path.join(SITE_DIR, fname), 'utf8');
    assert.equal(/\bfetch\s*\(/.test(content), false, `Forbidden fetch() call found in ${fname}`);
    assert.equal(/\bXMLHttpRequest\b|\bWebSocket\b|\bsendBeacon\b|\bEventSource\b/.test(content), false, `Forbidden network API found in ${fname}`);
    assert.equal(/<script[^>]+src=["']https?:\/\//i.test(content), false, `External script CDN tag found in ${fname}`);
    assert.equal(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:\/\//i.test(content), false, `External stylesheet CDN tag found in ${fname}`);
    assert.equal(/BEGIN PRIVATE KEY|BTXPRO-[A-Za-z0-9_-]{30,}\.[A-Za-z0-9_-]{30,}/.test(content), false, `Secret or live Pro key leaked in ${fname}`);

    // The Pages notice is a user-initiated external link only. Reject the
    // same destination in a network request or as a subresource.
    const scanned = fname.endsWith('.html') ? content.replace(
      '<a href="https://tablinkpdf.com/imprint#project-sites" target="_blank" rel="noopener noreferrer">','<a>'
    ) : content;
    const urls = scanned.match(/https?:\/\/[^\s"'<>]+/gi) || [];
    const forbiddenUrls = urls.filter((u) => !isAllowedUrl(u));
    assert.deepEqual(forbiddenUrls, [], `Forbidden external URL(s) found in ${fname}: ${forbiddenUrls.join(', ')}`);
  }


});

console.log(`\n=== Result: ${passed} test(s) passed, failures: ${process.exitCode ? 'YES' : '0'} ===`);
