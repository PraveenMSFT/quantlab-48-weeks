# Week 06 · What counts as statistical evidence?

**Step 9 of 64** · Probability and statistical evidence · 1 Mar 2027 – 6 Mar 2027 · 10 hours

Complete a first pass through estimation, testing, prediction and selection. Use tiny examples here. Repeat these methods with dependent observations in later weeks.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-06) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06) · [Main guide, p. 42](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=42)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-06/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-06/lab.ipynb)

Use the **Socratic tutor** in the [tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-06) before the lab. The [tutor guide](../../TUTOR.md) explains diagnostics, practice and review.

## Weekly lab

**Separate estimation from statistical evidence**

A researcher has seven hits in ten trials, a small positive return estimate and twenty alternative strategies. How much evidence is there? Separate the likelihood from a prior, calculate the uncertainty of a mean and account for repeated testing. For every calculation, state what is treated as independent. Deliver a point estimate with its assumptions, a two-sided interval with an interpretation, and a simulation comparing nominal and family-wise error. In the written assessment explain why a promising point estimate can still be too uncertain for a decision.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L2 · Statistics](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/02-statistics/README.md) · Lesson · Quant Trading Math
2. [L2 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level02_statistics.py) · Code · Quant Trading Math
3. [2e · Bias & variance](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/06_machine_learning_process/03_bias_variance.ipynb) · Notebook · ML4T 2e · bias variance
4. [11.01 OLS](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/01_ols_inference.ipynb) · Notebook · ML4T 3e · ols inference

## Applied exercise

Keep the small examples for likelihood, priors, a mean test, ridge, scoring and multiple testing. Rebuild one OLS result using an intercept and residual checks.

In the notebook, implement **the two OLS normal equations**. Repeat after forcing the intercept to zero. Identify the diagnostic that can fail. Explain why passing the original checks says nothing about independent errors or unbiased causal estimates.

**Check your result**
Hand in the five existing cells and state the inferential claim, population and assumptions of each.

## Five two-hour sessions

### Monday · 1 Mar 2027 · Write a likelihood

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 10b and 15, MLE and conjugacy](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

For 7 successes in 10 trials derive the Bernoulli log likelihood, its derivative and the MLE. Compare with a Beta(2,2) prior. Explain the difference between estimate and posterior mean.

### Tuesday · 2 Mar 2027 · Test one declared effect

[MIT 18.05 / Problem sets 1–11 and solutions · PS8 Q1(d,e), PS9 Q1, PS10 Q5(a,c) as review](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Solve one power subpart now. For n = 25, mean 0.4 and s = 1, form a two-sided t interval around the mean. State the null, error types and a practically meaningful effect.

### Thursday · 4 Mar 2027 · Fit and shrink a regression

[James et al. / An Introduction to Statistical Learning, Python edition · §§3.1.1–3.1.3 and 6.2.1, ridge](https://www.statlearning.com/)

Reuse W05. Compare least squares and one fixed ridge penalty on a noisy training split. Centre features on training rows and leave the intercept unpenalised. Report held-out squared error.

### Friday · 5 Mar 2027 · Score a probability

[ISLP / Python lab notebooks by chapter · Ch. 4, lab §§4.7.1–4.7.2, Smarket](https://islp.readthedocs.io/en/latest/labs.html)

Fit logistic regression with two lagged features. Reserve the last year, exclude Today and compare Brier loss with the training prevalence. Inspect the most confident error and report its probability.

### Saturday · 6 Mar 2027 · Budget for false discoveries

[James et al. / An Introduction to Statistical Learning, Python edition · §§13.3.1–3 and 13.4.1–2](https://www.statlearning.com/)

For 20 independent true nulls at 5%, compute the chance of at least one rejection. Simulate 5,000 families. Contrast unadjusted tests with Bonferroni. Save all trial IDs.

## Weekly evidence

Five reproducible cells and a one-page interpretation. Explain which claim each test can support. Return in W13, W17, W27–30 and W39–42 for full validation.

## Extension

Extend to five cells by adding a fixed ridge comparison and a Brier score for probabilities (0.8, 0.4) against outcomes (1, 0). Explain why a forecast score and a null test answer different questions.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=256)

Run `python tools/check_course.py --week 06 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W05A](../week-05A/) · [W06A →](../week-06A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-06)
