# Week 19 · Orders, queues and exchange events

**Step 27 of 64** · Markets, replay and temporal graphs · 5 Jul 2027 – 10 Jul 2027 · 10 hours

Build a deliberately small continuous double auction with explicit priority. Keep exchange messages, order requests and eventual fills distinct.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-19) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W19) · [Main guide, p. 109](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=109)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-19/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-19/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-19/lab.ipynb)

## Weekly lab

**Match a limit buy against a price-time queue**

Use integer ticks and units to model one side of a continuous order book. A buyer submits an immediate-or-cancel limit order. Only displayed asks at or below the limit can fill, and earlier offers at the same price take priority. Build the eligibility filter, matching loop and conservation audit independently. Show which sellers filled, how much buyer demand remained and why a second cancellation cannot release the same quantity twice.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [03.01 ITCH](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/01_itch_parser.ipynb) · Notebook · ML4T 3e · itch parser
2. [03.04 Orders](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/03_market_microstructure/04_itch_order_lifecycle_analysis.ipynb) · Notebook · ML4T 3e · itch order lifecycle analysis
3. [L9 · Execution](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/09-microstructure-and-execution/README.md) · Lesson · Quant Trading Math

## Applied exercise

Map an ITCH add, execution and cancel to the Python matcher. Separate the exchange event from an instruction sent to the exchange.

In the notebook, implement **an order-lifecycle invariant**. Map the fields to the parser notebook. In the original matcher, pit two orders at equal price against one execution and prove time priority. Reconcile initial size against executed, canceled and remaining shares.

**Check your result**
Retain eight or more tests for conservation, partial sizes and time priority. Reject an unknown order ID.

## Five two-hour sessions

### Monday · 5 Jul 2027 · Distinguish price from certainty

[Investor.gov / Market, limit and stop orders · Market, limit and stop orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders)

Quote a bid of 99 and ask of 101. Compare a market buy, a 100 limit buy and a 101 limit buy. Mark which quantities remain uncertain and where a request can rest.

### Tuesday · 6 Jul 2027 · Model an order request

[Nasdaq / OUCH order entry · Order entry overview and message specification](https://www.nasdaqtrader.com/Trader.aspx?id=OUCH)

Specify ID, side, price in ticks, quantity and time in force. Reject zero size and duplicate active IDs. Distinguish what the customer requests from the market data the observer receives.

### Thursday · 8 Jul 2027 · Match at the best price

[Nasdaq / TotalView-ITCH 5.0 specification · §§1.3–1.4, add and modify messages](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf)

Queue sells A = 60 and B = 50 at 101, then C = 40 at 102. Execute a buy of 80 limited to 101. Verify A fills 60, B fills 20 and C remains untouched.

### Friday · 9 Jul 2027 · Represent order states

[Nasdaq / OUCH order entry · Accepted, executed and cancelled responses](https://www.nasdaqtrader.com/Trader.aspx?id=OUCH)

Draw accepted, partial, filled, cancelled and rejected transitions. Send a late cancel after full execution. Show that no terminal state can release quantity a second time.

### Saturday · 10 Jul 2027 · Check conservation

[pytest / Parametrizing fixtures and test functions · Parameterise event sequences](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Replay empty, noncrossing, crossing, partial and cancelled books. Add equal-time orders with distinct sequence IDs. Check initial + added − executed − cancelled = resting size on each side.

## Weekly evidence

A Python matcher with at least eight tests. Every executed unit has a buyer and seller. Conservation, time priority and remaining quantity must hold after every event.

## Extension

Add order acceptance and cancellation events keyed by ID. Reject a duplicate active ID, a nonpositive quantity and a cancellation after full execution. State your rule for event-time ties.

Run `python tools/check_course.py --week 19 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W18A](../week-18A/) · [W20 →](../week-20/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-19)
