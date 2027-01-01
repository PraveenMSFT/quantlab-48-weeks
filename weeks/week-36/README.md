# Week 36 · Deploy and observe a private test system

**Step 51 of 64** · C++ and operating controls · 20 Dec 2027 – 25 Dec 2027 · 10 hours

Package the project for an unattended local run. Establish where scale is needed by measuring ingestion and replay separately. A cloud account is optional.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-36) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W36) · [Main guide, p. 198](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=198)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-36/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-36/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-36/lab.ipynb)

## Weekly lab

**Detect overload and verify an in-memory restore**

A local worker can consume a fixed number of events per interval. Determine whether a traffic burst causes sustained overload, detect when its inputs become stale and verify a restored event store. Submit a backlog trace, a health timeline and the restored count, sequence and equity. All storage in this exercise is temporary and isolated.

## Companion files

- [Dockerfile](Dockerfile) · Local packaging exercise. Use synthetic data.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Windows setup](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/docs/installation.md) · Guide · ML4T 3e
2. [Notebook guide](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/docs/running-notebooks.md) · Guide · ML4T 3e
3. [26.01 Drift](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/01_drift_monitoring.ipynb) · Notebook · ML4T 3e · drift monitoring

## Applied exercise

Use the environment guide to compare native QuantLab with an isolated upstream run. Keep local-only services and record which inputs are necessary for a restore.

In the notebook, implement **a restore audit**. Use the Dockerfile’s isolated replay design or a second in-memory store. Include the data, code version, configuration and checkpoint. Time recovery and report loss explicitly, including the newest missing event. Verify that no model endpoint is contacted.

**Check your result**
Measure restore time and loss. A clean restore must be able to replay without a vendor or model endpoint.

## Five two-hour sessions

### Monday · 20 Dec 2027 · Package one runnable service

[Docker / Compose quickstart · Compose quickstart, configuration and build](https://docs.docker.com/compose/gettingstarted/)

Package a worker with a mounted input folder and a separate writable output directory. Record dependency versions. Verify that a fresh process can reproduce the example.

### Tuesday · 21 Dec 2027 · Define the host boundary

[Google SRE / Reliable product launches · Launch checklist and dependencies](https://sre.google/sre-book/reliable-product-launches/)

Write a deployment checklist for an isolated host. Enumerate allowed inputs, identities, outbound connections and backup locations. Use dummy credentials and a read-only test source.

### Thursday · 23 Dec 2027 · Find the bottleneck

[Google Benchmark / User guide · Counters, repetitions and time units](https://google.github.io/benchmark/user_guide.html)

Replay 1× and 10× input volumes. Measure elapsed time, peak memory and backlog. Identify whether parsing, storage or calculation is limiting throughput before adding a worker.

### Friday · 24 Dec 2027 · Make failures visible

[Google SRE / Monitoring distributed systems · The four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/)

Plot latency, traffic, errors and saturation. Add last-good-data age and unmatched decisions. Trigger one alarm on a stale input and prove a valid refresh clears it.

### Saturday · 25 Dec 2027 · Restore a backup

[Python / sqlite3 tutorial and connection backup · Connection.backup and transactions](https://docs.python.org/3/library/sqlite3.html)

Back up a test database and restore it into a fresh directory. Compare event counts, last sequence and final equity. Record recovery time and the maximum missing interval.

## Weekly evidence

A repeatable launch guide, health report and verified restore. Record recovery time and any lost events. Keep the simulated environment isolated from broker accounts.

## Extension

Multiply incoming traffic by ten. Measure how many intervals are needed to drain the backlog once arrivals cease. Report which recovery assumptions remain untested.

Run `python tools/check_course.py --week 36 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W35](../week-35/) · [W37 →](../week-37/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-36)
