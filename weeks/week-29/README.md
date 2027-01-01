# Week 29 · Strategies, allocation and costs

**Step 42 of 64** · Forecasting and strategy validation · 18 Oct 2027 – 23 Oct 2027 · 10 hours

Give each decision a benchmark and a risk limit. Compare inventory control, a simple daily rule and an allocation overlay on their own data.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-29) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W29) · [Main guide, p. 164](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=164)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-29/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-29/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-29/lab.ipynb)

## Weekly lab

**Rebalance from drifted weights and charge both sides**

A two-asset portfolio drifts after a large price move. Rebalancing to the same target still costs money. Calculate pre-trade weights, trading costs and the minimum-variance allocation under a weight cap. Compare the candidate with equal weighting on identical observations and separate the effect of changed positions from the effect of changing only cost assumptions. Submit a weight ledger with explicit units and one pair of strategies whose gross and net rankings differ.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L8 · Portfolio risk](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/08-portfolio-risk/README.md) · Lesson · Quant Trading Math
2. [17.02 Weights](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/17_portfolio_construction/02_mean_variance_optimization.ipynb) · Notebook · ML4T 3e · mean variance optimization
3. [18.10 Net P&L](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/10_gross_vs_net_performance.ipynb) · Notebook · ML4T 3e · gross vs net performance
4. [PyPortfolioOpt](https://github.com/PyPortfolio/PyPortfolioOpt) · Library · Awesome Quant

## Applied exercise

Use L8.3–8.5 and the allocation example to reconcile inventory control, one daily rule and a portfolio overlay separately. State the benchmark and turnover convention.

In the notebook, implement **a cash-aware allocation change**. Compare the hand ledger with the optimizer’s target weights and an equal-weight baseline. Charge fees from cash and flag any financing need. Explain when a half-turnover convention would give a different answer.

**Check your result**
Show cash, gross and net exposure, fees and an equal-weight comparator. Never pool incompatible frequencies.

## Five two-hour sessions

### Monday · 18 Oct 2027 · Bound inventory

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, inventory and reservation prices](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Replay symmetric quotes against inventory-skewed quotes on W21’s tape. Compare peak position, fill rate and marked P&L. Use the same maximum absolute inventory for both.

### Tuesday · 19 Oct 2027 · Compare two signal families

[Forecasting, Python ed. / Ch. 9, ARIMA · §§9.1–9.3, stationarity and AR models](https://otexts.com/fpppy/09-arima.html)

Use W27’s synthetic spread to illustrate mean reversion. Separately apply a fixed 20-session momentum rank to industries. Specify what would falsify each idea before plotting returns.

### Thursday · 21 Oct 2027 · Optimise with constraints

[Boyd et al. / Multi-period trading via convex optimization · §§4.1–4.5, risk, forecasts and constraints](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Estimate covariance using only past data. Solve a long-only minimum-variance problem with a 25% weight cap across ten industries. Check feasibility, sum of weights and sensitivity to the lookback.

### Friday · 22 Oct 2027 · Account for turnover

[Cvxportfolio / Transaction and holding costs · TransactionCost, linear component](https://www.cvxportfolio.com/en/stable/costs.html)

Compare drifted pre-trade weights with targets. Run hypothetical 0, 5 and 20 bp per dollar traded. Charge buys and sells consistently. Show one case where the gross ranking reverses.

### Saturday · 23 Oct 2027 · Stress the allocation

[PyPortfolioOpt / Black-Litterman allocation · Priors, views and uncertainty](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

On toy assets compare equal weights, constrained weights and one weak view. Double correlations within a valid covariance construction. Compute market exposure and discuss what risk remains after hedging.

## Weekly evidence

Three small comparisons and a weight ledger. Reconcile exposures, turnover, costs and residual cash. Explain why returns at different horizons cannot simply be pooled.

## Extension

Compare 0, 5 and 20 bp per dollar for both portfolios. Extend the problem to ten assets with a covariance matrix and a 25% cap. Explain why clipping and renormalising may violate the cap.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=263)

Run `python tools/check_course.py --week 29 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W28B](../week-28B/) · [W29A →](../week-29A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-29)
