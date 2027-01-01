# Week 08 · From Brownian motion to simulated prices

Translate stochastic equations into discretised paths. Explain the Itô correction and separate simulation noise from time-step bias.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-08) · [Main guide](../../guide/QuantLab.pdf#page=18)

## Weekly lab

**Compare exact and Euler price paths**

A simulator reports a much larger error on coarse time steps. Decide how much of the difference is caused by discretisation. Use a single sequence of Brownian increments to construct several resolutions, then compare each Euler endpoint with its exact geometric Brownian motion counterpart. Preserve the same random shocks for each comparison. Submit a table with signed error and root mean squared error for each grid, plus a short note on whether a negative simulated price represents the intended model or an approximation failure.

## Five two-hour sessions

### Monday · Scale an increment

[MIT 18.642 / Financial mathematics, Fall 2024 lecture notes · Lecture 19_2, simulations of Brownian motion](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/)

Draw increments √Δt Z on [0,1]. Compare 16 and 256 steps. Check terminal variance near one and show how summing squared increments behaves as the mesh tightens.

### Tuesday · Apply Itô’s formula

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 18, Itô calculus](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For f(S) = log S write f′ and f″. Insert drift μS and diffusion σS. Account for the second-order term and predict its sign before running code.

### Thursday · Simulate a positive price

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 19 and 21, lognormal dynamics](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Start at 100 with annual μ = 0.08 and σ = 0.2. Simulate 10,000 exact one-year endpoints. Check the sample mean against 100 exp(0.08) using its Monte Carlo standard error.

### Friday · Add mean reversion

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 13 and 21, commodity models and SDEs](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Implement dX = κ(θ−X)dt + σdW. Compute the conditional mean and half-life for κ = 2 per year. Plot average paths from both sides of θ.

### Saturday · Measure discretisation error

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 21, stochastic differential equations](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Aggregate the same fine increments to 16, 64 and 256 steps. Compare Euler and exact lognormal terminal values. Stress a separate Euler step with Δt = 1 and Z = −6. Explain the negative price.

## Weekly evidence

A simulation notebook comparing exact and approximate paths with common shocks. Report terminal bias and root mean squared error at three step sizes.

## Extension

Keep the exact terminal law fixed while refining the grid. Explain why the signed error may approach zero even when individual paths remain wrong.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=63)

[All weeks](../../README.md) · [Previous week](../week-07/) · [Next week](../week-09/)
