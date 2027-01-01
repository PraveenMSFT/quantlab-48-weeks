# Week 41 · A fixed-sample statistical referee

**Step 56 of 64** · Independent review and capstone · 24 Jan 2028 – 29 Jan 2028 · 10 hours

Move the admission rule outside the proposing agent. Freeze the primary outcome, validation design and data boundary before anyone sees the final result.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-41) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W41) · [Main guide, p. 218](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=218)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-41/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-41/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-41/lab.ipynb)

## Weekly lab

**Audit selection before opening a holdout**

Before revealing any sealed period, test three parts of the evaluation process on synthetic inputs. Purge overlapping labels, compare two explicit Sharpe hurdles and examine whether winners reverse rank outside their selection blocks. Deliver the retained training dates, a probability calculation and a selection-instability estimate. Keep the research and final evaluation procedures separate.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [16.12 DSR](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/12_dsr_validation.ipynb) · Notebook · ML4T 3e · dsr validation
2. [Sharpe audit](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/check.py#L143-L176) · Code · Quant Trading Math
3. [Factor selection](https://people.duke.edu/~charvey/Research/Published_Papers/P118_and_the_cross.PDF) · Paper · Supplement
4. [Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf) · Paper · Papers With Backtest

## Applied exercise

Freeze the primary outcome and trial family. Reconcile the deflated Sharpe example with selection history. Keep the independent reviewer outside the proposing agent.

In the notebook, implement **a predeclared review gate**. Compare the family-wise error question with the deflated Sharpe benchmark. Document the dispersion and cross-trial dependence assumptions separately. Preserve a clean inconclusive result and show why an impressive return cannot cure leakage.

**Check your result**
Four challenge cases including leakage and a valid null result. The reviewer must reject timing contamination regardless of returns.

## Five two-hour sessions

### Monday · 24 Jan 2028 · Separate the roles

[W3C / PROV model primer · §§2.5–2.8, responsibility and provenance](https://www.w3.org/TR/prov-primer/)

Assign proposer, verifier and reviewer roles. Commit the primary endpoint, effect floor, baseline, split, trial family and failure rules. Give only the verifier access to the sealed evaluation data.

### Tuesday · 25 Jan 2028 · Purge overlapping labels

[scikit-learn / TimeSeriesSplit · Temporal splits and the gap parameter](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Use W28’s date groups. Exclude training labels that reach a test interval. For nonchronological diagnostic folds, also exclude a declared post-test buffer where appropriate. Verify every pair of windows.

### Thursday · 27 Jan 2028 · Account for selected Sharpe

[Bailey & López de Prado / The deflated Sharpe ratio · Expected maximum and deflated Sharpe equations](https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf)

Use a single return frequency. Record sample length, skewness, ordinary kurtosis and dispersion of trial Sharpe ratios. Vary the effective trial count. Explain why correlated variants complicate this number.

### Friday · 28 Jan 2028 · Measure selection instability

[Bailey et al. / The probability of backtest overfitting · §2.2, combinatorially symmetric cross-validation](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf)

Use eight development blocks and 20 fixed strategies. For each four-block selection rank its winner on the complement. Compare with chronological results. Keep this diagnostic away from the sealed block.

### Saturday · 29 Jan 2028 · Challenge the referee

[statsmodels / Multiple testing methods · Family-wise and false discovery procedures](https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html)

Check leaks and duplicates on five seeds. Simulate 1,000 fresh null and 1,000 planted datasets. Report rejection rates and Monte Carlo error. Retain failures.

## Weekly evidence

A read-only evaluation specification, complete trial ledger and four challenge cases. Reject known leakage. A negative result on a clean trial is a valid finding.

## Extension

Extend to a seeded 800×20 matrix. Compare rank instability with a forward validation score. Explain why a hurdle chosen by hand is insufficient for a deflated Sharpe ratio.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=266)

Run `python tools/check_course.py --week 41 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W40](../week-40/) · [W41A →](../week-41A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-41)
