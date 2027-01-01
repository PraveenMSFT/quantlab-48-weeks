# Week 27 · Financial time series and factors

Diagnose serial dependence, conditional volatility and market exposure. Limit this week to one series and a synthetic pair, then revisit estimation in the validation labs.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-27) · [Main guide](../../guide/QuantLab.pdf#page=37)

## Weekly lab

**Separate return dynamics from factor exposure**

A level series may look predictable even when its increments carry little signal. Simulate a stationary process and its cumulative level using a fixed seed. Compute returns, estimate a one-factor regression and measure dependence in residuals and their squares. Supply an annotated table contrasting lag-one dependence in levels, increments and squared increments. State why this diagnostic alone cannot establish stationarity, identify a causal effect or justify a trading rule.

## Five two-hour sessions

### Monday · Transform the data

[Hyndman et al. / Forecasting, Python ed., ch. 2, graphics · §§2.7–2.9, lag plots, ACF and white noise](https://otexts.com/fpppy/02-graphics.html)

Compute simple and log returns for 100, 110 and 99. Reconcile cumulative wealth. Plot autocorrelations of returns and squared returns at lags 1–10 on the development data.

### Tuesday · Diagnose stationarity

[statsmodels / Stationarity and detrending, ADF and KPSS · ADF and KPSS example, detrending](https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html)

Simulate a random walk and a stationary AR(1) with coefficient 0.6. Run both tests with a stated deterministic term. Explain a disagreement before differencing any real series.

### Thursday · Forecast changing variance

[arch / Univariate volatility models · GARCH with normal and Student t errors](https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_modeling.html)

Compare rolling variance with one fitted GARCH(1,1). Inspect standardised residuals and their squares. Derive the long-run variance when α + β < 1 and explain why near-unit persistence matters.

### Friday · Interpret factor exposures

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 15, factor modelling](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Regress one industry’s excess return on Mkt−RF, SMB and HML. Keep units consistent. Compare ordinary and HAC intervals for the intercept. Do not subtract RF twice from the market factor.

### Saturday · Test a spread

[statsmodels / Engle-Granger cointegration test · Engle-Granger test, null and trend choice](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)

Generate x as a random walk and y = 2x + stationary noise. Contrast with independent walks. Fit on early data, freeze the hedge ratio and examine later spread behaviour.

## Weekly evidence

A time-series notebook with levels, returns, residuals, squared residuals and a factor regression. State the null of each diagnostic and one limitation of the sample.

## Extension

Use lags 1–10 on the simulated paths. Compare the known lag-one parameter with the estimate. Use the companion coverage simulation to explain why treating all 400 observations as independent understates uncertainty.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=66)

[All weeks](../../README.md) · [Previous week](../week-26/) · [Next week](../week-28/)
