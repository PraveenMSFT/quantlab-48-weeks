# Week 42 · Monitor evidence without repeated peeking

Build a valid sequential test on a binary teaching stream. Distinguish this controlled null from the much harder question of dependence in market returns.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-42) · [Main guide](../../guide/QuantLab.pdf#page=52)

## Weekly lab

**Observe a predeclared evidence boundary**

Assume that conditional on the past each binary outcome has probability at most one half of being a success. Choose a stake before seeing each outcome. Track cumulative evidence, record the first threshold crossing and allocate a family budget. Deliver one crossing trace and explain why a serially dependent sequence can violate this conditional null.

## Five two-hour sessions

### Monday · Derive a test process

[Ramdas et al. / Game-theoretic statistics and anytime-valid inference · §§2.2–2.6, test martingales and Ville’s inequality](https://arxiv.org/pdf/2210.01948)

Start with E = 1. For a binary observation multiply by 1 + λ(2X−1), with λ chosen from past data in [0,1]. Prove the conditional mean of the factor is at most one under the null.

### Tuesday · Compare stopping policies

[MIT 18.05 / Problem sets 1–11 and solutions · PS9 Q2, optional stopping](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Simulate 5,000 fair sequences of length 200. Compare a final test, repeated unadjusted one-sided binomial tests and the maximum e-process. Report crossing rates with Monte Carlo error bars.

### Thursday · Allocate a family budget

[Ramdas et al. / Game-theoretic statistics and anytime-valid inference · §2, threshold crossings and e-processes](https://arxiv.org/pdf/2210.01948)

Split 0.05 equally among five predeclared streams. Derive the new threshold. Simulate a persistent binary chain with long-run mean 0.5 and identify where the conditional null can fail.

### Friday · Measure evidence delay

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 17–19, power and test errors](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Repeat for success chances 0.52, 0.55 and 0.60. Compare two fixed λ choices. Report the fraction crossing by day 200 and censoring. Contrast with a hypothetical 60-day signal half-life.

### Saturday · Freeze the prospective protocol

[MLflow / Tracking runs and artifacts · Run parameters, metrics and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Create immutable records for prediction time, outcome maturity, rule version and score. Reject out-of-order or reused outcomes. Keep this binary exercise separate from the fixed return comparison.

## Weekly evidence

A sequential simulation and an append-only monitoring log. State the conditional null, betting rule, stopping boundary and family allocation before observing outcomes.

## Extension

Run 5,000 fair sequences and compare the frequency of any crossing with a test applied only at the end. Then repeat with a chain that copies its last state with probability 0.9.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=73)

[All weeks](../../README.md) · [Previous week](../week-41/) · [Next week](../week-43/)
