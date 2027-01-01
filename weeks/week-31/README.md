# Week 31 · Port a tested component to C++

Reimplement one book operation using exact integer ticks and quantities. Keep the Python replay as an independent reference with frozen expected outputs.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-31) · [Main guide](../../guide/QuantLab.pdf#page=41)

## Weekly lab

**Match integer book updates across languages**

An input stream changes the displayed quantity at one bid price. Python will be your independent reference for the C++ exercises. Use exact ticks throughout, define rejection semantics before touching the implementation and compare snapshots at every step. Submit the first diverging sequence and the shortest event prefix needed to reproduce it.

## Companion files

- [starter.cpp](starter.cpp) · C++17 exercise and executable checks.

From the repository root run the following after CMake is installed. The test is skipped while TODOs remain. The Python exercises model related concepts. Check the native cases independently.

~~~sh
cmake -S . -B build
cmake --build build --config Release --target week31
ctest --test-dir build -C Release -R "^week31$" --output-on-failure
~~~

## Five two-hour sessions

### Monday · Specify representations

[Stroustrup & Sutter / C++ Core Guidelines · ES.46 and ES.100–107, arithmetic](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Choose widths for price, size, order ID and timestamp. Write a table of units and valid ranges. Test a boundary quantity and check the product before representing notional.

### Tuesday · Make ownership explicit

[Stroustrup & Sutter / C++ Core Guidelines · R.1, R.3 and C.20, resource management](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Give the book ownership of its levels. Pass an event by const reference. Demonstrate where copying a snapshot is necessary and why a retained view could become stale.

### Thursday · Choose a container

[Stroustrup & Sutter / C++ Core Guidelines · SL.con.1–3, containers and bounds](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Implement one bounded array or vector of price levels. Define behaviour when capacity is exhausted. Compare the resulting state with a Python dictionary on a five-event example.

### Friday · Build and test

[Kitware / CMake tutorial · First executable and testing steps](https://cmake.org/cmake/help/latest/guide/tutorial/index.html)

Compile a small target in debug and release modes. Add a test executable for add, reduce and cancel. Run the same fixture in both builds and retain compiler options.

### Saturday · Compare against the reference

[Python / struct, binary formats and alignment · Standard sizes and byte order](https://docs.python.org/3/library/struct.html)

Feed identical integer events to both implementations. Compare best bid, best ask, remaining quantities and rejection codes after each event. Reduce any failure to the shortest prefix.

## Weekly evidence

A small C++ executable and parity report. For at least 1,000 seeded events, every comparable state matches the reference. Save the first mismatch and input prefix if it fails.

## Extension

Compare 1,000 synthetic events in both languages. Add an overflow test near the signed 64-bit limit. Record where a range check belongs.

[All weeks](../../README.md) · [Previous week](../week-30/) · [Next week](../week-32/)
