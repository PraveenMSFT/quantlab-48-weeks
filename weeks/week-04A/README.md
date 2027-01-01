# Week 04A · Sampling error and coverage

**Step 6 of 64** · Probability and statistical evidence · 8 Feb 2027 – 13 Feb 2027 · 10 hours

Measure confidence interval coverage and its Monte Carlo uncertainty under independence, heavy tails and serial dependence.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-04A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W04A) · [Main guide, p. 32](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=32)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-04A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-04A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-04A/lab.ipynb)

Build on [W04](../week-04/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Measure coverage under dependence**

The variance of a sum is the sum of the variances plus twice the covariances of distinct pairs. Dividing by the square of sample size gives the variance of the mean. Independent draws with unit variance produce a standard error of one over the square root of sample size. Positive serial correlation adds covariance terms. A coverage experiment repeats the entire sampling procedure and counts intervals containing a fixed population mean. Its own simulation error comes from independent repetitions of the experiment. More repetitions improve the precision of a coverage estimate even when the interval construction is wrong.

### Worked example

For 5,000 independent repetitions with 95% coverage, the standard error of the observed fraction is sqrt(0.95 x 0.05 / 5000) = 0.00308. Report this as 0.31 percentage points. For independent unit-variance draws, increasing the sample size from 25 to 100 reduces the standard error of the mean from 0.20 to 0.10.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py) · Code · Quant Trading Math
2. [QuantEcon · CLT](https://intro.quantecon.org/lln_clt_intro.html) · Lesson · Awesome Quant
3. [05.00 Simulation](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/05_synthetic_data/00_classical_simulation.ipynb) · Notebook · ML4T 3e · classical simulation
4. [L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py) · Test · Quant Trading Math

## Five two-hour sessions

### Monday · 8 Feb 2027 · Derive the variance of an independent sample mean

[L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py)

Count covariance pairs at each positive lag and derive the exact finite-sample variance for unit-variance stationary autoregressive observations.

### Tuesday · 9 Feb 2027 · Simulate 5,000 samples at n = 25 and 100

[QuantEcon · CLT](https://intro.quantecon.org/lln_clt_intro.html)

Draw one independent series per repetition. Compare the measured standard deviation of sample means against its theoretical value.

### Thursday · 11 Feb 2027 · Estimate coverage of a nominal 95% interval

[05.00 Simulation](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/05_synthetic_data/00_classical_simulation.ipynb)

Hold the population mean fixed at zero. Count which intervals cover it and attach a simulation standard error.

### Friday · 12 Feb 2027 · Repeat under heavy tails and serial dependence

[L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py) · Compare with [05.00 Simulation](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/05_synthetic_data/00_classical_simulation.ipynb)

Compare standardized Student draws with serially dependent Gaussian draws. Run both sample sizes using the same nominal coverage.

### Saturday · 13 Feb 2027 · Separate numerical error from model error

[L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py) · Compare with [L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py)

Replace the independence width with the known autoregressive width. Report which discrepancy shrinks when repetitions increase fourfold.

## Weekly evidence

Report coverage with its own Monte Carlo error. Explain why the square-root rule can fail.

## Check your assumptions

Resetting a seed inside the repetition loop can generate thousands of identical samples. Distinguish interval width, empirical coverage and Monte Carlo uncertainty. Standardize the heavy-tailed law so a change of scale does not explain the result.

Run `python tools/check_course.py --week 04A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W04](../week-04/) · [W05 →](../week-05/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-04A)
