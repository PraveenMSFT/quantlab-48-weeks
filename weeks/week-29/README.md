# Week 29 · Strategies, allocation and costs

Give each decision a benchmark and a risk limit. Compare inventory control, a simple daily rule and an allocation overlay on their own data.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-29) · [Main guide](../../guide/QuantLab.pdf#page=39)

## Weekly lab

**Rebalance from drifted weights and charge both sides**

A two-asset portfolio drifts after a large price move. Rebalancing to the same target still costs money. Calculate pre-trade weights, trading costs and the minimum-variance allocation under a weight cap. Compare the candidate with equal weighting on identical observations and separate the effect of changed positions from the effect of changing only cost assumptions. Submit a weight ledger with explicit units and one pair of strategies whose gross and net rankings differ.

## Five two-hour sessions

### Monday · Bound inventory

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, inventory and reservation prices](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Replay symmetric quotes against inventory-skewed quotes on W21’s tape. Compare peak position, fill rate and marked P&L. Use the same maximum absolute inventory for both.

### Tuesday · Compare two signal families

[Forecasting, Python ed. / Ch. 9, ARIMA · §§9.1–9.3, stationarity and AR models](https://otexts.com/fpppy/09-arima.html)

Use W27’s synthetic spread to illustrate mean reversion. Separately apply a fixed 20-session momentum rank to industries. Specify what would falsify each idea before plotting returns.

### Thursday · Optimise with constraints

[Boyd et al. / Multi-period trading via convex optimization · §§4.1–4.5, risk, forecasts and constraints](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Estimate covariance using only past data. Solve a long-only minimum-variance problem with a 25% weight cap across ten industries. Check feasibility, sum of weights and sensitivity to the lookback.

### Friday · Account for turnover

[Cvxportfolio / Transaction and holding costs · TransactionCost, linear component](https://www.cvxportfolio.com/en/stable/costs.html)

Compare drifted pre-trade weights with targets. Run hypothetical 0, 5 and 20 bp per dollar traded. Charge buys and sells consistently. Show one case where the gross ranking reverses.

### Saturday · Stress the allocation

[PyPortfolioOpt / Black-Litterman allocation · Priors, views and uncertainty](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

On toy assets compare equal weights, constrained weights and one weak view. Double correlations within a valid covariance construction. Compute market exposure and discuss what risk remains after hedging.

## Weekly evidence

Three small comparisons and a weight ledger. Reconcile exposures, turnover, costs and residual cash. Explain why returns at different horizons cannot simply be pooled.

## Extension

Compare 0, 5 and 20 bp per dollar for both portfolios. Extend the problem to ten assets with a covariance matrix and a 25% cap. Explain why clipping and renormalising may violate the cap.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=69)

[All weeks](../../README.md) · [Previous week](../week-28/) · [Next week](../week-30/)
