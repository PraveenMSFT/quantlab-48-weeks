# Week 41A · Challenge a selected result

**Step 57 of 64** · Independent review and capstone · 31 Jan 2028 – 5 Feb 2028 · 10 hours

Quantify how selection across trials and serial dependence alter the evidence for a positive Sharpe ratio.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-41A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W41A) · [Main guide, p. 222](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=222)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-41A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-41A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-41A/lab.ipynb)

Build on [W41](../week-41/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Audit Sharpe ratios under alternative trial histories**

Keep the daily return series fixed. Compare a single preregistered trial with a search across several candidate strategies. Start with daily mean divided by sample standard deviation. The probabilistic Sharpe calculation compares this ratio with a benchmark and adjusts its uncertainty for skewness and kurtosis. The deflated calculation raises the benchmark using an assumed distribution of competing trials. Dependence among returns and dependence among trials are distinct problems. Record the direction of the test before inspecting outcomes and assess serial uncertainty separately.

### Worked example

The linked synthetic file contains 504 daily returns. At zero risk-free rate the daily ratio is about 0.074134. The annualized ratio is 1.176835 and the naive test statistic is 1.664297. The probabilistic measure against zero is 95.18%. Under an illustrative search across 50 independent trials, the deflated measure falls to 26.98%.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [504 daily returns](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/examples/synthetic_returns.csv) · Data · Quant Trading Math
2. [Sharpe audit](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/check.py#L143-L176) · Code · Quant Trading Math
3. [16.12 DSR](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/12_dsr_validation.ipynb) · Notebook · ML4T 3e · dsr validation
4. [Factor selection](https://people.duke.edu/~charvey/Research/Published_Papers/P118_and_the_cross.PDF) · Paper · Supplement

## Five two-hour sessions

### Monday · 31 Jan 2028 · Compute daily Sharpe and its naïve statistic independently

[504 daily returns](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/examples/synthetic_returns.csv)

Read the pinned return file locally. Verify sample size, return units and risk-free convention, then calculate both Sharpe ratios.

### Tuesday · 1 Feb 2028 · Compare one-sided and two-sided tail areas

[Sharpe audit](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/check.py#L143-L176)

Choose the hypothesis direction before examining the sign. Calculate the normal upper tail and the symmetric two-sided tail.

### Thursday · 3 Feb 2028 · Hold returns fixed and change the trial count

[16.12 DSR](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/12_dsr_validation.ipynb) · Compare with [Sharpe audit](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/check.py#L143-L176)

Adjust for sample skewness and ordinary kurtosis. Vary trial counts while keeping the observed returns and trial dispersion fixed.

### Friday · 4 Feb 2028 · Vary trial dispersion and serial dependence assumptions

[Factor selection](https://people.duke.edu/~charvey/Research/Published_Papers/P118_and_the_cross.PDF) · Compare with [16.12 DSR](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/16_strategy_simulation/12_dsr_validation.ipynb)

Stress trial dispersion and compute a Bartlett long-run variance. Explain what each sensitivity changes and what remains untested.

### Saturday · 5 Feb 2028 · Submit the result to the independent reviewer

[504 daily returns](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/examples/synthetic_returns.csv) · Compare with [Factor selection](https://people.duke.edu/~charvey/Research/Published_Papers/P118_and_the_cross.PDF)

Write an independent review memo naming missing trial records, serial assumptions and the evidence needed to permit a new test.

## Weekly evidence

Recover the worked values within rounding. Refuse to certify a selected strategy without the trial family and dependence assumptions.

## Check your assumptions

The assumed 50 trials are a sensitivity scenario. A real review requires a ledger including discarded specifications, their dispersion and correlation. Neither score forecasts future profit. A one-sided alternative chosen after checking the sign invalidates the announced test.

Run `python tools/check_course.py --week 41A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W41](../week-41/) · [W42 →](../week-42/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-41A)
