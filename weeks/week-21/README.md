# Week 21 · Execution quality and inventory risk

Use a small quote simulator to measure the trade-off between getting filled and trading just before the price moves against you.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-21) · [Main guide](../../guide/QuantLab.pdf#page=31)

## Weekly lab

**Stress inventory and queue assumptions**

A quoting strategy appears profitable when every eligible request fills instantly. Challenge this assumption by marking open inventory, measuring later price changes from the perspective of the trader and varying a simple latency rule. This exercise isolates the arithmetic of a replay model. It cannot determine your actual position in an exchange queue. Hand in a comparison of eligible requests, simulated fills and markouts, plus the inventory limit you would impose on the next simulation.

## Five two-hour sessions

### Monday · Build spread capture correctly

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, objective and inventory](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Start flat. Buy 10 at 99 and sell 6 at 101. Mark remaining inventory at 98. Derive cash, position and total value before any fees. Repeat after a per-share fee.

### Tuesday · Measure adverse selection

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, midquote and trade direction](https://arxiv.org/pdf/1011.6402)

Compute side × (future mid − fill price) for buys and sells at 1 and 10 seconds. Compare later moves from quote prices for filled versus all eligible quotes. Label missing future observations explicitly.

### Thursday · Shift quotes with inventory

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, reservation price](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Use r = m − qγσ²τ. Set m = 100, q = 5, γ = 0.1, σ² = 0.04 and τ = 1 in consistent units. Check r = 99.98 and reverse the inventory.

### Friday · Bound a fill assumption

[HftBacktest / Exchange and queue models · Exchange models and queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Replay a small order with conservative and permissive queue rules at 0, 1 and 10 ms. Compare fill share and post-fill markout. State which missing information prevents knowing the true queue.

### Saturday · Compare trading schedules

[Boyd et al. / Multi-period trading via convex optimization · §§2.3–2.4, trading and holding costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Split 100 units equally across four bins and compare with a predeclared volume profile. Price both on one synthetic tape. Double cost assumptions and charge for any unfinished quantity.

## Weekly evidence

An execution comparison with fill fraction, signed markout, inventory and cost. Reconcile non-fills and show sensitivity to queues, fees and latency.

## Extension

Compute a fill fraction and average signed markout for each latency and queue assumption. Show how scoring filled orders alone can hide lost opportunities. Add one request with no future quote.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=68)

[All weeks](../../README.md) · [Previous week](../week-20/) · [Next week](../week-22/)
