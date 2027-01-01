# Week 30A · Reproduce a published statistic

**Step 45 of 64** · Forecasting and strategy validation · 8 Nov 2027 – 13 Nov 2027 · 10 hours

Check a published volatility statistic on the original sample and distinguish that calculation from a proxy strategy reconstruction.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-30A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W30A) · [Main guide, p. 175](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=175)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-30A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-30A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-30A/lab.ipynb)

Build on [W30](../week-30/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Reproduce the diversified factor’s volatility**

The published diversified time-series momentum factor combines volatility-scaled positions across 58 instruments. The original monthly aggregate permits checking the reported portfolio volatility. Reconstructing every trade would also require instrument returns, contract rolls, lags and point-in-time weights. Validate the calendar, units and selected column before calculating anything. For the daily comparison, use a separate teaching series and vary only the weighting rule, then only the annualization convention. Record the exact sample and source for each conclusion. Keep extended observations outside the original window.

### Worked example

If monthly sample standard deviation is 0.03464, multiplying by the square root of 12 gives about 0.1200. This illustrates the conversion. The paper reports approximately 12% annualized volatility in section 4.1. A 40% ex ante target for one instrument and 12% realized volatility for the diversified portfolio describe different quantities.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [TSMOM · §2.4](https://pages.stern.nyu.edu/~lpederse/papers/TimeSeriesMomentum.pdf#page=1) · Paper · Papers With Backtest
2. [Futures code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/time-series-momentum-effect.py#L120-L150) · Code · Papers With Backtest
3. [AQR · Original](https://www.aqr.com/insights/datasets/time-series-momentum-original-paper-data) · Data · Supplement
4. [AQR · Extension](https://www.aqr.com/insights/datasets/time-series-momentum-factors-monthly) · Data · Supplement

## Five two-hour sessions

### Monday · 8 Nov 2027 · Read §§2.4 and 4.1 of the time-series momentum paper

[TSMOM · §2.4](https://pages.stern.nyu.edu/~lpederse/papers/TimeSeriesMomentum.pdf#page=1)

Extract the instrument target, lookback, holding period, volatility estimator and sample dates from the paper before opening the data.

### Tuesday · 9 Nov 2027 · Audit the published factor’s dates, units and missing months

[Futures code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/time-series-momentum-effect.py#L120-L150) · Compare with [AQR · Original](https://www.aqr.com/insights/datasets/time-series-momentum-original-paper-data)

Select the diversified original factor and normalize months and return units. Reject duplicates, gaps, non-finite numbers and extra dates.

### Thursday · 11 Nov 2027 · Compute mean and volatility for the original window

[AQR · Original](https://www.aqr.com/insights/datasets/time-series-momentum-original-paper-data)

Compute annualized arithmetic mean and sample volatility. Record the difference in basis points from the rounded published figure.

### Friday · 12 Nov 2027 · Compare two volatility rules on one daily proxy

[AQR · Extension](https://www.aqr.com/insights/datasets/time-series-momentum-factors-monthly) · Compare with [Futures code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/time-series-momentum-effect.py#L120-L150)

Compare simple and exponentially weighted risk on the same 59 daily returns. Hold annualization fixed before changing it.

### Saturday · 13 Nov 2027 · Write a discrepancy table and classify the evidence

[TSMOM · §2.4](https://pages.stern.nyu.edu/~lpederse/papers/TimeSeriesMomentum.pdf#page=1) · Compare with [AQR · Extension](https://www.aqr.com/insights/datasets/time-series-momentum-factors-monthly)

Submit a table of statistic, target, discrepancy, evidence type and missing inputs. Explain why a proxy cannot establish trade replication.

## Weekly evidence

Compare the annualized volatility of 300 monthly observations with the paper’s rounded 12%. Trace differences and label the proxy separately.

## Check your assumptions

An annualized arithmetic mean and a geometric compound return answer different questions. A series rescaled to match the paper cannot verify the published value. If original data are unavailable, document the missing field and report only the synthetic rehearsal.

Run `python tools/check_course.py --week 30A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W30](../week-30/) · [W31 →](../week-31/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-30A)
