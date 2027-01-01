# Week 29A · Reconcile an ETF strategy

**Step 43 of 64** · Forecasting and strategy validation · 25 Oct 2027 – 30 Oct 2027 · 10 hours

Trace a five-ETF decision from eligibility through allocation, execution and residual cash using two independent ledgers.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-29A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W29A) · [Main guide, p. 168](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=168)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-29A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-29A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-29A/lab.ipynb)

Build on [W29](../week-29/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Reconcile active weights, cash and trading costs**

Two scripts can share a universe while applying different rules. Rotation ranks a trailing return. A trend filter compares each current price to its own moving average. Separate the observation clock from the next executable open. When only two of five instruments qualify, fixed sleeves leave three allocations in cash while a normalized rule spends the entire allocation. Recreate the first differing order before comparing performance. Evaluate explicit per-share costs separately from proportional costs and test whether the proposed purchases can be funded.

### Worked example

Two passing assets at equal opening prices of 100 receive twenty shares each on a 10,000 account with fixed sleeves. Normalizing active weights would buy fifty each before fees. With a 0.0035 commission and 0.005 half-spread per share, 100 shares cost an additional 0.85. A fully invested order needs resizing or a cash reserve.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [ETF rotation](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-momentum-rotational-system.py) · Code · Papers With Backtest
2. [Trend code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-trend-following.py#L7-L58) · Code · Papers With Backtest
3. [ETF assumptions](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/config/setup.yaml) · Code · ML4T 3e
4. [vectorbt portfolio](https://vectorbt.dev/api/portfolio/base/) · Library · Awesome Quant

## Five two-hour sessions

### Monday · 25 Oct 2027 · Write the five-ETF trend and rotation rules separately

[ETF rotation](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-momentum-rotational-system.py)

Write the 252-session rotation and 210-session moving-average rules separately. Note tie handling, observation frequency and the days each needs.

### Tuesday · 26 Oct 2027 · Match first eligible dates and next tradable opens

[Trend code](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-trend-following.py#L7-L58)

Drop an observation, delay one instrument’s inception and check eligibility. Schedule fills at the first open strictly after the decision.

### Thursday · 28 Oct 2027 · Compare cash sleeves with active-only weights

[ETF assumptions](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/config/setup.yaml)

Create both weight vectors for the same qualifying pair. Compute the cash position before considering price performance.

### Friday · 29 Oct 2027 · Cross-check one order path using vectorbt or a second ledger

[vectorbt portfolio](https://vectorbt.dev/api/portfolio/base/)

Cross-check a running cash ledger against total purchases plus fees. Identify the first quantity that differs between rules.

### Saturday · 30 Oct 2027 · Stress per-share and proportional costs one at a time

[ETF rotation](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/asset-class-momentum-rotational-system.py) · Compare with [ETF assumptions](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/config/setup.yaml)

Compare per-share costs with five and fifteen basis points. Resize orders to avoid borrowing and document your rounding rule.

## Weekly evidence

On two active sleeves explain 40% versus 100% exposure. Reconcile the first differing order and all residual cash.

## Check your assumptions

The synthetic series isolate accounting conventions. A retrospective ETF list carries survival bias. A 210-session average and ten month-end observations use different samples. Do not fill at the same close that produced the signal or combine two alternative fee schedules.

Run `python tools/check_course.py --week 29A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W29](../week-29/) · [W30 →](../week-30/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-29A)
