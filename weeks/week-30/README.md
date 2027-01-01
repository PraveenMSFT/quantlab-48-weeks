# Week 30 · Backtests that can fail honestly

Build a walk-forward comparison with a trial ledger. Inspect the effect of one deliberate leak and of choosing a model after seeing its performance.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-30) · [Main guide](../../guide/QuantLab.pdf#page=40)

## Weekly lab

**Build a paired walk-forward comparison**

A more complex strategy appears to win on historical data. Freeze a simple comparison, construct expanding training folds and test the uncertainty in paired net differences. The synthetic development series intentionally contains persistence. Use common dates for both strategies, draw consecutive blocks and inspect the effect of block length. Save a ledger of every variant tried, including failures. A clean development result is a reason to design a further test, not proof of future profitability.

## Five two-hour sessions

### Monday · Fix the baseline first

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §§5.2, 5.8 and 5.10, benchmarks and origins](https://otexts.com/fpppy/05-toolbox.html)

Freeze an equal-weight baseline and the W28 daily rule. Record decision, rebalance and return indices for three dates. Manually check each first eligible return.

### Tuesday · Refit in calendar order

[scikit-learn / TimeSeriesSplit · Expanding windows, gap and test size](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Generate five expanding validation windows. Fit every transformation within each training set. Add a future target as an input once and verify a timestamp assertion catches it.

### Thursday · Compare cost scenarios

[Cvxportfolio / Transaction and holding costs · Linear transaction costs and holding costs](https://www.cvxportfolio.com/en/stable/costs.html)

Use the same positions for a cost-only sensitivity. Then add one extra session of execution delay and rerun the decisions. Explain why the latter can change holdings as well as cost.

### Friday · Estimate paired uncertainty

[arch / Bootstrap examples and optimal block length · Sharpe ratio and optimal block length examples](https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html)

Resample the paired daily net-return differences in blocks. Use 2,000 draws and lengths 5, 10 and 20. Compare the resulting mean intervals with an independent-row bootstrap.

### Saturday · Audit the search

[statsmodels / Multiple testing methods · holm, fdr_bh and fdr_by](https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html)

Use four fixed p-values from Lab 04. Compare error criteria. Then log all real variants, including discarded ones. Separate discovery diagnostics from the one future test.

## Weekly evidence

A development-only report showing gross and net returns, drawdown, turnover, paired uncertainty and all variants. Leave the sealed final block untouched.

## Extension

For each block length L in 1, 5, 10 and 20 draw 2,000 samples. Use ceil(n/L) independent start indices uniformly from 0 through n−L per draw. Compare the 2.5th and 97.5th percentiles and explain why the row bootstrap may be too optimistic.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=69)

[All weeks](../../README.md) · [Previous week](../week-29/) · [Next week](../week-31/)
