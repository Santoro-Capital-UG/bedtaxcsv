# BedTaxCSV — Zero-Upload Occupancy Tax (TOT / HOT) CSV Reconciler

[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue.svg)](https://santoro-capital-ug.github.io/bedtaxcsv/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Zero-Upload CSP](https://img.shields.io/badge/Security-connect--src%20'none'-success.svg)](site/index.html)

> **Reconcile multi-platform short-term rental occupancy tax returns in 60 seconds — without uploading sensitive guest or revenue data to external servers.**

Live Web Application: **[https://santoro-capital-ug.github.io/bedtaxcsv/](https://santoro-capital-ug.github.io/bedtaxcsv/)**

---

## 🎯 The Problem

Short-term rental hosts operating across **Airbnb**, **Vrbo**, and **Booking.com** face acute municipal compliance challenges:
1. **The Cross-Month New Year's Eve Dilemma**: A stay from Dec 28 to Jan 4 appears as one lump sum on OTA statements. City tax authorities (Transient Occupancy Tax / TOT, Hotel Occupancy Tax / HOT, or Lodging Tax) require night-by-night proration to the exact calendar month.
2. **Penny Drift Accumulation**: Naive division (`gross / nights`) produces fractional cents that fail IRS 1099-K cross-reconciliation.
3. **The 30-Night Exemption Trap**: Most municipalities exempt stays $\ge 30$ nights. Naively splitting a 34-night stay crossing Nov 15 – Dec 19 into 16 Nov nights and 18 Dec nights causes spreadsheet formulas to mistakenly revoke the exemption.
4. **Marketplace Facilitator Confusion**: Airbnb often collects and remits tax directly, while Vrbo and Booking.com or direct bookings do not. Hosts risk either double taxation or costly under-reporting penalties.

---

## 💡 The Solution: BedTaxCSV

BedTaxCSV is a client-side web utility that runs 100% in your local browser:

- **100% Zero-Upload Security**: Enforced via strict Content Security Policy (`connect-src 'none'`). Zero server uploads, zero external CDNs, zero telemetry, zero cookies.
- **RFC-4180 Multi-OTA Auto-Detection**: Instantly recognizes export CSVs from Airbnb, Vrbo, Booking.com, and PMS/Direct bookings. Includes a 10-second interactive column mapper for custom PMS layouts.
- **Hamilton Largest-Remainder Cent Proration**: Performs all proration in integer cents (`BigInt`). Guarantees `Sum(Monthly Slices) === Original Gross Cents` with zero rounding drift.
- **True 30-Night Exemption Check**: Evaluates full reservation length before monthly slicing, properly exempting both slices of a qualifying long-term stay.
- **Marketplace Facilitator Reconciliation**: Automatically breaks down net taxable receipts, platform facilitator deductions, and produces mandatory zero-filing audit schedules.
- **Audit-Ready Exports**: Generates official Municipal Filing Worksheet PDFs and live-formula Excel workbooks (`.xlsx`) offline.

---

## 🛡️ Zero-Upload Proof (Enforced by Browser CSP)

Your financial booking data never leaves your device. This is not just a policy promise — it is cryptographically and architecturally enforced:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' blob: data:; connect-src 'none';">
```

- **`connect-src 'none'`**: The browser blocks all outgoing `fetch()`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, and network calls unconditionally.
- **Pure Local Execution**: All computations, PDF generation, and Excel OOXML zip building occur inside your browser using native JavaScript and the standard WebCrypto API.
- **Airgapped Operation**: Load the page once, disconnect your internet connection, and BedTaxCSV functions identically.

---

## 💎 Pricing & Gumroad Activation

| Tier | Price | Features |
| :--- | :---: | :--- |
| **Free Forever** | **$0** | Multi-CSV import, auto-detection, cross-month proration, facilitator deduction schedule, double-tax checks, interactive column mapper. |
| **Quarterly / Annual Filing Pass** | **$15** (one-time) | All Free features + Audit-Ready Municipal PDF Worksheet & Live-Formula Excel (`.xlsx`) exports for deadline filing. |
| **Host Monthly** | **$9 / month** | All Pro features + unlimited exports, saved county rule profiles, multi-property support (up to 5 units). |

### Checkout Links
- **Quarterly Filing Pass ($15)**: [Buy via Gumroad](https://santorocapital.gumroad.com/l/bedtaxcsv-pass)
- **Host Monthly ($9/mo)**: [Subscribe via Gumroad](https://santorocapital.gumroad.com/l/bedtaxcsv-monthly)

### ⚡ 2-Step Airgapped Offline Key Activation

Because BedTaxCSV enforces `connect-src 'none'`, the app cannot and will not call external licensing APIs directly from the browser. Activation is handled via a secure, privacy-preserving 2-step process:

1. **Convert Gumroad License Key**:  
   After checkout, copy your unique Gumroad license key (`XXXX-XXXX-XXXX-XXXX`) and visit the central activation hub:
   - **Quarterly Pass**: [Activate Filing Pass](https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-pass)
   - **Host Monthly**: [Activate Host Monthly](https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-monthly)
2. **Unlock Offline**:  
   The activation hub issues a signed, airgapped Ed25519 offline key (`BTXPRO-...`). Paste this key into BedTaxCSV's unlock dialog. BedTaxCSV verifies the cryptographic signature locally via WebCrypto without making a single network request.

---

## 🚀 Quick Start (Run Locally)

You can use the live web version at **[https://santoro-capital-ug.github.io/bedtaxcsv/](https://santoro-capital-ug.github.io/bedtaxcsv/)** or run it on your own machine:

```bash
# Clone the repository
git clone https://github.com/Santoro-Capital-UG/bedtaxcsv.git
cd bedtaxcsv

# Serve the static site locally with any static web server (no Node.js build required!)
python3 -m http.server 8787 --directory site

# Open http://localhost:8787 in your browser
```

1. Click **"Load Full Q4 2026 Multi-OTA Demo (3 CSVs)"** to test with pre-built cross-month reservations, facilitator deductions, and long-term exemptions.
2. Customize your municipal tax rate, cleaning fee taxability, and long-term threshold in Step 2.
3. Review your reconciliation summary and export your audit-ready PDF or live-formula `.xlsx` worksheet.

---

## 🧪 Automated Testing

BedTaxCSV features a pure zero-dependency automated verification suite covering CSV parsing, BigInt math, exemption logic, PDF generation, and Excel OOXML ZIP integrity:

```bash
node tests/verify.mjs
```

Expected output:
```text
=== BedTaxCSV Automated Verification Suite ===

  [PASS] RFC-4180 CSV parser handles BOM, CRLF, quotes, escaped quotes, and semicolons
  [PASS] Bundled sample CSVs match disk files identically (zero-fetch parity)
  [PASS] Multi-OTA Auto-Detection identifies Airbnb, Vrbo & Booking.com and excludes Payout/Cancelled rows
  [PASS] Unrecognized CSV headers trigger Column Mapper fallback and parse cleanly with mappingOverride
  [PASS] BigInt Hamilton night-by-night cross-month proration has ZERO cent drift
  [PASS] 30-Night Long-Term Exemption applies to BOTH monthly slices of a 34-night cross-month stay
  [PASS] 4-Number Filing Identity, Partial Refund, Fee Toggles & Marketplace Facilitator Deduction are exact
  [PASS] Jurisdiction JSON profile export & import preserves all 4 rules
  [PASS] Zero-Dep Filing PDF generates valid PDF 1.4 structure with 4-number summary & zero-filing proof
  [PASS] Zero-Dep .xlsx passes Python zipfile.testzip() == None and XML <f>SUM(...) formula inspection
  [PASS] WebCrypto Ed25519 license gate accepts genuine Demo Pro key and rejects tampered/expired keys
  [PASS] Strict Zero-Upload CSP, zero fetch(), zero external CDNs, accessible <dialog closedby="any"> & anonymity

=== Result: 12 test(s) passed, failures: 0 ===
```

---

## 📄 Documentation & Articles

- [How to Split Cross-Month Stays (Dec 28 – Jan 4) for Occupancy Tax](https://santoro-capital-ug.github.io/bedtaxcsv/airbnb-vrbo-cross-month-occupancy-tax-split.html)

---

## ⚖️ Legal Disclaimer

*BedTaxCSV is a calculation and reconciliation aid designed to simplify municipal tax filing preparation. It does not provide legal, accounting, or official tax advice. Short-term rental tax regulations vary significantly by city, county, and state. Consult your municipal revenue department or a certified tax advisor for your jurisdiction's specific filing requirements.*

---

## 📜 License

Released under the [MIT License](LICENSE). Copyright &copy; 2026 BedTaxCSV Contributors.
