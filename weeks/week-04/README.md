# Week 04 · Expected return, dependence and risk

**Step 5 of 64** · Probability and statistical evidence · 1 Feb 2027 – 6 Feb 2027 · 10 hours

Build a Monte Carlo check that can detect a wrong analytical answer. Keep outcome variability separate from uncertainty in the estimated mean.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-04) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W04) · [Main guide, p. 28](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=28)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-04/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-04/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-04/lab.ipynb)

## Weekly lab

**Reconcile analytic and simulated risk**

A binary payoff and a two-asset portfolio offer two independent checks on a risk engine. Derive their moments from first principles. Then ask how much of the difference between your formula and a simulation could be sampling error. Keep the spread of individual outcomes separate from the standard error of the estimated average. Submit the equations, a table for three sample sizes, and a short explanation of why increasing the number of simulations cannot rescue an incorrect correlation assumption.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L1 · Probability](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/01-probability/README.md) · Lesson · Quant Trading Math
2. [L2 · Statistics](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/02-statistics/README.md) · Lesson · Quant Trading Math
3. [QuantEcon · CLT](https://intro.quantecon.org/lln_clt_intro.html) · Lesson · Awesome Quant
4. [05.00 Simulation](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/05_synthetic_data/00_classical_simulation.ipynb) · Notebook · ML4T 3e · classical simulation

## Applied exercise

Use L1.2–1.4 and L2.1 to derive variance of a sum. Compare common and independent shocks in the classical simulation. Read QuantEcon’s sample-mean example.

In the notebook, implement **a shared-shock error floor**. Adapt the QuantEcon sampling experiment. Draw the common shock once per replication, then one private shock per path. Compare empirical errors over 2,000 replications with both formulas. What would happen if you reused a single common shock for every replication?

**Check your result**
A fourfold path count should roughly halve Monte Carlo standard error under independence. Show one failure under shared shocks.

## Five two-hour sessions

### Monday · 1 Feb 2027 · Calculate payoff moments

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 3, Q3 and solution](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Use payoffs +2 and −1 with probabilities 0.6 and 0.4. Derive the first two moments by hand. Verify the variance with 10,000 draws and report the simulation error.

### Tuesday · 2 Feb 2027 · Propagate covariance

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 7a–b, joint laws and correlation](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Derive the two-asset variance with the cross term. For 20% and 30% volatility, 50/50 weights and correlation 0.3, reconcile the matrix result with 20.37% volatility.

### Thursday · 4 Feb 2027 · Separate regimes

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 5, Q3 and Q5](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Work one joint distribution. Split a payoff into calm and stressed states. Recover the overall mean and both terms in total variance. Explain the risk missed by averaging state variances.

### Friday · 5 Feb 2027 · Check the central limit theorem

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 6b, LLN and CLT](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Simulate 1,000 independent sample means at n = 25, 100 and 400. Compare empirical dispersion to σ/√n. Repeat with overlapping windows and identify the broken assumption.

### Saturday · 6 Feb 2027 · Optimise a toy decision

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 14, risk versus return](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For a fair-payout binary bet with win probability 0.55, maximise expected log growth over fractions 0 to 0.5. Derive the interior optimum and shift p to 0.49. Constrain fractions to be nonnegative.

## Weekly evidence

A seeded risk notebook with an analytic benchmark, Monte Carlo error bars and convergence plot. Explain why a larger sample cannot remove model bias.

## Extension

Simulate 1,000 independent means at n = 25, 100 and 400. Compare their dispersion with the analytic SE. Then reuse overlapping windows and explain which observations have become dependent.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=254)

Run `python tools/check_course.py --week 04 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W03A](../week-03A/) · [W04A →](../week-04A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-04)
