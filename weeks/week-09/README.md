# Week 09 · Pricing by replication

**Step 14 of 64** · Paths, pricing and hedging · 5 Apr 2027 – 10 Apr 2027 · 10 hours

Explain how cash flows and replication determine a model price. Distinguish real-world probabilities from the weights used in no-arbitrage valuation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-09) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W09) · [Main guide, p. 60](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=60)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-09/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-09/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-09/lab.ipynb)

## Weekly lab

**Replicate a one-period European option**

An idealised stock pays no dividends and has only two possible prices next period. Derive a portfolio of shares and cash that exactly replicates a call. Then price the same claim with discounted risk-neutral weights. The physical probability of an up move never enters either construction. Deliver a state-by-state payoff table, the two valuations and a test that refuses an impossible tree. Explain why the pricing weight cannot be interpreted as a market forecast and identify the financing assumption behind a negative cash balance.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L7 · Options](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/07-derivatives/README.md) · Lesson · Quant Trading Math
2. [MIT lecture 19](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-19-black-scholes-formula-risk-neutral-valuation/) · Video · Quant Trading Math
3. [L7 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level07.py) · Test · Quant Trading Math

## Applied exercise

Work backward through a one-step replicating portfolio before reading the continuous-time price. Change real-world up probability only.

In the notebook, implement **a two-state hedge**. For the call, recover the risk-neutral up probability from the stock price. Change the physical probability from 0.2 to 0.8 and compare expected physical payoffs with hedge cost. Identify which input would have to change to alter the replicating price.

**Check your result**
Reconcile discounted state payoffs and hedge cost. Explain why the model price stays fixed in this exercise.

## Five two-hour sessions

### Monday · 5 Apr 2027 · Map cash flows

[Zerodha Varsity / Futures trading · Chs. 1, 2 and 5, forwards and futures](https://zerodha.com/varsity/module/futures-trading/)

Draw the cash flows of stock, borrowing, a forward and a marked-to-market future. For three prices track margin cash separately from exposure.

### Tuesday · 6 Apr 2027 · Price a forward

[Zerodha Varsity / Futures trading · Ch. 10, futures pricing](https://zerodha.com/varsity/module/futures-trading/)

Under no dividends and a constant continuously compounded rate derive F = S exp(rT). At S = 100, r = 5%, T = 1, construct the cash-and-carry table against a hypothetical quote of 110.

### Thursday · 8 Apr 2027 · Check option parity

[Zerodha Varsity / Option theory and Greeks · Chs. 1, 5 and 7, calls and puts](https://zerodha.com/varsity/module/option-theory/)

Tabulate call minus put at terminal values 80, 100 and 120 for strike 100. Combine cash and stock to match each payoff. State the exercise-style assumption.

### Friday · 9 Apr 2027 · Solve a binomial tree

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, risk-neutral valuation](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Use up/down factors 1.2 and 0.9, gross cash growth 1.02 and strike 100. Solve two linear equations for shares and cash. Recover the same call value with risk-neutral weights.

### Saturday · 10 Apr 2027 · Reject impossible inputs

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, pricing measure](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Change physical up probability from 0.4 to 0.7 without changing the tree. Then set cash growth to 1.25. Confirm the first change preserves price and the second fails the no-arbitrage test.

## Weekly evidence

A one-step pricer, parity test and payoff plot. Produce the same price using discounted state payoffs and a replicating portfolio.

## Extension

Change the strike so both terminal call payoffs are positive. Compute the hedge before running the code, then explain the change in the number of shares.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=258)

Run `python tools/check_course.py --week 09 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W08](../week-08/) · [W10 →](../week-10/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-09)
