# Week 41 · A fixed-sample statistical referee

Move the admission rule outside the proposing agent. Freeze the primary outcome, validation design and data boundary before anyone sees the final result.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-41) · [Main guide](../../guide/QuantLab.pdf#page=51)

## Weekly lab

**Audit selection before opening a holdout**

Before revealing any sealed period, test three parts of the evaluation process on synthetic inputs. Purge overlapping labels, compare two explicit Sharpe hurdles and examine whether winners reverse rank outside their selection blocks. Deliver the retained training dates, a probability calculation and a selection-instability estimate. Keep the research and final evaluation procedures separate.

## Five two-hour sessions

### Monday · Separate the roles

[W3C / PROV model primer · §§2.5–2.8, responsibility and provenance](https://www.w3.org/TR/prov-primer/)

Assign proposer, verifier and reviewer roles. Commit the primary endpoint, effect floor, baseline, split, trial family and failure rules. Give only the verifier access to the sealed evaluation data.

### Tuesday · Purge overlapping labels

[scikit-learn / TimeSeriesSplit · Temporal splits and the gap parameter](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Use W28’s date groups. Exclude training labels that reach a test interval. For nonchronological diagnostic folds, also exclude a declared post-test buffer where appropriate. Verify every pair of windows.

### Thursday · Account for selected Sharpe

[Bailey & López de Prado / The deflated Sharpe ratio · Expected maximum and deflated Sharpe equations](https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf)

Use a single return frequency. Record sample length, skewness, ordinary kurtosis and dispersion of trial Sharpe ratios. Vary the effective trial count. Explain why correlated variants complicate this number.

### Friday · Measure selection instability

[Bailey et al. / The probability of backtest overfitting · §2.2, combinatorially symmetric cross-validation](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf)

Use eight development blocks and 20 fixed strategies. For each four-block selection rank its winner on the complement. Compare with chronological results. Keep this diagnostic away from the sealed block.

### Saturday · Challenge the referee

[statsmodels / Multiple testing methods · Family-wise and false discovery procedures](https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html)

Check leaks and duplicates on five seeds. Simulate 1,000 fresh null and 1,000 planted datasets. Report rejection rates and Monte Carlo error. Retain failures.

## Weekly evidence

A read-only evaluation specification, complete trial ledger and four challenge cases. Reject known leakage. A negative result on a clean trial is a valid finding.

## Extension

Extend to a seeded 800×20 matrix. Compare rank instability with a forward validation score. Explain why a hurdle chosen by hand is insufficient for a deflated Sharpe ratio.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=72)

[All weeks](../../README.md) · [Previous week](../week-40/) · [Next week](../week-42/)
