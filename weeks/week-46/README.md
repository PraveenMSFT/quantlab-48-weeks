# Week 46 · Turn outcomes into research questions

Investigate a deterioration in execution without letting noisy feedback change the running model. Distinguish observation, diagnosis and approval.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-46) · [Main guide](../../guide/QuantLab.pdf#page=56)

## Weekly lab

**Detect an execution-cost incident without retraining**

A high-cost period could arise from thinner liquidity, changed routing or a stale data feed. Measure signed shortfall, compare per-unit costs across differently sized fills and create a single incident after repeated breaches. Submit the incident time and two competing explanations. The incident opens a research task and cannot alter the approved policy.

## Five two-hour sessions

### Monday · Measure signed execution cost

[Boyd et al. / Multi-period trading via convex optimization · §2, dynamics and transaction costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

For buys and sells compute side × quantity × (fill − arrival) + fees. State the treatment of unfilled quantity. Verify the sign on a favourable sell and a costly buy.

### Tuesday · Group by version and regime

[OCEL 2.0 / Objects, events and relationships · Relationships between events and objects](https://www.ocel-standard.org/)

Link outcomes to the policy actually active on arrival. Divide total cost by total filled units within regime and policy. Compare with mean per-fill unit cost. Report sizes.

### Thursday · Specify an alert

[Google SRE / Monitoring distributed systems · Alerting on symptoms](https://sre.google/sre-book/monitoring-distributed-systems/)

On a seeded stream, flag three consecutive windows above a prespecified cost threshold with sufficient fills. Add a cooldown. Test a duplicate, a late correction and recovery.

### Friday · Compare explanations

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · Ch. 4, common causes and selection](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Compare signal decay, a volatility jump, delayed data and worse queue position. Hold the book and requests fixed while changing one simulator input. State what remains unidentified in actual trading.

### Saturday · Return a research task

[W3C / PROV model primer · Derivation, revision and responsibility](https://www.w3.org/TR/prov-primer/)

Attach the affected event IDs, policy version and counterevidence. Mark the investigation open, resolved or superseded. Submit a new candidate to the frozen referee without changing the running policy.

## Weekly evidence

A reconciled cost report and one incident record with competing explanations. A duplicated alert cannot create a second investigation or update a live parameter.

## Extension

Test a late correction and a low-volume breach. Identify what additional evidence would distinguish a changed quote from excessive latency.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=68)

[All weeks](../../README.md) · [Previous week](../week-45/) · [Next week](../week-47/)
