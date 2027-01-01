# Week 25 · Explain a trade from the event log

Turn the simulator into an audit trail. Connect many fills to one decision and separate market movement, execution price and explicit fees.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-25) · [Main guide](../../guide/QuantLab.pdf#page=35)

## Weekly lab

**Trace a disputed fill and reconcile the daily mark**

Two executions share a decision. Each references multiple objects in the trace, making an accidental many-to-many join capable of multiplying reported profit. Deduplicate fills by business identifier, split marked profit into inventory movement, execution contribution and explicit fees, and detect impossible events. Use cents throughout. Submit the three-component attribution with an independent reconciliation and a list of event IDs needing review before this report could be trusted.

## Five two-hour sessions

### Monday · Represent shared objects

[OCEL 2.0 / Objects, events and relationships · OCEL 2.0, event-to-object relations](https://www.ocel-standard.org/)

Create two orders linked to one decision and three fills. Link each event to an instrument and policy version. Count distinct fills before and after joining the two tables.

### Tuesday · Trace a parent request

[OpenTelemetry / Traces and spans · Spans and links](https://opentelemetry.io/docs/concepts/signals/traces/)

Follow a partial fill back to its parent, source claim, policy and book state. Add a retry with the same business ID. Separate a second trace attempt from a new economic event.

### Thursday · Decompose marked profit

[Boyd et al. / Multi-period trading via convex optimization · §2, portfolio dynamics and costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

For each interval calculate starting inventory × midpoint change, then signed fills × (ending mid − execution price), then subtract fees. Reconcile with the W22 cash ledger.

### Friday · Check process conformance

[OCEL 2.0 / Objects, events and relationships · Qualified relationships and event timestamps](https://www.ocel-standard.org/)

Plant a fill before acceptance, an excessive fill and a duplicate. Classify exchange-order errors separately from delayed local receipt. Require an exception ID for each.

### Saturday · Explain one loss

[W3C / PROV model primer · §3, provenance examples](https://www.w3.org/TR/prov-primer/)

Select one losing interval and reconstruct the observed facts. Compare the outcome at the arrival midpoint and actual simulated fills. List a plausible alternative explanation that the log cannot resolve.

## Weekly evidence

An object-linked event table and a daily attribution report. All components sum to the change in equity to the smallest accounting unit. Every exception names a source event.

## Extension

Use opening cash plus the cash changes of all trades to reconstruct closing equity independently. Verify the residual is zero cents. Introduce a delayed acknowledgement and distinguish receipt order from exchange order.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=68)

[All weeks](../../README.md) · [Previous week](../week-24/) · [Next week](../week-26/)
