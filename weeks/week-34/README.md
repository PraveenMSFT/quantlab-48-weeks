# Week 34 · Decode, recover and isolate the fast path

**Step 49 of 64** · C++ and operating controls · 6 Dec 2027 – 11 Dec 2027 · 10 hours

Join the decoder, book and policy reader. The replay loop should need only validated local data, even when every research service is unavailable.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-34) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W34) · [Main guide, p. 190](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=190)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-34/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-34/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-34/lab.ipynb)

## Weekly lab

**Decode a toy packet and repair a gap**

Transport may duplicate or delay events. First validate a teaching packet whose header carries a sequence number and payload length. Then replay a sequence with a missing message. Capture the sequence numbers released after each arrival. Match the same rules in a compiled decoder or document any differences in its binary layout.

## Companion files

- [starter.cpp](starter.cpp) · C++17 exercise and executable checks.

From the repository root run the following after CMake is installed. The test is skipped while TODOs remain. The Python exercises model related concepts. Check the native cases independently.

~~~sh
cmake -S . -B build
cmake --build build --config Release --target week34
ctest --test-dir build -C Release -R "^week34$" --output-on-failure
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [03.01 ITCH](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/01_itch_parser.ipynb) · Notebook · ML4T 3e · itch parser
2. [25.07 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/07_order_state_machine.ipynb) · Notebook · ML4T 3e · order state machine
3. [25.13 Safety](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/13_runtime_safety_showcase.ipynb) · Notebook · ML4T 3e · runtime safety showcase

## Applied exercise

Use ITCH message layouts to build truncation cases. Compare recovery with an order-state diagram and a policy expiry. Keep the hot loop independent of research services.

In the notebook, implement **a recovery state classifier**. Test every truncation boundary in the C++ decoder. Use the ML4T state diagram to identify which events may mutate the book. After a gap, resume only from a complete ordered checkpoint and compare the recovered state.

**Check your result**
Truncation, a stale policy and a gap all produce explicit safe states. Resume from a declared checkpoint.

## Five two-hour sessions

### Monday · 6 Dec 2027 · Separate transport from semantics

[Nasdaq / MoldUDP64 packet and recovery protocol · Downstream packet, session and sequence fields](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf)

Draw a datagram containing two messages. Mark the session, first sequence, count and lengths. Explain which fields detect a missing datagram.

### Tuesday · 7 Dec 2027 · Validate the byte layout

[Python / struct, binary formats and alignment · Byte order, size and alignment](https://docs.python.org/3/library/struct.html)

Encode a small teaching header with explicit network byte order. Decode with Python and C++. Test a short buffer and an impossible length before reading the payload.

### Thursday · 9 Dec 2027 · Recover in sequence

[Nasdaq / MoldUDP64 packet and recovery protocol · Request packet and retransmission](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf)

Drop one packet, deliver a later packet twice, then repair the gap. Pause decisions until the sequence is complete. Compare the final book with a clean replay.

### Friday · 10 Dec 2027 · Separate clock domains

[Python / Monotonic and performance clocks · Monotonic clock and clock information](https://docs.python.org/3/library/time.html)

Record event time, local receipt and processing duration. Inject wall-clock skew. Explain why two unsynchronised hosts cannot provide a reliable one-way latency estimate.

### Saturday · 11 Dec 2027 · Prove the boundary

[Nasdaq / TotalView-ITCH 5.0 specification · Add, modify and trade event definitions](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf)

Disable external access during replay. Load one immutable policy at a batch boundary. Verify the decision trace is unchanged when the agent is slow, offline or restarted.

## Weekly evidence

A binary decoder plus a trace of gap recovery. Truncated data, a stale policy and a missing sequence must each produce an explicit safe state.

## Extension

Compare event time and receipt time during recovery. Test oversized packets, a repeated sequence after recovery and a pause while the local policy is stale.

Run `python tools/check_course.py --week 34 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W33](../week-33/) · [W35 →](../week-35/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-34)
