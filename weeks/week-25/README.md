# Week 25 · Explain a trade from the event log

**Step 35 of 64** · Markets, replay and temporal graphs · 30 Aug 2027 – 4 Sep 2027 · 10 hours

Turn the simulator into an audit trail. Connect many fills to one decision and separate market movement, execution price and explicit fees.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-25) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W25) · [Main guide, p. 139](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=139)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-25/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-25/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-25/lab.ipynb)

## Weekly lab

**Trace a disputed fill and reconcile the daily mark**

Two executions share a decision. Each references multiple objects in the trace, making an accidental many-to-many join capable of multiplying reported profit. Deduplicate fills by business identifier, split marked profit into inventory movement, execution contribution and explicit fees, and detect impossible events. Use cents throughout. Submit the three-component attribution with an independent reconciliation and a list of event IDs needing review before this report could be trusted.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [25.07 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/07_order_state_machine.ipynb) · Notebook · ML4T 3e · order state machine
2. [18.01 Costs](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/01_cost_taxonomy.ipynb) · Notebook · ML4T 3e · cost taxonomy
3. [18.10 Net P&L](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/18_transaction_costs/10_gross_vs_net_performance.ipynb) · Notebook · ML4T 3e · gross vs net performance

## Applied exercise

Follow one simulated decision into many fills. Reconstruct the price movement, execution slippage and fees without double counting the spread.

In the notebook, implement **a signed attribution ledger**. Independently reconcile cash plus closing inventory against this decomposition. Attach each component to its decision and fill IDs. Explain where a separate spread charge would double count the same price effect.

**Check your result**
Equity change reconciles to the smallest accounting unit. Each cost traces to a specific event and decision.

## Five two-hour sessions

### Monday · 30 Aug 2027 · Represent shared objects

[OCEL 2.0 / Objects, events and relationships · OCEL 2.0, event-to-object relations](https://www.ocel-standard.org/)

Create two orders linked to one decision and three fills. Link each event to an instrument and policy version. Count distinct fills before and after joining the two tables.

### Tuesday · 31 Aug 2027 · Trace a parent request

[OpenTelemetry / Traces and spans · Spans and links](https://opentelemetry.io/docs/concepts/signals/traces/)

Follow a partial fill back to its parent, source claim, policy and book state. Add a retry with the same business ID. Separate a second trace attempt from a new economic event.

### Thursday · 2 Sep 2027 · Decompose marked profit

[Boyd et al. / Multi-period trading via convex optimization · §2, portfolio dynamics and costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

For each interval calculate starting inventory × midpoint change, then signed fills × (ending mid − execution price), then subtract fees. Reconcile with the W22 cash ledger.

### Friday · 3 Sep 2027 · Check process conformance

[OCEL 2.0 / Objects, events and relationships · Qualified relationships and event timestamps](https://www.ocel-standard.org/)

Plant a fill before acceptance, an excessive fill and a duplicate. Classify exchange-order errors separately from delayed local receipt. Require an exception ID for each.

### Saturday · 4 Sep 2027 · Explain one loss

[W3C / PROV model primer · §3, provenance examples](https://www.w3.org/TR/prov-primer/)

Select one losing interval and reconstruct the observed facts. Compare the outcome at the arrival midpoint and actual simulated fills. List a plausible alternative explanation that the log cannot resolve.

## Weekly evidence

An object-linked event table and a daily attribution report. All components sum to the change in equity to the smallest accounting unit. Every exception names a source event.

## Extension

Use opening cash plus the cash changes of all trades to reconstruct closing equity independently. Verify the residual is zero cents. Introduce a delayed acknowledgement and distinguish receipt order from exchange order.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 25 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W24A](../week-24A/) · [W26 →](../week-26/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-25)
