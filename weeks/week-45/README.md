# Week 45 · Enforce the approved runtime limits

Test whether a deterministic reader can safely consume the compiled policy under load, including failures, expiry and rollback.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-45) · [Main guide](../../guide/QuantLab.pdf#page=55)

## Weekly lab

**Check integer rounding and policy fallback**

The Python reference protects the compiled implementation against a subtle error. A truncating division can alter a bid or ask when prices fall between ticks. Work in hundredths of a tick, compare both quote sides and check the fallback policy at expiry. Submit a parity table and identify the first event where a version becomes unusable.

## Companion files

- [starter.cpp](starter.cpp) · C++17 exercise and executable checks.

From the repository root run the following after CMake is installed. The test is skipped while TODOs remain. The Python exercises model related concepts. Check the native cases independently.

~~~sh
cmake -S . -B build
cmake --build build --config Release --target week45
ctest --test-dir build -C Release -R "^week45$" --output-on-failure
~~~

## Five two-hour sessions

### Monday · Define the binary contract

[Python / struct, binary formats and alignment · Standard formats and explicit byte order](https://docs.python.org/3/library/struct.html)

Encode a version, activation time, expiry, integer size and ticks. Check range and units before conversion. Demonstrate a decimal price that rounds to a different tick under inconsistent rules.

### Tuesday · Stage a verified update

[Stroustrup & Sutter / C++ Core Guidelines · CP.20 and CP.31, shared state](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Use an immutable policy object with a guarded swap. Check approval, scope and expiry before publication. Reject a stale version. Log exactly which sequence first used the new policy.

### Thursday · Verify fixed-point parity

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, inventory-dependent price](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Run 100 inventory states through Python and C++. Specify tick rounding on both sides. Compare final quotes, rejection codes and caps for neutral, positive and negative inventory.

### Friday · Measure tail latency

[Google Benchmark / User guide · Repetitions, time units and counters](https://google.github.io/benchmark/user_guide.html)

Benchmark decode, book, policy and check stages plus the full path. Inject an expired packet, missing sequence and slow publisher. Measure end-to-end p99.9 directly rather than adding percentiles.

### Saturday · Demonstrate rollback

[Google SRE / Reliable product launches · Launch plan and rollback readiness](https://sre.google/sre-book/reliable-product-launches/)

Switch from A to B in a replay, deliberately invalidate B, then restore A only while valid. If both expire, pause. Reconstruct the exact affected event range from the trace.

## Weekly evidence

A parity matrix and release drill. Reject every invalid packet, prevent over-limit actions and record observed latency by stage. No exchange-performance claims follow from local timing.

## Extension

Run all 100 inventory cases against your C++ implementation. Include a negative numerator to highlight differences in integer division conventions.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=68)

[All weeks](../../README.md) · [Previous week](../week-44/) · [Next week](../week-46/)
