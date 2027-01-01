# Week 20 · Read a real limit order book

Calculate depth, spread, microprice and flow imbalance. Separate a contemporaneous relationship from a forecast of the next interval.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-20) · [Main guide](../../guide/QuantLab.pdf#page=30)

## Weekly lab

**Inspect a quote and walk visible depth**

Reconstruct a teaching example using the integer price scale of an order-book feed. First recover a quote and its depth imbalance. Then consume multiple levels and calculate the volume-weighted execution price using only filled units. Finally, align signed order flow with contemporaneous and subsequent returns. Submit a small table distinguishing quantities observable at decision time from future labels. The miniature tape is synthetic. Use the course’s paired book sample only after the checks pass.

## Five two-hour sessions

### Monday · Align messages and snapshots

[LOBSTER / Price scaling, event types and file alignment · Message file and order book file](https://php.lobsterdata.com/info/DataStructure.php)

Download a paired sample from the data guide. Divide price integers by 10,000, drop empty levels and preserve file order. Match message k to post-event book k and pre-event book k−1.

### Tuesday · Compute a spread

[LOBSTER / Paired message and book samples · AAPL sample, levels 1 and 5](https://php.lobsterdata.com/info/DataSamples.php)

Select five ordinary observations. Derive best bid, best ask, midpoint and spread in basis points. Flag missing, locked or crossed quotes instead of silently treating them as normal.

### Thursday · Walk the book

[LOBSTER / Price scaling, event types and file alignment · Price and size fields by level](https://php.lobsterdata.com/info/DataStructure.php)

Buy 80 against 50 at 101 and 50 at 102. Calculate volume-weighted price and unfilled size. Repeat for 120 without inventing liquidity beyond the supplied depth.

### Friday · Calculate queue imbalance

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, best quotes and event changes](https://arxiv.org/pdf/1011.6402)

With bid 99 size 80 and ask 101 size 20 compute signed depth imbalance and the opposite-size-weighted microprice. Swap the sizes and explain the new sign.

### Saturday · Test order-flow imbalance

[Cont, Kukanov & Stoikov / The price impact of order book events · §§2.1–2.3 and 3.2, OFI model](https://arxiv.org/pdf/1011.6402)

Apply the paper’s event rule to ten-second bins. Fit midpoint change on net order flow for the same bin and then the next. Hold out the final third in time and compare errors.

## Weekly evidence

A data dictionary, five hand-checked events and a two-column comparison of same-bin and next-bin fits. Limit the conclusion to the sampled book and day.

## Extension

Aggregate a longer event sequence into ten-second bins. Fit on the first two thirds and compare errors on the final third. Explain why a strong same-bin fit could coexist with useless next-bin forecasts.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=68)

[All weeks](../../README.md) · [Previous week](../week-19/) · [Next week](../week-21/)
