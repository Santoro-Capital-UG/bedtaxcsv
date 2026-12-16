# BedTaxCSV

[Try the sample](https://santoro-capital-ug.github.io/bedtaxcsv/?demo=1) · [Open the app](https://santoro-capital-ug.github.io/bedtaxcsv/) · [MIT license](LICENSE)

[![BedTaxCSV sample](site/assets/og-card.png)](https://santoro-capital-ug.github.io/bedtaxcsv/?demo=1)

Compare short-term rental booking CSVs locally. Use the free worksheet to review occupied nights, refunds, fees and platform assumptions. The calculator estimates occupancy tax using settings you supply.

## Reproduce the December sample

1. Open the sample with three CSVs and select December 2026. A seven-night stay spanning New Year allocates four nights to December and three to January.
2. Starting with $10,288.60 in receipts, the example excludes $2,832.35 for long stays and $3,423.58 for a selected platform. The remaining $4,032.67 at an illustrative 10.5% gives a **$423.43 estimate**.
3. Change the rate or the selected channels. Rounding is applied once to the combined base. Individually rounded rows may sum to a different amount.

CSV files are processed in the browser. Importing your own file removes the sample rows. Review the date range, mapping and calculation settings before using the results. Separate properties or stays with different rates and remittance rules.

**The presets are examples.** Verify rates, dates, fees, exemptions, platform payments and reporting duties with the appropriate authority. A zero estimate does not establish that a payment was made. The paid PDF and Excel files are worksheets for review. The tool does not file returns or provide official tax advice.

## Get the offline app

| Plan on Gumroad | Terms | Already purchased |
| --- | --- | --- |
| [Export pass](https://santorocapital.gumroad.com/l/bedtaxcsv-pass) | $15 for 365 days from activation | [Activate Export pass](https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-pass) |
| [Host Monthly](https://santorocapital.gumroad.com/l/bedtaxcsv-monthly) | $9 per month for up to five units | [Activate Host Monthly](https://colony-gumroad-hub.andreas-santoro.workers.dev/activate?product=bedtaxcsv-monthly) |

Download the ZIP and open **START-HERE.html** after extracting it. Activation requires an internet connection. Choose your plan above and enter the order number and email on your Gumroad receipt. Keep the resulting `BTXPRO` key private. Open **BedTaxCSV.html** in a browser and paste the key into the license dialog. If your device cannot open local HTML files, use the same key on the website.

## Guides

- [How to check an Airbnb occupancy tax estimate by county](https://santoro-capital-ug.github.io/bedtaxcsv/airbnb-occupancy-tax-calculator-by-county.html)
- [Split a December stay across two months](https://santoro-capital-ug.github.io/bedtaxcsv/airbnb-vrbo-cross-month-occupancy-tax-split.html)
- [Reconcile Vrbo and Booking.com receipts alongside Airbnb](https://santoro-capital-ug.github.io/bedtaxcsv/vrbo-booking-com-tot-tax-reconciliation.html)
- [What to check when occupancy tax comes to zero](https://santoro-capital-ug.github.io/bedtaxcsv/zero-dollar-occupancy-tax-filing-proof.html)

## Run locally

From the repository root, serve the public folder on loopback and open [the local app](http://127.0.0.1:8080/).

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Run `node tests/verify.mjs` from the repository root with a current Node.js and Python 3 available. The test suite uses disposable license fixtures. Never submit a real receipt or license key with a bug report.

The interface lives in `site/index.html`, `site/styles.css` and `site/app.js`. The underlying operations are in `site/core.js`. Example files are in `site/samples/`.
