# Week 10 · Volatility, sensitivities and hedging error

**Step 15 of 64** · Paths, pricing and hedging · 12 Apr 2027 – 17 Apr 2027 · 10 hours

Price a European option under explicit assumptions and measure the cost of discrete rebalancing. Keep a cash account in every simulated hedge.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-10) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W10) · [Main guide, p. 64](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=64)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-10/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-10/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-10/lab.ipynb)

## Weekly lab

**Invert a price and audit the Greeks**

A synthetic European call quote provides a known target for a pricing and implied-volatility round trip. Start with a non-dividend stock, a flat continuously compounded interest rate and a constant volatility. Estimate the option’s delta and gamma independently using symmetric bumps. Then infer volatility from the quoted price and inspect how unstable inversion becomes near a price boundary. Submit the recovered volatility, a table of bump-size errors, and one rejected bad price. Quote volatility as a decimal and state the units of each sensitivity.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L7 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level07_derivatives.py) · Code · Quant Trading Math
2. [L7 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level07.py) · Test · Quant Trading Math
3. [Grzelak lectures](https://github.com/LechGrzelak/Computational-Finance-Course) · Lesson · Awesome Quant
4. [02.08 Greeks](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/08_options_greeks_computation.ipynb) · Notebook · ML4T 3e · options greeks computation

## Applied exercise

Study L7.1–7.5 and Grzelak lecture 11. Check delta and gamma by finite differences before using the options notebook as a reference.

In the notebook, implement **a finite-difference Greek audit**. Repeat at three bump sizes using the Level 7 pricing function and compare analytic sensitivities. Use the same path for two hedge frequencies. Attribute the difference to price exposure, financing and fees.

**Check your result**
Report parity, volatility inversion and two rehedging frequencies with fees. Account for the stock, option and cash.

## Five two-hour sessions

### Monday · 12 Apr 2027 · Implement the analytic price

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 19, Black-Scholes formula](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

For a non-dividend stock implement a call and put. Test S = K = 100, T = 1, r = 5%, σ = 20%. Handle expiry explicitly before computing d₁ and d₂.

### Tuesday · 13 Apr 2027 · Check delta and gamma

[Zerodha Varsity / Option theory and Greeks · Chs. 9, 12 and 19, delta, gamma and vega](https://zerodha.com/varsity/module/option-theory/)

Derive delta and estimate it and gamma with symmetric bumps. Halve the bump twice. Label vega per 1.00 volatility change and per percentage point.

### Thursday · 15 Apr 2027 · Invert a price

[Zerodha Varsity / Option theory and Greeks · Chs. 15–16 and 19, volatility](https://zerodha.com/varsity/module/option-theory/)

Calculate historical volatility from log returns. Use bisection to recover 20% from your own model price. Refuse a quote above spot. Explain why the two volatility measures can differ.

### Friday · 16 Apr 2027 · Run a self-financing hedge

[Zerodha Varsity / Option theory and Greeks · Chs. 10–11 and 20, Greek interactions](https://zerodha.com/varsity/module/option-theory/)

Simulate a short call hedged with shares. Accrue interest on the cash balance and pay for hedge changes. Reuse 500 identical paths for weekly and daily rebalancing.

### Saturday · 17 Apr 2027 · Stress the assumptions

[MIT 18.S096 / Mathematics in finance, lecture notes · Lectures 7 and 19, risk and pricing](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Add a single 10% downward jump and a hypothetical 5 bp trading cost. Compare median error and the worst 5% average. Explain any reversal in the ranking of hedge schedules.

## Weekly evidence

A pricing and hedge report. Pass parity, monotonicity and volatility round-trip tests. Plot the error distribution before and after costs for two rebalancing schedules.

## Extension

Rebalance a simulated short-call hedge on identical daily and weekly paths. Deduct five basis points on each absolute trade. Report the worst 5% mean hedging loss and check the cash account.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=258)

Run `python tools/check_course.py --week 10 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W09](../week-09/) · [W10A →](../week-10A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-10)
