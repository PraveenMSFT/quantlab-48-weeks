# Week 31 · Port a tested component to C++

**Step 46 of 64** · C++ and operating controls · 15 Nov 2027 – 20 Nov 2027 · 10 hours

Reimplement one book operation using exact integer ticks and quantities. Keep the Python replay as an independent reference with frozen expected outputs.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-31) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W31) · [Main guide, p. 178](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=178)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-31/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-31/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-31/lab.ipynb)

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

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [03.02 Book](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/02_itch_lob_reconstruction.ipynb) · Notebook · ML4T 3e · itch lob reconstruction
2. [Kaspar-HFT](https://github.com/vincent212/kaspar-hft) · Library · Awesome Quant
3. [L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py) · Code · Quant Trading Math

## Applied exercise

Use the external order-book designs as a checklist for the one operation already ported. Freeze the Python convention for ticks, signed sides and remaining size.

In the notebook, implement **a reference trace for C++ reductions**. Generate at least 1,000 seeded reductions and compare every C++ state to this trace. Add side and tick fields when lifting the rule to a book. Distinguish rejection of an invalid reduction from removal of a depleted level.

**Check your result**
All comparable states match over 1,000 or more seeded events. Save the smallest failing trace.

## Five two-hour sessions

### Monday · 15 Nov 2027 · Specify representations

[Stroustrup & Sutter / C++ Core Guidelines · ES.46 and ES.100–107, arithmetic](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Choose widths for price, size, order ID and timestamp. Write a table of units and valid ranges. Test a boundary quantity and check the product before representing notional.

### Tuesday · 16 Nov 2027 · Make ownership explicit

[Stroustrup & Sutter / C++ Core Guidelines · R.1, R.3 and C.20, resource management](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Give the book ownership of its levels. Pass an event by const reference. Demonstrate where copying a snapshot is necessary and why a retained view could become stale.

### Thursday · 18 Nov 2027 · Choose a container

[Stroustrup & Sutter / C++ Core Guidelines · SL.con.1–3, containers and bounds](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

Implement one bounded array or vector of price levels. Define behaviour when capacity is exhausted. Compare the resulting state with a Python dictionary on a five-event example.

### Friday · 19 Nov 2027 · Build and test

[Kitware / CMake tutorial · First executable and testing steps](https://cmake.org/cmake/help/latest/guide/tutorial/index.html)

Compile a small target in debug and release modes. Add a test executable for add, reduce and cancel. Run the same fixture in both builds and retain compiler options.

### Saturday · 20 Nov 2027 · Compare against the reference

[Python / struct, binary formats and alignment · Standard sizes and byte order](https://docs.python.org/3/library/struct.html)

Feed identical integer events to both implementations. Compare best bid, best ask, remaining quantities and rejection codes after each event. Reduce any failure to the shortest prefix.

## Weekly evidence

A small C++ executable and parity report. For at least 1,000 seeded events, every comparable state matches the reference. Save the first mismatch and input prefix if it fails.

## Extension

Compare 1,000 synthetic events in both languages. Add an overflow test near the signed 64-bit limit. Record where a range check belongs.

Run `python tools/check_course.py --week 31 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W30A](../week-30A/) · [W32 →](../week-32/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-31)
