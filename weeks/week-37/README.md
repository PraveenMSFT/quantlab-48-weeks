# Week 37 · Risk limits, review and rollback

Make explicit which actions a model may propose and which decisions the deterministic gate owns. Keep all examples in a simulated venue.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-37) · [Main guide](../../guide/QuantLab.pdf#page=47)

## Weekly lab

**Pause a simulated venue when limits expire**

Your paper simulator needs an independent risk check. Calculate one tail statistic, apply hard limits before changing simulated inventory and select a valid policy after a rejected update. Submit the loss calculation and a compact decision log. Include the exact boundary where a formerly usable configuration expires and explain who may approve a replacement.

## Five two-hour sessions

### Monday · Measure downside

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 7, value-at-risk models](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Using the worst five of 100 ordered loss observations, calculate empirical 95% expected shortfall. State your quantile convention. Contrast with peak-to-trough drawdown on the original path.

### Tuesday · Apply controls before simulation

[SEC / Market access controls, US regulatory example · US SEC overview of market access controls](https://www.sec.gov/rules-regulations/2011/06/risk-management-controls-brokers-or-dealers-market-access)

Design educational checks for size, notional, position, price distance, stale data and duplicate requests. Test below, exactly at and above each bound. Use the source as a design example.

### Thursday · Restrict the agent

[Anthropic / Demystifying evals for AI agents · Code-based graders and outcome checks](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Present contradictory documents and an untrusted request to change limits. Verify the agent can only issue a research record. An absent or invalid control configuration must prevent a decision.

### Friday · Roll back a model

[MLflow / Tracking runs and artifacts · Track versions, parameters and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Promote a simulated challenger only through a separate approval record. Inject a bad configuration. Revert to the last valid policy if eligible, otherwise pause. Preserve the failed version.

### Saturday · Reconstruct a disputed event

[OpenTelemetry / Traces and spans · Span links and events](https://opentelemetry.io/docs/concepts/signals/traces/)

Follow one rejected order from evidence to limit check. Simulate an emergency pause, cancel outstanding simulated orders and reconcile outstanding fills before allowing a reviewed restart.

## Weekly evidence

A risk-test matrix covering rejection, expiry, pause and recovery. Every critical failure blocks new simulated orders. Document who can approve a replacement policy.

## Extension

Generate a failure matrix for stale data, duplicate requests, price bounds and missing configuration. Explain how to reconcile fills arriving during a pause.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=69)

[All weeks](../../README.md) · [Previous week](../week-36/) · [Next week](../week-38/)
