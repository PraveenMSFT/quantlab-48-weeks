# Week 30 · Backtests that can fail honestly

**Step 44 of 64** · Forecasting and strategy validation · 1 Nov 2027 – 6 Nov 2027 · 10 hours

Build a walk-forward comparison with a trial ledger. Inspect the effect of one deliberate leak and of choosing a model after seeing its performance.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-30) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W30) · [Main guide, p. 171](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=171)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-30/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-30/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-30/lab.ipynb)

Use the **Socratic tutor** in the [tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-30) before the lab. The [tutor guide](../../TUTOR.md) explains diagnostics, practice and review.

## Weekly lab

**Build a paired walk-forward comparison**

A more complex strategy appears to win on historical data. Freeze a simple comparison, construct expanding training folds and test the uncertainty in paired net differences. The synthetic development series intentionally contains persistence. Use common dates for both strategies, draw consecutive blocks and inspect the effect of block length. Save a ledger of every variant tried, including failures. A clean development result is a reason to design a further test, not proof of future profitability.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L10 · Research & ML](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/10-research-ml/README.md) · Lesson · Quant Trading Math
2. [16.06 Parity](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/06_framework_parity.ipynb) · Notebook · ML4T 3e · framework parity
3. [16.07 Engines](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/07_engine_divergence_anatomy.ipynb) · Notebook · ML4T 3e · engine divergence anatomy
4. [ML4T tools](https://maven.com/p/bb56cd) · Video · ML4T 3e

## Applied exercise

Use the tools recording from 10:19 to 21:11 or the parity notebooks. Run the same target weights through two accounting paths. Inject one deliberate timing leak.

In the notebook, implement **the first accounting divergence**. On development data, compare a vectorized ledger with event replay. Force a fill one step early and locate the first difference even if terminal cash agrees. Keep the contaminated run separately labelled in the trial log.

**Check your result**
Reconcile the first divergence, preserve all variants and report paired uncertainty. Use development data only.

## Five two-hour sessions

### Monday · 1 Nov 2027 · Fix the baseline first

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §§5.2, 5.8 and 5.10, benchmarks and origins](https://otexts.com/fpppy/05-toolbox.html)

Freeze an equal-weight baseline and the W28 daily rule. Record decision, rebalance and return indices for three dates. Manually check each first eligible return.

### Tuesday · 2 Nov 2027 · Refit in calendar order

[scikit-learn / TimeSeriesSplit · Expanding windows, gap and test size](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Generate five expanding validation windows. Fit every transformation within each training set. Add a future target as an input once and verify a timestamp assertion catches it.

### Thursday · 4 Nov 2027 · Compare cost scenarios

[Cvxportfolio / Transaction and holding costs · Linear transaction costs and holding costs](https://www.cvxportfolio.com/en/stable/costs.html)

Use the same positions for a cost-only sensitivity. Then add one extra session of execution delay and rerun the decisions. Explain why the latter can change holdings as well as cost.

### Friday · 5 Nov 2027 · Estimate paired uncertainty

[arch / Bootstrap examples and optimal block length · Sharpe ratio and optimal block length examples](https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html)

Resample the paired daily net-return differences in blocks. Use 2,000 draws and lengths 5, 10 and 20. Compare the resulting mean intervals with an independent-row bootstrap.

### Saturday · 6 Nov 2027 · Audit the search

[statsmodels / Multiple testing methods · holm, fdr_bh and fdr_by](https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html)

Use four fixed p-values from Lab 04. Compare error criteria. Then log all real variants, including discarded ones. Separate discovery diagnostics from the one future test.

## Weekly evidence

A development-only report showing gross and net returns, drawdown, turnover, paired uncertainty and all variants. Leave the sealed final block untouched.

## Extension

For each block length L in 1, 5, 10 and 20 draw 2,000 samples. Use ceil(n/L) independent start indices uniformly from 0 through n−L per draw. Compare the 2.5th and 97.5th percentiles and explain why the row bootstrap may be too optimistic.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=263)

Run `python tools/check_course.py --week 30 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W29A](../week-29A/) · [W30A →](../week-30A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-30)
