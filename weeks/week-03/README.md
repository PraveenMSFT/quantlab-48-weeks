# Week 03 · How much should a signal change belief?

Compute conditional probabilities from counts, odds and distributions. Explain why a seemingly accurate alert can generate mostly false positives.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-03) · [Main guide](../../guide/QuantLab.pdf#page=13)

## Weekly lab

**Audit an alert with a low base rate**

A monitoring system flags unusual events. Its sensitivity looks impressive, yet most alerts may be wrong. Build the confusion matrix from population counts, then use Bayes’ rule to test how the answer changes with prevalence. Finally, stress the update by duplicating a source. Deliver a table showing prior, posterior and unique source count under both prevalence assumptions. Explain which quantities are conditional on a true event, which are conditional on an alert, and why repeating a story is different from receiving independent confirmation.

## Five two-hour sessions

### Monday · Count possible outcomes

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 1–2, counting and independence](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

List all eight paths of three binary moves. Count exactly two gains and at least two gains. Compare the fair independent case with three perfectly linked moves.

### Tuesday · Condition on evidence

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 3, conditioning and total probability](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Draw a 2×2 table for 1,000 cases with 5% prevalence, 80% sensitivity and 10% false-positive rate. Calculate the marginal alert rate and reverse the condition.

### Thursday · Update with Bayes’ rule

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 2, Q2 and solution](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Solve the published exercise first. Convert prior probability to odds and multiply by a likelihood ratio. Explain why a duplicate news story cannot be counted twice.

### Friday · Choose a counting model

[MIT 18.05 / Probability and statistics, classes and worked problems · Class 4, discrete random variables](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Compare Bernoulli success, binomial hits and Poisson arrivals. For ten independent trials with p = 0.2 compute zero, one and at least two hits. Verify by simulation.

### Saturday · Distinguish density from probability

[MIT 18.05 / Probability and statistics, classes and worked problems · Classes 5b–d and 6a, continuous variables](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/)

Integrate a uniform density, then use a normal CDF for a tail. Compare matched-variance normal and Student t draws. Explain why density at a point is not its mass.

## Weekly evidence

A notebook with 15 short calculations, three per session. Get at least 12 right unaided, then correct every error. Recompute the alert after halving prevalence.

## Extension

Complete a 15-item scorecard. Record total paths, exactly two and at least two gains. Then record four confusion counts, two alert probabilities at different base rates, two posteriors, binomial probabilities of zero, one and two-or-more events at n=10 and p=0.2, and a standard normal right tail above 2.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=59)

[All weeks](../../README.md) · [Previous week](../week-02/) · [Next week](../week-04/)
