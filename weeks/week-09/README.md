# Week 09 · Pricing by replication

Explain how cash flows and replication determine a model price. Distinguish real-world probabilities from the weights used in no-arbitrage valuation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-09) · [Main guide](../../guide/QuantLab.pdf#page=19)

## Weekly lab

**Replicate a one-period European option**

An idealised stock pays no dividends and has only two possible prices next period. Derive a portfolio of shares and cash that exactly replicates a call. Then price the same claim with discounted risk-neutral weights. The physical probability of an up move never enters either construction. Deliver a state-by-state payoff table, the two valuations and a test that refuses an impossible tree. Explain why the pricing weight cannot be interpreted as a market forecast and identify the financing assumption behind a negative cash balance.

## Five two-hour sessions

### Monday · Map cash flows

[Zerodha Varsity / Futures trading · Chs. 1, 2 and 5, forwards and futures](https://zerodha.com/varsity/module/futures-trading/)

Draw the cash flows of stock, borrowing, a forward and a marked-to-market future. For three prices track margin cash separately from exposure.

### Tuesday · Price a forward

[Zerodha Varsity / Futures trading · Ch. 10, futures pricing](https://zerodha.com/varsity/module/futures-trading/)

Under no dividends and a constant continuously compounded rate derive F = S exp(rT). At S = 100, r = 5%, T = 1, construct the cash-and-carry table against a hypothetical quote of 110.

### Thursday · Check option parity

[Zerodha Varsity / Option theory and Greeks · Chs. 1, 5 and 7, calls and puts](https://zerodha.com/varsity/module/option-theory/)

Tabulate call minus put at terminal values 80, 100 and 120 for strike 100. Combine cash and stock to match each payoff. State the exercise-style assumption.

### Friday · Solve a binomial tree

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, risk-neutral valuation](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Use up/down factors 1.2 and 0.9, gross cash growth 1.02 and strike 100. Solve two linear equations for shares and cash. Recover the same call value with risk-neutral weights.

### Saturday · Reject impossible inputs

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, pricing measure](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Change physical up probability from 0.4 to 0.7 without changing the tree. Then set cash growth to 1.25. Confirm the first change preserves price and the second fails the no-arbitrage test.

## Weekly evidence

A one-step pricer, parity test and payoff plot. Produce the same price using discounted state payoffs and a replicating portfolio.

## Extension

Change the strike so both terminal call payoffs are positive. Compute the hedge before running the code, then explain the change in the number of shares.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=64)

[All weeks](../../README.md) · [Previous week](../week-08/) · [Next week](../week-10/)
