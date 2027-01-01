# Week 32 · Measure the cost of a design

**Step 47 of 64** · C++ and operating controls · 22 Nov 2027 – 27 Nov 2027 · 10 hours

Compare two memory layouts under the same workload. Define exactly what the timer covers and separate per-event latency from batch throughput.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-32) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W32) · [Main guide, p. 182](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=182)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-32/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-32/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-32/lab.ipynb)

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

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Cook · C++ latency](https://paperswithbacktest.com/videos/NH1Tta7purM) · Video · Papers With Backtest
2. [02.22 Frames](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/22_pandas_polars_benchmark.ipynb) · Notebook · ML4T 3e · pandas polars benchmark
3. [Kaspar-HFT](https://github.com/vincent212/kaspar-hft) · Library · Awesome Quant

## Applied exercise

Take one hypothesis about memory layout from Cook. Use the dataframe benchmark only to critique workload fairness. Time the original C++ implementations on the same stream.

In the notebook, implement **a benchmark acceptance check**. Explain why widening after multiplication can fail the first case. Record the compiler, optimization level, warm-up, sample count and raw local times. Measure throughput independently using total wall time for a whole batch.

**Check your result**
Preserve raw timings and environment, p50 and p99. Separate event latency from throughput and verify identical outputs.

## Five two-hour sessions

### Monday · 22 Nov 2027 · Describe the measured path

[Google Benchmark / User guide · Benchmark function and running benchmarks](https://google.github.io/benchmark/user_guide.html)

Draw decode, lookup, update and snapshot. Time one operation and then the whole batch. Record CPU, operating system, compiler, optimisation flags and workload size.

### Tuesday · 23 Nov 2027 · Vary locality

[Stroustrup & Sutter / C++ Core Guidelines · Per.16–19, compact data and predictable access](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Compare sequential and random level updates with the same event count. Vary working-set size. Explain why timing alone cannot establish the number of cache misses.

### Thursday · 25 Nov 2027 · Compare layouts

[Google Benchmark / User guide · Passing arguments and preventing optimisation](https://google.github.io/benchmark/user_guide.html)

Benchmark an array of records against separate arrays for prices and sizes. Use a shared checksum so work cannot disappear. Confirm identical end states.

### Friday · 26 Nov 2027 · Bound allocations

[Stroustrup & Sutter / C++ Core Guidelines · Per.14–15, allocations and compact structures](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Preallocate capacity, measure steady-state updates and record overflow handling. Compare with a growing container. Keep construction time separate from replay time.

### Saturday · 27 Nov 2027 · Inspect the tail

[Python / Monotonic and performance clocks · perf_counter_ns and monotonic clocks](https://docs.python.org/3/library/time.html)

Capture at least 100,000 per-event samples with a monotonic clock. Compute median, p99 and p99.9 across five runs. Report timer overhead separately and explain run-to-run variation.

## Weekly evidence

A reproducible benchmark sheet with raw observations, sample count and environment. Require state parity before interpreting timing. Report only local measurements.

## Extension

Run each C++ layout five times on matching input. Compare raw per-event p99.9 against the duration of a whole batch. Explain why timing every event changes the measurement.

Run `python tools/check_course.py --week 32 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W31](../week-31/) · [W33 →](../week-33/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-32)
