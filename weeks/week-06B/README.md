# Week 06B · Selection, shrinkage and calibration

**Step 11 of 64** · Probability and statistical evidence · 15 Mar 2027 – 20 Mar 2027 · 10 hours

Control false discoveries across candidate signals and evaluate probability calibration on unseen dates.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-06B) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06B) · [Main guide, p. 49](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=49)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06B/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06B/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-06B/lab.ipynb)

Build on [W06](../week-06/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Audit a family of signals and a probability forecast**

With independent tests under true nulls, the probability of no false rejection is the product of individual non-rejection probabilities. Exact copies behave as one test. Bonferroni controls the probability of any false rejection under arbitrary dependence with valid p-values. Benjamini–Hochberg instead controls the expected fraction of false discoveries under independence or suitable positive dependence. After fixing the family, separate testing from prediction. Ridge penalizes the size of fitted coefficients. Logistic regression maps a score to a probability. Compare both forecasts against a historical base rate and inspect where calibration fails on future observations.

### Worked example

At 5% size, 20 independent true nulls have probability 1 − 0.95²⁰ = 64.15% of at least one false rejection. If all 20 are copies, the probability stays 5%. With four p-values of 0.01, 0.024, 0.06 and 0.8, Bonferroni rejects one at 5% while the step-up procedure rejects two.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py) · Test · Quant Trading Math
2. [07.07 Selection](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/07_multiple_testing.ipynb) · Notebook · ML4T 3e · multiple testing
3. [11.02 Penalties](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/02_regularization_paths.ipynb) · Notebook · ML4T 3e · regularization paths
4. [11.03 Logit](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/03_logistic_classification.ipynb) · Notebook · ML4T 3e · logistic classification

## Five two-hour sessions

### Monday · 15 Mar 2027 · Generate 20 null signals with independent noise

[L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py)

Derive the independence benchmark and simulate 5,000 families of twenty standard normal scores with one-sided p-values.

### Tuesday · 16 Mar 2027 · Repeat with one common factor, then exact copies

[07.07 Selection](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/07_multiple_testing.ipynb)

Increase common-factor loading from zero to one. Compare false-rejection frequencies with the exact-copy limit and record Monte Carlo error.

### Thursday · 18 Mar 2027 · Compare Bonferroni with Benjamini–Hochberg on fixed families

[11.02 Penalties](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/02_regularization_paths.ipynb) · Compare with [07.07 Selection](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/07_multiple_testing.ipynb)

Implement single-step and step-up procedures. Use an unsorted fixture and return the original indices of rejected hypotheses.

### Friday · 19 Mar 2027 · Train ridge and logistic baselines on past data

[11.03 Logit](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/03_logistic_classification.ipynb) · Compare with [11.02 Penalties](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/02_regularization_paths.ipynb)

Split a synthetic binary series in date order. Train a penalized linear model and logistic model with unpenalized intercepts.

### Saturday · 20 Mar 2027 · Score future probabilities against a training-only base rate

[L2 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level02.py) · Compare with [11.03 Logit](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/03_logistic_classification.ipynb)

Compare held-out Brier scores and five calibration bins. Report the training base rate even if both fitted models lose.

## Weekly evidence

Recover 64.15% versus 5% for independent versus duplicate tests. Report Brier loss and bin counts, including failures.

## Check your assumptions

A p-value is a tail probability under a null model. It does not estimate the probability that a prediction is true. Avoid fitting the baseline on future labels, tuning on the final period or silently discarding empty calibration bins.

Run `python tools/check_course.py --week 06B --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W06A](../week-06A/) · [W07 →](../week-07/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-06B)
