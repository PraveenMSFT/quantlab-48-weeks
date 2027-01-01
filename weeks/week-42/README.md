# Week 42 · Monitor evidence without repeated peeking

**Step 58 of 64** · Independent review and capstone · 7 Feb 2028 – 12 Feb 2028 · 10 hours

Build a valid sequential test on a binary teaching stream. Distinguish this controlled null from the much harder question of dependence in market returns.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-42) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W42) · [Main guide, p. 225](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=225)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-42/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-42/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-42/lab.ipynb)

## Weekly lab

**Observe a predeclared evidence boundary**

Assume that conditional on the past each binary outcome has probability at most one half of being a success. Choose a stake before seeing each outcome. Track cumulative evidence, record the first threshold crossing and allocate a family budget. Deliver one crossing trace and explain why a serially dependent sequence can violate this conditional null.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [26.02 Online](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/02_online_drift_detection.ipynb) · Notebook · ML4T 3e · online drift detection
2. [19.07 Drift](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/19_risk_management/07_drift_detection.ipynb) · Notebook · ML4T 3e · drift detection
3. [Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf) · Paper · Papers With Backtest

## Applied exercise

Treat drift alarms as candidate alerts. Derive the existing valid binary sequential rule separately. Simulate its rejection rate against repeated fixed-sample testing.

In the notebook, implement **a family-adjusted stopping boundary**. Run the original fair-path simulation with both the sequential boundary and repeated unadjusted fixed-sample tests. Use common paths and report Monte Carlo uncertainty. Contrast the stopping record with the ML4T drift detector’s operational alerts.

**Check your result**
Predeclare the conditional null, threshold and family allocation. Explain why a drift alarm cannot certify an investment effect.

## Five two-hour sessions

### Monday · 7 Feb 2028 · Derive a test process

[Ramdas et al. / Game-theoretic statistics and anytime-valid inference · §§2.2–2.6, test martingales and Ville’s inequality](https://arxiv.org/pdf/2210.01948)

Start with E = 1. For a binary observation multiply by 1 + λ(2X−1), with λ chosen from past data in [0,1]. Prove the conditional mean of the factor is at most one under the null.

### Tuesday · 8 Feb 2028 · Compare stopping policies

[MIT 18.05 / Problem sets 1–11 and solutions · PS9 Q2, optional stopping](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Simulate 5,000 fair sequences of length 200. Compare a final test, repeated unadjusted one-sided binomial tests and the maximum e-process. Report crossing rates with Monte Carlo error bars.

### Thursday · 10 Feb 2028 · Allocate a family budget

[Ramdas et al. / Game-theoretic statistics and anytime-valid inference · §2, threshold crossings and e-processes](https://arxiv.org/pdf/2210.01948)

Split 0.05 equally among five predeclared streams. Derive the new threshold. Simulate a persistent binary chain with long-run mean 0.5 and identify where the conditional null can fail.

### Friday · 11 Feb 2028 · Measure evidence delay

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 17–19, power and test errors](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Repeat for success chances 0.52, 0.55 and 0.60. Compare two fixed λ choices. Report the fraction crossing by day 200 and censoring. Contrast with a hypothetical 60-day signal half-life.

### Saturday · 12 Feb 2028 · Freeze the prospective protocol

[MLflow / Tracking runs and artifacts · Run parameters, metrics and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Create immutable records for prediction time, outcome maturity, rule version and score. Reject out-of-order or reused outcomes. Keep this binary exercise separate from the fixed return comparison.

## Weekly evidence

A sequential simulation and an append-only monitoring log. State the conditional null, betting rule, stopping boundary and family allocation before observing outcomes.

## Extension

Run 5,000 fair sequences and compare the frequency of any crossing with a test applied only at the end. Then repeat with a chain that copies its last state with probability 0.9.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=267)

Run `python tools/check_course.py --week 42 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W41A](../week-41A/) · [W43 →](../week-43/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-42)
