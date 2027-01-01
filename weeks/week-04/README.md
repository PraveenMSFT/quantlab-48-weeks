# Week 04 · Expected return, dependence and risk

Build a Monte Carlo check that can detect a wrong analytical answer. Keep outcome variability separate from uncertainty in the estimated mean.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-04) · [Main guide](../../guide/QuantLab.pdf#page=14)

## Weekly lab

**Reconcile analytic and simulated risk**

A binary payoff and a two-asset portfolio offer two independent checks on a risk engine. Derive their moments from first principles. Then ask how much of the difference between your formula and a simulation could be sampling error. Keep the spread of individual outcomes separate from the standard error of the estimated average. Submit the equations, a table for three sample sizes, and a short explanation of why increasing the number of simulations cannot rescue an incorrect correlation assumption.

## Five two-hour sessions

### Monday · Calculate payoff moments

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 3, Q3 and solution](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Use payoffs +2 and −1 with probabilities 0.6 and 0.4. Derive the first two moments by hand. Verify the variance with 10,000 draws and report the simulation error.

### Tuesday · Propagate covariance

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 7a–b, joint laws and correlation](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Derive the two-asset variance with the cross term. For 20% and 30% volatility, 50/50 weights and correlation 0.3, reconcile the matrix result with 20.37% volatility.

### Thursday · Separate regimes

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 5, Q3 and Q5](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Work one joint distribution. Split a payoff into calm and stressed states. Recover the overall mean and both terms in total variance. Explain the risk missed by averaging state variances.

### Friday · Check the central limit theorem

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 6b, LLN and CLT](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Simulate 1,000 independent sample means at n = 25, 100 and 400. Compare empirical dispersion to σ/√n. Repeat with overlapping windows and identify the broken assumption.

### Saturday · Optimise a toy decision

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 14, risk versus return](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For a fair-payout binary bet with win probability 0.55, maximise expected log growth over fractions 0 to 0.5. Derive the interior optimum and shift p to 0.49. Constrain fractions to be nonnegative.

## Weekly evidence

A seeded risk notebook with an analytic benchmark, Monte Carlo error bars and convergence plot. Explain why a larger sample cannot remove model bias.

## Extension

Simulate 1,000 independent means at n = 25, 100 and 400. Compare their dispersion with the analytic SE. Then reuse overlapping windows and explain which observations have become dependent.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=60)

[All weeks](../../README.md) · [Previous week](../week-03/) · [Next week](../week-05/)
