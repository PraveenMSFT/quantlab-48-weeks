# Week 06A · Estimation, power and regression

**Step 10 of 64** · Probability and statistical evidence · 8 Mar 2027 – 13 Mar 2027 · 10 hours

Estimate power at a predeclared effect size and distinguish sampling uncertainty from bias in a time-ordered regression.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-06A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06A) · [Main guide, p. 46](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=46)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-06A/lab.ipynb)

Build on [W06](../week-06/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Trace regression bias and power**

For independent Gaussian observations with known variance the log likelihood is a constant minus the residual sum of squares divided by twice the variance. Differentiating with respect to the mean gives the sample mean. A test’s size is its rejection probability under the null. Power is the corresponding probability under a specified alternative. In regression, residual variation can depend on the input or persist across dates. Compare conventional, heteroskedasticity-robust and autocorrelation-robust uncertainty using the same fitted slope. A different uncertainty estimate cannot undo bias from omitting a driver correlated with the regressor.

### Worked example

With known standard deviation 2 and 100 independent observations, the standard error is 0.20. A two-sided 5% test rejects a zero mean beyond approximately ±0.392. A true mean of 0.40 shifts the standardized statistic by two, producing about 51.6% power under the normal model. This is a design calculation before observing any outcomes.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py) · Code · Quant Trading Math
2. [MIT lecture 6](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-6-regression-analysis/) · Video · Quant Trading Math
3. [11.01 OLS](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/01_ols_inference.ipynb) · Notebook · ML4T 3e · ols inference
4. [HAC covariance](https://www.statsmodels.org/stable/generated/statsmodels.stats.sandwich_covariance.cov_hac.html) · Library · Awesome Quant

## Five two-hour sessions

### Monday · 8 Mar 2027 · Write the likelihood and derive the mean estimator

[L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py)

Differentiate the Gaussian log likelihood by hand. Compare its value at the fitted mean with two neighboring candidates.

### Tuesday · 9 Mar 2027 · Set an effect size and simulate size and power

[MIT lecture 6](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-6-regression-analysis/)

Simulate a two-sided size and power curve at two sample sizes. Compare measured rejection rates with exact normal probabilities.

### Thursday · 11 Mar 2027 · Recover OLS with intercept and inspect residuals

[11.01 OLS](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/01_ols_inference.ipynb)

Fit an intercept and slope. Check residual sums, inspect residuals over time and describe the strongest pattern.

### Friday · 12 Mar 2027 · Compare usual, robust and serially adjusted errors

[HAC covariance](https://www.statsmodels.org/stable/generated/statsmodels.stats.sandwich_covariance.cov_hac.html)

Compute conventional, HC0 and Bartlett-weighted HAC slope errors. Verify the intercept-only formula against the sample mean.

### Saturday · 13 Mar 2027 · Explain a coefficient under a deliberately omitted driver

[L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py) · Compare with [11.01 OLS](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/01_ols_inference.ipynb)

Omit the planted driver. Estimate its effect on the slope, then partial it out and compare both estimates.

## Weekly evidence

Show a power curve, residual plot and intervals. For an intercept-only model, reconcile the mean with a HAC estimate.

## Check your assumptions

Choose the test direction, effect sizes and lag limit before fitting. Keep the known-variance design separate from the regression experiment. A statistically precise coefficient can be biased. Compare a fitted relationship with the planted mechanism before making causal claims.

Run `python tools/check_course.py --week 06A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W06](../week-06/) · [W06B →](../week-06B/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-06A)
