# Local 55-tool accuracy review — December 5, 2026

Built candidate in Chromium, America/New_York. Inputs are synthetic. Each utility has an ordinary and an edge case; Work Hours also has an overnight case. This is sampled accuracy, not exhaustive certification. The expected values and their independent arithmetic/fixture basis are in the scenario runner. No application calculation functions are imported by that runner.

**Result: 51 tools pass, 4 fail, 0 blocked.** 111 cases: 107 pass and 4 fail. 54 supported ordinary-result guest snapshots were explicitly saved, refreshed, opened and compared by every label/value/note. QR has no save action; both ASCII and Unicode PNGs were independently decoded with ZXing.

**Five requested fixes verified**

- Tip Split: $100, zero tip, three people → $33.34/$33.33/$33.33. Shares reuse original Travel Tipping integer-cent allocation.
- Work Hours: 09:60 clears the result and prompts validation; 11:30–12:15 → 0:45; 22:00–06:00 minus 30 minutes → 7:30.
- Profit Margin: zero revenue and $50 cost → −$50, with undefined margin explicitly explained.
- CAGR: zero starting value to $100 in two years → $100 absolute gain; CAGR, percentage ROI and multiple are undefined.
- Refinance: $12,000 at 6%/120 months versus 4%/12 months, no fees → old payment $133.22, new payment $1,021.80; lifetime savings $3,725.37. Higher payment/lower lifetime cost are both explained. CSV ended M12 at $0 balance; the PDF retained the explanation and savings.

**New discrepancies left for review**

- Net Profit (P&L): $0 revenue/$50 COGS shows the correct −$50 loss, but gross/net margins show 0% instead of undefined.
- BMI: 70kg at zero height still shows 0 and Underweight, rather than validation and a cleared estimate.
- BMR / TDEE: zero height still shows BMR 605 kcal and maintenance 938 kcal rather than rejecting the input.
- Ideal Weight: zero height still shows a 48–52 kg reference range rather than rejecting the input.

**Scope and remaining production work**

Currency cases in this inventory use a clearly identified 0.9 fixture. Separate real local backend evidence from the currency/fuel/savings checks used latest 2026-12-06 then one explicit 2026-12-05 request, receiving USD/EUR 0.92399. Existing Render returned 502 before the local fix; nothing was deployed. The dated fallback, manual-rate entry and original bill calculation remain separate.
Timers used controlled clocks and silent audio, not a physical phone. Random-generator entropy was seeded only for its deterministic test. Stopwatch allows 60 ms animation-frame display tolerance. Historical tax presets were checked arithmetically, not as current tax advice. Tipping Guide cases check the explicitly entered tip arithmetic, not all country guidance. Moon checks compare approximate phase labels to USNO full/new-moon dates; they do not certify rise/set times, GPS, or full ephemerides.
Phone sign-in/out, account isolation on the candidate, audible timer alerts, Render cold-start/deployment and broader live checks remain pending. No phone observations, new hours or costs are inferred. Product Page edit is excluded from the commits.

## Inventory results

| Utility | Ordinary | Edge | Tool status |
|---|---|---|---|
| Tip Split | PASS | PASS | PASS |
| Currency converter | PASS | PASS | PASS |
| Tipping Guide | PASS | PASS | PASS |
| Unit Converter | PASS | PASS | PASS |
| Percentage | PASS | PASS | PASS |
| Time Zone | PASS | PASS | PASS |
| Discount | PASS | PASS | PASS |
| Fuel Cost | PASS | PASS | PASS |
| Salary & Paycheck | PASS | PASS | PASS |
| GST / VAT | PASS | PASS | PASS |
| Work Hours | PASS | PASS | PASS |
| Date Difference | PASS | PASS | PASS |
| Temperature / Oven | PASS | PASS | PASS |
| Savings Goal | PASS | PASS | PASS |
| Mortgage | PASS | PASS | PASS |
| Loan installment (EMI) | PASS | PASS | PASS |
| Credit Card Payoff | PASS | PASS | PASS |
| Debt Payoff | PASS | PASS | PASS |
| Compound interest | PASS | PASS | PASS |
| Simple interest | PASS | PASS | PASS |
| Auto Loan | PASS | PASS | PASS |
| Loan Eligibility | PASS | PASS | PASS |
| Home Affordability | PASS | PASS | PASS |
| Rent vs Buy | PASS | PASS | PASS |
| Refinance | PASS | PASS | PASS |
| Income Tax | PASS | PASS | PASS |
| Retirement Nest Egg | PASS | PASS | PASS |
| Inflation | PASS | PASS | PASS |
| Return on investment (ROI) | PASS | PASS | PASS |
| Profit Margin | PASS | PASS | PASS |
| Break-even | PASS | PASS | PASS |
| Markup | PASS | PASS | PASS |
| Net Profit (P&L) | PASS | FAIL | FAIL |
| Cashback | PASS | PASS | PASS |
| Annual percentage yield (APY) | PASS | PASS | PASS |
| Compound annual growth rate (CAGR) | PASS | PASS | PASS |
| Present / future value | PASS | PASS | PASS |
| Real Return | PASS | PASS | PASS |
| Property ROI | PASS | PASS | PASS |
| QR Code Generator | PASS | PASS | PASS |
| Countdown Timer | PASS | PASS | PASS |
| Stopwatch | PASS | PASS | PASS |
| Pomodoro Timer | PASS | PASS | PASS |
| Ingredient Converter | PASS | PASS | PASS |
| Baking Time Adjuster | PASS | PASS | PASS |
| Fraction Calculator | PASS | PASS | PASS |
| Jet Lag Calculator | PASS | PASS | PASS |
| Macro Calculator | PASS | PASS | PASS |
| BMI | PASS | FAIL | FAIL |
| BMR / TDEE | PASS | FAIL | FAIL |
| Ideal Weight | PASS | FAIL | FAIL |
| Number Base | PASS | PASS | PASS |
| Random Generator | PASS | PASS | PASS |
| Moon Phase Tracker | PASS | PASS | PASS |
| Age Calculator | PASS | PASS | PASS |

Detailed inputs, independently expected values, observed screen outputs and statuses: [catalog-accuracy.json](catalog-accuracy.json). Original reproduced five findings: [accuracy-review-before.json](accuracy-review-before.json). Runner: [catalog_accuracy.py](../browser/catalog_accuracy.py). Its exit status is nonzero when findings remain.

Moon phase references: [USNO full moon March 25, 2024](https://aa.usno.navy.mil/calculated/moon/phases?date=2024-03-23&format=p&nump=5&submit=Get+Data), [USNO new moon April 8, 2024](https://aa.usno.navy.mil/calculated/moon/phases?date=2024-4-08&format=p&nump=5&submit=Get+Data).
