# Week 06 · What counts as statistical evidence?

Complete a first pass through estimation, testing, prediction and selection. Use tiny examples here. Repeat these methods with dependent observations in later weeks.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-06) · [Main guide](../../guide/QuantLab.pdf#page=16)

## Weekly lab

**Separate estimation from statistical evidence**

A researcher has seven hits in ten trials, a small positive return estimate and twenty alternative strategies. How much evidence is there? Separate the likelihood from a prior, calculate the uncertainty of a mean and account for repeated testing. For every calculation, state what is treated as independent. Deliver a point estimate with its assumptions, a two-sided interval with an interpretation, and a simulation comparing nominal and family-wise error. In the written assessment explain why a promising point estimate can still be too uncertain for a decision.

## Five two-hour sessions

### Monday · Write a likelihood

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 10b and 15, MLE and conjugacy](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

For 7 successes in 10 trials derive the Bernoulli log likelihood, its derivative and the MLE. Compare with a Beta(2,2) prior. Explain the difference between estimate and posterior mean.

### Tuesday · Test one declared effect

[MIT 18.05 / Problem sets 1–11 and solutions · PS8 Q1(d,e), PS9 Q1, PS10 Q5(a,c) as review](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Solve one power subpart now. For n = 25, mean 0.4 and s = 1, form a two-sided t interval around the mean. State the null, error types and a practically meaningful effect.

### Thursday · Fit and shrink a regression

[James et al. / An Introduction to Statistical Learning, Python edition · §§3.1.1–3.1.3 and 6.2.1, ridge](https://www.statlearning.com/)

Reuse W05. Compare least squares and one fixed ridge penalty on a noisy training split. Centre features on training rows and leave the intercept unpenalised. Report held-out squared error.

### Friday · Score a probability

[ISLP / Python lab notebooks by chapter · Ch. 4, lab §§4.7.1–4.7.2, Smarket](https://islp.readthedocs.io/en/latest/labs.html)

Fit logistic regression with two lagged features. Reserve the last year, exclude Today and compare Brier loss with the training prevalence. Inspect the most confident error and report its probability.

### Saturday · Budget for false discoveries

[James et al. / An Introduction to Statistical Learning, Python edition · §§13.3.1–3 and 13.4.1–2](https://www.statlearning.com/)

For 20 independent true nulls at 5%, compute the chance of at least one rejection. Simulate 5,000 families. Contrast unadjusted tests with Bonferroni. Save all trial IDs.

## Weekly evidence

Five reproducible cells and a one-page interpretation. Explain which claim each test can support. Return in W13, W17, W27–30 and W39–42 for full validation.

## Extension

Extend to five cells by adding a fixed ridge comparison and a Brier score for probabilities (0.8, 0.4) against outcomes (1, 0). Explain why a forecast score and a null test answer different questions.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=62)

[All weeks](../../README.md) · [Previous week](../week-05/) · [Next week](../week-07/)
