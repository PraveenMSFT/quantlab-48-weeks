# Week 08 · From Brownian motion to simulated prices

**Step 13 of 64** · Paths, pricing and hedging · 29 Mar 2027 – 3 Apr 2027 · 10 hours

Translate stochastic equations into discretised paths. Explain the Itô correction and separate simulation noise from time-step bias.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-08) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W08) · [Main guide, p. 56](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=56)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-08/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-08/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-08/lab.ipynb)

## Weekly lab

**Compare exact and Euler price paths**

A simulator reports a much larger error on coarse time steps. Decide how much of the difference is caused by discretisation. Use a single sequence of Brownian increments to construct several resolutions, then compare each Euler endpoint with its exact geometric Brownian motion counterpart. Preserve the same random shocks for each comparison. Submit a table with signed error and root mean squared error for each grid, plus a short note on whether a negative simulated price represents the intended model or an approximation failure.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L6 · Random paths](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/06-stochastic-calculus/README.md) · Lesson · Quant Trading Math
2. [L4 · Optimization](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/04-calculus-optimization/README.md) · Lesson · Quant Trading Math
3. [MIT lecture 18](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-18-ito-calculus/) · Video · Quant Trading Math
4. [Monte Carlo · L22](https://paperswithbacktest.com/videos/2Uwq-_Sysw0) · Video · Papers With Backtest

## Applied exercise

Use L6.2–6.4 and Jensen’s inequality. Derive log-price drift, then compare exact and Euler paths with identical shocks at three time steps.

In the notebook, implement **a coupled price step**. In the Monte Carlo exercise, group fine Brownian increments into pairs for coarser paths. For three step sizes report mean signed terminal error and root mean squared error separately. Explain why increasing the number of simulations need not remove Euler bias.

**Check your result**
Plot terminal bias separately from root mean squared error. Explain which error changes with more paths.

## Five two-hour sessions

### Monday · 29 Mar 2027 · Scale an increment

[MIT 18.642 / Financial mathematics, Fall 2024 lecture notes · Lecture 19_2, simulations of Brownian motion](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/)

Draw increments √Δt Z on [0,1]. Compare 16 and 256 steps. Check terminal variance near one and show how summing squared increments behaves as the mesh tightens.

### Tuesday · 30 Mar 2027 · Apply Itô’s formula

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 18, Itô calculus](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For f(S) = log S write f′ and f″. Insert drift μS and diffusion σS. Account for the second-order term and predict its sign before running code.

### Thursday · 1 Apr 2027 · Simulate a positive price

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 19 and 21, lognormal dynamics](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Start at 100 with annual μ = 0.08 and σ = 0.2. Simulate 10,000 exact one-year endpoints. Check the sample mean against 100 exp(0.08) using its Monte Carlo standard error.

### Friday · 2 Apr 2027 · Add mean reversion

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 13 and 21, commodity models and SDEs](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Implement dX = κ(θ−X)dt + σdW. Compute the conditional mean and half-life for κ = 2 per year. Plot average paths from both sides of θ.

### Saturday · 3 Apr 2027 · Measure discretisation error

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 21, stochastic differential equations](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Aggregate the same fine increments to 16, 64 and 256 steps. Compare Euler and exact lognormal terminal values. Stress a separate Euler step with Δt = 1 and Z = −6. Explain the negative price.

## Weekly evidence

A simulation notebook comparing exact and approximate paths with common shocks. Report terminal bias and root mean squared error at three step sizes.

## Extension

Keep the exact terminal law fixed while refining the grid. Explain why the signed error may approach zero even when individual paths remain wrong.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=257)

Run `python tools/check_course.py --week 08 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W07](../week-07/) · [W09 →](../week-09/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-08)
