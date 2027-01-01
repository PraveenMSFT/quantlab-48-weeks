# Week 27 · Financial time series and factors

**Step 37 of 64** · Forecasting and strategy validation · 13 Sep 2027 – 18 Sep 2027 · 10 hours

Diagnose serial dependence, conditional volatility and market exposure. Limit this week to one series and a synthetic pair, then revisit estimation in the validation labs.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-27) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W27) · [Main guide, p. 147](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=147)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-27/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-27/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-27/lab.ipynb)

## Weekly lab

**Separate return dynamics from factor exposure**

A level series may look predictable even when its increments carry little signal. Simulate a stationary process and its cumulative level using a fixed seed. Compute returns, estimate a one-factor regression and measure dependence in residuals and their squares. Supply an annotated table contrasting lag-one dependence in levels, increments and squared increments. State why this diagnostic alone cannot establish stationarity, identify a causal effect or justify a trading rule.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L5 · Time series](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/05-time-series/README.md) · Lesson · Quant Trading Math
2. [2e · Stationarity](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/09_time_series_models/01_tsa_and_stationarity.ipynb) · Notebook · ML4T 2e · tsa and stationarity
3. [Time series & GRS](https://paperswithbacktest.com/videos/FbaCt0LA-x8) · Video · Papers With Backtest
4. [Fama–MacBeth](https://paperswithbacktest.com/videos/lkFon5Jhw-A) · Video · Papers With Backtest

## Applied exercise

Use L5.1–5.5 on a single series and synthetic pair. Use Cochrane’s two short lectures to label time-series and cross-sectional regression axes.

In the notebook, implement **a spread diagnostic**. Generate a longer independent-walk pair and a pair sharing a stochastic trend. Apply the stationarity notebook to both. Name the null and choose residual-specific critical values when beta is estimated. Four observations cannot establish cointegration.

**Check your result**
Show levels, returns, residuals and their squares. State each test’s null and the dependence assumptions.

## Five two-hour sessions

### Monday · 13 Sep 2027 · Transform the data

[Hyndman et al. / Forecasting, Python ed., ch. 2, graphics · §§2.7–2.9, lag plots, ACF and white noise](https://otexts.com/fpppy/02-graphics.html)

Compute simple and log returns for 100, 110 and 99. Reconcile cumulative wealth. Plot autocorrelations of returns and squared returns at lags 1–10 on the development data.

### Tuesday · 14 Sep 2027 · Diagnose stationarity

[statsmodels / Stationarity and detrending, ADF and KPSS · ADF and KPSS example, detrending](https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html)

Simulate a random walk and a stationary AR(1) with coefficient 0.6. Run both tests with a stated deterministic term. Explain a disagreement before differencing any real series.

### Thursday · 16 Sep 2027 · Forecast changing variance

[arch / Univariate volatility models · GARCH with normal and Student t errors](https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_modeling.html)

Compare rolling variance with one fitted GARCH(1,1). Inspect standardised residuals and their squares. Derive the long-run variance when α + β < 1 and explain why near-unit persistence matters.

### Friday · 17 Sep 2027 · Interpret factor exposures

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 15, factor modelling](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Regress one industry’s excess return on Mkt−RF, SMB and HML. Keep units consistent. Compare ordinary and HAC intervals for the intercept. Do not subtract RF twice from the market factor.

### Saturday · 18 Sep 2027 · Test a spread

[statsmodels / Engle-Granger cointegration test · Engle-Granger test, null and trend choice](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)

Generate x as a random walk and y = 2x + stationary noise. Contrast with independent walks. Fit on early data, freeze the hedge ratio and examine later spread behaviour.

## Weekly evidence

A time-series notebook with levels, returns, residuals, squared residuals and a factor regression. State the null of each diagnostic and one limitation of the sample.

## Extension

Use lags 1–10 on the simulated paths. Compare the known lag-one parameter with the estimate. Use the companion coverage simulation to explain why treating all 400 observations as independent understates uncertainty.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=260)

Run `python tools/check_course.py --week 27 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W26](../week-26/) · [W27A →](../week-27A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-27)
