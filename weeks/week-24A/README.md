# Week 24A · Audit a temporal graph

**Step 34 of 64** · Markets, replay and temporal graphs · 23 Aug 2027 – 28 Aug 2027 · 10 hours

Reconstruct an evidence path as it was known at a past cutoff and prove that later corrections leave that answer unchanged.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-24A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W24A) · [Main guide, p. 136](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=136)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-24A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-24A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-24A/lab.ipynb)

Build on [W24](../week-24/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Recover a dated evidence path after a correction**

An effective date tells when a relationship applies. Disclosure and extraction tell when a research system could use it. Require both information timestamps to be at or before the research cutoff. First filter effective and visible versions. Then select the latest eligible revision for each stable edge identifier. Join only those versions to build a two-hop answer with two citations. An amendment can change the destination of a relationship while retaining its identifier. Preserve superseded evidence so the old query remains reproducible.

### Worked example

On day 8 the evidence supports A to B to C. The B to C disclosure is corrected to B to D on day 10, effective from day 3. Extraction completes on day 12. At research cutoff 11 the system can still cite only the first version. At cutoff 12 it must cite the correction even when the effective day stays at 8.

## Companion files

- [starter.sql](starter.sql) · Compare the SQLite result with the Python implementation at each cutoff.

From the repository root, run the fixture with `python tools/sql_lab.py 24A`. Replace the marked conditions before treating the output as evidence.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [23.08 Events](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/08_8k_event_extraction.ipynb) · Notebook · ML4T 3e · 8k event extraction
2. [23.07 As-of KG](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/07_dynamic_kg_temporal.ipynb) · Notebook · ML4T 3e · dynamic kg temporal
3. [23.04 Benchmark](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/04_rag_comparison_benchmark.ipynb) · Notebook · ML4T 3e · rag comparison benchmark
4. [22.03 Retrieval](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/22_rag_financial_research/03_hybrid_retrieval.ipynb) · Notebook · ML4T 3e · hybrid retrieval

## Five two-hour sessions

### Monday · 23 Aug 2027 · Annotate disclosure and extraction times for three events

[23.08 Events](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/08_8k_event_extraction.ipynb)

Label three original facts with effective, public and extracted days. Explain which cutoff controls each clock and freeze the query.

### Tuesday · 24 Aug 2027 · Translate versioned edges into local SQL

[23.07 As-of KG](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/07_dynamic_kg_temporal.ipynb)

Build a parameterized SQLite query that selects one revision per stable edge before joining two relationships and collecting their citations.

### Thursday · 26 Aug 2027 · Add a late amendment on the middle edge

[23.04 Benchmark](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/04_rag_comparison_benchmark.ipynb) · Compare with [23.07 As-of KG](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/07_dynamic_kg_temporal.ipynb)

Append a backdated correction without editing prior rows. Repeat the frozen query immediately before and after the extraction boundary.

### Friday · 27 Aug 2027 · Compare dated search with a two-hop graph query

[22.03 Retrieval](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/22_rag_financial_research/03_hybrid_retrieval.ipynb)

Compare a direct text lookup for issuer A with a dated two-hop traversal. Record missing evidence and contradictory versions.

### Saturday · 28 Aug 2027 · Trace answer, citations and abstention back to source

[23.08 Events](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/08_8k_event_extraction.ipynb) · Compare with [23.04 Benchmark](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/04_rag_comparison_benchmark.ipynb)

Run an intentionally leaky query. Identify the first inadmissible citation and demonstrate abstention when the second edge is unknown.

## Weekly evidence

No future edge may enter. Reproduce the old answer after amendment and flag the exact bad edge in a leaky control.

## Check your assumptions

Ranking revisions before filtering their availability can silently delete old answers. Partitioning by destination can retain contradictory versions. Treat an incomplete path as an abstention. A graph path shows documented links, without establishing causality or economic exposure.

Run `python tools/check_course.py --week 24A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W24](../week-24/) · [W25 →](../week-25/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-24A)
