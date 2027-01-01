# Week 33 · Move events safely between threads

Build one single-producer, single-consumer queue. Explain the handoff between the writer and reader and prove the simple version works before tuning it.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-33) · [Main guide](../../guide/QuantLab.pdf#page=43)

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

## Five two-hour sessions

### Monday · Define the concurrency contract

[Stroustrup & Sutter / C++ Core Guidelines · CP.1–4, concurrency design](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Draw a producer and consumer with separate ownership. Write invariants for empty, full, shutdown and cancellation. Explain what must be visible before a consumer reads a payload.

### Tuesday · Build the reference path

[Stroustrup & Sutter / C++ Core Guidelines · CP.20 and CP.42, locks and conditions](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Use a mutex and predicate-based wait. Exercise slow producer, slow reader and shutdown while empty. Verify neither side waits indefinitely after a clean stop.

### Thursday · Understand publication

[cppreference / Memory ordering · Acquire-release ordering](https://en.cppreference.com/w/cpp/atomic/memory_order.html)

Draw the store of an event followed by release of its index. Show where the consumer acquires that index and how it publishes space back. Explain why atomic indices alone are insufficient.

### Friday · Implement a ring

[Linux kernel documentation / Circular buffers · Measuring space and memory barriers](https://docs.kernel.org/core-api/circular-buffers.html)

Use capacity eight with one slot deliberately unused. Enqueue seven records, try an eighth, then wrap indices repeatedly. Use C++ atomics for the implementation and retain the locked comparator.

### Saturday · Stress the handoff

[Clang / ThreadSanitizer · Usage and limitations](https://clang.llvm.org/docs/ThreadSanitizer.html)

Run ThreadSanitizer on a supported build and retain diagnostics. Add random pauses, wraparound and forced stop. Compare with the reference. A clean run cannot prove absence of races.

## Weekly evidence

A bounded queue, a reference implementation and stress logs. One million numbered events arrive once and in order under the declared backpressure policy.

## Extension

Introduce a slow consumer in the compiled version. Show that the producer retries on full and shutdown does not leave the consumer waiting indefinitely.

[All weeks](../../README.md) · [Previous week](../week-32/) · [Next week](../week-34/)
