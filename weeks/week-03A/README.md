# Week 03A · Bayes with dependent evidence

**Step 4 of 64** · Probability and statistical evidence · 25 Jan 2027 – 30 Jan 2027 · 10 hours

Quantify how base rates, duplicate reports and partial dependence change the probability of an event.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-03A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W03A) · [Main guide, p. 25](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=25)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-03A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-03A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-03A/lab.ipynb)

Build on [W03](../week-03/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Reprice an alert with dependent reports**

Start with a two-by-two frequency table and convert each row to a conditional probability. Bayes’ rule partitions all alerts into correct detections and false alarms. In odds form, posterior odds equal prior odds multiplied by the likelihood ratio. For a second report, condition each likelihood on the first report as well as on the event state. A common upstream source can make apparently distinct reports redundant. Separate the probability of this event from uncertainty about the long-run event rate. The latter admits a beta prior and a binomial sampling model when observations are exchangeable conditional on a shared rate.

### Worked example

Among 1,000 trials, 50 contain an event. Sensitivity of 80% produces 40 detections. A 10% false alarm rate gives 95 spurious alerts. Conditional on an alert, the probability is 40/135 or 29.63%. Halving prevalence gives 20/(20 + 97.5) or 17.02% using expected counts. The classifier stayed fixed throughout.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L1 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level01_probability.py) · Code · Quant Trading Math
2. [2e · Conjugate priors](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/10_bayesian_machine_learning/01_updating_conjugate_priors.ipynb) · Notebook · ML4T 2e · updating conjugate priors
3. [L1 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level01.py) · Test · Quant Trading Math
4. [MIT lecture 3](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-3-probability-theory/) · Video · Quant Trading Math

## Five two-hour sessions

### Monday · 25 Jan 2027 · Derive alert odds from 1,000 cases

[L1 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level01_probability.py)

Draw a frequency table with event status in rows and alert status in columns. Mark the denominator of every probability.

### Tuesday · 26 Jan 2027 · Rebuild the table at half the prevalence

[2e · Conjugate priors](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/10_bayesian_machine_learning/01_updating_conjugate_priors.ipynb) · Compare with [L1 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level01_probability.py)

Hold sensitivity and false alarms fixed while sweeping prevalence from 1% through 10%. Identify where the alert probability crosses 40%.

### Thursday · 28 Jan 2027 · Use distinct and duplicated evidence IDs

[L1 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level01.py)

Repeat an alert under the same source ID and then an independent source ID. Compare the implied odds.

### Friday · 29 Jan 2027 · Compare an alert update with a beta-binomial posterior

[MIT lecture 3](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-3-probability-theory/) · Compare with [2e · Conjugate priors](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/10_bayesian_machine_learning/01_updating_conjugate_priors.ipynb)

Start a beta prior at (2, 38). Update from 12 verified events in 200 cases and describe the prediction target.

### Saturday · 30 Jan 2027 · Defend a partially shared source model

[L1 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level01_probability.py)

Stress three copying probabilities. Explain which labels and report pairs would be needed to estimate them from actual evidence.

## Weekly evidence

Recover 40/135. A duplicate leaves the posterior unchanged. For partial dependence, identify the missing conditional rates.

## Check your assumptions

Rewritten headlines may share a single filing. A different headline ID gives no guarantee of independence. Report both conditional rates for each new signal or give a sensitivity range. A count of expected alerts may be fractional.

Run `python tools/check_course.py --week 03A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W03](../week-03/) · [W04 →](../week-04/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-03A)
