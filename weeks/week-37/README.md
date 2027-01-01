# Week 37 · Risk limits, review and rollback

**Step 52 of 64** · C++ and operating controls · 27 Dec 2027 – 1 Jan 2028 · 10 hours

Make explicit which actions a model may propose and which decisions the deterministic gate owns. Keep all examples in a simulated venue.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-37) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W37) · [Main guide, p. 202](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=202)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-37/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-37/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-37/lab.ipynb)

## Weekly lab

**Pause a simulated venue when limits expire**

Your paper simulator needs an independent risk check. Calculate one tail statistic, apply hard limits before changing simulated inventory and select a valid policy after a rejected update. Submit the loss calculation and a compact decision log. Include the exact boundary where a formerly usable configuration expires and explain who may approve a replacement.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [26.04 Breakers](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/04_circuit_breakers.ipynb) · Notebook · ML4T 3e · circuit breakers
2. [25.13 Safety](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/13_runtime_safety_showcase.ipynb) · Notebook · ML4T 3e · runtime safety showcase
3. [L8 · Portfolio risk](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/08-portfolio-risk/README.md) · Lesson · Quant Trading Math

## Applied exercise

Translate the circuit-breaker and risk examples into a table of limits, expiry and recovery ownership. Inject a stale view, price gap and risk breach.

In the notebook, implement **a latched circuit breaker**. Replay each fault in the simulated order loop. Confirm zero orders while paused. Name the reviewer, approved fallback version and safe recovery conditions. Distinguish clearing an alarm from restoring a valid policy.

**Check your result**
Every critical failure blocks new simulated orders. State who may re-enable the policy and which version returns.

## Five two-hour sessions

### Monday · 27 Dec 2027 · Measure downside

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 7, value-at-risk models](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Using the worst five of 100 ordered loss observations, calculate empirical 95% expected shortfall. State your quantile convention. Contrast with peak-to-trough drawdown on the original path.

### Tuesday · 28 Dec 2027 · Apply controls before simulation

[SEC / Market access controls, US regulatory example · US SEC overview of market access controls](https://www.sec.gov/rules-regulations/2011/06/risk-management-controls-brokers-or-dealers-market-access)

Design educational checks for size, notional, position, price distance, stale data and duplicate requests. Test below, exactly at and above each bound. Use the source as a design example.

### Thursday · 30 Dec 2027 · Restrict the agent

[Anthropic / Demystifying evals for AI agents · Code-based graders and outcome checks](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Present contradictory documents and an untrusted request to change limits. Verify the agent can only issue a research record. An absent or invalid control configuration must prevent a decision.

### Friday · 31 Dec 2027 · Roll back a model

[MLflow / Tracking runs and artifacts · Track versions, parameters and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Promote a simulated challenger only through a separate approval record. Inject a bad configuration. Revert to the last valid policy if eligible, otherwise pause. Preserve the failed version.

### Saturday · 1 Jan 2028 · Reconstruct a disputed event

[OpenTelemetry / Traces and spans · Span links and events](https://opentelemetry.io/docs/concepts/signals/traces/)

Follow one rejected order from evidence to limit check. Simulate an emergency pause, cancel outstanding simulated orders and reconcile outstanding fills before allowing a reviewed restart.

## Weekly evidence

A risk-test matrix covering rejection, expiry, pause and recovery. Every critical failure blocks new simulated orders. Document who can approve a replacement policy.

## Extension

Generate a failure matrix for stale data, duplicate requests, price bounds and missing configuration. Explain how to reconcile fills arriving during a pause.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=263)

Run `python tools/check_course.py --week 37 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W36](../week-36/) · [W38 →](../week-38/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-37)
