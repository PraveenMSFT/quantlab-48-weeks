# Week 13 · Compare peers without hindsight

**Step 19 of 64** · Financial evidence and agents · 10 May 2027 – 15 May 2027 · 10 hours

Create a dated peer group, distinguish company performance from common exposure and quantify uncertainty in small comparisons.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-13) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W13) · [Main guide, p. 79](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=79)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-13/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-13/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-13/lab.ipynb)

## Weekly lab

**Audit dated peers and market exposure**

Three peers have reported margins, one of which looks extreme. Another company later replaces a member. Measure how a comparison changes if you mistakenly apply today’s membership to an earlier period. Then estimate an industry’s exposure to broad market returns from a separate five-row fixture. Deliver two dated membership lists, a robust centre and spread, and a hand-checked factor regression. The regression data use percentage points. They are deliberately too small for defensible financial inference or a reliable robust standard error.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L8 · Portfolio risk](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/08-portfolio-risk/README.md) · Lesson · Quant Trading Math
2. [MIT lecture 15](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-15-factor-modeling/) · Video · Quant Trading Math
3. [French factors](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html) · Data · Quant Trading Math
4. [2e · Two-pass fit](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/07_linear_models/02_fama_macbeth.ipynb) · Notebook · ML4T 2e · fama macbeth

## Applied exercise

Compare three dated peers using L8.1–8.2. Align one monthly industry portfolio with French factors. Fit the time-series exposure before reading the cross-sectional example.

In the notebook, implement **a dated exposure estimate**. Align one industry series with the market and risk-free columns before estimating exposures. Compare the date axis in this regression with the security axis in the second-edition two-pass example. Explain why a slope estimate is not a risk premium.

**Check your result**
Document membership at each cutoff. Distinguish beta, average return and a price of risk.

## Five two-hour sessions

### Monday · 10 May 2027 · Define the peer set

[SEC / EDGAR filing search · Search by company, form and filing date](https://www.sec.gov/edgar/search/)

Choose three nonfinancial firms with similar activities. Set a dated inclusion rule. Insert an exit and a new entrant in a toy history. Test membership on either side of each change.

### Tuesday · 11 May 2027 · Make ratios comparable

[Zerodha Varsity / Fundamental analysis · Chs. 9–12, ratios and due diligence](https://zerodha.com/varsity/module/fundamental-analysis/)

Align fiscal windows, currencies and reporting scope. Compute the median and median absolute deviation of margins. Flag a zero denominator and show how one outlier shifts the mean.

### Thursday · 13 May 2027 · Describe an exposure

[W3C / PROV model primer · §§2.1–2.4, entities, activities and derivation](https://www.w3.org/TR/prov-primer/)

Trace one supplier or revenue-region statement to an exact source passage. Keep a documented fact separate from an inferred dependency. Give both an expiry date.

### Friday · 14 May 2027 · Remove a market component

[Forecasting, Python ed. / Ch. 7, regression · §§7.1–7.3, model estimation and diagnostics](https://otexts.com/fpppy/07-regression.html)

On a development slice of one industry portfolio regress daily excess returns on market excess returns. Compare the fitted slope with covariance divided by market variance.

### Saturday · 15 May 2027 · Challenge an apparent winner

[statsmodels / Robust covariance, HC3 and HAC · HC3 and HAC covariance options](https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.RegressionResults.get_robustcov_results.html)

Calculate ordinary, HC3 and lag-5 HAC standard errors for the same slope. State which changes the coefficients. Explain why a three-firm ranking cannot establish a sector effect.

## Weekly evidence

A three-company comparison, a membership history and one factor exposure sheet. Every relative metric must identify its eligible peer set and observation count.

## Extension

Multiply one peer’s margin by ten and compare the change in mean and median. Explain why changing an OLS covariance estimator need not change the fitted slope.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=260)

Run `python tools/check_course.py --week 13 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W12](../week-12/) · [W14 →](../week-14/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-13)
