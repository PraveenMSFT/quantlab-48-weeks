# Week 18A · Read a paper like a reviewer

**Step 26 of 64** · Financial evidence and agents · 28 Jun 2027 – 3 Jul 2027 · 10 hours

Evaluate a research claim by separating direct evidence, review summaries, synthetic placebos and justified abstention.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-18A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W18A) · [Main guide, p. 106](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=106)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-18A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-18A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-18A/lab.ipynb)

Build on [W18](../week-18/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Compare a research claim with a placebo**

A review paper can identify a mechanism or a primary study. An empirical estimate requires a traceable population, observation window, signed effect, unit and source locator. Interpret the review of post-earnings-announcement drift separately from calculations on synthetic examples. Declare a proposed explanation and a result that would weaken it before looking at any effect. Use arbitrary ticker groups as a negative control. A failed placebo still belongs in the research record. Grade briefs with a fixed rubric that rewards honest limits, then retain the complete evidence chain for later review by a human or a research agent.

### Worked example

Four synthetic paired differences of 2, 3, 1 and 4 basis points have a mean of 2.5. Under independent, exchangeable sign flips there are 16 equally weighted arrangements. Exactly two are as extreme in absolute value as the observed sum, so the two-sided probability is 2/16 = 0.125. This example cannot establish a market effect.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf) · Paper · Papers With Backtest
2. [PEAD survey guide](https://paperswithbacktest.com/strategies/years-in-pead-research) · Paper · Papers With Backtest
3. [Carver · Design](https://paperswithbacktest.com/videos/-aT55uRJI8Q) · Video · Papers With Backtest
4. [24.09 Review](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/09_evaluation_and_governance.ipynb) · Notebook · ML4T 3e · evaluation and governance

## Five two-hour sessions

### Monday · 28 Jun 2027 · Identify mechanism, population, horizon and falsifier

[Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf)

Write a hypothesis for delayed reaction to earnings news. Specify a surprise definition, target population, horizon and falsifier before scoring.

### Tuesday · 29 Jun 2027 · Separate the PEAD survey from primary estimates

[PEAD survey guide](https://paperswithbacktest.com/strategies/years-in-pead-research)

Label a review, underlying paper, platform simulation and synthetic fixture separately. Check version and locator before accepting a numerical claim.

### Thursday · 1 Jul 2027 · Build an arbitrary ticker-letter placebo on synthetic data

[Carver · Design](https://paperswithbacktest.com/videos/-aT55uRJI8Q) · Compare with [Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf)

Pair artificial tickers by event window. Compare first-letter groups with a two-sided exact sign-flip test using the frozen split.

### Friday · 2 Jul 2027 · Compare two evidence briefs using one grading rubric

[24.09 Review](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/09_evaluation_and_governance.ipynb)

Apply one four-item rubric to two evidence summaries. Reward traceability, accurate arithmetic, falsifiability and appropriate limits on inference.

### Saturday · 3 Jul 2027 · Freeze one supported claim and one abstention

[Protocol · Ex. 1–2](https://people.duke.edu/~charvey/Research/Published_Papers/P138_A_backtesting_protocol.pdf) · Compare with [Carver · Design](https://paperswithbacktest.com/videos/-aT55uRJI8Q)

Write an append-only trial record containing the failed placebo and supported synthetic result. Explicitly abstain from the unavailable real-market estimate.

## Weekly evidence

Trace each quantitative assertion to primary evidence or mark it unknown. Keep the failed placebo in the trial register.

## Check your assumptions

Do not turn a review summary into a primary estimate or a synthetic calculation into market evidence. Choosing a ticker cutoff after seeing returns creates another trial. A large placebo p-value leaves the mechanism unproven.

Run `python tools/check_course.py --week 18A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W18](../week-18/) · [W19 →](../week-19/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-18A)
