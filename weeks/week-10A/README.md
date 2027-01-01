# Week 10A · Pricing assumptions under stress

**Step 16 of 64** · Paths, pricing and hedging · 19 Apr 2027 – 24 Apr 2027 · 10 hours

Reconcile dividend-adjusted option prices with parity and audit a discrete delta hedge after transaction costs.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-10A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W10A) · [Main guide, p. 68](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=68)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-10A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-10A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-10A/lab.ipynb)

Build on [W10](../week-10/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Balance a hedge with dividends and fees**

A continuously yielding underlying has prepaid forward value equal to spot discounted at the dividend yield. A European call minus a European put delivers the underlying less the strike at expiry. Matching the initial values of these cash flows gives put–call parity. Use the same yield and time conventions in prices, hedge ratios and financing. Central differences provide independent Greek checks when the price curve is smooth. At expiry the intrinsic payoff has a kink. A finite hedge interval, trading fees and cash accrual create differences between model price and realized hedge performance.

### Worked example

At spot 100, dividend yield 2% and one year, the dividend-adjusted spot is 100 exp(−0.02) = 98.0199. Dropping the yield overstates call minus put by 1.9801. At strike 100 and rate 5%, the strike present value is 95.1229. The correct difference is 2.8970 before any costs.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L7 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level07_derivatives.py) · Code · Quant Trading Math
2. [L7 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level07.py) · Test · Quant Trading Math
3. [Grzelak lectures](https://github.com/LechGrzelak/Computational-Finance-Course) · Lesson · Awesome Quant
4. [MIT lecture 19](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-19-black-scholes-formula-risk-neutral-valuation/) · Video · Quant Trading Math

## Five two-hour sessions

### Monday · 19 Apr 2027 · Reprice a call and put with dividend yield

[L7 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level07_derivatives.py)

Compute the dividend-adjusted forward and compare both European option prices against independent numerical targets using annualized inputs.

### Tuesday · 20 Apr 2027 · Derive the prepaid-forward term in parity

[L7 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level07.py) · Compare with [L7 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level07_derivatives.py)

Match terminal cash flows of a synthetic forward. Compare the discounted strike with the dividend-adjusted spot under two yields.

### Thursday · 22 Apr 2027 · Vary the finite-difference step for Greeks

[Grzelak lectures](https://github.com/LechGrzelak/Computational-Finance-Course) · Compare with [MIT lecture 19](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-19-black-scholes-formula-risk-neutral-valuation/)

Reduce the spot bump over several orders of magnitude. Record absolute delta and gamma errors relative to analytic values.

### Friday · 23 Apr 2027 · Stress near expiry and low volatility

[MIT lecture 19](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-19-black-scholes-formula-risk-neutral-valuation/) · Compare with [L7 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level07.py)

Evaluate exact expiry and zero-volatility limits. Explain why a symmetric derivative at the strike needs qualification.

### Saturday · 24 Apr 2027 · Reconcile hedge cash flows after fees

[L7 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level07_derivatives.py) · Compare with [Grzelak lectures](https://github.com/LechGrzelak/Computational-Finance-Course)

Track stock units, dividend cash, interest, trading fees and payoff on a fixed path. Close every position at maturity.

## Weekly evidence

At spot 100, yield 2% and one year, omitting yield shifts parity by about 1.9801. Explain the direction.

## Check your assumptions

Avoid a zero denominator at expiry or zero volatility. Distinguish price per share from the total for a contract. A central difference can conceal a nondifferentiable point. A single hedge path does not estimate expected profits.

Run `python tools/check_course.py --week 10A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W10](../week-10/) · [W11 →](../week-11/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-10A)
