# Week 10 · Volatility, sensitivities and hedging error

Price a European option under explicit assumptions and measure the cost of discrete rebalancing. Keep a cash account in every simulated hedge.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-10) · [Main guide](../../guide/QuantLab.pdf#page=20)

## Weekly lab

**Invert a price and audit the Greeks**

A synthetic European call quote provides a known target for a pricing and implied-volatility round trip. Start with a non-dividend stock, a flat continuously compounded interest rate and a constant volatility. Estimate the option’s delta and gamma independently using symmetric bumps. Then infer volatility from the quoted price and inspect how unstable inversion becomes near a price boundary. Submit the recovered volatility, a table of bump-size errors, and one rejected bad price. Quote volatility as a decimal and state the units of each sensitivity.

## Five two-hour sessions

### Monday · Implement the analytic price

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, Black-Scholes formula](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For a non-dividend stock implement a call and put. Test S = K = 100, T = 1, r = 5%, σ = 20%. Handle expiry explicitly before computing d₁ and d₂.

### Tuesday · Check delta and gamma

[Zerodha Varsity / Option theory and Greeks · Chs. 9, 12 and 19, delta, gamma and vega](https://zerodha.com/varsity/module/option-theory/)

Derive delta and estimate it and gamma with symmetric bumps. Halve the bump twice. Label vega per 1.00 volatility change and per percentage point.

### Thursday · Invert a price

[Zerodha Varsity / Option theory and Greeks · Chs. 15–16 and 19, volatility](https://zerodha.com/varsity/module/option-theory/)

Calculate historical volatility from log returns. Use bisection to recover 20% from your own model price. Refuse a quote above spot. Explain why the two volatility measures can differ.

### Friday · Run a self-financing hedge

[Zerodha Varsity / Option theory and Greeks · Chs. 10–11 and 20, Greek interactions](https://zerodha.com/varsity/module/option-theory/)

Simulate a short call hedged with shares. Accrue interest on the cash balance and pay for hedge changes. Reuse 500 identical paths for weekly and daily rebalancing.

### Saturday · Stress the assumptions

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 7 and 19, risk and pricing](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Add a single 10% downward jump and a hypothetical 5 bp trading cost. Compare median error and the worst 5% average. Explain any reversal in the ranking of hedge schedules.

## Weekly evidence

A pricing and hedge report. Pass parity, monotonicity and volatility round-trip tests. Plot the error distribution before and after costs for two rebalancing schedules.

## Extension

Rebalance a simulated short-call hedge on identical daily and weekly paths. Deduct five basis points on each absolute trade. Report the worst 5% mean hedging loss and check the cash account.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=64)

[All weeks](../../README.md) · [Previous week](../week-09/) · [Next week](../week-11/)
