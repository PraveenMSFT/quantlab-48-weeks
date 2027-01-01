# Week 20 · Read a real limit order book

**Step 28 of 64** · Markets, replay and temporal graphs · 12 Jul 2027 – 17 Jul 2027 · 10 hours

Calculate depth, spread, microprice and flow imbalance. Separate a contemporaneous relationship from a forecast of the next interval.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-20) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W20) · [Main guide, p. 113](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=113)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-20/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-20/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-20/lab.ipynb)

Use the **Socratic tutor** in the [tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-20) before the lab. The [tutor guide](../../TUTOR.md) explains diagnostics, practice and review.

## Weekly lab

**Inspect a quote and walk visible depth**

Reconstruct a teaching example using the integer price scale of an order-book feed. First recover a quote and its depth imbalance. Then consume multiple levels and calculate the volume-weighted execution price using only filled units. Finally, align signed order flow with contemporaneous and subsequent returns. Submit a small table distinguishing quantities observable at decision time from future labels. The miniature tape is synthetic. Use the course’s paired book sample only after the checks pass.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [03.02 Book](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/02_itch_lob_reconstruction.ipynb) · Notebook · ML4T 3e · itch lob reconstruction
2. [03.03 Depth](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/03_itch_lob_analysis.ipynb) · Notebook · ML4T 3e · itch lob analysis
3. [ITCH source](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/data/equities/market/microstructure/nasdaq_itch_download.py) · Data · ML4T 3e
4. [L9 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level09_microstructure.py) · Code · Quant Trading Math

## Applied exercise

Use a small authorized real book sample. Hand-reconstruct five events, spread, depth and microprice. Compare same-interval association with next-interval prediction.

In the notebook, implement **a depth-sensitive quote check**. Rebuild five successive states from the authorized sample. Compute the feature before the next event and compare a contemporaneous midpoint change with the next change. Identify any duplicated timestamp that needs a sequence key.

**Check your result**
Five states reconcile exactly. Only features available before the target interval enter the forecast.

## Five two-hour sessions

### Monday · 12 Jul 2027 · Align messages and snapshots

[LOBSTER / Price scaling, event types and file alignment · Message file and order book file](https://php.lobsterdata.com/info/DataStructure.php)

Download a paired sample from the data guide. Divide price integers by 10,000, drop empty levels and preserve file order. Match message k to post-event book k and pre-event book k−1.

### Tuesday · 13 Jul 2027 · Compute a spread

[LOBSTER / Paired message and book samples · AAPL sample, levels 1 and 5](https://php.lobsterdata.com/info/DataSamples.php)

Select five ordinary observations. Derive best bid, best ask, midpoint and spread in basis points. Flag missing, locked or crossed quotes instead of silently treating them as normal.

### Thursday · 15 Jul 2027 · Walk the book

[LOBSTER / Price scaling, event types and file alignment · Price and size fields by level](https://php.lobsterdata.com/info/DataStructure.php)

Buy 80 against 50 at 101 and 50 at 102. Calculate volume-weighted price and unfilled size. Repeat for 120 without inventing liquidity beyond the supplied depth.

### Friday · 16 Jul 2027 · Calculate queue imbalance

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, best quotes and event changes](https://arxiv.org/pdf/1011.6402)

With bid 99 size 80 and ask 101 size 20 compute signed depth imbalance and the opposite-size-weighted microprice. Swap the sizes and explain the new sign.

### Saturday · 17 Jul 2027 · Test order-flow imbalance

[Cont, Kukanov & Stoikov / The price impact of order book events · §§2.1–2.3 and 3.2, OFI model](https://arxiv.org/pdf/1011.6402)

Apply the paper’s event rule to ten-second bins. Fit midpoint change on net order flow for the same bin and then the next. Hold out the final third in time and compare errors.

## Weekly evidence

A data dictionary, five hand-checked events and a two-column comparison of same-bin and next-bin fits. Limit the conclusion to the sampled book and day.

## Extension

Aggregate a longer event sequence into ten-second bins. Fit on the first two thirds and compare errors on the final third. Explain why a strong same-bin fit could coexist with useless next-bin forecasts.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=262)

Run `python tools/check_course.py --week 20 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W19](../week-19/) · [W21 →](../week-21/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-20)
