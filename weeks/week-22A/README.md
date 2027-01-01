# Week 22A · Queue assumptions and non-fills

**Step 31 of 64** · Markets, replay and temporal graphs · 2 Aug 2027 – 7 Aug 2027 · 10 hours

Measure how cancellation placement alters queue priority, fills and implementation shortfall on one fixed order trace.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-22A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W22A) · [Main guide, p. 125](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=125)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-22A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-22A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-22A/lab.ipynb)

Build on [W22](../week-22/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Trace queue position and the cost of a non-fill**

A posted buy joins the back of one price level. Marketable sell flow consumes earlier orders first. A cancellation reduces displayed quantity, but aggregate feeds can hide whether it removed volume ahead of you. Enumerate both placements before assigning probabilities. For a buy, price slippage equals filled quantity times fill price minus the same quantity valued at decision price. Mark the remainder at a common deadline and add explicit fees. The replay assumes inserting your order does not change subsequent external orders.

### Worked example

At a decision price of 100, post 100 shares at 100.10 behind 80 shares. If a 20-share cancellation occurs behind you, 140 subsequent sells fill 60. The filled cost is 6. Mark the remaining 40 at 100.50 for another 20. If the cancellation is ahead, 80 fill and the total cost drops to 18 before fees.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html) · Library · Awesome Quant
2. [L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py) · Code · Quant Trading Math
3. [18.04 VWAP](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/04_vwap_twap_execution.ipynb) · Notebook · ML4T 3e · vwap twap execution
4. [03.04 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/04_itch_order_lifecycle_analysis.ipynb) · Notebook · ML4T 3e · itch order lifecycle analysis

## Five two-hour sessions

### Monday · 2 Aug 2027 · Freeze a short trace with a partial fill

[Queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Draw the level as earlier orders, your child order and later orders. Write a quantity invariant after each message.

### Tuesday · 3 Aug 2027 · Rebuild price-time priority by hand

[L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py) · Compare with [03.04 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/04_itch_order_lifecycle_analysis.ipynb)

Consume earlier volume first, cap executions at your live size and account for any residual sell volume behind you.

### Thursday · 5 Aug 2027 · Compare conservative and probabilistic cancellation placement

[18.04 VWAP](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/04_vwap_twap_execution.ipynb) · Compare with [Queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Enumerate the two feasible cancellation outcomes. Plot expected fills as the probability of an earlier cancellation varies from zero to one.

### Friday · 6 Aug 2027 · Stress latency, fees and unfilled opportunity cost

[03.04 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/04_itch_order_lifecycle_analysis.ipynb) · Compare with [18.04 VWAP](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/04_vwap_twap_execution.ipynb)

Replay a delayed arrival with twenty more shares ahead. Add one cent per executed share and recalculate both outcomes.

### Saturday · 7 Aug 2027 · Reconcile shortfall and inventory at a common horizon

[Queue models](https://hftbacktest.readthedocs.io/en/latest/order_fill.html) · Compare with [L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py)

Hand in the event ledger, inventory, available cash and opportunity cost. Explain why a non-fill can improve a buy result.

## Weekly evidence

Buy 100 at a reference of 100. Fill 60 at 100.10 and mark the unfilled 40 at 100.50. Recover 6 + 20 = 26 before fees and state the impact assumption.

## Check your assumptions

Verify that both placements are feasible given displayed volume on each side. Use the same horizon for non-fills. A price-level tape alone cannot identify cancellation location, market impact, or the timestamp at which your order reached the matching engine.

Run `python tools/check_course.py --week 22A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W22](../week-22/) · [W23 →](../week-23/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-22A)
