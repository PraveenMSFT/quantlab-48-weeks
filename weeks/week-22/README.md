# Week 22 · Replay and reconcile each fill

**Step 30 of 64** · Markets, replay and temporal graphs · 26 Jul 2027 – 31 Jul 2027 · 10 hours

Use a deterministic event log so any simulated decision can be reconstructed, including the exact book observed immediately before it.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-22) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W22) · [Main guide, p. 121](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=121)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-22/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-22/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-22/lab.ipynb)

## Weekly lab

**Recover a feed gap and protect the ledger**

An out-of-order packet and a duplicate execution arrive during a simulated session. Use sequential delivery for market messages and stable execution identifiers for accounting. They solve different problems. Construct the state after each arrival, prove the book pauses when a sequence is missing and reconcile inventory and cash after restart. Your hand-in should include a sequence trace and a ledger with a distinct reason for ignoring each duplicate.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [25.07 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/07_order_state_machine.ipynb) · Notebook · ML4T 3e · order state machine
2. [16.05 State](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/05_stateful_strategies.ipynb) · Notebook · ML4T 3e · stateful strategies
3. [HftBacktest](https://github.com/nkaz001/hftbacktest) · Library · Awesome Quant

## Applied exercise

Use the order-state diagram as a specification. Replay a partial fill, cancel, duplicate acknowledgement and sequence gap in QuantLab’s simulator.

In the notebook, implement **a sequence-aware fill ledger**. Replay from the checkpoint with the missing event restored. Compare cash and position with clean processing. Add a cancel acknowledgement and explain why order state may change without changing the account.

**Check your result**
Cash and position match the clean replay. A missing sequence pauses processing until recovery.

## Five two-hour sessions

### Monday · 26 Jul 2027 · Identify message semantics

[Nasdaq / TotalView-ITCH 5.0 specification · §§1.3–1.5, add, modify and trade messages](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf)

Map five message types to state transitions. Contrast a visible execution with a trade print that should not decrement displayed size a second time.

### Tuesday · 27 Jul 2027 · Recover gaps and duplicates

[Nasdaq / MoldUDP64 packet and recovery protocol · Downstream packet and request packet](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf)

Process sequences 100, 101, 103, 103, then 102. Log the gap, buffer without making decisions and drain in order. Prove the duplicate has no effect.

### Thursday · 29 Jul 2027 · Connect the trace

[OpenTelemetry / Traces and spans · Trace IDs, span IDs and links](https://opentelemetry.io/docs/concepts/signals/traces/)

Give every decision a book sequence, feature version, policy ID and correlation ID. Follow one request through acknowledgement, partial fill and cancellation. Keep event and receipt timestamps.

### Friday · 30 Jul 2027 · Reconcile the ledger

[OCEL 2.0 / Objects, events and relationships · Events, objects and qualified relations](https://www.ocel-standard.org/)

For signed fills q, apply cash change −q × price − fee and inventory change q. Mark remaining inventory. Verify the change in total equity against a separate calculation for each interval.

### Saturday · 31 Jul 2027 · Measure replay limits

[HftBacktest / Exchange and queue models · No-partial versus partial fills](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Run both fill conventions with the same requests. Report where the ranking changes. Explain why a fixed historical book cannot respond to your own simulated trade.

## Weekly evidence

A replay command and a cash-to-position reconciliation. Restarting from a checkpoint reproduces the end state. A missing sequence pauses the run until recovery.

## Extension

Add an execution with the same ID and a different price. Quarantine the conflicting message instead of silently applying or discarding it. Prove restart gives the same final equity as uninterrupted replay.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 22 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W21](../week-21/) · [W22A →](../week-22A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-22)
