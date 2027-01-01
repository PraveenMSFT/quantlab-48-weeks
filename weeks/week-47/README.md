# Week 47 · What is the extra system worth?

Measure operating efficiency and investment outcomes separately. Compare the full system with simpler alternatives at matched risk and data budgets.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-47) · [Main guide](../../guide/QuantLab.pdf#page=57)

## Weekly lab

**Separate research productivity from net economic value**

A richer tool produces more reproducible answers but costs more to operate. Test whether improved research economics survives a different denominator, the amount of simulated capital. Then quantify uncertainty on matched daily differences using contiguous blocks. Submit two distinct conclusions with assumptions and a sensitivity check for the capital base. All currency values here are illustrative.

## Five two-hour sessions

### Monday · Define value and units

[Boyd et al. / Multi-period trading via convex optimization · §§2.3–2.4, trading and holding costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Specify the primary paired outcome in bp per eligible day. Track fixed research costs in currency separately. Set an illustrative capital base only if converting fixed costs to bp.

### Tuesday · Remove one component at a time

[Anthropic / Demystifying evals for AI agents · Grading outcomes and comparing agent systems](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Hold data, dates, risk, costs and seeds fixed. Replace graph lookup with flat search, freeze feedback, then remove the compiled view. Keep the ordinary disconnected model as the primary comparator.

### Thursday · Quantify uncertainty

[arch / Bootstrap examples and optimal block length · Block bootstrap examples](https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html)

Form paired daily differences first. Resample common date blocks. Report mean, interval, drawdown and exposure by regime. Compare with a factor-adjusted regression using consistent units.

### Friday · Measure research productivity

[Ragas / Context recall by document ID · Evidence recall by ID](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

On matched tasks count repeated failed hypotheses, supported answers, analyst minutes and compute spend. Divide all costs by independently reproduced answers. Check whether faster work lowers accuracy.

### Saturday · Make two decisions

[Bailey & López de Prado / The deflated Sharpe ratio · Selection bias and non-normal returns](https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf)

Write separate conclusions on research productivity and incremental return. Mark secondary comparisons exploratory. Leave final confirmation to the locked W48 run and any future paper observations.

## Weekly evidence

A paired comparison table with uncertainty, a cost ledger and two decisions. State whether to keep the research tool and whether the trading hypothesis has enough evidence.

## Extension

Use a longer simulated sample with serial correlation. Compare intervals from 2,000 resamples at block lengths 5, 10 and 20. Explain why the five-day fixture can only test implementation.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=74)

[All weeks](../../README.md) · [Previous week](../week-46/) · [Next week](../week-48/)
