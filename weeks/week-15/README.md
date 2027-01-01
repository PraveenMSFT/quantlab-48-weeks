# Week 15 · A research agent with a bounded task

Turn a question into a traceable workflow that can stop, resume and abstain. Start with recorded responses so the experiment is repeatable.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-15) · [Main guide](../../guide/QuantLab.pdf#page=25)

## Weekly lab

**Build a research workflow that can say “unknown”**

A research assistant is asked for an operating margin before a corrected report arrives. Use a synthetic evidence cache to enforce the cutoff, reject a plausible but misreported percentage and resume an interrupted workflow. Times are integer minutes after the start of the exercise. The caller has permission to read local records only. Submit a four-stage trace showing the eligible source, proposed answer, verification status and the number of calls charged after a restart.

## Five two-hour sessions

### Monday · Choose the smallest workflow

[LangGraph / Workflows and agents · Prompt chaining, routing and parallelisation](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Draw retrieve, extract, verify and summarise steps for a margin question. Implement a rule-based path first. Mark which judgement, if any, needs a language model.

### Tuesday · Define the response schema

[OpenAI / Structured outputs and refusals · Structured outputs, schemas and refusals](https://developers.openai.com/api/docs/guides/structured-outputs/)

Require a claim ID, source ID, value, unit, period, known time and status. Pass a valid record and a refusal through the parser. Demonstrate that a valid schema can contain a wrong number.

### Thursday · Restrict the retrieval tool

[DuckDB / AsOf join guide · As-of join on a group and timestamp](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Expose only fetch(entity, cutoff, concept) over the W12 cache. Test a future filing and an unknown issuer. Return eligible source IDs, including an empty set where appropriate.

### Friday · Resume after interruption

[LangGraph / Checkpoints and persistence · Threads, checkpoints and replay](https://docs.langchain.com/oss/python/langgraph/persistence)

Stop after extraction. Resume from the recorded step with the same request ID. Hash or compare the resulting claims and verify the document was not processed twice.

### Saturday · Trace cost and failure

[OpenTelemetry / Traces and spans · Spans, attributes and events](https://opentelemetry.io/docs/concepts/signals/traces/)

Instrument the four stages. Limit the demonstration to two retrievals and one retry. Simulate a timeout and inspect where it stopped, what was cached and what the run cost.

## Weekly evidence

A read-only workflow with trace IDs and a cost ceiling. A missing source must yield an explicit unknown result. A restart cannot double-count the same claim.

## Extension

Simulate a timeout after extraction. Write down which read attempts incur cost even when the workflow never records a completed stage. Extend the trace to distinguish attempted from successful calls.

[All weeks](../../README.md) · [Previous week](../week-14/) · [Next week](../week-16/)
