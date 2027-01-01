# Week 02 · Run one complete pipeline

Pass a dated observation through storage, a decision rule and a simulated ledger. Keep this tiny example as the integration test for later weeks.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-02) · [Main guide](../../guide/QuantLab.pdf#page=12)

## Weekly lab

**Replay a request exactly once**

Build the smallest useful end-to-end simulation. A local event stream repeats a record after a restart. A decision observes a price threshold and can fill only on a later event. You will identify when each event became eligible, remove repeated IDs and record one fill in a temporary SQL ledger. Deliver a compact audit table containing the observation, request and fill times, plus a row count before and after replay. This lab uses an in-memory database that disappears when the connection closes.

## Companion files

- [compose.yaml](compose.yaml) · A manual container exercise with a read-only course mount.

## Five two-hour sessions

### Monday · Keep state across restarts

[Docker / Compose quickstart · Compose quickstart, services and volumes](https://docs.docker.com/compose/gettingstarted/)

Sketch a runner and a database. For the minimum build, persist a local SQLite file. Stop the process, reopen it and retrieve the same two event IDs.

### Tuesday · Protect independent checks

[GitHub Actions / Building and testing Python · Set up Python and run tests with pytest](https://docs.github.com/en/actions/tutorials/build-and-test-code/python)

Run tests locally and draft the same steps for continuous integration. Inject a duplicate ID. Confirm the check fails without exposing a private repository.

### Thursday · Validate every input

[Pydantic / Models, validation and extra fields · Model validation and extra fields](https://docs.pydantic.dev/latest/concepts/models/)

Define event_id, asset, observed_at, available_at and price. Reject unknown fields, nonpositive prices and missing offsets. Keep secrets outside fixtures.

### Friday · Limit a coding task

[OpenAI / Codex project instructions in AGENTS.md · Project-level instructions](https://developers.openai.com/codex/guides/agents-md/)

Allow edits only to the loader. Give it valid and invalid rows, a command budget and a stop condition. Review the change against a test it could not edit.

### Saturday · Replay a tiny decision

[Python / sqlite3 tutorial and connection backup · Tutorial, constraints and transactions](https://docs.python.org/3/library/sqlite3.html)

Use prices 100, 103, 102. After observing 103, record a simulated request. Fill only at 102. Interrupt the write, rerun and verify one committed fill.

## Weekly evidence

A one-command demonstration plus a run log. Two runs give identical decisions, one record per event and no external orders. Apply the date split on p. 8 at first import.

## Extension

Plant a conflicting duplicate with the same ID and a different quantity. Describe when you would quarantine a record instead of silently skipping it.

[All weeks](../../README.md) · [Previous week](../week-01/) · [Next week](../week-03/)
