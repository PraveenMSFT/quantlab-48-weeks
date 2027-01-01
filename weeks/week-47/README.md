# Week 47 · What is the extra system worth?

**Step 63 of 64** · Independent review and capstone · 13 Mar 2028 – 18 Mar 2028 · 10 hours

Measure operating efficiency and investment outcomes separately. Compare the full system with simpler alternatives at matched risk and data budgets.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-47) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W47) · [Main guide, p. 245](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=245)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-47/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-47/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-47/lab.ipynb)

## Weekly lab

**Separate research productivity from net economic value**

A richer tool produces more reproducible answers but costs more to operate. Test whether improved research economics survives a different denominator, the amount of simulated capital. Then quantify uncertainty on matched daily differences using contiguous blocks. Submit two distinct conclusions with assumptions and a sensitivity check for the capital base. All currency values here are illustrative.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [ETF 13 · model](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/13_model_analysis.ipynb) · Notebook · ML4T 3e · model analysis
2. [ETF 20 · strategy](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/20_strategy_analysis.ipynb) · Notebook · ML4T 3e · strategy analysis
3. [20.06 Costs](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/20_strategy_synthesis/06_cost_survival.ipynb) · Notebook · ML4T 3e · cost survival
4. [QuantStats](https://github.com/ranaroussi/quantstats) · Library · Awesome Quant

## Applied exercise

Use public ETF results as a worked example only. On your development set, compare manual and assisted research and then compare strategies at matched risk and cost.

In the notebook, implement **two paired decisions**. Pair the research runs by question and portfolio runs by development period at matched risk. Construct separate uncertainty intervals, using time blocks for dependent returns. State when you would retain the tool while rejecting the strategy.

**Check your result**
Two separate decisions with paired intervals. Count researcher time, unsupported claims, turnover, execution costs and incremental return.

## Five two-hour sessions

### Monday · 13 Mar 2028 · Define value and units

[Boyd et al. / Multi-period trading via convex optimization · §§2.3–2.4, trading and holding costs](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf)

Specify the primary paired outcome in bp per eligible day. Track fixed research costs in currency separately. Set an illustrative capital base only if converting fixed costs to bp.

### Tuesday · 14 Mar 2028 · Remove one component at a time

[Anthropic / Demystifying evals for AI agents · Grading outcomes and comparing agent systems](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Hold data, dates, risk, costs and seeds fixed. Replace graph lookup with flat search, freeze feedback, then remove the compiled view. Keep the ordinary disconnected model as the primary comparator.

### Thursday · 16 Mar 2028 · Quantify uncertainty

[arch / Bootstrap examples and optimal block length · Block bootstrap examples](https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html)

Form paired daily differences first. Resample common date blocks. Report mean, interval, drawdown and exposure by regime. Compare with a factor-adjusted regression using consistent units.

### Friday · 17 Mar 2028 · Measure research productivity

[Ragas / Context recall by document ID · Evidence recall by ID](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

On matched tasks count repeated failed hypotheses, supported answers, analyst minutes and compute spend. Divide all costs by independently reproduced answers. Check whether faster work lowers accuracy.

### Saturday · 18 Mar 2028 · Make two decisions

[Bailey & López de Prado / The deflated Sharpe ratio · Selection bias and non-normal returns](https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf)

Write separate conclusions on research productivity and incremental return. Mark secondary comparisons exploratory. Leave final confirmation to the locked W48 run and any future paper observations.

## Weekly evidence

A paired comparison table with uncertainty, a cost ledger and two decisions. State whether to keep the research tool and whether the trading hypothesis has enough evidence.

## Extension

Use a longer simulated sample with serial correlation. Compare intervals from 2,000 resamples at block lengths 5, 10 and 20. Explain why the five-day fixture can only test implementation.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=268)

Run `python tools/check_course.py --week 47 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W46](../week-46/) · [W48 →](../week-48/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-47)
