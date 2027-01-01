# Week 44 · Compile a research view into a rule

**Step 60 of 64** · Independent review and capstone · 21 Feb 2028 – 26 Feb 2028 · 10 hours

Translate a dated thesis into one small, inspectable numeric limit. Preserve uncertainty and provenance as the update crosses from research to execution.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-44) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W44) · [Main guide, p. 233](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=233)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-44/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-44/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-44/lab.ipynb)

## Weekly lab

**Turn a liquidity view into a bounded policy**

The research process proposes a reduction in simulated order size after a liquidity event. Translate an uncertain view into a bounded integer cap, validate its approval and activation window, then apply it only between batches. Deliver the effective limits for each batch and a trace of rejected updates. No free-form research text enters the simulated execution loop.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [24.02 Tools](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/02_tool_contracts.ipynb) · Notebook · ML4T 3e · tool contracts
2. [19.03 Sizing](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/19_risk_management/03_position_sizing_mae_mfe.ipynb) · Notebook · ML4T 3e · position sizing mae mfe
3. [Trend code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-trend-following.py#L7-L58) · Code · Papers With Backtest

## Applied exercise

Compile one dated claim into a bounded target and expiry. Clarify if an inactive allocation goes to cash. Include units, version and approval evidence.

In the notebook, implement **a bounded sleeve compiler**. Integrate this allocation check with the existing dated packet. Require claim ID, expiry, version and reviewer. Compare the two-active case with the linked strategy’s active-only allocation and explain the difference in exposure.

**Check your result**
A deterministic local reader recovers the limit without a model call. Ambiguous units or missing approval block compilation.

## Five two-hour sessions

### Monday · 21 Feb 2028 · Specify a falsifiable view

[W3C / PROV model primer · Derivation and responsibility](https://www.w3.org/TR/prov-primer/)

Write one assertion about lower liquidity following a release. Specify scope, evidence IDs, horizon, expiry and a measurable outcome. Separate a measured effect from a conservative policy choice.

### Tuesday · 22 Feb 2028 · Translate uncertainty

[PyPortfolioOpt / Black-Litterman allocation · Confidence matrix and scalar prior](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

Use the W40 posterior to size a toy risk budget. Show the mapping in consistent units and clip it to approved bounds. Test a contradictory source and an excessively uncertain view.

### Thursday · 24 Feb 2028 · Type the policy

[Pydantic / Models, validation and extra fields · Strict validation and missing fields](https://docs.pydantic.dev/latest/concepts/models/)

Require policy_id, valid_from, expires_at, scope, max_units, evidence IDs and review status. Reject missing units, inverted timestamps, noninteger size and unsupported schema versions.

### Friday · 25 Feb 2028 · Publish between batches

[LangGraph / Checkpoints and persistence · Checkpoints and recovery](https://docs.langchain.com/oss/python/langgraph/persistence)

Write the candidate separately, validate it and switch only at a known event boundary. Save the old version. Kill the publisher midway and verify readers still see one complete version.

### Saturday · 26 Feb 2028 · Test whether timing matters

[HftBacktest / Exchange and queue models · Queue model assumptions](https://hftbacktest.readthedocs.io/en/latest/order_fill.html)

Compare fixed, time-aligned and time-shuffled policies on the same synthetic tape with matched risk caps. Record fill fraction, cost, inventory and breaches. Keep shuffled timing as a diagnostic only.

## Weekly evidence

A versioned policy file with explicit units, evidence, bounds, approval and expiry. The replay engine reads the file without asking an agent to interpret prose.

## Extension

Delay publication by one batch. Compare the eligible quantity under aligned, delayed and time-shuffled limits on the same request tape.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=265)

Run `python tools/check_course.py --week 44 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W43](../week-43/) · [W45 →](../week-45/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-44)
