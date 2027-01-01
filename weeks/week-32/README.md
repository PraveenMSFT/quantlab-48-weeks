# Week 32 · Measure the cost of a design

Compare two memory layouts under the same workload. Define exactly what the timer covers and separate per-event latency from batch throughput.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-32) · [Main guide](../../guide/QuantLab.pdf#page=42)

## Weekly lab

**Measure throughput and tail latency separately**

A fast batch can hide an occasional long stall. Use this timing fixture to verify a percentile convention and a throughput calculation before interpreting your C++ measurements. The data are synthetic nanoseconds. Deliver one table containing event count, elapsed time, throughput and tail percentiles, plus a note on the scope of your timer.

## Companion files

- [starter.cpp](starter.cpp) · C++17 exercise and executable checks.

From the repository root run the following after CMake is installed. The test is skipped while TODOs remain. The Python exercises model related concepts. Check the native cases independently.

~~~sh
cmake -S . -B build
cmake --build build --config Release --target week32
ctest --test-dir build -C Release -R "^week32$" --output-on-failure
~~~

## Five two-hour sessions

### Monday · Describe the measured path

[Google Benchmark / User guide · Benchmark function and running benchmarks](https://google.github.io/benchmark/user_guide.html)

Draw decode, lookup, update and snapshot. Time one operation and then the whole batch. Record CPU, operating system, compiler, optimisation flags and workload size.

### Tuesday · Vary locality

[Stroustrup & Sutter / C++ Core Guidelines · Per.16–19, compact data and predictable access](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Compare sequential and random level updates with the same event count. Vary working-set size. Explain why timing alone cannot establish the number of cache misses.

### Thursday · Compare layouts

[Google Benchmark / User guide · Passing arguments and preventing optimisation](https://google.github.io/benchmark/user_guide.html)

Benchmark an array of records against separate arrays for prices and sizes. Use a shared checksum so work cannot disappear. Confirm identical end states.

### Friday · Bound allocations

[Stroustrup & Sutter / C++ Core Guidelines · Per.14–15, allocations and compact structures](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Preallocate capacity, measure steady-state updates and record overflow handling. Compare with a growing container. Keep construction time separate from replay time.

### Saturday · Inspect the tail

[Python / Monotonic and performance clocks · perf_counter_ns and monotonic clocks](https://docs.python.org/3/library/time.html)

Capture at least 100,000 per-event samples with a monotonic clock. Compute median, p99 and p99.9 across five runs. Report timer overhead separately and explain run-to-run variation.

## Weekly evidence

A reproducible benchmark sheet with raw observations, sample count and environment. Require state parity before interpreting timing. Report only local measurements.

## Extension

Run each C++ layout five times on matching input. Compare raw per-event p99.9 against the duration of a whole batch. Explain why timing every event changes the measurement.

[All weeks](../../README.md) · [Previous week](../week-31/) · [Next week](../week-33/)
