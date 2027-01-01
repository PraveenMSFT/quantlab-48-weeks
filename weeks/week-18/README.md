# Week 18 · Turn evidence into testable hypotheses

**Step 25 of 64** · Financial evidence and agents · 21 Jun 2027 – 26 Jun 2027 · 10 hours

Design a repeatable research loop that records failures. Use the same information and effort budget to compare a simple search with an assisted workflow.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-18) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W18) · [Main guide, p. 102](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=102)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-18/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-18/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-18/lab.ipynb)

## Weekly lab

**Replay a versioned hypothesis queue**

The same quarterly release reaches a research queue twice. A correction follows and an older event is delivered out of order. Keep each version once, make its validity explicit, and preserve failed research in a trial ledger. Model publication and expiry as integer days. Submit a replay table showing the eligible version at each cutoff and a short comparison of two research workflows using the same questions, budget and independent scoring procedure.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [06.01 Ideas](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/06_strategy_definition/01_where_ideas_come_from.ipynb) · Notebook · ML4T 3e · where ideas come from
2. [Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf) · Paper · Papers With Backtest
3. [Carver · Design](https://paperswithbacktest.com/videos/-aT55uRJI8Q) · Video · Papers With Backtest
4. [PWB protocol](https://paperswithbacktest.com/strategies/a-backtesting-protocol-in-the-era-of-machine-learning) · Guide · Papers With Backtest

## Applied exercise

Read Exhibit 2 of the protocol. Turn one proposed mechanism into a dated hypothesis with an economic prior, budget and falsifier. Compare manual and assisted search.

In the notebook, implement **a hypothesis budget**. Apply the same rule to manual and assisted proposals before looking at returns. Retain the rejected rows, add a dated economic prior to each admitted idea and explain how the protocol’s placebo example challenges the mechanism.

**Check your result**
One idea per underlying source event. Keep discarded ideas and record why they failed.

## Five two-hour sessions

### Monday · 21 Jun 2027 · Trigger on new information

[LangGraph / Checkpoints and persistence · Thread state and checkpoint history](https://docs.langchain.com/oss/python/langgraph/persistence)

Generate one new filing, a duplicate notice, a revision and a late delivery. Derive an event-family ID. Decide which should open, update or leave a research task unchanged.

### Tuesday · 22 Jun 2027 · Write a falsifiable claim

[W3C / PROV model primer · §§2.3–2.6, derivation and responsibility](https://www.w3.org/TR/prov-primer/)

Register the universe, horizon, feature sign, outcome, baseline, minimum useful improvement and retirement rule. Give each changed specification a new trial ID.

### Thursday · 24 Jun 2027 · Publish a dated feature

[Pydantic / Models, validation and extra fields · Model validation and serialisation](https://docs.pydantic.dev/latest/concepts/models/)

Encode a verified margin change with units, eligibility time, expiry and source links. Evaluate it just before publication and after expiry. Both lookups should return unknown.

### Friday · 25 Jun 2027 · Run a matched comparison

[Anthropic / Demystifying evals for AI agents · Evaluating research agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Run both workflows on the same ten new questions. Keep source sets, time limits and grading rules identical. Record completion time, unsupported claims and reproducible answers per hour.

### Saturday · 26 Jun 2027 · Close a daily loop

[MLflow / Tracking runs and artifacts · Runs, metrics and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Replay three days from stored inputs. Save accepted and rejected claims with costs and versions. Check that outcomes arrive only after their measurement horizon and cannot rewrite the original forecast.

## Weekly evidence

A replayable research queue, frozen feature and trial register. Two copies of a release create one hypothesis. A failed idea stays searchable after restart.

## Extension

Compare a flat and an assisted workflow on ten matched tasks. Report reproducible answers per hour, including time spent correcting unsupported claims. Specify a retirement rule for each new hypothesis.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=261)

Run `python tools/check_course.py --week 18 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W17](../week-17/) · [W18A →](../week-18A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-18)
