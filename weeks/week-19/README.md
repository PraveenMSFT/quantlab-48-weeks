# Week 19 · Orders, queues and exchange events

Build a deliberately small continuous double auction with explicit priority. Keep exchange messages, order requests and eventual fills distinct.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-19) · [Main guide](../../guide/QuantLab.pdf#page=29)

## Weekly lab

**Match a limit buy against a price-time queue**

Use integer ticks and units to model one side of a continuous order book. A buyer submits an immediate-or-cancel limit order. Only displayed asks at or below the limit can fill, and earlier offers at the same price take priority. Build the eligibility filter, matching loop and conservation audit independently. Show which sellers filled, how much buyer demand remained and why a second cancellation cannot release the same quantity twice.

## Five two-hour sessions

### Monday · Distinguish price from certainty

[Investor.gov / Market, limit and stop orders · Market, limit and stop orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders)

Quote a bid of 99 and ask of 101. Compare a market buy, a 100 limit buy and a 101 limit buy. Mark which quantities remain uncertain and where a request can rest.

### Tuesday · Model an order request

[Nasdaq / OUCH order entry · Order entry overview and message specification](https://www.nasdaqtrader.com/Trader.aspx?id=OUCH)

Specify ID, side, price in ticks, quantity and time in force. Reject zero size and duplicate active IDs. Distinguish what the customer requests from the market data the observer receives.

### Thursday · Match at the best price

[Nasdaq / TotalView-ITCH 5.0 specification · §§1.3–1.4, add and modify messages](https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf)

Queue sells A = 60 and B = 50 at 101, then C = 40 at 102. Execute a buy of 80 limited to 101. Verify A fills 60, B fills 20 and C remains untouched.

### Friday · Represent order states

[Nasdaq / OUCH order entry · Accepted, executed and cancelled responses](https://www.nasdaqtrader.com/Trader.aspx?id=OUCH)

Draw accepted, partial, filled, cancelled and rejected transitions. Send a late cancel after full execution. Show that no terminal state can release quantity a second time.

### Saturday · Check conservation

[pytest / Parametrizing fixtures and test functions · Parameterise event sequences](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Replay empty, noncrossing, crossing, partial and cancelled books. Add equal-time orders with distinct sequence IDs. Check initial + added − executed − cancelled = resting size on each side.

## Weekly evidence

A Python matcher with at least eight tests. Every executed unit has a buyer and seller. Conservation, time priority and remaining quantity must hold after every event.

## Extension

Add order acceptance and cancellation events keyed by ID. Reject a duplicate active ID, a nonpositive quantity and a cancellation after full execution. State your rule for event-time ties.

[All weeks](../../README.md) · [Previous week](../week-18/) · [Next week](../week-20/)
