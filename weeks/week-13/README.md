# Week 13 · Compare peers without hindsight

Create a dated peer group, distinguish company performance from common exposure and quantify uncertainty in small comparisons.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-13) · [Main guide](../../guide/QuantLab.pdf#page=23)

## Weekly lab

**Audit dated peers and market exposure**

Three peers have reported margins, one of which looks extreme. Another company later replaces a member. Measure how a comparison changes if you mistakenly apply today’s membership to an earlier period. Then estimate an industry’s exposure to broad market returns from a separate five-row fixture. Deliver two dated membership lists, a robust centre and spread, and a hand-checked factor regression. The regression data use percentage points. They are deliberately too small for defensible financial inference or a reliable robust standard error.

## Five two-hour sessions

### Monday · Define the peer set

[SEC / EDGAR filing search · Search by company, form and filing date](https://www.sec.gov/edgar/search/)

Choose three nonfinancial firms with similar activities. Set a dated inclusion rule. Insert an exit and a new entrant in a toy history. Test membership on either side of each change.

### Tuesday · Make ratios comparable

[Zerodha Varsity / Fundamental analysis · Chs. 9–12, ratios and due diligence](https://zerodha.com/varsity/module/fundamental-analysis/)

Align fiscal windows, currencies and reporting scope. Compute the median and median absolute deviation of margins. Flag a zero denominator and show how one outlier shifts the mean.

### Thursday · Describe an exposure

[W3C / PROV model primer · §§2.1–2.4, entities, activities and derivation](https://www.w3.org/TR/prov-primer/)

Trace one supplier or revenue-region statement to an exact source passage. Keep a documented fact separate from an inferred dependency. Give both an expiry date.

### Friday · Remove a market component

[Forecasting, Python ed. / Ch. 7, regression · §§7.1–7.3, model estimation and diagnostics](https://otexts.com/fpppy/07-regression.html)

On a development slice of one industry portfolio regress daily excess returns on market excess returns. Compare the fitted slope with covariance divided by market variance.

### Saturday · Challenge an apparent winner

[statsmodels / Robust covariance, HC3 and HAC · HC3 and HAC covariance options](https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.RegressionResults.get_robustcov_results.html)

Calculate ordinary, HC3 and lag-5 HAC standard errors for the same slope. State which changes the coefficients. Explain why a three-firm ranking cannot establish a sector effect.

## Weekly evidence

A three-company comparison, a membership history and one factor exposure sheet. Every relative metric must identify its eligible peer set and observation count.

## Extension

Multiply one peer’s margin by ten and compare the change in mean and median. Explain why changing an OLS covariance estimator need not change the fitted slope.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=66)

[All weeks](../../README.md) · [Previous week](../week-12/) · [Next week](../week-14/)
