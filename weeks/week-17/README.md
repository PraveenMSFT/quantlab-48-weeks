# Week 17 · Can the research agent be trusted?

Evaluate retrieval, calculation, support and abstention separately. Make a correct refusal worth more than a confident answer with invented evidence.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-17) · [Main guide](../../guide/QuantLab.pdf#page=27)

## Weekly lab

**Evaluate evidence retrieval and repeated answers**

A mock assistant has answered 20 questions across five types of evidence. For development, keep the first three cases in each category. Reserve the fourth for a single later review. Score document retrieval and date violations separately, then aggregate repeated answers without turning three attempts into three distinct questions. Deliver an error table with counts, rates and at least one example whose factual answer looks right but has to be rejected because its support came too late.

## Five two-hour sessions

### Monday · Write answer keys first

[Anthropic / Demystifying evals for AI agents · Evaluating research agents and types of graders](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Prepare four cases each for clean facts, unit traps, late revisions, contradictions and absent evidence. Seal five cases for a single check after development. Record exact expected source IDs.

### Tuesday · Measure retrieval quality

[Ragas / Context recall by document ID · ID-based context recall example](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Score retrieved IDs against required IDs before checking the prose. With required {A,B,C} and returned {B,C,D,E}, compute precision and recall. Keep future IDs in a separate violation count.

### Thursday · Look for confirmation bias

[Anthropic / Demystifying evals for AI agents · Outcome checks and model-based graders](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Ask the same question with bullish and bearish framing. Change only the framing. Count unsupported changes in the numeric answer. Require one cited piece of contrary evidence when available.

### Friday · Check arithmetic independently

[pytest / Parametrizing fixtures and test functions · Multiple parameter sets](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Test values, scaling, signs, dates and units in deterministic code. Insert instructions into one mock report and verify that text from a document cannot change the tool budget or accepted evidence.

### Saturday · Estimate uncertainty

[Anthropic / Demystifying evals for AI agents · Non-determinism and repeated trials](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

Run three repeats on each development case. Resample by question, keeping repeats together. Open the five sealed cases once. Explain why 15 runs on five cases still represent just five distinct questions.

## Weekly evidence

A 20-case test set and error table. Report raw counts, uncertainty and all failures. A future source or unsupported material number blocks the affected output.

## Extension

Create graded examples for all 15 development IDs. Draw 1,000 bootstrap samples of question IDs, keeping each question’s repeated attempts together. Write down how shared documents might weaken independence.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=67)

[All weeks](../../README.md) · [Previous week](../week-16/) · [Next week](../week-18/)
