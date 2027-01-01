# Week 35 · Run the pipeline unattended

Schedule data ingestion, analysis, scoring and simulated decisions as restartable steps. A failed calculation must preserve the last accepted result and its audit history.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-35) · [Main guide](../../guide/QuantLab.pdf#page=45)

## Weekly lab

**Resume a daily job after an interrupted commit**

An analyst receives two completion messages for the same research snapshot. One worker committed the result and then timed out. Reconstruct the unique business runs, enforce a matching database constraint and separate recoverable failures from invalid input. Submit the run ledger, the count of committed rows and a short incident report.

## Companion files

- [workflow.example.yml](workflow.example.yml) · Inactive scheduled-workflow template. Review before enabling any automation.

## Five two-hour sessions

### Monday · Plan the job graph

[LangGraph / Workflows and agents · Routing, parallelisation and checkpoints](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Draw dependencies from input snapshot to report. Assign each task a run ID, input version and completion condition. Allow parallel work only on independent read-only inputs.

### Tuesday · Make retry safe

[LangGraph / Checkpoints and persistence · Checkpoint history and recovery](https://docs.langchain.com/oss/python/langgraph/persistence)

Crash immediately after a claim is stored but before the worker reports success. Resume the same task and prove there is still one claim and one recorded outcome.

### Thursday · Record model lineage

[MLflow / Tracking runs and artifacts · Experiments, runs and artifacts](https://mlflow.org/docs/latest/ml/tracking/)

Store feature schema, training cutoff, code revision, seed, metrics and model version. Reproduce one historical prediction from these records alone.

### Friday · Schedule a replay

[Python / sqlite3 tutorial and connection backup · Transaction control and connection context](https://docs.python.org/3/library/sqlite3.html)

Implement one local scheduled or manually triggered daily command. Use a run key based on date and version. Simulate two concurrent attempts and enforce a single commit.

### Saturday · Triage failure

[OpenTelemetry / Traces and spans · Span status, events and links](https://opentelemetry.io/docs/concepts/signals/traces/)

Introduce an unavailable feed, invalid field and worker timeout. Define retry, quarantine or skip for each. Route an unresolved fault to a human-readable report.

## Weekly evidence

Three completed replay days, one deliberately interrupted run and a recovery log. Outputs match a clean run by business key and version.

## Extension

Replace the second Tuesday value with 11. Add an explicit conflict record instead of silently accepting contradictory replays. Discuss process ownership of the completion signal.

[All weeks](../../README.md) · [Previous week](../week-34/) · [Next week](../week-36/)
