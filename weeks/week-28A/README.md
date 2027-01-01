# Week 28A · Label maturity and purged validation

**Step 40 of 64** · Forecasting and strategy validation · 4 Oct 2027 – 9 Oct 2027 · 10 hours

Build expanding validation folds that exclude late labels and estimate uncertainty across dependent ranking dates.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-28A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28A) · [Main guide, p. 158](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=158)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-28A/lab.ipynb)

Build on [W28](../week-28/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Remove unresolved labels from validation folds**

A feature is usable by the decision time, while its label may become available much later. Store the decision, entry, exit and availability separately for every instrument. At each expanding cutoff admit only older decisions with outcomes completed and available strictly before the new decision. Use the same boundary across a pooled panel. Fit preprocessing only on retained rows. Compute cross-sectional rank correlations by date, then resample contiguous blocks of dates to retain some serial dependence. A row count cannot identify when a delayed outcome became known.

### Worked example

For a decision on day 8, a day 2 trade exiting on day 5 appears eligible. Its label arrives on day 11, so it must be removed. A five-row gap in a four-asset panel can leave this stale observation in training. A day 4 trade whose label arrives exactly on day 8 also fails the strict rule.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L10 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level10_research_ml.py) · Code · Quant Trading Math
2. [ETF 02 · labels](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/02_labels.ipynb) · Notebook · ML4T 3e · labels
3. [07.06 IC tests](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/06_ic_inference.ipynb) · Notebook · ML4T 3e · ic inference
4. [11.04 Nested CV](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/04_nested_cv_hpo.ipynb) · Notebook · ML4T 3e · nested cv hpo

## Five two-hour sessions

### Monday · 4 Oct 2027 · Define trade time, label start and realization time

[L10 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level10_research_ml.py)

Annotate the trade and information intervals for four instruments at two holding periods. Explain why a global cutoff is conservative.

### Tuesday · 5 Oct 2027 · Build expanding folds for two holding periods

[ETF 02 · labels](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/02_labels.ipynb)

Create expanding folds with cutoffs at days 8, 16 and 24. Report each instrument and horizon separately.

### Thursday · 7 Oct 2027 · Purge unresolved labels by timestamp and instrument

[07.06 IC tests](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/06_ic_inference.ipynb) · Compare with [L10 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level10_research_ml.py)

Compare a five-row gap with exact timestamp filtering. Report the late labels that survive the shortcut.

### Friday · 8 Oct 2027 · Fit preprocessing inside each training fold

[11.04 Nested CV](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/04_nested_cv_hpo.ipynb)

Fit a scaler on the admissible rows. Replace all future features with extreme values and rerun the preprocessing check.

### Saturday · 9 Oct 2027 · Insert a long-lived label across a split boundary

[L10 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level10_research_ml.py) · Compare with [07.06 IC tests](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/06_ic_inference.ipynb)

Estimate rank uncertainty by resampling contiguous dates. Insert a delayed label, rerun both splitters and identify the first discrepancy.

## Weekly evidence

The timestamp audit catches the planted leak even if row-gap purging misses it. Report rows lost and dependence-aware rank uncertainty.

## Check your assumptions

Do not sort away late arrivals or compute scaling constants across the entire panel. A bootstrap over individual assets ignores shared dates. Block length is an assumption, and a small number of independent blocks makes confidence intervals fragile.

Run `python tools/check_course.py --week 28A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W28](../week-28/) · [W28B →](../week-28B/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-28A)
