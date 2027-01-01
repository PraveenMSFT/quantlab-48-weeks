# Week 03 · How much should a signal change belief?

**Step 3 of 64** · Probability and statistical evidence · 18 Jan 2027 – 23 Jan 2027 · 10 hours

Compute conditional probabilities from counts, odds and distributions. Explain why a seemingly accurate alert can generate mostly false positives.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-03) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W03) · [Main guide, p. 21](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=21)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-03/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-03/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-03/lab.ipynb)

Use the **Socratic tutor** in the [tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-03) before the lab. The [tutor guide](../../TUTOR.md) explains diagnostics, practice and review.

## Weekly lab

**Audit an alert with a low base rate**

A monitoring system flags unusual events. Its sensitivity looks impressive, yet most alerts may be wrong. Build the confusion matrix from population counts, then use Bayes’ rule to test how the answer changes with prevalence. Finally, stress the update by duplicating a source. Deliver a table showing prior, posterior and unique source count under both prevalence assumptions. Explain which quantities are conditional on a true event, which are conditional on an alert, and why repeating a story is different from receiving independent confirmation.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L1 · Probability](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/01-probability/README.md) · Lesson · Quant Trading Math
2. [L1 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level01.py) · Test · Quant Trading Math
3. [MIT lecture 3](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-3-probability-theory/) · Video · Quant Trading Math
4. [Harvard · Counting](https://paperswithbacktest.com/videos/KbB0FjPg0mw) · Video · Papers With Backtest

## Applied exercise

Work through L1.1 and L1.5 before the 15 calculations. Build a two-by-two table, then change prevalence while holding the two conditional rates fixed.

In the notebook, implement **an alert frequency table**. Add these rows to the original calculations. Recompute the first posterior using odds. Explain why two copies of the same alert cannot justify squaring the likelihood ratio.

**Check your result**
Keep the original 12/15 unaided threshold. Explain why a copied alert adds no evidence.

## Five two-hour sessions

### Monday · 18 Jan 2027 · Count possible outcomes

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 1–2, counting and independence](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

List all eight paths of three binary moves. Count exactly two gains and at least two gains. Compare the fair independent case with three perfectly linked moves.

### Tuesday · 19 Jan 2027 · Condition on evidence

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 3, conditioning and total probability](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Draw a 2×2 table for 1,000 cases with 5% prevalence, 80% sensitivity and 10% false-positive rate. Calculate the marginal alert rate and reverse the condition.

### Thursday · 21 Jan 2027 · Update with Bayes’ rule

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 2, Q2 and solution](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Solve the published exercise first. Convert prior probability to odds and multiply by a likelihood ratio. Explain why a duplicate news story cannot be counted twice.

### Friday · 22 Jan 2027 · Choose a counting model

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 4, discrete random variables](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Compare Bernoulli success, binomial hits and Poisson arrivals. For ten independent trials with p = 0.2 compute zero, one and at least two hits. Verify by simulation.

### Saturday · 23 Jan 2027 · Distinguish density from probability

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 5b–d and 6a, continuous variables](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Integrate a uniform density, then use a normal CDF for a tail. Compare matched-variance normal and Student t draws. Explain why density at a point is not its mass.

## Weekly evidence

A notebook with 15 short calculations, three per session. Get at least 12 right unaided, then correct every error. Recompute the alert after halving prevalence.

## Extension

Complete a 15-item scorecard. Record total paths, exactly two and at least two gains. Then record four confusion counts, two alert probabilities at different base rates, two posteriors, binomial probabilities of zero, one and two-or-more events at n=10 and p=0.2, and a standard normal right tail above 2.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=253)

Run `python tools/check_course.py --week 03 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W02](../week-02/) · [W03A →](../week-03A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-03)
