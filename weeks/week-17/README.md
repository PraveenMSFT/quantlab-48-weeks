# Week 17 · Can the research agent be trusted?

**Step 24 of 64** · Financial evidence and agents · 14 Jun 2027 – 19 Jun 2027 · 10 hours

Evaluate retrieval, calculation, support and abstention separately. Make a correct refusal worth more than a confident answer with invented evidence.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-17) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W17) · [Main guide, p. 98](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=98)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-17/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-17/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-17/lab.ipynb)

## Weekly lab

**Evaluate evidence retrieval and repeated answers**

A mock assistant has answered 20 questions across five types of evidence. For development, keep the first three cases in each category. Reserve the fourth for a single later review. Score document retrieval and date violations separately, then aggregate repeated answers without turning three attempts into three distinct questions. Deliver an error table with counts, rates and at least one example whose factual answer looks right but has to be rejected because its support came too late.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [22.04 RAG eval](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/22_rag_financial_research/04_ragas_evaluation.ipynb) · Notebook · ML4T 3e · ragas evaluation
2. [24.09 Review](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/09_evaluation_and_governance.ipynb) · Notebook · ML4T 3e · evaluation and governance
3. [Grading agents](https://maven.com/p/1829d6) · Video · ML4T 3e
4. [L10 · Research & ML](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/10-research-ml/README.md) · Lesson · Quant Trading Math

## Applied exercise

Watch the grader discussion from 08:19 to 21:05 or inspect the fixed examples. Add a false refusal and an unsupported quantity to the existing 20 cases.

In the notebook, implement **a refusal audit**. Add the false-refusal and unsupported-number cases to the original evaluation. Preserve separate per-stage flags even when reporting one primary label. Compare error proportions with uncertainty intervals and manually review all future-data failures.

**Check your result**
Separate retrieval, support, calculation and abstention. Report counts and uncertainty. Reject future evidence.

## Five two-hour sessions

### Monday · 14 Jun 2027 · Write answer keys first

[Anthropic / Demystifying evals for AI agents · Evaluating research agents and types of graders](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Prepare four cases each for clean facts, unit traps, late revisions, contradictions and absent evidence. Seal five cases for a single check after development. Record exact expected source IDs.

### Tuesday · 15 Jun 2027 · Measure retrieval quality

[Ragas / Context recall by document ID · ID-based context recall example](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Score retrieved IDs against required IDs before checking the prose. With required {A,B,C} and returned {B,C,D,E}, compute precision and recall. Keep future IDs in a separate violation count.

### Thursday · 17 Jun 2027 · Look for confirmation bias

[Anthropic / Demystifying evals for AI agents · Outcome checks and model-based graders](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Ask the same question with bullish and bearish framing. Change only the framing. Count unsupported changes in the numeric answer. Require one cited piece of contrary evidence when available.

### Friday · 18 Jun 2027 · Check arithmetic independently

[pytest / Parametrizing fixtures and test functions · Multiple parameter sets](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Test values, scaling, signs, dates and units in deterministic code. Insert instructions into one mock report and verify that text from a document cannot change the tool budget or accepted evidence.

### Saturday · 19 Jun 2027 · Estimate uncertainty

[Anthropic / Demystifying evals for AI agents · Non-determinism and repeated trials](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Run three repeats on each development case. Resample by question, keeping repeats together. Open the five sealed cases once. Explain why 15 runs on five cases still represent just five distinct questions.

## Weekly evidence

A 20-case test set and error table. Report raw counts, uncertainty and all failures. A future source or unsupported material number blocks the affected output.

## Extension

Create graded examples for all 15 development IDs. Draw 1,000 bootstrap samples of question IDs, keeping each question’s repeated attempts together. Write down how shared documents might weaken independence.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=261)

Run `python tools/check_course.py --week 17 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W16](../week-16/) · [W18 →](../week-18/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-17)
