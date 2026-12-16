import {
  DEFAULT_CONFIG,
  JURISDICTION_PRESETS,
  PLATFORM_LABELS,
  formatCents,
  generateFilingPdf,
  generateFilingXlsx,
  monthToQuarter,
  normalizeBookingsFromCsv,
  parseConfigProfile,
  reconcileOccupancyTax,
  sanitizeConfig,
  isValidRate,
  serializeConfigProfile,
  verifyLicenseKey,
} from './core.js';
import { SAMPLE_CSVS } from './samples_bundle.js';

const STORAGE_CONFIG_KEY = 'bedtaxcsv_config_v1';
const STORAGE_LICENSE_KEY = 'bedtaxcsv_license_v1';
const STORAGE_THEME_KEY = 'bedtaxcsv_theme_v1';

// Official Gumroad Checkout URLs ($15 one-time pass & $9/mo recurring)
export const GUMROAD_PASS_URL = 'https://santorocapital.gumroad.com/l/bedtaxcsv-pass';
export const GUMROAD_MONTHLY_URL = 'https://santorocapital.gumroad.com/l/bedtaxcsv-monthly';

export const GUMROAD_CHECKOUT_URLS = {
  pass: GUMROAD_PASS_URL,
  monthly: GUMROAD_MONTHLY_URL,
};

const MAPPER_FIELD_DEFS = [
  { key: 'checkIn', label: 'Check-In Date *', required: true },
  { key: 'checkOut', label: 'Check-Out Date *', required: true },
  { key: 'accommodation', label: 'Accommodation / Rent *', required: true },
  { key: 'cleaningFee', label: 'Cleaning Fee' },
  { key: 'petFee', label: 'Pet / Extra Fee' },
  { key: 'taxCollected', label: 'Occupancy / City Tax' },
  { key: 'reservationId', label: 'Reservation / Conf. ID' },
  { key: 'guest', label: 'Guest Name' },
  { key: 'listing', label: 'Property / Listing' },
  { key: 'nights', label: 'Nights' },
  { key: 'status', label: 'Status' },
  { key: 'rowType', label: 'Transaction / Row Type' },
];

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const state = {
  files: [], // [{ id, filename, rawText, platformOverride, mappingOverride, parsed }]
  config: loadSavedConfig(),
  periodFilter: 'ALL',
  report: null,
  proLicense: null, // { valid: true, key, payload }
  mappingFileId: null,
};

let fileCounter = 1;
let toastTimer = null;

// ---------------------------------------------------------------------------
// DOM & Formatting Helpers
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatShortIsoDate(iso) {
  const parts = String(iso || '').split('-');
  if (parts.length !== 3) return iso || '';
  const m = Number.parseInt(parts[1], 10);
  const d = Number.parseInt(parts[2], 10);
  const mon = SHORT_MONTHS[m - 1] || parts[1];
  return `${mon} ${d}`;
}

function formatShortMonth(ym) {
  const parts = String(ym || '').split('-');
  if (parts.length !== 2) return ym || '';
  const m = Number.parseInt(parts[1], 10);
  const mon = SHORT_MONTHS[m - 1] || parts[1];
  return `${mon} '${parts[0].slice(-2)}`;
}

function formatMonthOnly(ym) {
  const parts = String(ym || '').split('-');
  if (parts.length !== 2) return ym || '';
  const m = Number.parseInt(parts[1], 10);
  return SHORT_MONTHS[m - 1] || parts[1];
}

function loadSavedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (raw) return sanitizeConfig(JSON.parse(raw));
  } catch {
    // ignore storage errors
  }
  return sanitizeConfig(DEFAULT_CONFIG);
}

function saveConfig() {
  try {
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(state.config));
  } catch {
    // ignore
  }
}

function downloadBlob(bytes, mimeType, filename) {
  const blob = new Blob([bytes], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

// ---------------------------------------------------------------------------
// Dialog Helpers (<dialog closedby="any"> + Safari backdrop click fallback)
// ---------------------------------------------------------------------------
function wireDialogBackdropFallback(dialogEl) {
  dialogEl.addEventListener('click', (event) => {
    if (event.target !== dialogEl) return;
    const rect = dialogEl.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) {
      dialogEl.close();
    }
  });
}

// ---------------------------------------------------------------------------
// Theme Switcher (Light-first Coastal Hospitality default)
// ---------------------------------------------------------------------------
function initTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch {
    // ignore
  }
  $('btn-theme-toggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const effective = cur || (prefersDark ? 'dark' : 'light');
    const next = effective === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {
      // ignore
    }
  });
}

// ---------------------------------------------------------------------------
// License State (Offline WebCrypto Ed25519 Verification)
// ---------------------------------------------------------------------------
async function restoreSavedLicense() {
  let savedKey = '';
  try {
    savedKey = localStorage.getItem(STORAGE_LICENSE_KEY) || '';
  } catch {
    return;
  }
  if (!savedKey) {
    renderLicenseStatus();
    return;
  }
  const res = await verifyLicenseKey(savedKey);
  if (res.valid) {
    state.proLicense = { valid: true, key: savedKey, payload: res.payload };
  } else {
    state.proLicense = null;
    try {
      localStorage.removeItem(STORAGE_LICENSE_KEY);
    } catch {
      // ignore
    }
  }
  renderLicenseStatus();
}

function renderLicenseStatus() {
  const pill = $('btn-pro-status');
  const label = $('pro-status-label');
  const proTags = document.querySelectorAll('[data-pro-tag]');
  const removeBtn = $('btn-remove-license');

  if (state.proLicense && state.proLicense.valid) {
    pill.classList.add('is-pro');
    const planLabel = state.proLicense.payload.label || 'Pro Unlocked';
    label.textContent = `${planLabel} ✓`;
    proTags.forEach((el) => { el.hidden = true; });
    removeBtn.hidden = false;
  } else {
    pill.classList.remove('is-pro');
    label.textContent = 'Free Plan · Upgrade $15';
    proTags.forEach((el) => { el.hidden = false; });
    removeBtn.hidden = true;
  }
}

function openProDialog(reasonMsg = '') {
  const feedback = $('license-feedback');
  feedback.className = 'license-feedback';
  feedback.textContent = reasonMsg;
  if (state.proLicense && state.proLicense.valid) {
    $('license-key-input').value = state.proLicense.key;
    feedback.className = 'license-feedback ok';
    feedback.textContent = `Active: ${state.proLicense.payload.label || 'Pro'} (ID: ${state.proLicense.payload.id || 'N/A'}, expires ${state.proLicense.payload.exp || 'never'}).`;
  }
  $('pro-dialog').showModal();
}

// ---------------------------------------------------------------------------
// Config Form Sync (20 Real US STR Municipality Presets Grouped by State)
// ---------------------------------------------------------------------------
function findMatchingPresetId(config) {
  for (const p of JURISDICTION_PRESETS) {
    const c = sanitizeConfig(p.config);
    if (
      c.jurisdictionName === config.jurisdictionName &&
      c.taxRatePercent === config.taxRatePercent &&
      c.cleaningFeeTaxable === config.cleaningFeeTaxable &&
      c.petFeeTaxable === config.petFeeTaxable &&
      c.longTermMinNights === config.longTermMinNights &&
      c.facilitators.airbnb === config.facilitators.airbnb &&
      c.facilitators.vrbo === config.facilitators.vrbo &&
      c.facilitators.booking === config.facilitators.booking &&
      c.facilitators.direct === config.facilitators.direct
    ) {
      return p.id;
    }
  }
  return 'custom';
}

function populatePresets() {
  const sel = $('preset-select');
  const groups = new Map();
  for (const p of JURISDICTION_PRESETS) {
    const grp = p.group || 'United States';
    if (!groups.has(grp)) groups.set(grp, []);
    groups.get(grp).push(p);
  }

  let html = '';
  for (const [groupName, presets] of groups.entries()) {
    const options = presets
      .map((p) => `<option value="${escapeHtml(p.id)}">Example · ${escapeHtml(p.label)}</option>`)
      .join('');
    html += `<optgroup label="${escapeHtml(groupName)} (${presets.length})">${options}</optgroup>`;
  }
  html += '<optgroup label="Custom"><option value="custom">Custom Configuration</option></optgroup>';
  sel.innerHTML = html;
  sel.value = findMatchingPresetId(state.config);
}

function writeConfigToForm() {
  const c = state.config;
  $('cfg-jurisdiction').value = c.jurisdictionName;
  $('cfg-property').value = c.propertyName;
  $('cfg-account').value = c.accountNumber;
  $('cfg-currency').value = c.currency;
  $('cfg-rate').value = c.taxRatePercent;
  $('cfg-cleaning-taxable').checked = c.cleaningFeeTaxable;
  $('cfg-pet-taxable').checked = c.petFeeTaxable;
  $('cfg-lt-enabled').checked = c.longTermExemptionEnabled;
  $('cfg-lt-nights').value = String(c.longTermMinNights);
  $('cfg-fac-airbnb').checked = c.facilitators.airbnb;
  $('cfg-fac-vrbo').checked = c.facilitators.vrbo;
  $('cfg-fac-booking').checked = c.facilitators.booking;
  $('cfg-fac-direct').checked = c.facilitators.direct;
}

function settingsReady() {
  const validRate = isValidRate($('cfg-rate').value);
  const nights = Number($('cfg-lt-nights').value);
  const validNights = !$('cfg-lt-enabled').checked || (Number.isInteger(nights) && nights >= 1 && nights <= 365);
  const valid = validRate && validNights;
  $('cfg-rate').setAttribute('aria-invalid', String(!validRate));
  $('cfg-lt-nights').setAttribute('aria-invalid', String(!validNights));
  const alert = $('settings-warning');
  alert.hidden = valid;
  alert.textContent = !validRate ? 'Enter a tax rate from 0 to 100 with up to four decimal places.' :
    (!validNights ? 'Use 1 to 365 whole nights for the exemption.' : '');
  $('btn-export-profile').disabled = !valid;
  $('results-section').hidden = !valid;
  if (!valid) state.report = null;
  return valid;
}

function readConfigFromForm() {
  if (!settingsReady()) return;
  state.config = sanitizeConfig({
    jurisdictionName: $('cfg-jurisdiction').value,
    propertyName: $('cfg-property').value,
    accountNumber: $('cfg-account').value,
    currency: $('cfg-currency').value,
    taxRatePercent: $('cfg-rate').value.replace(',', '.'),
    cleaningFeeTaxable: $('cfg-cleaning-taxable').checked,
    petFeeTaxable: $('cfg-pet-taxable').checked,
    longTermExemptionEnabled: $('cfg-lt-enabled').checked,
    longTermMinNights: $('cfg-lt-nights').value,
    facilitators: {
      airbnb: $('cfg-fac-airbnb').checked,
      vrbo: $('cfg-fac-vrbo').checked,
      booking: $('cfg-fac-booking').checked,
      direct: $('cfg-fac-direct').checked,
    },
  });
  saveConfig();
  recomputeAndRender();
}

// ---------------------------------------------------------------------------
// CSV File Ingestion & Column Mapper
// ---------------------------------------------------------------------------
function canLoadSample() {
  if (!state.files.some((f) => !f.sample)) return true;
  showToast('Clear your CSV files before loading sample data.');
  return false;
}

function addCsvText(filename, rawText, { openMapperIfNeeded = true, render = true, sample = false } = {}) {
  // Synthetic demo receipts must never enter a host's figures.
  if (!sample && state.files.some((f) => f.sample)) {
    state.files = state.files.filter((f) => !f.sample);
    state.periodFilter = 'ALL';
    document.body.classList.remove('demo-focus');
    showToast('Sample rows removed. Check your settings before using your figures.');
  }
  const parsed = normalizeBookingsFromCsv({ text: rawText, filename });
  const item = {
    id: `f${fileCounter++}`,
    filename,
    sample,
    rawText,
    platformOverride: null,
    mappingOverride: null,
    parsed,
  };
  // Replace existing file with same filename so repeated clicks on demo buttons don't duplicate
  const existingIdx = state.files.findIndex((f) => f.filename === filename);
  if (existingIdx >= 0) {
    state.files[existingIdx] = item;
  } else {
    state.files.push(item);
  }
  if (render) {
    recomputeAndRender({ autoSelectPeriod: true });
  }
  if (openMapperIfNeeded && parsed.needsManualMapping) {
    openMapperDialog(item.id);
  }
}

function loadFullDemo({ resetToDefaultPreset = false, scrollToResults = true, instantScroll = false, silent = false } = {}) {
  if (!canLoadSample()) return;
  if (resetToDefaultPreset) {
    state.config = sanitizeConfig(DEFAULT_CONFIG);
    writeConfigToForm();
    $('preset-select').value = 'monterey_ca';
  }
  state.periodFilter = '2026-12';
  addCsvText('airbnb_q4_2026.csv', SAMPLE_CSVS['airbnb_q4_2026.csv'], { openMapperIfNeeded: false, render: false, sample: true });
  addCsvText('vrbo_q4_2026.csv', SAMPLE_CSVS['vrbo_q4_2026.csv'], { openMapperIfNeeded: false, render: false, sample: true });
  addCsvText('booking_q4_2026.csv', SAMPLE_CSVS['booking_q4_2026.csv'], { openMapperIfNeeded: false, render: false, sample: true });
  recomputeAndRender({ autoSelectPeriod: true });

  if (!silent) {
    showToast('Loaded Airbnb + Vrbo + Booking.com Q4 2026 sample datasets (Dec 2026 active).');
  }

  if (scrollToResults) {
    const resultsEl = $('results-section');
    if (resultsEl) {
      const doScroll = () => {
        const topbar = document.querySelector('.topbar');
        const offset = (topbar ? topbar.getBoundingClientRect().height : 64) + 12;
        const y = Math.max(0, Math.round(resultsEl.getBoundingClientRect().top + window.scrollY - offset));
        window.scrollTo({ top: y, behavior: instantScroll ? 'instant' : 'smooth' });
      };
      if (instantScroll) {
        doScroll();
        requestAnimationFrame(doScroll);
      } else {
        requestAnimationFrame(doScroll);
      }
    }
  }
}

function openMapperDialog(fileId) {
  const fileObj = state.files.find((f) => f.id === fileId);
  if (!fileObj) return;
  state.mappingFileId = fileId;

  const p = fileObj.parsed;
  $('mapper-file-label').textContent = `File: ${fileObj.filename} (${p.headers.length} columns detected)`;
  $('map-platform').value = fileObj.platformOverride || p.platform;

  const optionsHtml =
    '<option value="-1">— Not Mapped —</option>' +
    p.headers.map((h, i) => `<option value="${i}">${escapeHtml(h)} (Col ${i + 1})</option>`).join('');

  $('mapper-fields-grid').innerHTML = MAPPER_FIELD_DEFS.map((def) => `
      <label class="field">
        <span>${escapeHtml(def.label)}</span>
        <select data-map-field="${def.key}" ${def.required ? 'required' : ''}>
          ${optionsHtml}
        </select>
      </label>
    `).join('');

  MAPPER_FIELD_DEFS.forEach((def) => {
    const sel = $('mapper-fields-grid').querySelector(`select[data-map-field="${def.key}"]`);
    if (sel) sel.value = String(p.mapping[def.key] ?? -1);
  });

  // Preview table
  const thead = `<thead><tr>${p.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${p.previewRows
    .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody>`;
  $('mapper-preview-table').innerHTML = thead + tbody;

  $('mapper-dialog').showModal();
}

// ---------------------------------------------------------------------------
// Reconciliation & UI Rendering
// ---------------------------------------------------------------------------
function renderFileList() {
  const list = $('file-list');
  const clearBtn = $('btn-clear-files');
  const autoSummary = $('step1-autosummary');
  if (state.files.length === 0) {
    clearBtn.hidden = true;
    if (autoSummary) autoSummary.hidden = false;
    list.innerHTML =
      '<p class="empty-hint">No CSV files loaded yet. Drop your exports above or click <strong>Try 3 sample CSVs</strong> to inspect a live reconciliation.</p>';
    return;
  }
  clearBtn.hidden = false;
  if (autoSummary) autoSummary.hidden = true;
  list.innerHTML = state.files
    .map((f) => {
      const p = f.parsed;
      const plat = p.platform;
      const badgeCls = `plat-badge plat-${plat}`;
      const bookingWord = p.bookings.length === 1 ? 'active booking' : 'active bookings';
      const statusText = p.needsManualMapping
        ? 'Needs column mapping'
        : `${p.bookings.length} ${bookingWord} · ${p.ignoredRows.length} excluded`;
      return `
        <div class="file-item ${p.needsManualMapping ? 'needs-map' : ''}">
          <div class="file-meta">
            <div class="file-name">${f.sample ? "Sample · " : ""}${escapeHtml(f.filename)}</div>
            <div class="file-sub">
              <span class="${badgeCls}">${escapeHtml(PLATFORM_LABELS[plat])}</span>
              <span>${escapeHtml(statusText)}</span>
            </div>
          </div>
          <div class="file-actions">
            <button type="button" class="btn btn-subtle btn-sm" data-action="map" data-file-id="${f.id}">Map Columns</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="remove" data-file-id="${f.id}" aria-label="Remove ${escapeHtml(f.filename)}">Remove</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function recomputeAndRender({ autoSelectPeriod = false } = {}) {
  if (!settingsReady()) {
    renderFileList();
    return;
  }
  const datasets = state.files.map((f) => f.parsed);
  const probe = reconcileOccupancyTax(datasets, state.config, 'ALL');

  // Ensure selected period exists, or auto-focus Dec 2026 when demo loaded
  const validPeriods = new Set(['ALL', ...probe.availableQuarters, ...probe.availableMonths]);
  if (autoSelectPeriod && state.periodFilter === 'ALL' && probe.availableMonths.includes('2026-12')) {
    state.periodFilter = '2026-12';
  } else if (!validPeriods.has(state.periodFilter)) {
    state.periodFilter = 'ALL';
  }

  state.report = reconcileOccupancyTax(datasets, state.config, state.periodFilter);
  state.report.isSample = state.files.some((f) => f.sample);
  renderFileList();
  renderPeriodPills(state.report);
  renderWarnings(state.report);
  renderFilingSummary(state.report);
  renderCrossMonthTimeline(state.report);
  renderTables(state.report);
}

function renderPeriodPills(report) {
  const box = $('period-pills');
  const options = [
    { id: 'ALL', label: 'All Periods' },
    ...report.availableQuarters.map((q) => ({ id: q, label: q })),
    ...report.availableMonths.map((m) => ({ id: m, label: m })),
  ];
  box.innerHTML = options
    .map(
      (opt) =>
        `<button type="button" class="period-pill ${report.periodFilter === opt.id ? 'active' : ''}" data-period="${escapeHtml(opt.id)}">${escapeHtml(opt.label)}</button>`
    )
    .join('');

  const metaEl = $('results-context-meta');
  if (metaEl) {
    if (state.files.length > 0) {
      const csvWord = state.files.length === 1 ? '1 CSV' : `${state.files.length} CSVs`;
      const shortJuris = report.config.jurisdictionName.split('(')[0].trim();
      metaEl.hidden = false;
      metaEl.innerHTML = `${escapeHtml(csvWord)} · ${escapeHtml(shortJuris)} ${escapeHtml(report.config.taxRatePercent)}% · <a href="#workspace-setup" class="meta-edit-link">Edit Rules</a>`;
    } else {
      metaEl.hidden = true;
      metaEl.textContent = '';
    }
  }
}

function renderWarnings(report) {
  const box = $('warnings-container');
  if (report.warnings.length === 0) {
    box.innerHTML = '';
    box.className = 'warnings-stack';
    return;
  }
  const labels = { ok: 'Check:', warn: 'Attention:', danger: 'Warning:', info: 'Review:' };
  const icons = { ok: '✓', warn: '!', danger: '⚠', info: 'i' };
  const colsClass = report.warnings.length >= 2 ? 'warnings-stack warnings-grid' : 'warnings-stack';
  box.className = colsClass;
  box.innerHTML = report.warnings
    .map(
      (w) =>
        `<div class="alert alert-${escapeHtml(w.severity)}"><span class="alert-icon" aria-hidden="true">${icons[w.severity] || 'i'}</span><div class="alert-body"><strong>${labels[w.severity] || 'Note:'}</strong> ${escapeHtml(w.message)}</div></div>`
    )
    .join('');
}

function renderFilingSummary(report) {
  const s = report.summary;
  const cur = report.config.currency;
  const fmt = (c) => formatCents(c, cur);
  const hasData = report.allSlices.length > 0;

  const periodTxt = report.periodFilter === 'ALL' ? 'All Loaded Periods' : `Period ${report.periodFilter}`;
  $('filing-heading').textContent = `Tax estimate · ${periodTxt}`;
  const nightsLabel = s.totalPeriodNights === 1 ? '1 occupied night' : `${s.totalPeriodNights} occupied nights`;
  const staysLabel = s.periodSlicesCount === 1 ? '1 row' : `${s.periodSlicesCount} rows`;
  $('filing-sub').textContent = `${report.config.jurisdictionName} · ${report.config.propertyName || 'All Units'} · ${nightsLabel} across ${staysLabel}`;

  const auditPill = $('audit-balanced-pill');
  if (auditPill) {
    auditPill.hidden = !hasData;
    auditPill.textContent = state.files.some((f) => f.sample) ? 'Sample data' : 'Estimate only';
  }

  const kpiStrip = $('kpi-strip');
  if (kpiStrip) {
    kpiStrip.hidden = !hasData;
    if (hasData) {
      const remittingPlatforms = report.platformSummaries.filter((p) => p.isFacilitator && p.facilitatorCents > 0n);
      const remittedByLabel = remittingPlatforms.length === 1
        ? `assigned to ${remittingPlatforms[0].label}`
        : 'assigned to platform';
      $('kpi-taxdue').textContent = fmt(s.taxDueCents);
      $('kpi-rate-sub').textContent = `${report.config.taxRatePercent}% × ${fmt(s.line4NetTaxableCents)}`;
      $('kpi-saved').textContent = fmt(s.facilitatorTaxRemittedEstCents);
      $('kpi-saved-sub').textContent = `${fmt(s.line3FacilitatorCents)} ${remittedByLabel}`;
      $('kpi-exempt').textContent = fmt(s.line2ExemptCents);
      $('kpi-exempt-sub').textContent = report.config.longTermExemptionEnabled ? `${report.config.longTermMinNights}+ night & fee exclusions` : 'Fee exclusions only';
    }
  }

  $('meta-line1').textContent = `(${s.totalPeriodNights} prorated nights)`;
  $('val-line1').textContent = fmt(s.line1GrossCents);

  $('meta-line2').textContent = `(${report.config.longTermMinNights}+ night stays: ${fmt(s.longTermExemptCents)} · Non-Taxable Fees: ${fmt(s.nonTaxableFeesCents)})`;
  $('val-line2').textContent = `-${fmt(s.line2ExemptCents)}`;

  $('meta-line3').textContent = `(Estimated platform share of tax ${fmt(s.facilitatorTaxRemittedEstCents)})`;
  $('val-line3').textContent = `-${fmt(s.line3FacilitatorCents)}`;

  $('val-line4').textContent = fmt(s.line4NetTaxableCents);

  $('meta-taxdue').textContent = `(${report.config.taxRatePercent}% × Line 4)`;
  $('val-taxdue').textContent = fmt(s.taxDueCents);

  $('zero-filing-banner').hidden = !s.isMandatoryZeroFiling;

  const exportActions = document.querySelector('.export-actions');
  if (exportActions) {
    exportActions.classList.toggle('is-empty', !hasData);
  }
}

function isSplitInActivePeriod(period, periodFilter, idx) {
  if (!periodFilter || periodFilter === 'ALL') {
    return idx === 0;
  }
  if (periodFilter.includes('-Q')) {
    return monthToQuarter(period) === periodFilter;
  }
  return period === periodFilter;
}

function renderCrossMonthTimeline(report) {
  const container = $('cross-month-timeline');
  const countBadge = $('timeline-count');
  if (!container) return;

  const conflicts = report.crossMonthConflicts || [];
  if (countBadge) countBadge.textContent = String(conflicts.length);

  if (conflicts.length === 0) {
    container.innerHTML = `
      <div class="timeline-empty">
        <div class="timeline-empty-preview" aria-hidden="true">
          <div class="preview-bar-row">
            <span class="preview-bar-label">Dec 28 → Jan 4 (7 nights)</span>
            <span class="preview-bar-amt mono">$2,275.00</span>
          </div>
          <div class="split-bar-track">
            <div class="split-bar-seg seg-active" style="width: 57.1%">4n Dec</div>
            <div class="split-bar-seg seg-adjacent" style="width: 42.9%">3n Jan</div>
          </div>
        </div>
        <p class="muted">Drop reservation CSVs to visualize cross-month night splits, dollar allocations, and 30+ night exemptions automatically.</p>
        <button type="button" id="btn-timeline-demo" data-trigger-demo="1" class="btn btn-outline btn-sm">Preview Q4 Multi-Platform Splits</button>
      </div>
    `;
    return;
  }

  const cur = report.config.currency;
  const fmt = (c) => formatCents(c, cur);

  // Prioritize stays crossing into the active filing period, placing year-end NYE splits prominently at top
  const sorted = [...conflicts].sort((a, b) => {
    const aHasActive = a.splits.some((sp, idx) => isSplitInActivePeriod(sp.period, report.periodFilter, idx));
    const bHasActive = b.splits.some((sp, idx) => isSplitInActivePeriod(sp.period, report.periodFilter, idx));
    if (aHasActive !== bHasActive) return aHasActive ? -1 : 1;
    return b.checkInIso.localeCompare(a.checkInIso);
  });

  container.innerHTML = sorted
    .map((c) => {
      const totalN = Math.max(1, c.totalNights);
      const barSegmentsHtml = c.splits
        .map((sp, idx) => {
          const pct = Math.max(14, (sp.periodNights / totalN) * 100);
          const active = isSplitInActivePeriod(sp.period, report.periodFilter, idx);
          const segCls = active ? 'seg-active' : 'seg-adjacent';
          const shortMon = formatMonthOnly(sp.period);
          const title = `${sp.period}: ${sp.periodNights} night(s) — ${fmt(sp.grossCents)}`;
          return `<div class="split-bar-seg ${segCls}" style="flex: ${pct.toFixed(2)} 1 0%" title="${escapeHtml(title)}">${sp.periodNights}n ${escapeHtml(shortMon)}</div>`;
        })
        .join('');

      const pillsHtml = c.splits
        .map((sp, idx) => {
          const active = isSplitInActivePeriod(sp.period, report.periodFilter, idx);
          const pillCls = active ? 'timeline-pill pill-active' : 'timeline-pill pill-adjacent';
          return `
            <button type="button" class="${pillCls}" data-jump-period="${escapeHtml(sp.period)}" title="Filter worksheet to ${escapeHtml(sp.period)}">
              <span class="pill-month">${escapeHtml(formatShortMonth(sp.period))}</span>
              <span class="pill-nights">${sp.periodNights}n</span>
              <span class="pill-amt mono">${escapeHtml(fmt(sp.grossCents))}</span>
            </button>
          `;
        })
        .join('');

      const statusChip = c.isLongTermExempt
        ? `<span class="flag-chip ok">${c.totalNights}n Exempt</span>`
        : `<span class="flag-chip info">${c.totalNights}n Split ✓</span>`;

      return `
        <div class="timeline-item">
          <div class="timeline-item-head">
            <div class="timeline-item-id">
              <span class="plat-badge plat-${escapeHtml(c.platform)}">${escapeHtml(PLATFORM_LABELS[c.platform])}</span>
              <strong class="timeline-dates">${escapeHtml(formatShortIsoDate(c.checkInIso))} &rarr; ${escapeHtml(formatShortIsoDate(c.checkOutIso))}</strong>
              <span class="timeline-res mono">${escapeHtml(c.reservationId)}</span>
            </div>
            <div class="timeline-item-meta">
              ${statusChip}
              <span class="timeline-total mono">${escapeHtml(fmt(c.origGrossCents))}</span>
            </div>
          </div>
          <div class="split-bar-track" role="img" aria-label="Night split for ${escapeHtml(c.reservationId)}: ${c.splits.map((sp) => `${sp.periodNights} nights in ${sp.period} (${fmt(sp.grossCents)})`).join(', ')}">
            ${barSegmentsHtml}
          </div>
          <div class="timeline-pills-row">
            ${pillsHtml}
          </div>
        </div>
      `;
    })
    .join('');
}

function renderTables(report) {
  const cur = report.config.currency;
  const fmt = (c) => formatCents(c, cur);

  $('badge-cross').textContent = String(report.crossMonthConflicts.length);
  $('badge-ledger').textContent = String(report.ledgerSlices.length);
  $('badge-ignored').textContent = String(report.ignoredRows.length);

  // 1. Cross-Month Conflicts Table
  const cmBody = $('tbody-cross-month');
  if (report.crossMonthConflicts.length === 0) {
    cmBody.innerHTML = '<tr><td colspan="7" class="muted">No cross-month reservations detected yet. Try 3 sample CSVs or drop your CSVs above.</td></tr>';
  } else {
    cmBody.innerHTML = report.crossMonthConflicts
      .map((c) => {
        const splitsHtml = c.splits
          .map(
            (sp) =>
              `<div><strong>${escapeHtml(sp.period)}</strong>: ${sp.periodNights}n &rarr; ${escapeHtml(fmt(sp.grossCents))} (Accomm ${escapeHtml(fmt(sp.accommodationCents))})</div>`
          )
          .join('');
        return `
          <tr>
            <td class="mono">${escapeHtml(c.reservationId)}</td>
            <td><span class="plat-badge plat-${c.platform}">${escapeHtml(PLATFORM_LABELS[c.platform])}</span></td>
            <td class="mono">${escapeHtml(c.checkInIso)} &rarr; ${escapeHtml(c.checkOutIso)}</td>
            <td>${c.totalNights}n ${c.isLongTermExempt ? '<span class="flag-chip ok">LT Exempt</span>' : ''}</td>
            <td><div class="split-list">${splitsHtml}</div></td>
            <td class="num">${escapeHtml(fmt(c.origGrossCents))}</td>
            <td><span class="flag-chip ${c.exactMatch ? 'ok' : 'warn'}">${c.exactMatch ? 'Exact Cent Match ✓' : 'Check'}</span></td>
          </tr>
        `;
      })
      .join('');
  }

  // 2. Platform Breakdown Table
  const pBody = $('tbody-platforms');
  pBody.innerHTML = report.platformSummaries
    .map(
      (ps) => `
      <tr>
        <td><span class="plat-badge plat-${ps.platform}">${escapeHtml(ps.label)}</span></td>
        <td>${ps.isFacilitator ? '<span class="flag-chip ok">Marketplace Facilitator</span>' : '<span class="flag-chip warn">Host Remits</span>'}</td>
        <td class="num">${ps.nights}</td>
        <td class="num">${escapeHtml(fmt(ps.grossCents))}</td>
        <td class="num">${escapeHtml(fmt(ps.exemptCents))}</td>
        <td class="num">${escapeHtml(fmt(ps.facilitatorCents))}</td>
        <td class="num"><strong>${escapeHtml(fmt(ps.netTaxableCents))}</strong></td>
        <td class="num"><strong>${escapeHtml(fmt(ps.taxDueCents))}</strong></td>
        <td class="num">${escapeHtml(fmt(ps.csvTaxCollectedCents))}</td>
      </tr>
    `
    )
    .join('');

  // 3. Period Line-Item Ledger Table
  const lBody = $('tbody-ledger');
  if (report.ledgerSlices.length === 0) {
    lBody.innerHTML = '<tr><td colspan="12" class="muted">No stays in this period yet.</td></tr>';
  } else {
    lBody.innerHTML = report.ledgerSlices
      .map((sl) => {
        const flagsHtml = sl.flags
          .map((fl) => {
            const cls = fl.includes('Exempt') || fl.includes('Facilitator') ? 'ok' : fl.includes('Refund') ? 'warn' : 'info';
            return `<span class="flag-chip ${cls}">${escapeHtml(fl)}</span>`;
          })
          .join('');
        return `
          <tr>
            <td class="mono">${escapeHtml(sl.period)}</td>
            <td><span class="plat-badge plat-${sl.platform}">${escapeHtml(PLATFORM_LABELS[sl.platform])}</span></td>
            <td class="mono">${escapeHtml(sl.reservationId)}</td>
            <td>${escapeHtml(sl.guest)}</td>
            <td class="mono">${escapeHtml(sl.checkIn.iso)} &rarr; ${escapeHtml(sl.checkOut.iso)}</td>
            <td class="num">${sl.isRefund ? 'Adj' : `${sl.periodNights}/${sl.totalNights}`}</td>
            <td class="num">${escapeHtml(fmt(sl.grossCents))}</td>
            <td class="num">${escapeHtml(fmt(sl.exemptCents))}</td>
            <td class="num">${escapeHtml(fmt(sl.facilitatorDeductedCents))}</td>
            <td class="num">${escapeHtml(fmt(sl.netTaxableCents))}</td>
            <td class="num">${escapeHtml(fmt(sl.estimatedTaxDueCents))}</td>
            <td>${flagsHtml || '<span class="muted">—</span>'}</td>
          </tr>
        `;
      })
      .join('');
  }

  // 4. Excluded / Payout Audit Trail
  const iBody = $('tbody-ignored');
  if (report.ignoredRows.length === 0) {
    iBody.innerHTML = '<tr><td colspan="5" class="muted">No excluded payout or cancelled rows.</td></tr>';
  } else {
    iBody.innerHTML = report.ignoredRows
      .map(
        (ir) => `
        <tr>
          <td class="mono">${escapeHtml(ir.sourceFile)} #${ir.rowNum}</td>
          <td><span class="plat-badge plat-${ir.platform}">${escapeHtml(PLATFORM_LABELS[ir.platform])}</span></td>
          <td class="mono">${escapeHtml(ir.reservationId)}</td>
          <td>${escapeHtml(ir.reason)}</td>
          <td class="num">${escapeHtml(fmt(ir.rawAmountCents))}</td>
        </tr>
      `
      )
      .join('');
  }
}

// ---------------------------------------------------------------------------
// Pro Exports (Gated by Offline Ed25519 License Key)
// ---------------------------------------------------------------------------
function safeFilenameBase() {
  const period = (state.report?.periodFilter || 'ALL').replace(/[^A-Za-z0-9_-]/g, '_');
  const juris = (state.config.jurisdictionName || 'TOT').replace(/[^A-Za-z0-9]+/g, '_').slice(0, 28);
  return `BedTaxCSV_${juris}_${period}`;
}

function handleExport(kind) {
  if (!state.report || state.report.ledgerSlices.length === 0) {
    showToast('Load at least one booking CSV before exporting.');
    return;
  }
  if (!state.proLicense || !state.proLicense.valid) {
    openProDialog('Enter a verified Pro license key (BTXPRO-...) to download PDF and live-formula .xlsx files.');
    return;
  }
  if (kind === 'pdf') {
    const pdfBytes = generateFilingPdf(state.report, state.config);
    downloadBlob(pdfBytes, 'application/pdf', `${safeFilenameBase()}.pdf`);
    showToast('PDF worksheet downloaded.');
  } else if (kind === 'xlsx') {
    const xlsxBytes = generateFilingXlsx(state.report, state.config);
    downloadBlob(
      xlsxBytes,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      `${safeFilenameBase()}.xlsx`
    );
    showToast('Live-Formula Excel (.xlsx) workbook downloaded.');
  }
}

// ---------------------------------------------------------------------------
// Wire All Event Listeners (Zero inline handlers, zero network requests)
// ---------------------------------------------------------------------------
function selectTab(target) {
  document.querySelectorAll('.tab[data-tab]').forEach((b) => {
    const active = b.getAttribute('data-tab') === target;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
    b.tabIndex = active ? 0 : -1;
  });
  ['cross-month', 'platforms', 'ledger', 'ignored'].forEach((panelKey) => {
    const panel = $(`panel-${panelKey}`);
    if (panel) panel.hidden = panelKey !== target;
  });
}

function init() {
  initTheme();
  populatePresets();
  writeConfigToForm();

  wireDialogBackdropFallback($('pro-dialog'));
  wireDialogBackdropFallback($('mapper-dialog'));

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = $(btn.getAttribute('data-close-dialog'));
      if (dlg) dlg.close();
    });
  });

  // 1-Click Demo Loaders (bundled offline in samples_bundle.js — zero network calls)
  $('btn-demo-all').addEventListener('click', () => {
    loadFullDemo({ resetToDefaultPreset: false, scrollToResults: true, instantScroll: false });
  });
  $('btn-demo-airbnb').addEventListener('click', () => {
    if (!canLoadSample()) return;
    addCsvText('airbnb_q4_2026.csv', SAMPLE_CSVS['airbnb_q4_2026.csv'], { sample: true });
    showToast('Added Airbnb Q4 2026 demo CSV.');
  });
  $('btn-demo-vrbo').addEventListener('click', () => {
    if (!canLoadSample()) return;
    addCsvText('vrbo_q4_2026.csv', SAMPLE_CSVS['vrbo_q4_2026.csv'], { sample: true });
    showToast('Added Vrbo Q4 2026 demo CSV.');
  });
  $('btn-demo-booking').addEventListener('click', () => {
    if (!canLoadSample()) return;
    addCsvText('booking_q4_2026.csv', SAMPLE_CSVS['booking_q4_2026.csv'], { sample: true });
    showToast('Added Booking.com Q4 2026 demo CSV.');
  });

  // Cross-Month Timeline interactive clicks (jump to period OR trigger demo from empty state)
  const timelineEl = $('cross-month-timeline');
  if (timelineEl) {
    timelineEl.addEventListener('click', (e) => {
      const demoBtn = e.target.closest('[data-trigger-demo]');
      if (demoBtn) {
        loadFullDemo({ resetToDefaultPreset: false, scrollToResults: false });
        return;
      }
      const periodBtn = e.target.closest('[data-jump-period]');
      if (periodBtn) {
        const nextPeriod = periodBtn.getAttribute('data-jump-period');
        if (nextPeriod) {
          state.periodFilter = nextPeriod;
          recomputeAndRender();
          showToast(`Focused filing worksheet on ${nextPeriod}.`);
        }
      }
    });
  }

  // File Input & Drag-and-Drop
  const readFileList = (fileList) => {
    for (const file of Array.from(fileList || [])) {
      const reader = new FileReader();
      reader.onload = () => addCsvText(file.name, String(reader.result || ''));
      reader.readAsText(file);
    }
  };
  $('csv-file-input').addEventListener('change', (e) => {
    readFileList(e.target.files);
    e.target.value = '';
  });
  const dz = $('dropzone');
  dz.addEventListener('dragover', (e) => {
    e.preventDefault();
    dz.classList.add('dragover');
  });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', (e) => {
    e.preventDefault();
    dz.classList.remove('dragover');
    readFileList(e.dataTransfer?.files);
  });

  $('btn-clear-files').addEventListener('click', () => {
    state.files = [];
    state.periodFilter = 'ALL';
    recomputeAndRender();
    showToast('Cleared all uploaded CSV files.');
  });

  $('file-list').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-file-id');
    const act = btn.getAttribute('data-action');
    if (act === 'remove') {
      state.files = state.files.filter((f) => f.id !== id);
      recomputeAndRender();
    } else if (act === 'map') {
      openMapperDialog(id);
    }
  });

  // 4-Rule Configurator & Presets
  $('preset-select').addEventListener('change', (e) => {
    const preset = JURISDICTION_PRESETS.find((p) => p.id === e.target.value);
    if (!preset) return;
    state.config = sanitizeConfig(preset.config);
    writeConfigToForm();
    saveConfig();
    recomputeAndRender();
    showToast(`Loaded example settings for ${preset.config.jurisdictionName}`);
  });

  $('config-form').addEventListener('input', (e) => {
    if (e.target.id === 'preset-select') return;
    $('preset-select').value = 'custom';
    readConfigFromForm();
  });
  $('config-form').addEventListener('change', (e) => {
    if (e.target.id === 'preset-select') return;
    $('preset-select').value = 'custom';
    readConfigFromForm();
  });

  $('btn-export-profile').addEventListener('click', () => {
    const json = serializeConfigProfile(state.config);
    downloadBlob(new TextEncoder().encode(json), 'application/json', 'bedtaxcsv_jurisdiction_profile.json');
    showToast('Jurisdiction rule profile exported as JSON.');
  });

  $('profile-file-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.config = parseConfigProfile(String(reader.result || ''));
        $('preset-select').value = findMatchingPresetId(state.config);
        writeConfigToForm();
        saveConfig();
        recomputeAndRender();
        showToast(`Imported profile: ${state.config.jurisdictionName}`);
      } catch (err) {
        showToast(`Profile import failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Period Pills
  $('period-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-period]');
    if (!btn) return;
    state.periodFilter = btn.getAttribute('data-period');
    recomputeAndRender();
  });

  // Tabs (Click + Keyboard Arrow Navigation per WAI-ARIA Tabs)
  const tabBtns = Array.from(document.querySelectorAll('.tab[data-tab]'));
  tabBtns.forEach((tabBtn, index) => {
    tabBtn.tabIndex = index === 0 ? 0 : -1;
    tabBtn.addEventListener('click', () => {
      selectTab(tabBtn.getAttribute('data-tab'));
      tabBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    tabBtn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabBtns.length;
      else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabBtns.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const nextBtn = tabBtns[nextIdx];
        selectTab(nextBtn.getAttribute('data-tab'));
        nextBtn.focus();
      }
    });
  });

  // Export & Copy Buttons
  $('btn-export-pdf').addEventListener('click', () => handleExport('pdf'));
  $('btn-export-xlsx').addEventListener('click', () => handleExport('xlsx'));
  $('btn-copy-summary').addEventListener('click', async () => {
    if (!state.report) return;
    const s = state.report.summary;
    const fmt = (c) => formatCents(c, state.config.currency);
    const lines = [
      `BedTaxCSV — ${state.config.jurisdictionName} (${state.report.periodFilter})`,
      `Line 1 Gross Rental Receipts: ${fmt(s.line1GrossCents)}`,
      `Line 2 Less Exempt Receipts: -${fmt(s.line2ExemptCents)}`,
      `Line 3 Less Marketplace Facilitator: -${fmt(s.line3FacilitatorCents)}`,
      `Line 4 Net Taxable Receipts: ${fmt(s.line4NetTaxableCents)}`,
      `Estimated occupancy tax (${state.config.taxRatePercent}%): ${fmt(s.taxDueCents)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      showToast('Worksheet summary copied.');
    } catch {
      showToast('Clipboard unavailable in this context.');
    }
  });

  // Column Mapper Form Submit
  $('mapper-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fileObj = state.files.find((f) => f.id === state.mappingFileId);
    if (!fileObj) return;
    const mappingOverride = {};
    $('mapper-fields-grid').querySelectorAll('select[data-map-field]').forEach((sel) => {
      mappingOverride[sel.getAttribute('data-map-field')] = Number.parseInt(sel.value, 10);
    });
    const platformOverride = $('map-platform').value;
    const reparsed = normalizeBookingsFromCsv({
      text: fileObj.rawText,
      filename: fileObj.filename,
      platformOverride,
      mappingOverride,
    });
    if (reparsed.needsManualMapping) {
      showToast('Please map Check-In, Check-Out, and Accommodation columns.');
      return;
    }
    fileObj.platformOverride = platformOverride;
    fileObj.mappingOverride = mappingOverride;
    fileObj.parsed = reparsed;
    $('mapper-dialog').close();
    recomputeAndRender({ autoSelectPeriod: true });
    showToast(`Applied custom mapping for ${fileObj.filename} (${reparsed.bookings.length} bookings).`);
  });

  // Pro Unlock Dialog & Gumroad CTAs
  $('btn-pro-status').addEventListener('click', () => openProDialog());

  document.querySelectorAll('[data-plan-cta]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const plan = link.getAttribute('data-plan-cta');
      const liveUrl = GUMROAD_CHECKOUT_URLS[plan];
      if (liveUrl) {
        link.href = liveUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const note = $('checkout-note');
        note.hidden = false;
        const activateUrl = plan === 'monthly'
          ? 'https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-monthly'
          : 'https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-pass';
        note.innerHTML =
          'Opening Gumroad checkout in a new tab. Use the order number and email on your receipt at the <a href="' + activateUrl + '" target="_blank" rel="noopener"><strong>Activation Hub</strong></a> to receive your signed offline <code>BTXPRO-...</code> key, then paste it below!';
        return;
      }
      e.preventDefault();
      const note = $('checkout-note');
      note.hidden = false;
      note.textContent =
        'Gumroad Checkout links are being connected for launch. If you have a Demo or Pro key (BTXPRO-...), paste it below to unlock instantly offline!';
      $('license-key-input').focus();
    });
  });

  $('license-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = $('license-key-input').value.trim();
    const feedback = $('license-feedback');
    const res = await verifyLicenseKey(key);
    if (res.valid) {
      state.proLicense = { valid: true, key, payload: res.payload };
      try {
        localStorage.setItem(STORAGE_LICENSE_KEY, key);
      } catch {
        // ignore
      }
      renderLicenseStatus();
      feedback.className = 'license-feedback ok';
      feedback.textContent = `Unlocked offline! ${res.payload.label || 'Pro'} verified.`;
      showToast('Pro exports unlocked offline!');
      setTimeout(() => $('pro-dialog').close(), 650);
    } else {
      feedback.className = 'license-feedback err';
      feedback.textContent = res.reason;
    }
  });

  $('btn-remove-license').addEventListener('click', () => {
    state.proLicense = null;
    try {
      localStorage.removeItem(STORAGE_LICENSE_KEY);
    } catch {
      // ignore
    }
    $('license-key-input').value = '';
    $('license-feedback').textContent = 'License removed. Returned to Free Mode.';
    $('license-feedback').className = 'license-feedback';
    renderLicenseStatus();
  });

  // Initial render (and Flagship ?demo=1 / ?preset=<id> auto-load)
  restoreSavedLicense();
  const params = new URLSearchParams(window.location.search);
  const presetParam = params.get('preset');
  const matchedPreset = presetParam ? JURISDICTION_PRESETS.find((p) => p.id === presetParam) : null;
  if (matchedPreset) {
    state.config = sanitizeConfig(matchedPreset.config);
    writeConfigToForm();
    $('preset-select').value = matchedPreset.id;
  }
  const isDemoMode = params.get('demo') === '1';
  if (isDemoMode) {
    document.body.classList.add('demo-focus');
    loadFullDemo({ resetToDefaultPreset: !matchedPreset, scrollToResults: false, instantScroll: false, silent: true });
  } else {
    recomputeAndRender();
  }
}

init();
