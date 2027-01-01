# Week 34 · Decode, recover and isolate the fast path

Join the decoder, book and policy reader. The replay loop should need only validated local data, even when every research service is unavailable.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-34) · [Main guide](../../guide/QuantLab.pdf#page=44)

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

## Five two-hour sessions

### Monday · Separate transport from semantics

[Nasdaq / MoldUDP64 packet and recovery protocol · Downstream packet, session and sequence fields](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf)

Draw a datagram containing two messages. Mark the session, first sequence, count and lengths. Explain which fields detect a missing datagram.

### Tuesday · Validate the byte layout

[Python / struct, binary formats and alignment · Byte order, size and alignment](https://docs.python.org/3/library/struct.html)

Encode a small teaching header with explicit network byte order. Decode with Python and C++. Test a short buffer and an impossible length before reading the payload.

### Thursday · Recover in sequence

[Nasdaq / MoldUDP64 packet and recovery protocol · Request packet and retransmission](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf)

Drop one packet, deliver a later packet twice, then repair the gap. Pause decisions until the sequence is complete. Compare the final book with a clean replay.

### Friday · Separate clock domains

[Python / Monotonic and performance clocks · Monotonic clock and clock information](https://docs.python.org/3/library/time.html)

Record event time, local receipt and processing duration. Inject wall-clock skew. Explain why two unsynchronised hosts cannot provide a reliable one-way latency estimate.

### Saturday · Prove the boundary

[Nasdaq / TotalView-ITCH 5.0 specification · Add, modify and trade event definitions](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf)

Disable external access during replay. Load one immutable policy at a batch boundary. Verify the decision trace is unchanged when the agent is slow, offline or restarted.

## Weekly evidence

A binary decoder plus a trace of gap recovery. Truncated data, a stale policy and a missing sequence must each produce an explicit safe state.

## Extension

Compare event time and receipt time during recovery. Test oversized packets, a repeated sequence after recovery and a pause while the local policy is stale.

[All weeks](../../README.md) · [Previous week](../week-33/) · [Next week](../week-35/)
