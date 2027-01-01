# Week 02 · Run one complete pipeline

**Step 2 of 64** · Probability and statistical evidence · 11 Jan 2027 – 16 Jan 2027 · 10 hours

Pass a dated observation through storage, a decision rule and a simulated ledger. Keep this tiny example as the integration test for later weeks.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-02) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W02) · [Main guide, p. 17](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=17)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-02/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-02/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-02/lab.ipynb)

## Weekly lab

**Replay a request exactly once**

Build the smallest useful end-to-end simulation. A local event stream repeats a record after a restart. A decision observes a price threshold and can fill only on a later event. You will identify when each event became eligible, remove repeated IDs and record one fill in a temporary SQL ledger. Deliver a compact audit table containing the observation, request and fill times, plus a row count before and after replay. This lab uses an in-memory database that disappears when the connection closes.

## Companion files

- [compose.yaml](compose.yaml) · A manual container exercise with a read-only course mount.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [02.17 Pipeline](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/17_complete_pipeline.ipynb) · Notebook · ML4T 3e · complete pipeline
2. [exchange calendars](https://github.com/gerrymanoim/exchange_calendars) · Library · Awesome Quant
3. [ML4T tools](https://maven.com/p/bb56cd) · Video · ML4T 3e

## Applied exercise

Watch Jansen’s tools overview from 01:55 to 08:49 or trace the complete-pipeline notebook. Feed one early-close session through the existing ledger twice.

In the notebook, implement **a closing-session replay**. Replace the synthetic close with a documented early-close session from the calendar library. Record its timezone and UTC conversion. Reconcile the order ledger after replay and identify which ID the full-day assumption would admit incorrectly.

**Check your result**
The scheduled close and the decision clock agree. Replaying the same event cannot duplicate a position.

## Five two-hour sessions

### Monday · 11 Jan 2027 · Keep state across restarts

[Docker / Compose quickstart · Compose quickstart, services and volumes](https://docs.docker.com/compose/gettingstarted/)

Sketch a runner and a database. For the minimum build, persist a local SQLite file. Stop the process, reopen it and retrieve the same two event IDs.

### Tuesday · 12 Jan 2027 · Protect independent checks

[GitHub Actions / Building and testing Python · Set up Python and run tests with pytest](https://docs.github.com/en/actions/tutorials/build-and-test-code/python)

Run tests locally and draft the same steps for continuous integration. Inject a duplicate ID. Confirm the check fails without exposing a private repository.

### Thursday · 14 Jan 2027 · Validate every input

[Pydantic / Models, validation and extra fields · Model validation and extra fields](https://docs.pydantic.dev/latest/concepts/models/)

Define event_id, asset, observed_at, available_at and price. Reject unknown fields, nonpositive prices and missing offsets. Keep secrets outside fixtures.

### Friday · 15 Jan 2027 · Limit a coding task

[OpenAI / Codex project instructions in AGENTS.md · Project-level instructions](https://developers.openai.com/codex/guides/agents-md/)

Allow edits only to the loader. Give it valid and invalid rows, a command budget and a stop condition. Review the change against a test it could not edit.

### Saturday · 16 Jan 2027 · Replay a tiny decision

[Python / sqlite3 tutorial and connection backup · Tutorial, constraints and transactions](https://docs.python.org/3/library/sqlite3.html)

Use prices 100, 103, 102. After observing 103, record a simulated request. Fill only at 102. Interrupt the write, rerun and verify one committed fill.

## Weekly evidence

A one-command demonstration plus a run log. Two runs give identical decisions, one record per event and no external orders. Apply the date split on p. 8 at first import.

## Extension

Plant a conflicting duplicate with the same ID and a different quantity. Describe when you would quarantine a record instead of silently skipping it.

Run `python tools/check_course.py --week 02 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W01](../week-01/) · [W03 →](../week-03/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-02)
