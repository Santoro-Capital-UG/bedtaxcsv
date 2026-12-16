/**
 * BedTaxCSV — Zero-Dependency Occupancy Tax (TOT / HOT) Reconciliation Engine
 * Runs identically in modern browsers and Node.js (v20+). Zero network calls.
 */

export const BEDTAXCSV_PUBLIC_KEY_B64URL = 'PekYMP36pMRbj6RBgzK6Kteko5tjB0nyR_Op_c5p2xE';

export const DISCLAIMER_TEXT = 'Calculation & reconciliation aid — not official tax advice.';

export const PLATFORMS = ['airbnb', 'vrbo', 'booking', 'direct'];

export const PLATFORM_LABELS = {
  airbnb: 'Airbnb',
  vrbo: 'Vrbo',
  booking: 'Booking.com',
  direct: 'Direct / PMS',
};

export const CURRENCY_SYMBOLS = {
  USD: '$',
  CAD: 'CA$',
  GBP: '£',
  EUR: '€',
  AUD: 'A$',
};

export const DEFAULT_CONFIG = {
  jurisdictionName: 'Monterey County, CA (TOT)',
  propertyName: 'Coastal Pine Retreat',
  accountNumber: 'TOT-2026-0418',
  currency: 'USD',
  taxRatePercent: '10.5',
  cleaningFeeTaxable: true,
  petFeeTaxable: true,
  longTermExemptionEnabled: true,
  longTermMinNights: 30,
  facilitators: {
    airbnb: true,
    vrbo: false,
    booking: false,
    direct: false,
  },
};

export const JURISDICTION_PRESETS = [
  // California (5)
  {
    id: 'monterey_ca',
    group: 'California',
    label: 'Monterey County, CA — 10.5% TOT (Airbnb Facilitator)',
    config: { ...DEFAULT_CONFIG },
  },
  {
    id: 'san_diego_ca',
    group: 'California',
    label: 'San Diego, CA — 10.5% TOT (Airbnb & Vrbo)',
    config: {
      jurisdictionName: 'City of San Diego, CA (TOT)',
      propertyName: 'Coastal Unit #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '10.5',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'palm_springs_ca',
    group: 'California',
    label: 'Palm Springs, CA — 11.5% TOT (29-Night Exempt)',
    config: {
      jurisdictionName: 'City of Palm Springs, CA (TOT)',
      propertyName: 'Desert Villa #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '11.5',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 29,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'big_bear_lake_ca',
    group: 'California',
    label: 'Big Bear Lake, CA — 9.0% TOT (Airbnb Facilitator)',
    config: {
      jurisdictionName: 'City of Big Bear Lake, CA (TOT)',
      propertyName: 'Alpine Cabin #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '9.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'placer_tahoe_ca',
    group: 'California',
    label: 'Placer County / Lake Tahoe, CA — 10.0% TOT',
    config: {
      jurisdictionName: 'Placer County / Lake Tahoe, CA (TOT)',
      propertyName: 'Tahoe Chalet #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '10.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },

  // Florida (3)
  {
    id: 'miami_dade_fl',
    group: 'Florida',
    label: 'Miami-Dade County, FL — 6.0% TDT (181-Night Exempt)',
    config: {
      jurisdictionName: 'Miami-Dade County, FL (TDT)',
      propertyName: 'Bayfront Condo #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '6.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 181,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'osceola_kissimmee_fl',
    group: 'Florida',
    label: 'Osceola County / Kissimmee, FL — 6.0% TDT',
    config: {
      jurisdictionName: 'Osceola County / Kissimmee, FL (TDT)',
      propertyName: 'Resort Home #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '6.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 181,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'okaloosa_destin_fl',
    group: 'Florida',
    label: 'Okaloosa County / Destin, FL — 5.0% TDT',
    config: {
      jurisdictionName: 'Okaloosa County / Destin, FL (TDT)',
      propertyName: 'Emerald Coast Unit #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '5.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 181,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },

  // Texas & Mountain West (4)
  {
    id: 'austin_tx',
    group: 'Texas & Mountain West',
    label: 'Austin, TX — 11.0% Municipal HOT (30-Night Exempt)',
    config: {
      jurisdictionName: 'City of Austin, TX (Municipal HOT)',
      propertyName: 'Eastside Casita #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '11.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'denver_co',
    group: 'Texas & Mountain West',
    label: "Denver, CO — 10.75% Lodger's Tax",
    config: {
      jurisdictionName: "City & County of Denver, CO (Lodger's Tax)",
      propertyName: 'LoHi Suite #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '10.75',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'breckenridge_co',
    group: 'Texas & Mountain West',
    label: 'Breckenridge, CO — 3.4% Accommodation Tax',
    config: {
      jurisdictionName: 'Town of Breckenridge, CO (Accommodation Tax)',
      propertyName: 'Peak 8 Lodge #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '3.4',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'scottsdale_az',
    group: 'Texas & Mountain West',
    label: 'Scottsdale, AZ — 5.0% Transient Tax (Airbnb & Vrbo)',
    config: {
      jurisdictionName: 'City of Scottsdale, AZ (Transient Tax)',
      propertyName: 'Sonoran Villa #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '5.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },

  // Southeast & Coastal (8)
  {
    id: 'nashville_tn',
    group: 'Southeast & Coastal',
    label: 'Nashville, TN — 7.0% HOT (Airbnb & Vrbo)',
    config: {
      jurisdictionName: 'Nashville / Davidson County, TN (HOT)',
      propertyName: 'Music Row Loft #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '7.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'sevier_gatlinburg_tn',
    group: 'Southeast & Coastal',
    label: 'Sevier County / Gatlinburg, TN — 3.0% Lodging Tax',
    config: {
      jurisdictionName: 'Sevier County / Gatlinburg, TN (Lodging Tax)',
      propertyName: 'Smoky Ridge Cabin #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '3.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'savannah_ga',
    group: 'Southeast & Coastal',
    label: 'Savannah, GA — 6.0% Hotel/Motel Tax',
    config: {
      jurisdictionName: 'City of Savannah, GA (Hotel/Motel Tax)',
      propertyName: 'Historic Carriage House',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '6.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: false, booking: false, direct: false },
    },
  },
  {
    id: 'buncombe_nc',
    group: 'Southeast & Coastal',
    label: 'Asheville / Buncombe County, NC — 6.0% Occupancy Tax',
    config: {
      jurisdictionName: 'Asheville / Buncombe County, NC (Occupancy Tax)',
      propertyName: 'Blue Ridge Cabin #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '6.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: false,
      longTermExemptionEnabled: true,
      longTermMinNights: 90,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'dare_obx_nc',
    group: 'Southeast & Coastal',
    label: 'Dare County / Outer Banks, NC — 6.0% Occupancy Tax',
    config: {
      jurisdictionName: 'Dare County / Outer Banks, NC (Occupancy Tax)',
      propertyName: 'Dune Cottage #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '6.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: false,
      longTermExemptionEnabled: true,
      longTermMinNights: 90,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'charleston_sc',
    group: 'Southeast & Coastal',
    label: 'Charleston, SC — 2.0% Municipal Accommodations Tax',
    config: {
      jurisdictionName: 'City of Charleston, SC (Accommodations Tax)',
      propertyName: 'King Street Flat #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '2.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 90,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'myrtle_beach_sc',
    group: 'Southeast & Coastal',
    label: 'Myrtle Beach, SC — 2.5% Accommodations Tax',
    config: {
      jurisdictionName: 'City of Myrtle Beach, SC (Accommodations Tax)',
      propertyName: 'Oceanfront Suite #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '2.5',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 90,
      facilitators: { airbnb: true, vrbo: true, booking: false, direct: false },
    },
  },
  {
    id: 'maui_hi',
    group: 'Southeast & Coastal',
    label: 'Maui County, HI — 3.0% MCTAT (Host Direct Filing)',
    config: {
      jurisdictionName: 'Maui County, HI (MCTAT)',
      propertyName: 'Kihei Hale #1',
      accountNumber: '',
      currency: 'USD',
      taxRatePercent: '3.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 180,
      facilitators: { airbnb: false, vrbo: false, booking: false, direct: false },
    },
  },

  // Verification / Zero-Filing
  {
    id: 'zero_filing_all_fac',
    group: 'Verification Templates',
    label: 'All platforms selected — 10.0% (zero estimate)',
    config: {
      jurisdictionName: 'Sample County — all platforms selected',
      propertyName: 'Coastal Pine Retreat',
      accountNumber: 'TOT-ZERO-2026',
      currency: 'USD',
      taxRatePercent: '10.0',
      cleaningFeeTaxable: true,
      petFeeTaxable: true,
      longTermExemptionEnabled: true,
      longTermMinNights: 30,
      facilitators: { airbnb: true, vrbo: true, booking: true, direct: false },
    },
  },
];

// ---------------------------------------------------------------------------
// 1. RFC-4180 CSV Parser (zero dependencies, auto-delimiter)
// ---------------------------------------------------------------------------
function detectDelimiter(headerSample) {
  const candidates = [',', ';', '\t'];
  let best = ',';
  let bestCount = -1;
  for (const delim of candidates) {
    let inQuotes = false;
    let count = 0;
    for (let i = 0; i < headerSample.length; i++) {
      const ch = headerSample[i];
      if (ch === '"') {
        if (inQuotes && headerSample[i + 1] === '"') {
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (!inQuotes && (ch === '\n' || ch === '\r')) {
        break;
      } else if (!inQuotes && ch === delim) {
        count++;
      }
    }
    if (count > bestCount) {
      bestCount = count;
      best = delim;
    }
  }
  return best;
}

export function parseCsv(rawText) {
  if (typeof rawText !== 'string') {
    throw new Error('CSV input must be a string');
  }
  const text = rawText.replace(/^\uFEFF/, '');
  if (!text.trim()) {
    return { headers: [], rows: [], delimiter: ',' };
  }
  const delimiter = detectDelimiter(text);
  const allRows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"' && field === '') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      allRows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      allRows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    allRows.push(row);
  }

  const nonEmpty = allRows.filter((r) => r.some((cell) => cell.trim() !== ''));
  if (nonEmpty.length === 0) {
    return { headers: [], rows: [], delimiter };
  }
  const headers = nonEmpty[0].map((h) => h.trim());
  const rows = nonEmpty.slice(1).map((r) => {
    const padded = r.slice(0, headers.length);
    while (padded.length < headers.length) padded.push('');
    return padded;
  });
  return { headers, rows, delimiter };
}

// ---------------------------------------------------------------------------
// 2. Exact BigInt Money Parsing & Formatting + Calendar Date Math (UTC)
// ---------------------------------------------------------------------------
export function parseMoneyToCents(raw) {
  if (typeof raw === 'bigint') return raw;
  if (raw == null) return 0n;
  let str = String(raw).trim();
  if (!str || str === '-' || str === '--' || str.toLowerCase() === 'n/a') return 0n;

  let negative = false;
  if (str.startsWith('(') && str.endsWith(')')) {
    negative = true;
    str = str.slice(1, -1).trim();
  }
  if (str.startsWith('-')) {
    negative = !negative;
    str = str.slice(1).trim();
  } else if (str.startsWith('+')) {
    str = str.slice(1).trim();
  }

  // Strip currency symbols, letters, spaces
  str = str.replace(/[^0-9.,-]/g, '');
  if (str.startsWith('-')) {
    negative = !negative;
    str = str.slice(1);
  }
  if (!str) return 0n;

  // Handle European vs US decimal separators cleanly
  const lastComma = str.lastIndexOf(',');
  const lastDot = str.lastIndexOf('.');
  let normalized = str;
  if (lastComma > -1 && lastDot > -1) {
    if (lastComma > lastDot) {
      // 1.234,56 -> 1234.56
      normalized = str.replace(/\./g, '').replace(',', '.');
    } else {
      // 1,234.56 -> 1234.56
      normalized = str.replace(/,/g, '');
    }
  } else if (lastComma > -1) {
    const decimals = str.length - lastComma - 1;
    if (decimals === 1 || decimals === 2) {
      normalized = str.replace(',', '.');
    } else {
      normalized = str.replace(/,/g, '');
    }
  }

  const parts = normalized.split('.');
  const intPart = (parts[0] || '0').replace(/[^0-9]/g, '') || '0';
  let fracPart = (parts[1] || '').replace(/[^0-9]/g, '');

  let roundUp = false;
  if (fracPart.length > 2) {
    const thirdDigit = Number(fracPart[2]);
    if (thirdDigit >= 5) roundUp = true;
    fracPart = fracPart.slice(0, 2);
  }
  fracPart = fracPart.padEnd(2, '0');

  let cents = BigInt(intPart) * 100n + BigInt(fracPart);
  if (roundUp) cents += 1n;
  return negative ? -cents : cents;
}

export function centsToDecimalString(cents) {
  const val = BigInt(cents);
  const neg = val < 0n;
  const abs = neg ? -val : val;
  const dollars = abs / 100n;
  const rem = (abs % 100n).toString().padStart(2, '0');
  return `${neg ? '-' : ''}${dollars.toString()}.${rem}`;
}

export function formatCents(cents, currency = 'USD', { asciiOnly = false } = {}) {
  const val = BigInt(cents);
  const neg = val < 0n;
  const abs = neg ? -val : val;
  const dollars = (abs / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const rem = (abs % 100n).toString().padStart(2, '0');
  let sym = CURRENCY_SYMBOLS[currency] || `${currency} `;
  if (asciiOnly) {
    if (currency === 'EUR') sym = 'EUR ';
    else if (currency === 'GBP') sym = 'GBP ';
  }
  return `${neg ? '-' : ''}${sym}${dollars}.${rem}`;
}

const MONTH_NAMES = {
  jan: 1, january: 1,
  feb: 2, february: 2,
  mar: 3, march: 3,
  apr: 4, april: 4,
  may: 5,
  jun: 6, june: 6,
  jul: 7, july: 7,
  aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  oct: 10, october: 10,
  nov: 11, november: 11,
  dec: 12, december: 12,
};

function makeDateObj(y, m, d) {
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return null;
  if (y < 1970 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  const iso = `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return { y, m, d, iso, ym: iso.slice(0, 7), dayNum: Math.floor(ms / 86400000) };
}

export function dateFromDayNum(dayNum) {
  const dt = new Date(dayNum * 86400000);
  return makeDateObj(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

export function parseDateYMD(raw) {
  if (!raw) return null;
  const s = String(raw).trim().replace(/\s+T.*$/, '').replace(/\s+\d{1,2}:\d{2}(:\d{2})?.*$/, '');
  if (!s) return null;

  // ISO: YYYY-MM-DD or YYYY/MM/DD
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m) return makeDateObj(Number(m[1]), Number(m[2]), Number(m[3]));

  // German/EU dot format: DD.MM.YYYY
  m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (m) return makeDateObj(Number(m[3]), Number(m[2]), Number(m[1]));

  // Slash/dash: MM/DD/YYYY (US standard for Airbnb/Vrbo) or DD/MM/YYYY if first > 12
  m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})$/);
  if (m) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    let y = Number(m[3]);
    if (y < 100) y += 2000;
    if (a > 12 && b <= 12) return makeDateObj(y, b, a);
    return makeDateObj(y, a, b);
  }

  // "Dec 28, 2026" or "December 28 2026"
  m = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m && MONTH_NAMES[m[1].toLowerCase()]) {
    return makeDateObj(Number(m[3]), MONTH_NAMES[m[1].toLowerCase()], Number(m[2]));
  }

  // "28 Dec 2026"
  m = s.match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/);
  if (m && MONTH_NAMES[m[2].toLowerCase()]) {
    return makeDateObj(Number(m[3]), MONTH_NAMES[m[2].toLowerCase()], Number(m[1]));
  }

  return null;
}

export function monthToQuarter(ym) {
  const [y, mStr] = ym.split('-');
  const q = Math.ceil(Number(mStr) / 3);
  return `${y}-Q${q}`;
}

// ---------------------------------------------------------------------------
// 3. Multi-OTA Platform Auto-Detection & Fuzzy Column Mapper
// ---------------------------------------------------------------------------
function normHeader(h) {
  return String(h || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const FIELD_PATTERNS = {
  reservationId: [
    'confirmation code', 'book number', 'reservation id', 'reservation number',
    'booking id', 'booking number', 'booking ref', 'reference', 'confirmation', 'res id',
  ],
  checkIn: [
    'start date', 'check in', 'check in date', 'checkin', 'arrival', 'arrival date', 'stay start',
  ],
  checkOut: [
    'end date', 'check out', 'check out date', 'checkout', 'departure', 'departure date', 'stay end',
  ],
  nights: [
    'room nights', 'nights', 'num nights', 'length of stay', 'stay nights', 'days',
  ],
  guest: [
    'guest name', 'guest', 'traveler', 'traveler name', 'booked by', 'customer', 'tenant',
  ],
  listing: [
    'property name', 'listing', 'property', 'unit', 'unit name', 'room type', 'accommodation name',
  ],
  accommodation: [
    'rental revenue', 'accommodation', 'accommodation fare', 'room revenue', 'room rate',
    'rent', 'price', 'stay amount', 'amount', 'gross earnings', 'subtotal', 'base fare', 'final amount',
  ],
  cleaningFee: [
    'cleaning fee', 'cleaning', 'clean fee', 'housekeeping fee',
  ],
  petFee: [
    'pet fee', 'pet', 'other fees', 'additional fee', 'extra fee',
  ],
  taxCollected: [
    'occupancy taxes', 'occupancy tax', 'lodging tax collected', 'lodging tax',
    'city tax', 'tourism tax', 'stay tax', 'tax collected', 'host remitted tax',
    'pass through taxes', 'tot', 'hot tax', 'taxes', 'tax',
  ],
  status: [
    'status', 'booking status', 'reservation status', 'state',
  ],
  rowType: [
    'type', 'transaction type', 'record type', 'entry type',
  ],
  platformCol: [
    'platform', 'channel', 'booking source', 'source', 'ota',
  ],
};

function findBestColumnIndex(normHeaders, patterns, usedIndices) {
  // Pass 1: exact match
  for (const pat of patterns) {
    for (let i = 0; i < normHeaders.length; i++) {
      if (usedIndices.has(i)) continue;
      if (normHeaders[i] === pat) return i;
    }
  }
  // Pass 2: substring / token match
  for (const pat of patterns) {
    for (let i = 0; i < normHeaders.length; i++) {
      if (usedIndices.has(i)) continue;
      const h = normHeaders[i];
      if (!h) continue;
      if (h.includes(pat) || (pat.length >= 5 && pat.includes(h) && h.length >= 4)) {
        return i;
      }
    }
  }
  return -1;
}

export function detectPlatformAndMapping(headers, filename = '') {
  const normHeaders = headers.map(normHeader);
  const headerSet = new Set(normHeaders);
  const fname = String(filename || '').toLowerCase();

  const scores = { airbnb: 0, vrbo: 0, booking: 0, direct: 0 };

  // Filename signals
  if (fname.includes('airbnb')) scores.airbnb += 3;
  if (fname.includes('vrbo') || fname.includes('homeaway')) scores.vrbo += 3;
  if (fname.includes('booking')) scores.booking += 3;
  if (fname.includes('direct') || fname.includes('pms') || fname.includes('ownerrez')) scores.direct += 2;

  // Signature header signals
  if (headerSet.has('confirmation code')) scores.airbnb += 5;
  if (headerSet.has('listing') && headerSet.has('start date')) scores.airbnb += 4;
  if (headerSet.has('occupancy taxes') || headerSet.has('host remitted tax')) scores.airbnb += 3;
  if (headerSet.has('type') && headerSet.has('amount')) scores.airbnb += 2;

  if (headerSet.has('reservation id')) scores.vrbo += 4;
  if (headerSet.has('rental revenue') || headerSet.has('lodging tax collected') || headerSet.has('lodging tax')) scores.vrbo += 5;
  if (headerSet.has('property name') && headerSet.has('traveler')) scores.vrbo += 4;
  if (headerSet.has('property name') && headerSet.has('guest name')) scores.vrbo += 3;

  if (headerSet.has('book number') || headerSet.has('reservation number')) scores.booking += 6;
  if (headerSet.has('room nights') || headerSet.has('city tax')) scores.booking += 5;
  if (headerSet.has('booked by') || headerSet.has('price')) scores.booking += 2;

  let platform = 'direct';
  let topScore = 0;
  for (const p of ['airbnb', 'vrbo', 'booking']) {
    if (scores[p] > topScore) {
      topScore = scores[p];
      platform = p;
    }
  }

  // Fuzzy map columns
  const mapping = {};
  const used = new Set();
  const fieldOrder = [
    'reservationId', 'checkIn', 'checkOut', 'accommodation',
    'cleaningFee', 'petFee', 'taxCollected', 'nights',
    'guest', 'listing', 'status', 'rowType', 'platformCol',
  ];
  for (const field of fieldOrder) {
    const idx = findBestColumnIndex(normHeaders, FIELD_PATTERNS[field], used);
    mapping[field] = idx;
    if (idx >= 0) used.add(idx);
  }

  const required = ['checkIn', 'checkOut', 'accommodation'];
  const missingRequired = required.filter((f) => mapping[f] < 0);
  const confidence =
    missingRequired.length > 0
      ? 0.25
      : topScore >= 5
      ? 0.98
      : topScore >= 2
      ? 0.85
      : 0.72;

  return {
    platform,
    confidence,
    mapping,
    missingRequired,
    needsManualMapping: missingRequired.length > 0,
    scores,
  };
}

// ---------------------------------------------------------------------------
// 4. Normalize Bookings From CSV
// ---------------------------------------------------------------------------
function normalizePlatformValue(raw, fallback) {
  const s = String(raw || '').toLowerCase();
  if (s.includes('airbnb')) return 'airbnb';
  if (s.includes('vrbo') || s.includes('homeaway') || s.includes('expedia')) return 'vrbo';
  if (s.includes('booking')) return 'booking';
  if (s.includes('direct') || s.includes('manual') || s.includes('website')) return 'direct';
  return PLATFORMS.includes(fallback) ? fallback : 'direct';
}

export function normalizeBookingsFromCsv({
  text,
  filename = 'upload.csv',
  platformOverride = null,
  mappingOverride = null,
}) {
  const parsed = parseCsv(text);
  const detection = detectPlatformAndMapping(parsed.headers, filename);
  const mapping = mappingOverride ? { ...detection.mapping, ...mappingOverride } : detection.mapping;
  const platform = platformOverride && PLATFORMS.includes(platformOverride) ? platformOverride : detection.platform;

  const missingRequired = ['checkIn', 'checkOut', 'accommodation'].filter(
    (f) => typeof mapping[f] !== 'number' || mapping[f] < 0 || mapping[f] >= parsed.headers.length
  );

  const bookings = [];
  const ignoredRows = [];
  const parseWarnings = [];

  if (missingRequired.length > 0) {
    return {
      filename,
      headers: parsed.headers,
      previewRows: parsed.rows.slice(0, 4),
      delimiter: parsed.delimiter,
      detectedPlatform: detection.platform,
      platform,
      confidence: detection.confidence,
      mapping,
      missingRequired,
      needsManualMapping: true,
      bookings: [],
      ignoredRows: [],
      parseWarnings: [`Missing required columns (${missingRequired.join(', ')}) in ${filename} — map columns to continue.`],
    };
  }

  const cell = (row, field) => {
    const idx = mapping[field];
    return typeof idx === 'number' && idx >= 0 && idx < row.length ? row[idx].trim() : '';
  };

  parsed.rows.forEach((row, idx) => {
    const rowNum = idx + 2; // 1-based incl. header
    const rowType = cell(row, 'rowType');
    const rowTypeLower = rowType.toLowerCase();
    const status = cell(row, 'status');
    const statusLower = status.toLowerCase();

    // Ignore non-booking Airbnb Payout transfer rows so revenue is never double-counted
    if (rowTypeLower === 'payout' || rowTypeLower === 'payout transfer' || rowTypeLower === 'bank transfer') {
      ignoredRows.push({
        rowNum,
        sourceFile: filename,
        platform,
        reservationId: cell(row, 'reservationId') || `ROW-${rowNum}`,
        reason: 'Payout transfer summary row (ignored to avoid double-counting)',
        rawAmountCents: parseMoneyToCents(cell(row, 'accommodation')),
      });
      return;
    }

    const checkIn = parseDateYMD(cell(row, 'checkIn'));
    const checkOut = parseDateYMD(cell(row, 'checkOut'));
    const accommodationCents = parseMoneyToCents(cell(row, 'accommodation'));
    const cleaningFeeCents = parseMoneyToCents(cell(row, 'cleaningFee'));
    const petFeeCents = parseMoneyToCents(cell(row, 'petFee'));
    const taxCollectedCents = parseMoneyToCents(cell(row, 'taxCollected'));
    const grossCents = accommodationCents + cleaningFeeCents + petFeeCents;

    if (!checkIn || !checkOut) {
      if (grossCents === 0n) {
        ignoredRows.push({
          rowNum,
          sourceFile: filename,
          platform,
          reservationId: cell(row, 'reservationId') || `ROW-${rowNum}`,
          reason: 'Summary or blank date row ($0.00)',
          rawAmountCents: 0n,
        });
      } else {
        parseWarnings.push(`${filename} row ${rowNum}: Could not parse check-in/check-out dates — skipped.`);
      }
      return;
    }

    let totalNights = checkOut.dayNum - checkIn.dayNum;
    if (totalNights < 0) {
      parseWarnings.push(`${filename} row ${rowNum}: Check-out (${checkOut.iso}) precedes check-in (${checkIn.iso}) — skipped.`);
      return;
    }
    if (totalNights === 0) {
      const parsedNights = Number.parseInt(cell(row, 'nights'), 10);
      if (Number.isInteger(parsedNights) && parsedNights > 0) {
        totalNights = parsedNights;
      }
    }

    const rowPlatform = cell(row, 'platformCol')
      ? normalizePlatformValue(cell(row, 'platformCol'), platform)
      : platform;

    const isCancelledStatus =
      statusLower.includes('cancel') ||
      statusLower.includes('no_show') ||
      statusLower.includes('no-show') ||
      statusLower.includes('declined');

    if (isCancelledStatus && grossCents === 0n && taxCollectedCents === 0n) {
      ignoredRows.push({
        rowNum,
        sourceFile: filename,
        platform: rowPlatform,
        reservationId: cell(row, 'reservationId') || `ROW-${rowNum}`,
        reason: `Cancelled reservation ($0.00 retained, status: ${status})`,
        rawAmountCents: 0n,
      });
      return;
    }

    const isRefund =
      grossCents < 0n ||
      statusLower.includes('refund') ||
      rowTypeLower.includes('refund') ||
      rowTypeLower.includes('adjustment') ||
      rowTypeLower.includes('resolution');

    const reservationId = cell(row, 'reservationId') || `${rowPlatform.toUpperCase()}-${rowNum}`;
    const guest = cell(row, 'guest') || 'Guest';
    const listing = cell(row, 'listing') || '';

    bookings.push({
      uid: `${filename}#${rowNum}`,
      rowNum,
      sourceFile: filename,
      platform: rowPlatform,
      reservationId,
      guest,
      listing,
      checkIn,
      checkOut,
      totalNights,
      accommodationCents,
      cleaningFeeCents,
      petFeeCents,
      grossCents,
      taxCollectedCents,
      status: status || (isRefund ? 'Refund' : 'Confirmed'),
      rowType: rowType || (isRefund ? 'Adjustment' : 'Reservation'),
      isRefund,
      isRetainedCancellation: isCancelledStatus && grossCents > 0n,
    });
  });

  return {
    filename,
    headers: parsed.headers,
    previewRows: parsed.rows.slice(0, 4),
    delimiter: parsed.delimiter,
    detectedPlatform: detection.platform,
    platform,
    confidence: detection.confidence,
    mapping,
    missingRequired: [],
    needsManualMapping: false,
    bookings,
    ignoredRows,
    parseWarnings,
  };
}

// ---------------------------------------------------------------------------
// 5. BigInt Exact Night-by-Night Cross-Month Proration (Hamilton Method)
// ---------------------------------------------------------------------------
/**
 * Allocates an exact BigInt cent amount across integer weights so that:
 *   sum(returned) === amountCents  (ZERO rounding drift for positive & negative amounts)
 */
export function allocateCentsExact(amountCents, weights) {
  const amt = BigInt(amountCents);
  if (!weights || weights.length === 0) return [];
  if (weights.length === 1) return [amt];

  const totalWeight = weights.reduce((acc, w) => acc + BigInt(w), 0n);
  if (totalWeight <= 0n) {
    const out = weights.map(() => 0n);
    out[0] = amt;
    return out;
  }

  const sign = amt < 0n ? -1n : 1n;
  const absAmt = amt < 0n ? -amt : amt;

  const base = [];
  const remainders = [];
  let sumBase = 0n;

  for (let i = 0; i < weights.length; i++) {
    const num = absAmt * BigInt(weights[i]);
    const q = num / totalWeight;
    const r = num % totalWeight;
    base.push(q);
    remainders.push({ index: i, rem: r });
    sumBase += q;
  }

  let leftover = absAmt - sumBase;
  remainders.sort((a, b) => {
    if (b.rem > a.rem) return 1;
    if (b.rem < a.rem) return -1;
    return a.index - b.index; // deterministic chronological tie-break
  });

  for (let i = 0; i < remainders.length && leftover > 0n; i++) {
    base[remainders[i].index] += 1n;
    leftover -= 1n;
  }

  return base.map((v) => v * sign);
}

/**
 * Splits a single booking night-by-night across YYYY-MM calendar periods.
 * Checkout morning is NOT an occupied night (standard hospitality / TOT rule).
 */
export function prorateBookingByMonth(booking) {
  const nightsByMonth = new Map();
  if (booking.totalNights > 0) {
    for (let offset = 0; offset < booking.totalNights; offset++) {
      const nightDate = dateFromDayNum(booking.checkIn.dayNum + offset);
      nightsByMonth.set(nightDate.ym, (nightsByMonth.get(nightDate.ym) || 0) + 1);
    }
  } else {
    // 0-night standalone fee/adjustment -> attribute 100% to check-in month
    nightsByMonth.set(booking.checkIn.ym, 0);
  }

  const months = Array.from(nightsByMonth.keys()).sort();
  const weights = months.map((m) => (booking.totalNights > 0 ? nightsByMonth.get(m) : 1));

  const accSplits = allocateCentsExact(booking.accommodationCents, weights);
  const cleanSplits = allocateCentsExact(booking.cleaningFeeCents, weights);
  const petSplits = allocateCentsExact(booking.petFeeCents, weights);
  const taxSplits = allocateCentsExact(booking.taxCollectedCents, weights);

  const isCrossMonth = months.length > 1;

  return months.map((period, i) => {
    const accommodationCents = accSplits[i];
    const cleaningFeeCents = cleanSplits[i];
    const petFeeCents = petSplits[i];
    const grossCents = accommodationCents + cleaningFeeCents + petFeeCents;
    return {
      ...booking,
      period,
      quarter: monthToQuarter(period),
      periodNights: nightsByMonth.get(period),
      isCrossMonth,
      splitCount: months.length,
      origAccommodationCents: booking.accommodationCents,
      origCleaningFeeCents: booking.cleaningFeeCents,
      origPetFeeCents: booking.petFeeCents,
      origGrossCents: booking.grossCents,
      accommodationCents,
      cleaningFeeCents,
      petFeeCents,
      grossCents,
      taxCollectedCents: taxSplits[i],
    };
  });
}

// ---------------------------------------------------------------------------
// 6. Exact BigInt Percentage Tax Math
// ---------------------------------------------------------------------------
/**
 * Computes roundHalfUp(taxableCents * ratePercent / 100) in exact BigInt.
 * Supports up to 4 decimal places on ratePercent (e.g. "8.375", "10.5", "11.75").
 */
export function calculateTaxCents(taxableCents, taxRatePercent) {
  const base = BigInt(taxableCents);
  const cleaned = String(taxRatePercent ?? '0').trim().replace(/[^0-9.]/g, '');
  if (!cleaned) return 0n;

  const [wholePart = '0', fracPartRaw = ''] = cleaned.split('.');
  const fracPart = fracPartRaw.slice(0, 4).padEnd(4, '0');
  const scaledRate = BigInt(wholePart || '0') * 10000n + BigInt(fracPart);
  if (scaledRate === 0n || base === 0n) return 0n;

  const sign = base < 0n ? -1n : 1n;
  const absBase = base < 0n ? -base : base;
  const denom = 1000000n; // 100 (%) * 10000 (scale)
  const numer = absBase * scaledRate;
  const taxAbs = (numer + denom / 2n) / denom;
  return sign * taxAbs;
}

export function ratePercentToDecimal(taxRatePercent) {
  const num = Number.parseFloat(String(taxRatePercent ?? '0'));
  if (!Number.isFinite(num) || num < 0) return 0;
  return num / 100;
}

// ---------------------------------------------------------------------------
// 7. Full Multi-OTA Reconciliation Engine
// ---------------------------------------------------------------------------
export function isValidRate(value) {
  const rate = String(value ?? '').replace(',', '.').trim();
  return /^(?:[0-9]+(?:\.[0-9]{0,4})?|\.[0-9]{1,4})$/.test(rate) && Number(rate) <= 100;
}

export function sanitizeConfig(rawConfig = {}) {
  const fac = rawConfig.facilitators || {};
  const minNights = Number.parseInt(rawConfig.longTermMinNights, 10);
  const rawRateStr = String(rawConfig.taxRatePercent ?? DEFAULT_CONFIG.taxRatePercent).replace(',', '.');
  if (!isValidRate(rawRateStr)) throw new Error('Use a rate from 0 to 100 with up to four decimal places.');
  if (rawConfig.longTermExemptionEnabled !== false && rawConfig.longTermMinNights != null &&
      (!Number.isInteger(Number(rawConfig.longTermMinNights)) || Number(rawConfig.longTermMinNights) < 1 ||
        Number(rawConfig.longTermMinNights) > 365)) throw new Error('Use 1 to 365 whole nights.');
  const rateStr = rawRateStr.trim();

  return {
    jurisdictionName: String(rawConfig.jurisdictionName || DEFAULT_CONFIG.jurisdictionName).trim(),
    propertyName: String(rawConfig.propertyName || '').trim(),
    accountNumber: String(rawConfig.accountNumber || '').trim(),
    currency: CURRENCY_SYMBOLS[rawConfig.currency] ? rawConfig.currency : 'USD',
    taxRatePercent: rateStr,
    cleaningFeeTaxable: Boolean(rawConfig.cleaningFeeTaxable ?? true),
    petFeeTaxable: Boolean(rawConfig.petFeeTaxable ?? true),
    longTermExemptionEnabled: Boolean(rawConfig.longTermExemptionEnabled ?? true),
    longTermMinNights: Number.isInteger(minNights) && minNights >= 1 ? minNights : 30,
    facilitators: {
      airbnb: Boolean(fac.airbnb ?? true),
      vrbo: Boolean(fac.vrbo ?? false),
      booking: Boolean(fac.booking ?? false),
      direct: Boolean(fac.direct ?? false),
    },
  };
}

export function serializeConfigProfile(config) {
  const clean = sanitizeConfig(config);
  return JSON.stringify({ schema: 'bedtaxcsv-profile-v1', ...clean }, null, 2);
}

export function parseConfigProfile(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !isValidRate(parsed.taxRatePercent)) {
    throw new Error('Invalid JSON jurisdiction profile.');
  }
  return sanitizeConfig(parsed);
}

function periodMatchesFilter(slice, periodFilter) {
  if (!periodFilter || periodFilter === 'ALL') return true;
  if (periodFilter.includes('-Q')) return slice.quarter === periodFilter;
  return slice.period === periodFilter;
}

export function reconcileOccupancyTax(inputDatasets, rawConfig = DEFAULT_CONFIG, periodFilter = 'ALL') {
  const config = sanitizeConfig(rawConfig);

  // Accept either array of dataset results from normalizeBookingsFromCsv OR flat bookings array
  const allBookings = [];
  const ignoredRows = [];
  const warnings = [];

  for (const item of inputDatasets || []) {
    if (item && Array.isArray(item.bookings)) {
      allBookings.push(...item.bookings);
      if (Array.isArray(item.ignoredRows)) ignoredRows.push(...item.ignoredRows);
      if (Array.isArray(item.parseWarnings)) {
        item.parseWarnings.forEach((msg) => warnings.push({ severity: 'warn', code: 'PARSE', message: msg }));
      }
    } else if (item && item.checkIn && item.checkOut) {
      allBookings.push(item);
    }
  }

  // Link refunds to primary booking totalNights and detect duplicate uploads
  const stayNightsByKey = new Map();
  const duplicateFingerprint = new Map();
  let duplicateCount = 0;

  for (const b of allBookings) {
    const resKey = `${b.platform}::${b.reservationId}`;
    if (!b.isRefund && b.totalNights > 0) {
      stayNightsByKey.set(resKey, Math.max(stayNightsByKey.get(resKey) || 0, b.totalNights));
    }
    const fp = `${b.platform}|${b.reservationId}|${b.checkIn.iso}|${b.checkOut.iso}|${b.grossCents}|${b.rowType}`;
    duplicateFingerprint.set(fp, (duplicateFingerprint.get(fp) || 0) + 1);
    if (duplicateFingerprint.get(fp) === 2) {
      duplicateCount++;
    }
  }

  if (duplicateCount > 0) {
    warnings.push({
      severity: 'danger',
      code: 'DUPLICATE_ROWS',
      message: `Detected ${duplicateCount} exact duplicate reservation row(s) across uploaded files — verify you did not upload overlapping exports twice.`,
    });
  }

  // Prorate every booking night-by-night
  const allSlices = [];
  const crossMonthConflicts = [];

  for (const b of allBookings) {
    const resKey = `${b.platform}::${b.reservationId}`;
    const effectiveStayNights = b.isRefund && stayNightsByKey.has(resKey)
      ? stayNightsByKey.get(resKey)
      : b.totalNights;

    const slices = prorateBookingByMonth(b);

    // Annotate tax rules onto every slice
    const isLongTermExempt =
      config.longTermExemptionEnabled && effectiveStayNights >= config.longTermMinNights;
    const isFacilitator = Boolean(config.facilitators[b.platform]);

    const evaluatedSlices = slices.map((s) => {
      let longTermExemptCents = 0n;
      let nonTaxableFeesCents = 0n;
      let facilitatorDeductedCents = 0n;
      let netTaxableCents = 0n;

      if (isLongTermExempt) {
        // Entire stay (including fees) is exempt — avoid double-counting fee exclusions!
        longTermExemptCents = s.grossCents;
      } else {
        if (!config.cleaningFeeTaxable) nonTaxableFeesCents += s.cleaningFeeCents;
        if (!config.petFeeTaxable) nonTaxableFeesCents += s.petFeeCents;

        const shortTermTaxableBase = s.grossCents - nonTaxableFeesCents;
        if (isFacilitator) {
          facilitatorDeductedCents = shortTermTaxableBase;
        } else {
          netTaxableCents = shortTermTaxableBase;
        }
      }

      const exemptCents = longTermExemptCents + nonTaxableFeesCents;
      const estimatedTaxDueCents = calculateTaxCents(netTaxableCents, config.taxRatePercent);
      const facilitatorTaxEstCents = calculateTaxCents(facilitatorDeductedCents, config.taxRatePercent);

      const flags = [];
      if (s.isCrossMonth) flags.push('Cross-Month Split');
      if (isLongTermExempt) flags.push(`Long-Term Exempt (${effectiveStayNights}n >= ${config.longTermMinNights}n)`);
      if (isFacilitator && !isLongTermExempt) flags.push('Marketplace Facilitator');
      if (s.isRefund) flags.push('Partial Refund / Adj.');
      if (s.isRetainedCancellation) flags.push('Retained Cancel Fee');

      return {
        ...s,
        effectiveStayNights,
        isLongTermExempt,
        isFacilitator,
        longTermExemptCents,
        nonTaxableFeesCents,
        exemptCents,
        facilitatorDeductedCents,
        netTaxableCents,
        estimatedTaxDueCents,
        facilitatorTaxEstCents,
        flags,
      };
    });

    allSlices.push(...evaluatedSlices);

    if (evaluatedSlices.length > 1) {
      const splitGrossSum = evaluatedSlices.reduce((acc, s) => acc + s.grossCents, 0n);
      crossMonthConflicts.push({
        platform: b.platform,
        reservationId: b.reservationId,
        guest: b.guest,
        listing: b.listing,
        checkInIso: b.checkIn.iso,
        checkOutIso: b.checkOut.iso,
        totalNights: b.totalNights,
        effectiveStayNights,
        isLongTermExempt,
        origGrossCents: b.grossCents,
        splitGrossSumCents: splitGrossSum,
        exactMatch: splitGrossSum === b.grossCents,
        splits: evaluatedSlices.map((s) => ({
          period: s.period,
          periodNights: s.periodNights,
          accommodationCents: s.accommodationCents,
          cleaningFeeCents: s.cleaningFeeCents,
          petFeeCents: s.petFeeCents,
          grossCents: s.grossCents,
          netTaxableCents: s.netTaxableCents,
          estimatedTaxDueCents: s.estimatedTaxDueCents,
        })),
      });
    }
  }

  // Collect available filing periods
  const monthSet = new Set(allSlices.map((s) => s.period));
  const availableMonths = Array.from(monthSet).sort();
  const quarterSet = new Set(availableMonths.map(monthToQuarter));
  const availableQuarters = Array.from(quarterSet).sort();

  // Monthly rollups across all months
  const byMonth = availableMonths.map((ym) => {
    const ms = allSlices.filter((s) => s.period === ym);
    const grossCents = ms.reduce((a, s) => a + s.grossCents, 0n);
    const exemptCents = ms.reduce((a, s) => a + s.exemptCents, 0n);
    const facilitatorCents = ms.reduce((a, s) => a + s.facilitatorDeductedCents, 0n);
    const netTaxableCents = grossCents - exemptCents - facilitatorCents;
    const taxDueCents = calculateTaxCents(netTaxableCents, config.taxRatePercent);
    const nights = ms.reduce((a, s) => a + (s.isRefund ? 0 : s.periodNights), 0);
    return { period: ym, quarter: monthToQuarter(ym), nights, grossCents, exemptCents, facilitatorCents, netTaxableCents, taxDueCents };
  });

  // Filter slices to requested filing period
  const periodSlices = allSlices.filter((s) => periodMatchesFilter(s, periodFilter));
  periodSlices.sort((a, b) => a.period.localeCompare(b.period) || a.checkIn.iso.localeCompare(b.checkIn.iso) || a.reservationId.localeCompare(b.reservationId));

  const line1GrossCents = periodSlices.reduce((a, s) => a + s.grossCents, 0n);
  const longTermExemptCents = periodSlices.reduce((a, s) => a + s.longTermExemptCents, 0n);
  const nonTaxableFeesCents = periodSlices.reduce((a, s) => a + s.nonTaxableFeesCents, 0n);
  const line2ExemptCents = longTermExemptCents + nonTaxableFeesCents;
  const line3FacilitatorCents = periodSlices.reduce((a, s) => a + s.facilitatorDeductedCents, 0n);
  const line4NetTaxableCents = line1GrossCents - line2ExemptCents - line3FacilitatorCents;
  const taxDueCents = calculateTaxCents(line4NetTaxableCents, config.taxRatePercent);
  const facilitatorTaxRemittedEstCents = calculateTaxCents(line3FacilitatorCents, config.taxRatePercent);
  const csvTaxCollectedTotalCents = periodSlices.reduce((a, s) => a + s.taxCollectedCents, 0n);
  const totalPeriodNights = periodSlices.reduce((a, s) => a + (s.isRefund ? 0 : s.periodNights), 0);
  const isMandatoryZeroFiling = line4NetTaxableCents === 0n && line3FacilitatorCents > 0n;

  // Platform breakdown for selected period
  const platformSummaries = PLATFORMS.map((p) => {
    const ps = periodSlices.filter((s) => s.platform === p);
    const grossCents = ps.reduce((a, s) => a + s.grossCents, 0n);
    const exemptCents = ps.reduce((a, s) => a + s.exemptCents, 0n);
    const facilitatorCents = ps.reduce((a, s) => a + s.facilitatorDeductedCents, 0n);
    const netTaxableCents = grossCents - exemptCents - facilitatorCents;
    const pTaxDueCents = calculateTaxCents(netTaxableCents, config.taxRatePercent);
    const csvTaxCollectedCents = ps.reduce((a, s) => a + s.taxCollectedCents, 0n);
    const nights = ps.reduce((a, s) => a + (s.isRefund ? 0 : s.periodNights), 0);
    const bookingCount = ps.filter((s) => !s.isRefund).length;
    return {
      platform: p,
      label: PLATFORM_LABELS[p],
      isFacilitator: Boolean(config.facilitators[p]),
      bookingCount,
      nights,
      grossCents,
      exemptCents,
      facilitatorCents,
      netTaxableCents,
      taxDueCents: pTaxDueCents,
      csvTaxCollectedCents,
      taxDeltaCents: csvTaxCollectedCents - pTaxDueCents,
    };
  });

  // Actionable Audit & Double-Taxation Warnings
  const periodCrossCount = periodSlices.filter((s) => s.isCrossMonth).length;
  if (crossMonthConflicts.length > 0) {
    const stayWord = crossMonthConflicts.length === 1 ? 'stay' : 'stays';
    warnings.push({
      severity: 'info',
      code: 'CROSS_MONTH_DETECTED',
      message: `${crossMonthConflicts.length} cross-month ${stayWord} automatically split night-by-night (${periodCrossCount} overlapping this period) with zero penny drift.`,
    });
  }

  for (const ps of platformSummaries) {
    if (ps.bookingCount === 0 && ps.grossCents === 0n) continue;

    if (ps.isFacilitator && ps.facilitatorCents > 0n) {
      warnings.push({
        severity: 'info',
        code: 'PLATFORM_ASSUMPTION',
        message: `${ps.label} is selected for platform remittance. Line 3 excludes ${formatCents(ps.facilitatorCents, config.currency)}. Verify the amount, tax type and filing period against your statement and local requirements.`,
      });
    } else if (!ps.isFacilitator && ps.netTaxableCents > 0n) {
      const gap = ps.taxDueCents - ps.csvTaxCollectedCents;
      if (ps.csvTaxCollectedCents === 0n && ps.taxDueCents > 0n) {
        warnings.push({
          severity: 'warn',
          code: 'UNDER_COLLECTED',
          message: `${ps.label} is set to Host-Remitted, and CSV shows zero tax collected while the estimated amount is ${formatCents(ps.taxDueCents, config.currency)} — confirm whether you must remit out of payout.`,
        });
      } else if (gap > 5n || gap < -5n) {
        warnings.push({
          severity: 'warn',
          code: 'TAX_VARIANCE',
          message: `${ps.label} CSV collected tax (${formatCents(ps.csvTaxCollectedCents, config.currency)}) differs from the estimate (${formatCents(ps.taxDueCents, config.currency)}) by ${formatCents(gap < 0n ? -gap : gap, config.currency)}. Verify platform facilitator status or fee taxability.`,
        });
      }
    }
  }

  if (isMandatoryZeroFiling) {
    warnings.push({
      severity: 'info',
      code: 'MANDATORY_ZERO_FILING',
      message: `These settings give a zero taxable base after excluding ${formatCents(line3FacilitatorCents, config.currency)}. Confirm platform payments and ask your local authority whether a return is required.`,
    });
  }

  return {
    periodFilter,
    config,
    availableMonths,
    availableQuarters,
    byMonth,
    summary: {
      totalBookings: allBookings.length,
      periodSlicesCount: periodSlices.length,
      totalPeriodNights,
      line1GrossCents,
      longTermExemptCents,
      nonTaxableFeesCents,
      line2ExemptCents,
      line3FacilitatorCents,
      line4NetTaxableCents,
      taxDueCents,
      facilitatorTaxRemittedEstCents,
      csvTaxCollectedTotalCents,
      isMandatoryZeroFiling,
    },
    platformSummaries,
    crossMonthConflicts,
    ledgerSlices: periodSlices,
    allSlices,
    ignoredRows,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// 8. Zero-Dep Audit-Ready Municipal Filing Worksheet PDF Writer (PDF 1.4)
// ---------------------------------------------------------------------------
function pdfAscii(text) {
  return String(text ?? '')
    .replace(/—/g, '--')
    .replace(/–/g, '-')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/×/g, 'x')
    .replace(/€/g, 'EUR ')
    .replace(/£/g, 'GBP ')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function trunc(str, max) {
  const s = String(str ?? '');
  return s.length <= max ? s : `${s.slice(0, max - 2)}..`;
}

export function generateFilingPdf(report, configInput) {
  const config = sanitizeConfig(configInput || report.config);
  const s = report.summary;
  const fmt = (c) => formatCents(c, config.currency, { asciiOnly: true });
  const generatedIso = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  const periodLabel = report.periodFilter === 'ALL' ? 'ALL PERIODS COMBINED' : report.periodFilter;

  const pages = [];
  let cmds = [];
  let y = 750;

  const newPage = (continuationTitle = null) => {
    if (cmds.length > 0) pages.push(cmds);
    cmds = [];
    // Header bar
    cmds.push('0.07 0.14 0.25 rg 36 742 540 32 re f');
    cmds.push(`1 1 1 rg BT /F2 12 Tf 46 754 Td (BedTaxCSV -- Occupancy Tax Estimate${report.isSample ? ' -- SAMPLE' : ''}) Tj ET`);
    cmds.push(`0.82 0.89 0.98 rg BT /F1 9 Tf 410 755 Td (Period: ${pdfAscii(periodLabel)}) Tj ET`);
    y = 724;
    if (continuationTitle) {
      cmds.push(`0.07 0.14 0.25 rg BT /F2 10 Tf 36 ${y} Td (${pdfAscii(continuationTitle)}) Tj ET`);
      y -= 16;
    }
  };

  const ensureSpace = (needed, contTitle) => {
    if (y - needed < 56) newPage(contTitle);
  };

  const drawText = (x, yy, text, { font = 'F1', size = 9, color = '0.1 0.12 0.16' } = {}) => {
    cmds.push(`${color} rg BT /${font} ${size} Tf ${x} ${yy} Td (${pdfAscii(text)}) Tj ET`);
  };

  const drawRight = (rightX, yy, text, { font = 'F1', size = 9, color = '0.1 0.12 0.16' } = {}) => {
    // Approximate width for Helvetica/Courier to align neatly
    const factor = font === 'F3' ? 0.6 : 0.52;
    const estWidth = String(text).length * size * factor;
    drawText(Math.max(36, Math.round(rightX - estWidth)), yy, text, { font, size, color });
  };

  const drawLine = (x1, y1, x2, y2, width = 0.6, color = '0.82 0.85 0.90') => {
    cmds.push(`${color} RG ${width} w ${x1} ${y1} m ${x2} ${y2} l S`);
  };

  // --- PAGE 1 ---
  newPage();

  // Jurisdiction Metadata Box
  cmds.push('0.96 0.97 0.99 rg 36 664 540 66 re f');
  cmds.push('0.82 0.86 0.92 RG 0.8 w 36 664 540 66 re S');
  drawText(46, 714, `Jurisdiction: ${trunc(config.jurisdictionName, 54)}`, { font: 'F2', size: 10 });
  drawText(46, 698, `Property / Unit: ${trunc(config.propertyName || 'All Properties', 42)}`, { size: 9 });
  drawText(46, 682, `Permit / TOT Account #: ${trunc(config.accountNumber || 'N/A', 30)}`, { size: 9 });
  drawText(46, 669, `Generated Locally (Zero-Upload): ${generatedIso}`, { size: 8, color: '0.35 0.40 0.48' });

  drawText(340, 714, `Tax Rate: ${config.taxRatePercent}%`, { font: 'F2', size: 10 });
  drawText(340, 698, `Cleaning Fee Taxable: ${config.cleaningFeeTaxable ? 'YES' : 'NO'}   |   Pet Fee: ${config.petFeeTaxable ? 'YES' : 'NO'}`, { size: 8.5 });
  drawText(340, 682, `Long-Term Exempt: ${config.longTermExemptionEnabled ? `>= ${config.longTermMinNights} consecutive nights` : 'Disabled'}`, { size: 8.5 });
  const facList = PLATFORMS.filter((p) => config.facilitators[p]).map((p) => PLATFORM_LABELS[p]).join(', ') || 'None';
  drawText(340, 669, `Facilitators: ${trunc(facList, 34)}`, { size: 8.5 });

  y = 644;

  // 4-NUMBER MUNICIPAL FILING SUMMARY BOX
  drawText(36, y, '1. OCCUPANCY TAX ESTIMATE (SELECTED PERIOD)', { font: 'F2', size: 10.5, color: '0.07 0.14 0.25' });
  y -= 10;

  const boxHeight = s.isMandatoryZeroFiling ? 136 : 114;
  cmds.push(`0.99 0.995 1 rg 36 ${y - boxHeight} 540 ${boxHeight} re f`);
  cmds.push(`0.07 0.14 0.25 RG 1.2 w 36 ${y - boxHeight} 540 ${boxHeight} re S`);

  let rowY = y - 18;
  const summaryLines = [
    ['Line 1. Gross Rental Receipts (Period Prorated Accommodation + Fees)', fmt(s.line1GrossCents), false],
    [`Line 2. Less: Exempt Receipts (Long-Term: ${fmt(s.longTermExemptCents)} | Non-Taxable Fees: ${fmt(s.nonTaxableFeesCents)})`, `-${fmt(s.line2ExemptCents)}`, false],
    ['Line 3. Less receipts assumed to be covered by platforms', `-${fmt(s.line3FacilitatorCents)}`, false],
    ['Line 4. Taxable base (1 minus 2 minus 3)', fmt(s.line4NetTaxableCents), true],
  ];

  for (const [label, val, bold] of summaryLines) {
    drawText(48, rowY, label, { font: bold ? 'F2' : 'F1', size: 9 });
    drawRight(564, rowY, val, { font: 'F3', size: 9.5 });
    rowY -= 17;
    drawLine(46, rowY + 11, 566, rowY + 11, 0.4, '0.88 0.90 0.94');
  }

  // Highlighted Tax Due Row
  cmds.push(`0.91 0.95 1 rg 38 ${rowY - 8} 536 22 re f`);
  drawText(48, rowY - 1, `ESTIMATED TAX FOR THE PERIOD (${config.taxRatePercent}% x Line 4)`, {
    font: 'F2',
    size: 10,
    color: '0.05 0.22 0.48',
  });
  drawRight(564, rowY - 1, fmt(s.taxDueCents), { font: 'F3', size: 11, color: '0.05 0.22 0.48' });

  if (s.isMandatoryZeroFiling) {
    rowY -= 24;
    cmds.push(`0.92 0.98 0.94 rg 46 ${rowY - 4} 520 18 re f`);
    drawText(
      54,
      rowY + 2,
      `ZERO ESTIMATE. Confirm platform remittances and any local filing requirement.`,
      { font: 'F2', size: 8, color: '0.06 0.42 0.22' }
    );
  }

  y = y - boxHeight - 22;

  // 2. PLATFORM & FACILITATOR BREAKDOWN
  drawText(36, y, '2. PLATFORM & MARKETPLACE FACILITATOR BREAKDOWN', { font: 'F2', size: 10.5, color: '0.07 0.14 0.25' });
  y -= 14;
  cmds.push(`0.93 0.95 0.98 rg 36 ${y - 4} 540 16 re f`);
  drawText(42, y, 'Platform', { font: 'F2', size: 8.2 });
  drawText(118, y, 'Mode', { font: 'F2', size: 8.2 });
  drawRight(210, y, 'Nights', { font: 'F2', size: 8.2 });
  drawRight(285, y, 'Gross', { font: 'F2', size: 8.2 });
  drawRight(358, y, 'Exempt', { font: 'F2', size: 8.2 });
  drawRight(432, y, 'Facilitator', { font: 'F2', size: 8.2 });
  drawRight(502, y, 'Net Taxable', { font: 'F2', size: 8.2 });
  drawRight(570, y, 'Est. tax', { font: 'F2', size: 8.2 });
  y -= 16;

  for (const ps of report.platformSummaries) {
    if (ps.bookingCount === 0 && ps.grossCents === 0n) continue;
    drawText(42, y, ps.label, { font: 'F2', size: 8.5 });
    drawText(118, y, ps.isFacilitator ? 'Facilitator' : 'Host Remits', { size: 8 });
    drawRight(210, y, String(ps.nights), { font: 'F3', size: 8.5 });
    drawRight(285, y, fmt(ps.grossCents), { font: 'F3', size: 8.5 });
    drawRight(358, y, fmt(ps.exemptCents), { font: 'F3', size: 8.5 });
    drawRight(432, y, fmt(ps.facilitatorCents), { font: 'F3', size: 8.5 });
    drawRight(502, y, fmt(ps.netTaxableCents), { font: 'F3', size: 8.5 });
    drawRight(570, y, fmt(ps.taxDueCents), { font: 'F3', size: 8.5 });
    drawLine(36, y - 4, 576, y - 4, 0.35);
    y -= 15;
  }

  y -= 12;

  // 3. CROSS-MONTH NIGHT-BY-NIGHT PRORATION SCHEDULE
  ensureSpace(64, '3. CROSS-MONTH NIGHT-BY-NIGHT PRORATION SCHEDULE (CONT.)');
  drawText(36, y, '3. CROSS-MONTH NIGHT-BY-NIGHT PRORATION AUDIT SCHEDULE', { font: 'F2', size: 10.5, color: '0.07 0.14 0.25' });
  y -= 14;

  if (report.crossMonthConflicts.length === 0) {
    drawText(42, y, 'No cross-month reservations detected in uploaded datasets.', { size: 8.5, color: '0.4 0.45 0.52' });
    y -= 16;
  } else {
    cmds.push(`0.93 0.95 0.98 rg 36 ${y - 4} 540 16 re f`);
    drawText(42, y, 'Res. ID', { font: 'F2', size: 8 });
    drawText(112, y, 'Platform', { font: 'F2', size: 8 });
    drawText(170, y, 'Full Stay Dates', { font: 'F2', size: 8 });
    drawText(286, y, 'Night Split Allocation', { font: 'F2', size: 8 });
    drawRight(570, y, 'Orig. Gross (Check)', { font: 'F2', size: 8 });
    y -= 15;

    for (const c of report.crossMonthConflicts) {
      // Show each month in full. A combined, truncated line can hide the last dollar amount.
      for (let i = 0; i < c.splits.length; i++) {
        const sp = c.splits[i];
        const continued = y - 14 < 56;
        if (continued) newPage('3. CROSS-MONTH PRORATION SCHEDULE (CONT.)');
        if (i === 0 || continued) {
          drawText(42, y, trunc(c.reservationId, 13), { font: 'F3', size: 7.8 });
          drawText(112, y, PLATFORM_LABELS[c.platform], { size: 8 });
          drawText(170, y, `${c.checkInIso} to ${c.checkOutIso}`, { size: 7.8 });
          drawRight(570, y, `${fmt(c.origGrossCents)} ${c.exactMatch ? '[OK]' : '[ERR]'}`, { font: 'F3', size: 7.8 });
        }
        drawText(286, y, `${sp.period}  ${sp.periodNights}n  ${fmt(sp.grossCents)}`, { font: 'F3', size: 7.6 });
        if (i === c.splits.length - 1) drawLine(36, y - 4, 576, y - 4, 0.35);
        y -= 14;
      }
    }
  }

  y -= 14;

  // 4. PERIOD BOOKING LEDGER
  ensureSpace(64, '4. PERIOD LINE-ITEM LEDGER (CONT.)');
  drawText(36, y, `4. PERIOD LINE-ITEM LEDGER (${report.ledgerSlices.length} SLICES)`, { font: 'F2', size: 10.5, color: '0.07 0.14 0.25' });
  y -= 14;

  const drawLedgerHeader = () => {
    cmds.push(`0.93 0.95 0.98 rg 36 ${y - 4} 540 16 re f`);
    drawText(40, y, 'Period', { font: 'F2', size: 7.8 });
    drawText(84, y, 'Platform', { font: 'F2', size: 7.8 });
    drawText(138, y, 'Res. ID', { font: 'F2', size: 7.8 });
    drawText(206, y, 'Guest', { font: 'F2', size: 7.8 });
    drawRight(308, y, 'Nts', { font: 'F2', size: 7.8 });
    drawRight(372, y, 'Gross', { font: 'F2', size: 7.8 });
    drawRight(438, y, 'Exempt/Fac', { font: 'F2', size: 7.8 });
    drawRight(506, y, 'Net Tax.', { font: 'F2', size: 7.8 });
    drawRight(572, y, 'Est. tax', { font: 'F2', size: 7.8 });
    y -= 15;
  };

  drawLedgerHeader();

  for (const sl of report.ledgerSlices) {
    if (y < 64) {
      newPage('4. PERIOD LINE-ITEM LEDGER (CONT.)');
      drawLedgerHeader();
    }
    const ded = sl.exemptCents + sl.facilitatorDeductedCents;
    drawText(40, y, sl.period, { font: 'F3', size: 7.6 });
    drawText(84, y, trunc(PLATFORM_LABELS[sl.platform], 11), { size: 7.8 });
    drawText(138, y, trunc(sl.reservationId, 12), { font: 'F3', size: 7.5 });
    drawText(206, y, trunc(sl.guest, 16), { size: 7.8 });
    drawRight(308, y, `${sl.periodNights}/${sl.totalNights}`, { font: 'F3', size: 7.5 });
    drawRight(372, y, fmt(sl.grossCents), { font: 'F3', size: 7.6 });
    drawRight(438, y, fmt(ded), { font: 'F3', size: 7.6 });
    drawRight(506, y, fmt(sl.netTaxableCents), { font: 'F3', size: 7.6 });
    drawRight(572, y, fmt(sl.estimatedTaxDueCents), { font: 'F3', size: 7.6 });
    drawLine(36, y - 3.5, 576, y - 3.5, 0.3, '0.90 0.92 0.95');
    y -= 13;
  }

  if (cmds.length > 0) pages.push(cmds);

  // Add footer with page numbers & legal disclaimer to every page
  const totalPages = pages.length;
  pages.forEach((pageCmds, i) => {
    pageCmds.push('0.82 0.85 0.90 RG 0.6 w 36 42 m 576 42 l S');
    pageCmds.push(
      `0.42 0.46 0.54 rg BT /F1 7.8 Tf 36 28 Td (${pdfAscii(DISCLAIMER_TEXT)} | Generated offline by BedTaxCSV) Tj ET`
    );
    pageCmds.push(`0.42 0.46 0.54 rg BT /F1 7.8 Tf 525 28 Td (Page ${i + 1} of ${totalPages}) Tj ET`);
  });

  // Assemble PDF 1.4 objects
  // Obj 1: Catalog, Obj 2: Pages, Obj 3: F1 Helvetica, Obj 4: F2 Helvetica-Bold, Obj 5: F3 Courier
  // Page i: Obj (6 + 2*i) = Page, Obj (7 + 2*i) = Content stream
  const objects = [];
  const pageObjIds = pages.map((_, i) => 6 + i * 2);

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${totalPages} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>\nendobj\n');

  const encoder = new TextEncoder();
  pages.forEach((pageCmds, i) => {
    const pageId = 6 + i * 2;
    const contentId = 7 + i * 2;
    const stream = pageCmds.join('\n') + '\n';
    const streamBytesLen = encoder.encode(stream).length;
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamBytesLen} >>\nstream\n${stream}endstream\nendobj\n`
    );
  });

  const chunks = [];
  const headerBytes = encoder.encode('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  chunks.push(headerBytes);
  let offset = headerBytes.length;

  const xrefOffsets = [0]; // obj 0
  for (const objStr of objects) {
    xrefOffsets.push(offset);
    const bytes = encoder.encode(objStr);
    chunks.push(bytes);
    offset += bytes.length;
  }

  const xrefStart = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < xrefOffsets.length; i++) {
    xref += `${String(xrefOffsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  chunks.push(encoder.encode(xref));

  const totalLen = chunks.reduce((a, b) => a + b.length, 0);
  const pdf = new Uint8Array(totalLen);
  let pos = 0;
  for (const c of chunks) {
    pdf.set(c, pos);
    pos += c.length;
  }
  return pdf;
}

// ---------------------------------------------------------------------------
// 9. Zero-Dep Store-ZIP Builder + True OOXML .xlsx Workbook With Live Formulas
// ---------------------------------------------------------------------------
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC32_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

export function buildStoreZip(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  // Fixed DOS timestamp (2026-12-01 12:00:00) for clean deterministic archives
  const dosTime = (12 << 11) | (0 << 5) | 0;
  const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 1;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = entry.data instanceof Uint8Array ? entry.data : encoder.encode(String(entry.data));
    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true); // Local file header signature
    lv.setUint16(4, 20, true);         // Version needed (2.0)
    lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
    lv.setUint16(8, 0, true);          // Method 0 = STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true); // Central directory header signature
    cv.setUint16(4, 20, true);         // Version made by
    cv.setUint16(6, 20, true);         // Version needed
    cv.setUint16(8, 0x0800, true);     // UTF-8 flag
    cv.setUint16(10, 0, true);         // Method 0 = STORE
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    localParts.push(lfh, dataBytes);
    centralParts.push(cdh);
    offset += lfh.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((a, b) => a + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const all = [...localParts, ...centralParts, eocd];
  const total = all.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const part of all) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}

function xmlEscape(val) {
  return String(val ?? '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(n) {
  let s = '';
  let x = n;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}

function cellStr(ref, text, style = 0) {
  return `<c r="${ref}" t="inlineStr"${style ? ` s="${style}"` : ''}><is><t>${xmlEscape(text)}</t></is></c>`;
}

function cellNum(ref, numStr, style = 0) {
  return `<c r="${ref}"${style ? ` s="${style}"` : ''}><v>${xmlEscape(numStr)}</v></c>`;
}

function cellFormula(ref, formula, cachedValue, style = 0) {
  return `<c r="${ref}"${typeof cachedValue === "string" && !Number.isFinite(Number(cachedValue)) ? ' t="str"' : ''}${style ? ` s="${style}"` : ''}><f>${xmlEscape(formula)}</f><v>${xmlEscape(cachedValue)}</v></c>`;
}

function wrapWorksheet(rowsXml, colWidths = []) {
  const colsTag = colWidths.length
    ? `<cols>${colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>`
    : '';
  return (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    colsTag +
    `<sheetData>${rowsXml.join('')}</sheetData>` +
    '</worksheet>'
  );
}

export function generateFilingXlsx(report, configInput) {
  const config = sanitizeConfig(configInput || report.config);
  const s = report.summary;
  const rateDec = ratePercentToDecimal(config.taxRatePercent);
  const slices = report.ledgerSlices;
  const lastLedgerRow = Math.max(2, slices.length + 1);
  const hasSlices = slices.length > 0;

  // Styles:
  // 0: default
  // 1: bold title
  // 2: table header (navy fill, white bold text)
  // 3: currency (#,##0.00)
  // 4: currency bold total (light blue fill, top/bottom border)
  // 5: percent (0.00%)
  // 6: bold label / total row text
  // 7: integer bold total
  const stylesXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="2">' +
    '<numFmt numFmtId="164" formatCode="#,##0.00"/>' +
    '<numFmt numFmtId="165" formatCode="0.00##%"/>' +
    '</numFmts>' +
    '<fonts count="3">' +
    '<font><sz val="10"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="11"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
    '</fonts>' +
    '<fills count="4">' +
    '<fill><patternFill patternType="none"/></fill>' +
    '<fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF122640"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFE8F0FA"/></patternFill></fill>' +
    '</fills>' +
    '<borders count="2">' +
    '<border><left/><right/><top/><bottom/><diagonal/></border>' +
    '<border><left/><right/><top style="thin"><color rgb="FF122640"/></top><bottom style="double"><color rgb="FF122640"/></bottom><diagonal/></border>' +
    '</borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="8">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
    '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
    '<xf numFmtId="164" fontId="1" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
    '<xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '</cellXfs>' +
    '</styleSheet>';

  // --- SHEET 1: Filing Summary (driven by LIVE Excel formulas referencing Bookings Ledger!) ---
  const s1Rows = [];
  s1Rows.push(`<row r="1">${cellStr('A1', 'BedTaxCSV — Occupancy tax estimate' + (report.isSample ? ' (sample)' : ''), 1)}</row>`);
  s1Rows.push(`<row r="2">${cellStr('A2', DISCLAIMER_TEXT)}</row>`);
  s1Rows.push(`<row r="4">${cellStr('A4', 'Jurisdiction', 1)}${cellStr('B4', config.jurisdictionName)}${cellStr('C4', 'Period', 1)}${cellStr('D4', report.periodFilter)}</row>`);
  s1Rows.push(`<row r="5">${cellStr('A5', 'Property / Unit', 1)}${cellStr('B5', config.propertyName || 'All Properties')}${cellStr('C5', 'Tax rate', 1)}${cellNum('D5', String(rateDec), 5)}</row>`);
  s1Rows.push(`<row r="6">${cellStr('A6', 'Permit / Account #', 1)}${cellStr('B6', config.accountNumber || 'N/A')}${cellStr('C6', 'Currency', 1)}${cellStr('D6', config.currency)}</row>`);

  s1Rows.push(`<row r="8">${cellStr('A8', 'Line', 2)}${cellStr('B8', 'Description', 2)}${cellStr('C8', 'Amount', 2)}${cellStr('D8', 'Notes', 2)}</row>`);

  const fLine1 = hasSlices ? `SUM('Bookings Ledger'!M2:M${lastLedgerRow})` : '0';
  const fLine2 = hasSlices ? `SUM('Bookings Ledger'!N2:N${lastLedgerRow})` : '0';
  const fLine3 = hasSlices ? `SUM('Bookings Ledger'!O2:O${lastLedgerRow})` : '0';

  s1Rows.push(`<row r="9">${cellStr('A9', 'Line 1')}${cellStr('B9', 'Rental receipts including fees')}${cellFormula('C9', fLine1, centsToDecimalString(s.line1GrossCents), 3)}${cellStr('D9', `${s.totalPeriodNights} occupied nights`)}</row>`);
  s1Rows.push(`<row r="10">${cellStr('A10', 'Line 2')}${cellStr('B10', `Less exemptions (${config.longTermExemptionEnabled ? config.longTermMinNights + '+ nights and fees' : 'fees only'})`)}${cellFormula('C10', fLine2, centsToDecimalString(s.line2ExemptCents), 3)}${cellStr('D10', `LT: ${centsToDecimalString(s.longTermExemptCents)} | Fees: ${centsToDecimalString(s.nonTaxableFeesCents)}`)}</row>`);
  s1Rows.push(`<row r="11">${cellStr('A11', 'Line 3')}${cellStr('B11', 'Less selected platform receipts')}${cellFormula('C11', fLine3, centsToDecimalString(s.line3FacilitatorCents), 3)}${cellStr('D11', 'Check platform statements')}</row>`);
  s1Rows.push(`<row r="12">${cellStr('A12', 'Line 4', 6)}${cellStr('B12', 'Taxable base (1 minus 2 minus 3)', 6)}${cellFormula('C12', 'C9-C10-C11', centsToDecimalString(s.line4NetTaxableCents), 4)}${cellStr('D12', s.isMandatoryZeroFiling ? 'Check local filing rules' : 'Based on your settings', 6)}</row>`);
  s1Rows.push(`<row r="13">${cellStr('A13', 'ESTIMATE', 6)}${cellStr('B13', 'Period estimate (base × rate)', 6)}${cellFormula('C13', 'ROUND(C12*D5,2)', centsToDecimalString(s.taxDueCents), 4)}${cellStr('D13', 'Rounded once per period', 6)}</row>`);

  // Platform Breakdown Table on Sheet 1 with SUMIF + SUM formulas
  s1Rows.push(`<row r="16">${cellStr('A16', 'Platform', 2)}${cellStr('B16', 'Remittance Mode', 2)}${cellStr('C16', 'Period Nights', 2)}${cellStr('D16', 'Gross Receipts', 2)}${cellStr('E16', 'Exempt', 2)}${cellStr('F16', 'Facilitator Ded.', 2)}${cellStr('G16', 'Net Taxable', 2)}${cellStr('H16', 'Est. tax', 2)}</row>`);
  let pr = 17;
  for (const ps of report.platformSummaries) {
    const pName = ps.label;
    const fN = hasSlices ? `SUMIF('Bookings Ledger'!B2:B${lastLedgerRow},"${pName}",'Bookings Ledger'!I2:I${lastLedgerRow})` : '0';
    const fG = hasSlices ? `SUMIF('Bookings Ledger'!B2:B${lastLedgerRow},"${pName}",'Bookings Ledger'!M2:M${lastLedgerRow})` : '0';
    const fE = hasSlices ? `SUMIF('Bookings Ledger'!B2:B${lastLedgerRow},"${pName}",'Bookings Ledger'!N2:N${lastLedgerRow})` : '0';
    const fF = hasSlices ? `SUMIF('Bookings Ledger'!B2:B${lastLedgerRow},"${pName}",'Bookings Ledger'!O2:O${lastLedgerRow})` : '0';
    const fT = `D${pr}-E${pr}-F${pr}`;
    const fTax = `ROUND(G${pr}*$D$5,2)`;
    s1Rows.push(
      `<row r="${pr}">` +
        cellStr(`A${pr}`, pName) +
        cellStr(`B${pr}`, ps.isFacilitator ? 'Marketplace Facilitator' : 'Host Remits') +
        cellFormula(`C${pr}`, fN, String(ps.nights)) +
        cellFormula(`D${pr}`, fG, centsToDecimalString(ps.grossCents), 3) +
        cellFormula(`E${pr}`, fE, centsToDecimalString(ps.exemptCents), 3) +
        cellFormula(`F${pr}`, fF, centsToDecimalString(ps.facilitatorCents), 3) +
        cellFormula(`G${pr}`, fT, centsToDecimalString(ps.netTaxableCents), 3) +
        cellFormula(`H${pr}`, fTax, centsToDecimalString(ps.taxDueCents), 3) +
      '</row>'
    );
    pr++;
  }
  // Totals Row for Platform Table
  s1Rows.push(
    `<row r="${pr}">` +
      cellStr(`A${pr}`, 'TOTAL', 6) +
      cellStr(`B${pr}`, '', 6) +
      cellFormula(`C${pr}`, `SUM(C17:C${pr - 1})`, String(s.totalPeriodNights), 7) +
      cellFormula(`D${pr}`, `SUM(D17:D${pr - 1})`, centsToDecimalString(s.line1GrossCents), 4) +
      cellFormula(`E${pr}`, `SUM(E17:E${pr - 1})`, centsToDecimalString(s.line2ExemptCents), 4) +
      cellFormula(`F${pr}`, `SUM(F17:F${pr - 1})`, centsToDecimalString(s.line3FacilitatorCents), 4) +
      cellFormula(`G${pr}`, `SUM(G17:G${pr - 1})`, centsToDecimalString(s.line4NetTaxableCents), 4) +
      cellFormula(`H${pr}`, 'C13', centsToDecimalString(s.taxDueCents), 4) +
    '</row>'
  );

  // Round the combined base once. Adding individual estimates can introduce cent differences.
  s1Rows.push(`<row r="${pr + 2}">${cellStr(`A${pr + 2}`, 'The period estimate uses the total taxable base. Rounded platform and booking estimates may add up to a different amount.')}</row>`);
  const sheet1Xml = wrapWorksheet(s1Rows, [21, 48, 18, 32, 16, 19, 16, 16]);

  // --- SHEET 2: Bookings Ledger (every prorated slice + row formulas + SUM totals row) ---
  const ledgerHeaders = [
    'Period', 'Platform', 'Reservation ID', 'Guest', 'Property',
    'Stay Check-In', 'Stay Check-Out', 'Total Nights', 'Period Nights',
    'Prorated Accomm.', 'Prorated Cleaning', 'Prorated Pet Fee', 'Period Gross',
    'Exempt Amount', 'Facilitator Ded.', 'Net Taxable', 'Tax Rate',
    'Est. Tax Due', 'CSV Tax Collected', 'Audit Flags',
  ];
  const s2Rows = [];
  s2Rows.push(
    `<row r="1">${ledgerHeaders.map((h, i) => cellStr(`${colLetter(i + 1)}1`, h, 2)).join('')}</row>`
  );

  let r = 2;
  let sumAcc = 0n;
  let sumClean = 0n;
  let sumPet = 0n;
  for (const sl of slices) {
    sumAcc += sl.accommodationCents;
    sumClean += sl.cleaningFeeCents;
    sumPet += sl.petFeeCents;
    s2Rows.push(
      `<row r="${r}">` +
        cellStr(`A${r}`, sl.period) +
        cellStr(`B${r}`, PLATFORM_LABELS[sl.platform]) +
        cellStr(`C${r}`, sl.reservationId) +
        cellStr(`D${r}`, sl.guest) +
        cellStr(`E${r}`, sl.listing || config.propertyName) +
        cellStr(`F${r}`, sl.checkIn.iso) +
        cellStr(`G${r}`, sl.checkOut.iso) +
        cellNum(`H${r}`, String(sl.totalNights)) +
        cellNum(`I${r}`, String(sl.isRefund ? 0 : sl.periodNights)) +
        cellNum(`J${r}`, centsToDecimalString(sl.accommodationCents), 3) +
        cellNum(`K${r}`, centsToDecimalString(sl.cleaningFeeCents), 3) +
        cellNum(`L${r}`, centsToDecimalString(sl.petFeeCents), 3) +
        cellFormula(`M${r}`, `J${r}+K${r}+L${r}`, centsToDecimalString(sl.grossCents), 3) +
        cellNum(`N${r}`, centsToDecimalString(sl.exemptCents), 3) +
        cellNum(`O${r}`, centsToDecimalString(sl.facilitatorDeductedCents), 3) +
        cellFormula(`P${r}`, `M${r}-N${r}-O${r}`, centsToDecimalString(sl.netTaxableCents), 3) +
        cellFormula(`Q${r}`, "'Filing Summary'!$D$5", String(rateDec), 5) +
        cellFormula(`R${r}`, `ROUND(P${r}*Q${r},2)`, centsToDecimalString(sl.estimatedTaxDueCents), 3) +
        cellNum(`S${r}`, centsToDecimalString(sl.taxCollectedCents), 3) +
        cellStr(`T${r}`, sl.flags.join('; ')) +
      '</row>'
    );
    r++;
  }

  // Ledger Totals Row with live SUM(...) formulas
  const totRow = r;
  const rng = (col) => (hasSlices ? `SUM(${col}2:${col}${totRow - 1})` : '0');
  s2Rows.push(
    `<row r="${totRow}">` +
      cellStr(`A${totRow}`, 'TOTAL', 6) +
      cellStr(`B${totRow}`, `${slices.length} rows`, 6) +
      cellStr(`C${totRow}`, '', 6) + cellStr(`D${totRow}`, '', 6) + cellStr(`E${totRow}`, '', 6) +
      cellStr(`F${totRow}`, '', 6) + cellStr(`G${totRow}`, '', 6) + cellStr(`H${totRow}`, '', 6) +
      cellFormula(`I${totRow}`, rng('I'), String(s.totalPeriodNights), 7) +
      cellFormula(`J${totRow}`, rng('J'), centsToDecimalString(sumAcc), 4) +
      cellFormula(`K${totRow}`, rng('K'), centsToDecimalString(sumClean), 4) +
      cellFormula(`L${totRow}`, rng('L'), centsToDecimalString(sumPet), 4) +
      cellFormula(`M${totRow}`, rng('M'), centsToDecimalString(s.line1GrossCents), 4) +
      cellFormula(`N${totRow}`, rng('N'), centsToDecimalString(s.line2ExemptCents), 4) +
      cellFormula(`O${totRow}`, rng('O'), centsToDecimalString(s.line3FacilitatorCents), 4) +
      cellFormula(`P${totRow}`, rng('P'), centsToDecimalString(s.line4NetTaxableCents), 4) +
      cellStr(`Q${totRow}`, '', 6) +
      cellFormula(`R${totRow}`, "'Filing Summary'!C13" , centsToDecimalString(s.taxDueCents), 4) +
      cellFormula(`S${totRow}`, rng('S'), centsToDecimalString(s.csvTaxCollectedTotalCents), 4) +
      cellStr(`T${totRow}`, 'Estimate rounded once per period', 6) +
    '</row>'
  );

  const sheet2Xml = wrapWorksheet(s2Rows, [13, 16, 19, 22, 25, 16, 16, 16, 16, 22, 21, 21, 18, 19, 18, 16, 14, 15, 21, 48]);

  // --- SHEET 3: Cross-Month Splits (audit verification sheet) ---
  const cmHeaders = [
    'Reservation ID', 'Platform', 'Guest', 'Stay Check-In', 'Stay Check-Out',
    'Total Nights', 'Allocated Period', 'Period Nights', 'Prorated Period Gross',
    'Original Full Stay Gross', 'Split Proof Status',
  ];
  const s3Rows = [];
  s3Rows.push(
    `<row r="1">${cmHeaders.map((h, i) => cellStr(`${colLetter(i + 1)}1`, h, 2)).join('')}</row>`
  );

  let cmr = 2;
  let totalCmProrated = 0n;
  for (const c of report.crossMonthConflicts) {
    const startRow = cmr;
    const endRow = cmr + c.splits.length - 1;
    c.splits.forEach((sp, idx) => {
      totalCmProrated += sp.grossCents;
      s3Rows.push(
        `<row r="${cmr}">` +
          cellStr(`A${cmr}`, c.reservationId) +
          cellStr(`B${cmr}`, PLATFORM_LABELS[c.platform]) +
          cellStr(`C${cmr}`, c.guest) +
          cellStr(`D${cmr}`, c.checkInIso) +
          cellStr(`E${cmr}`, c.checkOutIso) +
          cellNum(`F${cmr}`, String(c.totalNights)) +
          cellStr(`G${cmr}`, sp.period) +
          cellNum(`H${cmr}`, String(sp.periodNights)) +
          cellNum(`I${cmr}`, centsToDecimalString(sp.grossCents), 3) +
          (idx === 0 ? cellNum(`J${cmr}`, centsToDecimalString(c.origGrossCents), 3) : cellStr(`J${cmr}`, '')) +
          (idx === 0
            ? cellFormula(`K${cmr}`, `IF(ROUND(SUM(I${startRow}:I${endRow})-J${cmr},2)=0,"EXACT MATCH","MISMATCH")`, c.exactMatch ? 'EXACT MATCH' : 'MISMATCH')
            : cellStr(`K${cmr}`, 'See first row')) +
        '</row>'
      );
      cmr++;
    });
  }
  const hasCm = cmr > 2;
  s3Rows.push(
    `<row r="${cmr}">` +
      cellStr(`A${cmr}`, 'TOTAL', 6) +
      cellStr(`B${cmr}`, `${report.crossMonthConflicts.length} cross-month stays`, 6) +
      cellStr(`C${cmr}`, '', 6) + cellStr(`D${cmr}`, '', 6) + cellStr(`E${cmr}`, '', 6) +
      cellStr(`F${cmr}`, '', 6) + cellStr(`G${cmr}`, '', 6) +
      cellFormula(`H${cmr}`, hasCm ? `SUM(H2:H${cmr - 1})` : '0', String(report.crossMonthConflicts.reduce((a, c) => a + c.totalNights, 0)), 7) +
      cellFormula(`I${cmr}`, hasCm ? `SUM(I2:I${cmr - 1})` : '0', centsToDecimalString(totalCmProrated), 4) +
      cellFormula(`J${cmr}`, hasCm ? `SUM(J2:J${cmr - 1})` : '0', centsToDecimalString(totalCmProrated), 4) +
      cellStr(`K${cmr}`, 'Check each group', 6) +
    '</row>'
  );

  const sheet3Xml = wrapWorksheet(s3Rows, [18, 16, 20, 17, 18, 16, 19, 16, 24, 26, 22]);

  const contentTypesXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '</Types>';

  const rootRelsXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '</Relationships>';

  const workbookXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheets>' +
    '<sheet name="Filing Summary" sheetId="1" r:id="rId1"/>' +
    '<sheet name="Bookings Ledger" sheetId="2" r:id="rId2"/>' +
    '<sheet name="Cross-Month Splits" sheetId="3" r:id="rId3"/>' +
    '</sheets>' +
    '</workbook>';

  const workbookRelsXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>' +
    '<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    '</Relationships>';

  return buildStoreZip([
    { name: '[Content_Types].xml', data: contentTypesXml },
    { name: '_rels/.rels', data: rootRelsXml },
    { name: 'xl/workbook.xml', data: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', data: workbookRelsXml },
    { name: 'xl/styles.xml', data: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', data: sheet1Xml },
    { name: 'xl/worksheets/sheet2.xml', data: sheet2Xml },
    { name: 'xl/worksheets/sheet3.xml', data: sheet3Xml },
  ]);
}

// ---------------------------------------------------------------------------
// 10. Offline WebCrypto Ed25519 License Key Verification
// ---------------------------------------------------------------------------
function base64UrlToUint8Array(b64url) {
  if (typeof b64url !== 'string' || !/^[A-Za-z0-9_-]+$/.test(b64url)) {
    throw new Error('Invalid base64url encoding');
  }
  const padLen = (4 - (b64url.length % 4)) % 4;
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  if (typeof atob === 'function') {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  // Node.js fallback if needed
  return new Uint8Array(Buffer.from(b64, 'base64'));
}

export async function verifyLicenseKey(rawKey, { publicKeyB64Url = BEDTAXCSV_PUBLIC_KEY_B64URL, nowIso = null } = {}) {
  const keyStr = String(rawKey || '').trim();
  if (!keyStr.startsWith('BTXPRO-')) {
    return { valid: false, reason: 'Key must start with "BTXPRO-".' };
  }
  const body = keyStr.slice('BTXPRO-'.length);
  const parts = body.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, reason: 'Malformed license key format.' };
  }
  const [payloadB64, sigB64] = parts;

  let pubBytes;
  let sigBytes;
  let payloadBytes;
  try {
    pubBytes = base64UrlToUint8Array(publicKeyB64Url);
    sigBytes = base64UrlToUint8Array(sigB64);
    payloadBytes = base64UrlToUint8Array(payloadB64);
  } catch {
    return { valid: false, reason: 'Invalid base64url characters in license key.' };
  }

  if (pubBytes.length !== 32 || sigBytes.length !== 64) {
    return { valid: false, reason: 'Invalid cryptographic key or signature length.' };
  }

  const subtle = globalThis.crypto && globalThis.crypto.subtle;
  if (!subtle) {
    return { valid: false, reason: 'WebCrypto Ed25519 is unavailable in this environment.' };
  }

  let verified = false;
  try {
    const pubKey = await subtle.importKey('raw', pubBytes, { name: 'Ed25519' }, false, ['verify']);
    const msgBytes = new TextEncoder().encode(payloadB64);
    verified = await subtle.verify('Ed25519', pubKey, sigBytes, msgBytes);
  } catch {
    return { valid: false, reason: 'Ed25519 signature verification failed.' };
  }

  if (!verified) {
    return { valid: false, reason: 'Invalid cryptographic signature — key rejected.' };
  }

  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(payloadBytes));
  } catch {
    return { valid: false, reason: 'Corrupted license payload.' };
  }

  // Public test credentials from early releases must not confer paid access.
  // Match only those exact, signed payloads, never names, prefixes or purchase dates.
  const retired = [
    '0f777de3359d2cbd79af247d4c23118ce3985f9f53f1908de68d0b099800d7dd',
  ];
  const fingerprint = new Uint8Array(await globalThis.crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode(payloadB64)
  ));
  if (retired.includes(Array.from(fingerprint, octet => octet.toString(16).padStart(2, '0')).join(''))) {
    return { valid: false, reason: 'This published test credential cannot activate a purchase. Please use your receipt.', payload: null };
  }

  if (!payload || payload.p !== 'PRO') {
    return { valid: false, reason: 'License does not grant PRO export rights.' };
  }

  const todayIso = nowIso || new Date().toISOString().slice(0, 10);
  if (payload.exp && typeof payload.exp === 'string' && payload.exp < todayIso) {
    return { valid: false, reason: `License expired on ${payload.exp}.`, payload };
  }

  return {
    valid: true,
    reason: 'Verified offline via Ed25519.',
    payload,
  };
}
