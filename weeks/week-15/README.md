# Week 15 · A research agent with a bounded task

**Step 22 of 64** · Financial evidence and agents · 31 May 2027 – 5 Jun 2027 · 10 hours

Turn a question into a traceable workflow that can stop, resume and abstain. Start with recorded responses so the experiment is repeatable.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-15) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W15) · [Main guide, p. 90](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=90)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-15/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-15/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-15/lab.ipynb)

## Weekly lab

**Build a research workflow that can say “unknown”**

A research assistant is asked for an operating margin before a corrected report arrives. Use a synthetic evidence cache to enforce the cutoff, reject a plausible but misreported percentage and resume an interrupted workflow. Times are integer minutes after the start of the exercise. The caller has permission to read local records only. Submit a four-stage trace showing the eligible source, proposed answer, verification status and the number of calls charged after a restart.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [24.02 Tools](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/02_tool_contracts.ipynb) · Notebook · ML4T 3e · tool contracts
2. [24.03 Memory](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/03_state_and_memory.ipynb) · Notebook · ML4T 3e · state and memory
3. [24.04 Agent](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/04_research_agent.ipynb) · Notebook · ML4T 3e · research agent

## Applied exercise

Read the mock search contract and memory examples. Replay a fixed response, then strip its timestamp and resend it after a restart.

In the notebook, implement **an idempotent evidence contract**. Serialize the dictionary to a JSON string, reconstruct it and replay both mock tool responses. Identify what extra fields a real audit record would need to distinguish a changed payload from an identical retry.

**Check your result**
Require an explicit unknown when dates are missing. One request ID yields one evidence item.

## Five two-hour sessions

### Monday · 31 May 2027 · Choose the smallest workflow

[LangGraph / Workflows and agents · Prompt chaining, routing and parallelisation](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Draw retrieve, extract, verify and summarise steps for a margin question. Implement a rule-based path first. Mark which judgement, if any, needs a language model.

### Tuesday · 1 Jun 2027 · Define the response schema

[OpenAI / Structured outputs and refusals · Structured outputs, schemas and refusals](https://developers.openai.com/api/docs/guides/structured-outputs/)

Require a claim ID, source ID, value, unit, period, known time and status. Pass a valid record and a refusal through the parser. Demonstrate that a valid schema can contain a wrong number.

### Thursday · 3 Jun 2027 · Restrict the retrieval tool

[DuckDB / AsOf join guide · As-of join on a group and timestamp](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Expose only fetch(entity, cutoff, concept) over the W12 cache. Test a future filing and an unknown issuer. Return eligible source IDs, including an empty set where appropriate.

### Friday · 4 Jun 2027 · Resume after interruption

[LangGraph / Checkpoints and persistence · Threads, checkpoints and replay](https://docs.langchain.com/oss/python/langgraph/persistence)

Stop after extraction. Resume from the recorded step with the same request ID. Hash or compare the resulting claims and verify the document was not processed twice.

### Saturday · 5 Jun 2027 · Trace cost and failure

[OpenTelemetry / Traces and spans · Spans, attributes and events](https://opentelemetry.io/docs/concepts/signals/traces/)

Instrument the four stages. Limit the demonstration to two retrievals and one retry. Simulate a timeout and inspect where it stopped, what was cached and what the run cost.

## Weekly evidence

A read-only workflow with trace IDs and a cost ceiling. A missing source must yield an explicit unknown result. A restart cannot double-count the same claim.

## Extension

Simulate a timeout after extraction. Write down which read attempts incur cost even when the workflow never records a completed stage. Extend the trace to distinguish attempted from successful calls.

Run `python tools/check_course.py --week 15 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W14A](../week-14A/) · [W16 →](../week-16/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-15)
