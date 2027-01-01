# Week 44 · Compile a research view into a rule

Translate a dated thesis into one small, inspectable numeric limit. Preserve uncertainty and provenance as the update crosses from research to execution.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-44) · [Main guide](../../guide/QuantLab.pdf#page=54)

## Weekly lab

**Turn a liquidity view into a bounded policy**

The research process proposes a reduction in simulated order size after a liquidity event. Translate an uncertain view into a bounded integer cap, validate its approval and activation window, then apply it only between batches. Deliver the effective limits for each batch and a trace of rejected updates. No free-form research text enters the simulated execution loop.

## Five two-hour sessions

### Monday · Specify a falsifiable view

[W3C / PROV model primer · Derivation and responsibility](https://www.w3.org/TR/prov-primer/)

Write one assertion about lower liquidity following a release. Specify scope, evidence IDs, horizon, expiry and a measurable outcome. Separate a measured effect from a conservative policy choice.

### Tuesday · Translate uncertainty

[PyPortfolioOpt / Black-Litterman allocation · Confidence matrix and scalar prior](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

Use the W40 posterior to size a toy risk budget. Show the mapping in consistent units and clip it to approved bounds. Test a contradictory source and an excessively uncertain view.

### Thursday · Type the policy

[Pydantic / Models, validation and extra fields · Strict validation and missing fields](https://docs.pydantic.dev/latest/concepts/models/)

Require policy_id, valid_from, expires_at, scope, max_units, evidence IDs and review status. Reject missing units, inverted timestamps, noninteger size and unsupported schema versions.

### Friday · Publish between batches

[LangGraph / Checkpoints and persistence · Checkpoints and recovery](https://docs.langchain.com/oss/python/langgraph/persistence)

Write the candidate separately, validate it and switch only at a known event boundary. Save the old version. Kill the publisher midway and verify readers still see one complete version.

### Saturday · Test whether timing matters

[HftBacktest / Exchange and queue models · Queue model assumptions](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Compare fixed, time-aligned and time-shuffled policies on the same synthetic tape with matched risk caps. Record fill fraction, cost, inventory and breaches. Keep shuffled timing as a diagnostic only.

## Weekly evidence

A versioned policy file with explicit units, evidence, bounds, approval and expiry. The replay engine reads the file without asking an agent to interpret prose.

## Extension

Delay publication by one batch. Compare the eligible quantity under aligned, delayed and time-shuffled limits on the same request tape.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=71)

[All weeks](../../README.md) · [Previous week](../week-43/) · [Next week](../week-45/)
