# Week 35 · Run the pipeline unattended

**Step 50 of 64** · C++ and operating controls · 13 Dec 2027 – 18 Dec 2027 · 10 hours

Schedule data ingestion, analysis, scoring and simulated decisions as restartable steps. A failed calculation must preserve the last accepted result and its audit history.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-35) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W35) · [Main guide, p. 194](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=194)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-35/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-35/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-35/lab.ipynb)

## Weekly lab

**Resume a daily job after an interrupted commit**

An analyst receives two completion messages for the same research snapshot. One worker committed the result and then timed out. Reconstruct the unique business runs, enforce a matching database constraint and separate recoverable failures from invalid input. Submit the run ledger, the count of committed rows and a short incident report.

## Companion files

- [workflow.example.yml](workflow.example.yml) · Inactive scheduled-workflow template. Review before enabling any automation.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [02.19 Updates](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/19_incremental_updates.ipynb) · Notebook · ML4T 3e · incremental updates
2. [25.08 Checks](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/08_pipeline_verification.ipynb) · Notebook · ML4T 3e · pipeline verification
3. [26.06 MLflow](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/06_mlflow_experiments.ipynb) · Notebook · ML4T 3e · mlflow experiments

## Applied exercise

Use the incremental update and verification notebooks to plan business keys and checkpoints. Stop ingestion midway and replay three simulated days.

In the notebook, implement **an atomic checkpoint simulation**. Extend workflow.example.yml as an inert design document. Record a failure before promotion and replay all three days locally. Keep attempts separate from accepted business events and identify where durable atomicity is needed.

**Check your result**
No duplicate downstream decisions. A failed run retains the accepted prior result and original audit history.

## Five two-hour sessions

### Monday · 13 Dec 2027 · Plan the job graph

[LangGraph / Workflows and agents · Routing, parallelisation and checkpoints](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Draw dependencies from input snapshot to report. Assign each task a run ID, input version and completion condition. Allow parallel work only on independent read-only inputs.

### Tuesday · 14 Dec 2027 · Make retry safe

[LangGraph / Checkpoints and persistence · Checkpoint history and recovery](https://docs.langchain.com/oss/python/langgraph/persistence)

Crash immediately after a claim is stored but before the worker reports success. Resume the same task and prove there is still one claim and one recorded outcome.

### Thursday · 16 Dec 2027 · Record model lineage

[MLflow / Tracking runs and artifacts · Experiments, runs and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Store feature schema, training cutoff, code revision, seed, metrics and model version. Reproduce one historical prediction from these records alone.

### Friday · 17 Dec 2027 · Schedule a replay

[Python / sqlite3 tutorial and connection backup · Transaction control and connection context](https://docs.python.org/3/library/sqlite3.html)

Implement one local scheduled or manually triggered daily command. Use a run key based on date and version. Simulate two concurrent attempts and enforce a single commit.

### Saturday · 18 Dec 2027 · Triage failure

[OpenTelemetry / Traces and spans · Span status, events and links](https://opentelemetry.io/docs/concepts/signals/traces/)

Introduce an unavailable feed, invalid field and worker timeout. Define retry, quarantine or skip for each. Route an unresolved fault to a human-readable report.

## Weekly evidence

Three completed replay days, one deliberately interrupted run and a recovery log. Outputs match a clean run by business key and version.

## Extension

Replace the second Tuesday value with 11. Add an explicit conflict record instead of silently accepting contradictory replays. Discuss process ownership of the completion signal.

Run `python tools/check_course.py --week 35 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W34](../week-34/) · [W36 →](../week-36/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-35)
