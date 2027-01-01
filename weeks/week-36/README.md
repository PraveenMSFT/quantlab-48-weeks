# Week 36 · Deploy and observe a private test system

Package the project for an unattended local run. Establish where scale is needed by measuring ingestion and replay separately. A cloud account is optional.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-36) · [Main guide](../../guide/QuantLab.pdf#page=46)

## Weekly lab

**Detect overload and verify an in-memory restore**

A local worker can consume a fixed number of events per interval. Determine whether a traffic burst causes sustained overload, detect when its inputs become stale and verify a restored event store. Submit a backlog trace, a health timeline and the restored count, sequence and equity. All storage in this exercise is temporary and isolated.

## Companion files

- [Dockerfile](Dockerfile) · Local packaging exercise. Use synthetic data.

## Five two-hour sessions

### Monday · Package one runnable service

[Docker / Compose quickstart · Compose quickstart, configuration and build](https://docs.docker.com/compose/gettingstarted/)

Package a worker with a mounted input folder and a separate writable output directory. Record dependency versions. Verify that a fresh process can reproduce the example.

### Tuesday · Define the host boundary

[Google SRE / Reliable product launches · Launch checklist and dependencies](https://sre.google/sre-book/reliable-product-launches/)

Write a deployment checklist for an isolated host. Enumerate allowed inputs, identities, outbound connections and backup locations. Use dummy credentials and a read-only test source.

### Thursday · Find the bottleneck

[Google Benchmark / User guide · Counters, repetitions and time units](https://google.github.io/benchmark/user_guide.html)

Replay 1× and 10× input volumes. Measure elapsed time, peak memory and backlog. Identify whether parsing, storage or calculation is limiting throughput before adding a worker.

### Friday · Make failures visible

[Google SRE / Monitoring distributed systems · The four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/)

Plot latency, traffic, errors and saturation. Add last-good-data age and unmatched decisions. Trigger one alarm on a stale input and prove a valid refresh clears it.

### Saturday · Restore a backup

[Python / sqlite3 tutorial and connection backup · Connection.backup and transactions](https://docs.python.org/3/library/sqlite3.html)

Back up a test database and restore it into a fresh directory. Compare event counts, last sequence and final equity. Record recovery time and the maximum missing interval.

## Weekly evidence

A repeatable launch guide, health report and verified restore. Record recovery time and any lost events. Keep the simulated environment isolated from broker accounts.

## Extension

Multiply incoming traffic by ten. Measure how many intervals are needed to drain the backlog once arrivals cease. Report which recovery assumptions remain untested.

[All weeks](../../README.md) · [Previous week](../week-35/) · [Next week](../week-37/)
