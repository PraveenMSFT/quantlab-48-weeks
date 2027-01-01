# Week 27A · Dependence, breaks and volatility

**Step 38 of 64** · Forecasting and strategy validation · 20 Sep 2027 – 25 Sep 2027 · 10 hours

Distinguish stationary spreads from spurious regressions and score volatility forecasts through a change in regime.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-27A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W27A) · [Main guide, p. 151](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=151)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-27A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-27A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-27A/lab.ipynb)

Build on [W27](../week-27/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Score volatility forecasts across a break**

In a stable AR(1) process, the conditional response to a unit shock at horizon h is phi raised to h. An integrated series can drift permanently. A stationary residual may survive a linear combination of two integrated price series. Estimating that combination changes the null distribution of a subsequent unit-root test. Simulate the full estimation procedure on independent walks to obtain a matched comparison. Separately, evaluate variance forecasts using only earlier returns and report loss before and after a volatility break.

### Worked example

For phi = 0.8, the response falls from 1 to 0.512 after three periods and 0.4096 after four. The continuous half-life is log(0.5) divided by log(0.8), about 3.106 periods. With variance target 1, previous variance 1 and a shock of 2, a recursion with coefficients 0.05, 0.10 and 0.85 predicts 1.30.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L5 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level05_time_series.py) · Code · Quant Trading Math
2. [2e · Cointegration](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/09_time_series_models/05_cointegration_tests.ipynb) · Notebook · ML4T 2e · cointegration tests
3. [Cointegration](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html) · Library · Awesome Quant
4. [ARCH forecasts](https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_forecasting.html) · Library · Awesome Quant

## Five two-hour sessions

### Monday · 20 Sep 2027 · Simulate stationary, integrated and broken series

[L5 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level05_time_series.py)

Generate a stable autoregression, independent walks, a related pair and a variance break. Label the expected persistence before estimating.

### Tuesday · 21 Sep 2027 · Contrast ADF and KPSS nulls and lag choices

[2e · Cointegration](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/09_time_series_models/05_cointegration_tests.ipynb)

Compare the ADF and KPSS nulls. Specify a constant or trend and explain the effect of adding lagged differences.

### Thursday · 23 Sep 2027 · Compare independent walks with a cointegrated pair

[Cointegration](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)

Refit both regression stages on 499 independent pairs. Compare the lower-tail cutoff with the two observed residual statistics.

### Friday · 24 Sep 2027 · Fit rolling volatility versus a simple baseline

[ARCH forecasts](https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_forecasting.html)

Use a 20-period rolling second moment, a constant and a GARCH recursion to predict the next squared zero-mean return.

### Saturday · 25 Sep 2027 · Change regime and explain forecast failure

[L5 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level05_time_series.py) · Compare with [ARCH forecasts](https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_forecasting.html)

Compare the three forecasts before and after the break. Explain the loss difference using the speed of adaptation.

## Weekly evidence

For AR(1) coefficient 0.8 derive a 3.106-period half-life. Report forecast loss and use residual-specific critical values.

## Check your assumptions

ADF starts from a unit root while KPSS starts from stationarity around a specified deterministic component. Neither non-rejection proves a null. Predeclare lag choices. Results for simulated independent Gaussian innovations need separate validation before use on market data.

Run `python tools/check_course.py --week 27A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W27](../week-27/) · [W28 →](../week-28/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-27A)
