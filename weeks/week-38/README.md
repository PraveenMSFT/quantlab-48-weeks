# Week 38 · Demonstrate the first working system

**Step 53 of 64** · C++ and operating controls · 3 Jan 2028 – 8 Jan 2028 · 10 hours

Show a complete repeatable run before adding experimental research methods. Identify exactly which question the ten advanced weeks should resolve.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-38) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W38) · [Main guide, p. 206](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=206)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-38/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-38/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-38/lab.ipynb)

## Weekly lab

**Reproduce one complete simulated decision**

Use a dated research record to produce one reproducible decision and compare two short development series. You will also test whether an interruption changes what the system knew. Submit a trace tying the decision to its evidence, one paired statistic and a brief list of the limitations of this miniature rehearsal. Leave any final test data sealed.

## Companion files

- [review.md](review.md) · Fill in your independent assessment.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [20.04 Strategy](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/20_strategy_synthesis/04_signal_to_strategy.ipynb) · Notebook · ML4T 3e · signal to strategy
2. [20.06 Costs](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/20_strategy_synthesis/06_cost_survival.ipynb) · Notebook · ML4T 3e · cost survival
3. [25.08 Checks](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/25_live_trading/08_pipeline_verification.ipynb) · Notebook · ML4T 3e · pipeline verification

## Applied exercise

Trace signal to decision, costs and replay. Give another reader the manifest and one deliberately missing input. Keep original pre-advanced milestone.

In the notebook, implement **a reproducibility gate**. Hand the manifest to a second reviewer. Remove one input and require refusal before replay. Add the recovery action and one unresolved issue to review.md. Do not open the sealed evaluation block.

**Check your result**
The same run reproduces business events and refuses the missing input. Submit one unresolved question, with the holdout still sealed.

## Five two-hour sessions

### Monday · 3 Jan 2028 · Replay one business day

[W3C / PROV model primer · §3, traceable derivations](https://www.w3.org/TR/prov-primer/)

Select one dated evidence packet. Trace it through a fact, a feature, a forecast, an approved constraint, a simulated request and an outcome. Mark any synthetic links prominently.

### Tuesday · 4 Jan 2028 · Compare baseline and candidate

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §§5.8–5.10, accuracy and rolling origins](https://otexts.com/fpppy/05-toolbox.html)

On development data only, compare an equal-weight baseline, a fixed rule and a model without graph inputs. Report paired results by date and retain all losing runs.

### Thursday · 6 Jan 2028 · Test resilience

[Google SRE / Monitoring distributed systems · Monitoring symptoms and causes](https://sre.google/sre-book/monitoring-distributed-systems/)

Replay stale inputs, a missing packet and a stopped research process. Measure detection and recovery. Confirm that the first two block affected decisions and no process invents a new policy.

### Friday · 7 Jan 2028 · Hand over a clean run

[GitHub Actions / Building and testing Python · Running tests and storing artifacts](https://docs.github.com/en/actions/tutorials/build-and-test-code/python)

Start in a fresh directory using only documented commands and the frozen sample. Compare cash, inventory, input IDs and model versions. Save reproduction time and discrepancies.

### Saturday · 8 Jan 2028 · Defend the evidence

[Anthropic / Demystifying evals for AI agents · Reviewing grader behaviour](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Present one supported finding, one refuted hypothesis and one undecided question. Pick a single primary comparison for W41. Record the smallest improvement that would justify the extra complexity.

## Weekly evidence

A reproducible demonstration and a one-page gap analysis. A second run reproduces every business event. The final evaluation block is still sealed.

## Extension

Record three findings, one supported, one refuted and one inconclusive. Describe what should remain fixed when the final evaluation is run.

Run `python tools/check_course.py --week 38 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W37](../week-37/) · [W39 →](../week-39/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-38)
