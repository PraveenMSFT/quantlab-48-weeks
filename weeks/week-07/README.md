# Week 07 · Random walks and event clocks

**Step 12 of 64** · Paths, pricing and hedging · 22 Mar 2027 – 27 Mar 2027 · 10 hours

Create a seeded event generator that exposes assumptions about arrival intensity, memory and stopping. It will feed the later market simulator.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-07) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W07) · [Main guide, p. 52](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=52)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-07/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-07/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-07/lab.ipynb)

## Weekly lab

**Generate a reproducible event clock**

Create a stream that moves between calm and stressed conditions. Each event carries an elapsed time and a state. The arrival rate depends on the current state, making it important to distinguish observations per event from minutes spent in each state. Derive the stationary event share before you run the simulation. Deliver a seeded tape of 10,000 events and a small table with mean waiting times, empirical regime proportions and a replay test. Keep your assumptions explicit enough for another student to reproduce the experiment.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L6 · Random paths](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/06-stochastic-calculus/README.md) · Lesson · Quant Trading Math
2. [MIT lecture 5](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-5-stochastic-processes-i/) · Video · Quant Trading Math
3. [L6 · tests](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/tests/test_level06.py) · Test · Quant Trading Math

## Applied exercise

Use L6.1 and L6.5 to connect a walk to first passage. Contrast an event count per minute with a duration between messages in the existing generator.

In the notebook, implement **a time-to-barrier clock**. Run the original seeded generator with matched directions, equal total duration and alternative gap patterns. Tabulate censored paths separately. Compare hit frequencies by 100 messages and by the first second.

**Check your result**
Retain 10,000 seeded events. Compare exponential and clustered gaps with equal mean intensity.

## Five two-hour sessions

### Monday · 22 Mar 2027 · Study a random walk

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 7, random walks](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Generate 2,000 paths of 100 fair ±1 steps. Derive the terminal mean and variance. Contrast the highly persistent levels with their nearly uncorrelated increments.

### Tuesday · 23 Mar 2027 · Estimate state transitions

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 3, finite-state Markov chains](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Use calm-to-stress probability 0.1 and recovery probability 0.3. Solve πP = π. Compare expected stress share and mean spell length to a long simulation.

### Thursday · 25 Mar 2027 · Model arrivals

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 2, Poisson processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Simulate exponential waits at rate 4 per minute. Count arrivals in equal minutes. Check mean, variance and the chance of zero events. Double the rate after a regime change.

### Friday · 26 Mar 2027 · Test a stopping rule

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 9, Q2, stopping rule](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Stop a fair walk at ±5 or step 100. Compare the average over all paths with that over upper-bound hits. Explain bounded stopping and the selection effect.

### Saturday · 27 Mar 2027 · Emit an event tape

[Pydantic / Models, validation and extra fields · Typed models and serialisation](https://docs.pydantic.dev/latest/concepts/models/)

Join the state chain and arrivals. Record the seed, sequence, state and event time. Test nondecreasing time, positive waits before rounding and deterministic ordering of ties.

## Weekly evidence

A generator for 10,000 timestamped events with a seed, parameter file and summary. Changing the seed changes paths while preserving the intended distribution.

## Extension

Estimate the fraction of clock time spent in stress by weighting each event by its preceding wait. Why should the answer differ from the stationary event share?

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=257)

Run `python tools/check_course.py --week 07 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W06B](../week-06B/) · [W08 →](../week-08/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-07)
