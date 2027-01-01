# Week 46 · Turn outcomes into research questions

**Step 62 of 64** · Independent review and capstone · 6 Mar 2028 – 11 Mar 2028 · 10 hours

Investigate a deterioration in execution without letting noisy feedback change the running model. Distinguish observation, diagnosis and approval.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-46) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W46) · [Main guide, p. 241](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=241)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-46/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-46/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-46/lab.ipynb)

## Weekly lab

**Detect an execution-cost incident without retraining**

A high-cost period could arise from thinner liquidity, changed routing or a stale data feed. Measure signed shortfall, compare per-unit costs across differently sized fills and create a single incident after repeated breaches. Submit the incident time and two competing explanations. The incident opens a research task and cannot alter the approved policy.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [26.01 Drift](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/01_drift_monitoring.ipynb) · Notebook · ML4T 3e · drift monitoring
2. [26.03 Rollout](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/03_safe_model_rollout.ipynb) · Notebook · ML4T 3e · safe model rollout
3. [L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py) · Code · Quant Trading Math

## Applied exercise

Trace a cost increase to possible fee, queue or latency changes. Recompute shortfall with unfilled quantity before proposing an investigation.

In the notebook, implement **a signed shortfall reconciliation**. Distinguish a fee increase from worse queue position and missed fills. Attach the arithmetic to a single incident ID. Replay duplicate drift alerts and confirm that no strategy parameter or deployment version changes.

**Check your result**
Reconcile the incident. Duplicate alerts open one case, and a drift signal alone never changes the running policy.

## Five two-hour sessions

### Monday · 6 Mar 2028 · Measure signed execution cost

[Boyd et al. / Multi-period trading via convex optimization · §2, dynamics and transaction costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

For buys and sells compute side × quantity × (fill − arrival) + fees. State the treatment of unfilled quantity. Verify the sign on a favourable sell and a costly buy.

### Tuesday · 7 Mar 2028 · Group by version and regime

[OCEL 2.0 / Objects, events and relationships · Relationships between events and objects](https://www.ocel-standard.org/)

Link outcomes to the policy actually active on arrival. Divide total cost by total filled units within regime and policy. Compare with mean per-fill unit cost. Report sizes.

### Thursday · 9 Mar 2028 · Specify an alert

[Google SRE / Monitoring distributed systems · Alerting on symptoms](https://sre.google/sre-book/monitoring-distributed-systems/)

On a seeded stream, flag three consecutive windows above a prespecified cost threshold with sufficient fills. Add a cooldown. Test a duplicate, a late correction and recovery.

### Friday · 10 Mar 2028 · Compare explanations

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · Ch. 4, common causes and selection](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Compare signal decay, a volatility jump, delayed data and worse queue position. Hold the book and requests fixed while changing one simulator input. State what remains unidentified in actual trading.

### Saturday · 11 Mar 2028 · Return a research task

[W3C / PROV model primer · Derivation, revision and responsibility](https://www.w3.org/TR/prov-primer/)

Attach the affected event IDs, policy version and counterevidence. Mark the investigation open, resolved or superseded. Submit a new candidate to the frozen referee without changing the running policy.

## Weekly evidence

A reconciled cost report and one incident record with competing explanations. A duplicated alert cannot create a second investigation or update a live parameter.

## Extension

Test a late correction and a low-volume breach. Identify what additional evidence would distinguish a changed quote from excessive latency.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 46 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W45](../week-45/) · [W47 →](../week-47/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-46)
