# Week 45 · Enforce the approved runtime limits

**Step 61 of 64** · Independent review and capstone · 28 Feb 2028 – 4 Mar 2028 · 10 hours

Test whether a deterministic reader can safely consume the compiled policy under load, including failures, expiry and rollback.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-45) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W45) · [Main guide, p. 237](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=237)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-45/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-45/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-45/lab.ipynb)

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

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [25.13 Safety](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/13_runtime_safety_showcase.ipynb) · Notebook · ML4T 3e · runtime safety showcase
2. [26.04 Breakers](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/26_mlops_governance/04_circuit_breakers.ipynb) · Notebook · ML4T 3e · circuit breakers
3. [Trend code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-trend-following.py#L7-L58) · Code · Papers With Backtest

## Applied exercise

Test stale, malformed and over-limit policy packets in the C++ replay. Add 09:32 and 10:31 as counterexamples to the trend script’s intended time check.

In the notebook, implement **a scheduling truth table**. Test the four clocks on separate eligible days. In starter.cpp add this timing gate alongside packet validation. Include one expired policy and one packet with a disallowed cap at the correct minute. Log the chosen fallback and local stage latency.

**Check your result**
All invalid packets are rejected. Log rollback and stage latency under load, with no claim about exchange speed.

## Five two-hour sessions

### Monday · 28 Feb 2028 · Define the binary contract

[Python / struct, binary formats and alignment · Standard formats and explicit byte order](https://docs.python.org/3/library/struct.html)

Encode a version, activation time, expiry, integer size and ticks. Check range and units before conversion. Demonstrate a decimal price that rounds to a different tick under inconsistent rules.

### Tuesday · 29 Feb 2028 · Stage a verified update

[Stroustrup & Sutter / C++ Core Guidelines · CP.20 and CP.31, shared state](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Use an immutable policy object with a guarded swap. Check approval, scope and expiry before publication. Reject a stale version. Log exactly which sequence first used the new policy.

### Thursday · 2 Mar 2028 · Verify fixed-point parity

[Avellaneda & Stoikov / High-frequency trading in a limit order book · §2, inventory-dependent price](https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf)

Run 100 inventory states through Python and C++. Specify tick rounding on both sides. Compare final quotes, rejection codes and caps for neutral, positive and negative inventory.

### Friday · 3 Mar 2028 · Measure tail latency

[Google Benchmark / User guide · Repetitions, time units and counters](https://google.github.io/benchmark/user_guide.html)

Benchmark decode, book, policy and check stages plus the full path. Inject an expired packet, missing sequence and slow publisher. Measure end-to-end p99.9 directly rather than adding percentiles.

### Saturday · 4 Mar 2028 · Demonstrate rollback

[Google SRE / Reliable product launches · Launch plan and rollback readiness](https://sre.google/sre-book/reliable-product-launches/)

Switch from A to B in a replay, deliberately invalidate B, then restore A only while valid. If both expire, pause. Reconstruct the exact affected event range from the trace.

## Weekly evidence

A parity matrix and release drill. Reject every invalid packet, prevent over-limit actions and record observed latency by stage. No exchange-performance claims follow from local timing.

## Extension

Run all 100 inventory cases against your C++ implementation. Include a negative numerator to highlight differences in integer division conventions.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 45 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W44](../week-44/) · [W46 →](../week-46/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-45)
