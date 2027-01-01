# Week 21 · Execution quality and inventory risk

**Step 29 of 64** · Markets, replay and temporal graphs · 19 Jul 2027 – 24 Jul 2027 · 10 hours

Use a small quote simulator to measure the trade-off between getting filled and trading just before the price moves against you.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-21) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W21) · [Main guide, p. 117](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=117)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-21/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-21/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-21/lab.ipynb)

## Weekly lab

**Stress inventory and queue assumptions**

A quoting strategy appears profitable when every eligible request fills instantly. Challenge this assumption by marking open inventory, measuring later price changes from the perspective of the trader and varying a simple latency rule. This exercise isolates the arithmetic of a replay model. It cannot determine your actual position in an exchange queue. Hand in a comparison of eligible requests, simulated fills and markouts, plus the inventory limit you would impose on the next simulation.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L9 · Execution](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/09-microstructure-and-execution/README.md) · Lesson · Quant Trading Math
2. [18.04 VWAP](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/04_vwap_twap_execution.ipynb) · Notebook · ML4T 3e · vwap twap execution
3. [Queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html) · Library · Awesome Quant

## Applied exercise

Use L9.3–9.5 to compare time-weighted and volume-weighted schedules. Vary queue position and latency with one fixed order stream.

In the notebook, implement **a FIFO queue stress test**. Apply this convention to time-weighted and forecast-volume-weighted child orders. Never reuse the same traded volume for two orders. Record fill fractions, inventory, fees and signed post-fill movement at the same horizon.

**Check your result**
Report fills, non-fills, inventory, fees and signed post-fill price movement on a common horizon.

## Five two-hour sessions

### Monday · 19 Jul 2027 · Build spread capture correctly

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, objective and inventory](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Start flat. Buy 10 at 99 and sell 6 at 101. Mark remaining inventory at 98. Derive cash, position and total value before any fees. Repeat after a per-share fee.

### Tuesday · 20 Jul 2027 · Measure adverse selection

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, midquote and trade direction](https://arxiv.org/pdf/1011.6402)

Compute side × (future mid − fill price) for buys and sells at 1 and 10 seconds. Compare later moves from quote prices for filled versus all eligible quotes. Label missing future observations explicitly.

### Thursday · 22 Jul 2027 · Shift quotes with inventory

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, reservation price](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Use r = m − qγσ²τ. Set m = 100, q = 5, γ = 0.1, σ² = 0.04 and τ = 1 in consistent units. Check r = 99.98 and reverse the inventory.

### Friday · 23 Jul 2027 · Bound a fill assumption

[HftBacktest / Exchange and queue models · Exchange models and queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Replay a small order with conservative and permissive queue rules at 0, 1 and 10 ms. Compare fill share and post-fill markout. State which missing information prevents knowing the true queue.

### Saturday · 24 Jul 2027 · Compare trading schedules

[Boyd et al. / Multi-period trading via convex optimization · §§2.3–2.4, trading and holding costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Split 100 units equally across four bins and compare with a predeclared volume profile. Price both on one synthetic tape. Double cost assumptions and charge for any unfinished quantity.

## Weekly evidence

An execution comparison with fill fraction, signed markout, inventory and cost. Reconcile non-fills and show sensitivity to queues, fees and latency.

## Extension

Compute a fill fraction and average signed markout for each latency and queue assumption. Show how scoring filled orders alone can hide lost opportunities. Add one request with no future quote.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 21 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W20](../week-20/) · [W22 →](../week-22/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-21)
