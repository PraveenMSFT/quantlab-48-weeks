# Week 33 · Move events safely between threads

**Step 48 of 64** · C++ and operating controls · 29 Nov 2027 – 4 Dec 2027 · 10 hours

Build one single-producer, single-consumer queue. Explain the handoff between the writer and reader and prove the simple version works before tuning it.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-33) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W33) · [Main guide, p. 186](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=186)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-33/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-33/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-33/lab.ipynb)

## Weekly lab

**Check wraparound and FIFO delivery**

A ring has eight physical slots, but the design reserves one so that empty and full can be distinguished. Model it in a single Python thread, then use these invariants to test the C++ handoff. Submit a trace of a rejected enqueue, a successful wrap and an in-order delivery check. A sequential reference cannot establish thread safety.

## Companion files

- [starter.cpp](starter.cpp) · C++17 exercise and executable checks.

From the repository root run the following after CMake is installed. The test is skipped while TODOs remain. The Python exercises model related concepts. Check the native cases independently.

~~~sh
cmake -S . -B build
cmake --build build --config Release --target week33
ctest --test-dir build -C Release -R "^week33$" --output-on-failure
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Cook · C++ latency](https://paperswithbacktest.com/videos/NH1Tta7purM) · Video · Papers With Backtest
2. [Kaspar-HFT](https://github.com/vincent212/kaspar-hft) · Library · Awesome Quant

## Applied exercise

Draw the producer and consumer ownership transitions. Check what the external architecture actually guarantees. Keep QuantLab’s original C++ memory-order reading and bounded queue.

In the notebook, implement **a bounded FIFO reference**. In starter.cpp explain why an eight-slot ring has seven usable entries. Compare a million successful transfers against the oracle’s order. Document the acquire and release operations at the ownership transitions. Sequence equality alone cannot prove thread safety.

**Check your result**
One million unique sequence IDs arrive in order, exactly once under the specified backpressure rule. Explain the happens-before relation.

## Five two-hour sessions

### Monday · 29 Nov 2027 · Define the concurrency contract

[Stroustrup & Sutter / C++ Core Guidelines · CP.1–4, concurrency design](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Draw a producer and consumer with separate ownership. Write invariants for empty, full, shutdown and cancellation. Explain what must be visible before a consumer reads a payload.

### Tuesday · 30 Nov 2027 · Build the reference path

[Stroustrup & Sutter / C++ Core Guidelines · CP.20 and CP.42, locks and conditions](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Use a mutex and predicate-based wait. Exercise slow producer, slow reader and shutdown while empty. Verify neither side waits indefinitely after a clean stop.

### Thursday · 2 Dec 2027 · Understand publication

[cppreference / Memory ordering · Acquire-release ordering](https://en.cppreference.com/w/cpp/atomic/memory_order.html)

Draw the store of an event followed by release of its index. Show where the consumer acquires that index and how it publishes space back. Explain why atomic indices alone are insufficient.

### Friday · 3 Dec 2027 · Implement a ring

[Linux kernel documentation / Circular buffers · Measuring space and memory barriers](https://docs.kernel.org/core-api/circular-buffers.html)

Use capacity eight with one slot deliberately unused. Enqueue seven records, try an eighth, then wrap indices repeatedly. Use C++ atomics for the implementation and retain the locked comparator.

### Saturday · 4 Dec 2027 · Stress the handoff

[Clang / ThreadSanitizer · Usage and limitations](https://clang.llvm.org/docs/ThreadSanitizer.html)

Run ThreadSanitizer on a supported build and retain diagnostics. Add random pauses, wraparound and forced stop. Compare with the reference. A clean run cannot prove absence of races.

## Weekly evidence

A bounded queue, a reference implementation and stress logs. One million numbered events arrive once and in order under the declared backpressure policy.

## Extension

Introduce a slow consumer in the compiled version. Show that the producer retries on full and shutdown does not leave the consumer waiting indefinitely.

Run `python tools/check_course.py --week 33 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W32](../week-32/) · [W34 →](../week-34/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-33)
