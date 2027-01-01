# Week 07 · Random walks and event clocks

Create a seeded event generator that exposes assumptions about arrival intensity, memory and stopping. It will feed the later market simulator.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-07) · [Main guide](../../guide/QuantLab.pdf#page=17)

## Weekly lab

**Generate a reproducible event clock**

Create a stream that moves between calm and stressed conditions. Each event carries an elapsed time and a state. The arrival rate depends on the current state, making it important to distinguish observations per event from minutes spent in each state. Derive the stationary event share before you run the simulation. Deliver a seeded tape of 10,000 events and a small table with mean waiting times, empirical regime proportions and a replay test. Keep your assumptions explicit enough for another student to reproduce the experiment.

## Five two-hour sessions

### Monday · Study a random walk

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 7, random walks](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Generate 2,000 paths of 100 fair ±1 steps. Derive the terminal mean and variance. Contrast the highly persistent levels with their nearly uncorrelated increments.

### Tuesday · Estimate state transitions

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 3, finite-state Markov chains](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Use calm-to-stress probability 0.1 and recovery probability 0.3. Solve πP = π. Compare expected stress share and mean spell length to a long simulation.

### Thursday · Model arrivals

[MIT 6.262 / Discrete stochastic processes, course notes · Ch. 2, Poisson processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/)

Simulate exponential waits at rate 4 per minute. Count arrivals in equal minutes. Check mean, variance and the chance of zero events. Double the rate after a regime change.

### Friday · Test a stopping rule

[MIT 18.05 / Problem sets 1–11 and solutions · Problem set 9, Q2, stopping rule](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/)

Stop a fair walk at ±5 or step 100. Compare the average over all paths with that over upper-bound hits. Explain bounded stopping and the selection effect.

### Saturday · Emit an event tape

[Pydantic / Models, validation and extra fields · Typed models and serialisation](https://docs.pydantic.dev/latest/concepts/models/)

Join the state chain and arrivals. Record the seed, sequence, state and event time. Test nondecreasing time, positive waits before rounding and deterministic ordering of ties.

## Weekly evidence

A generator for 10,000 timestamped events with a seed, parameter file and summary. Changing the seed changes paths while preserving the intended distribution.

## Extension

Estimate the fraction of clock time spent in stress by weighting each event by its preceding wait. Why should the answer differ from the stationary event share?

[Worked example in the main guide](../../guide/QuantLab.pdf#page=63)

[All weeks](../../README.md) · [Previous week](../week-06/) · [Next week](../week-08/)
