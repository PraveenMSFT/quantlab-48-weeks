# Week 26 · Does a graph improve research?

**Step 36 of 64** · Markets, replay and temporal graphs · 6 Sep 2027 – 11 Sep 2027 · 10 hours

Test a graph against a simple dated search index on the same questions. Measure evidence recovery, delay and failure patterns before using graph features.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-26) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W26) · [Main guide, p. 143](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=143)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-26/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-26/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-26/lab.ipynb)

## Weekly lab

**Compare flat search with a dated graph**

A supplier relationship links an issuer to a second document. Compare a keyword baseline with a two-hop expansion on the same synthetic corpus, using equal document budgets. A later edge would improve recall if date filtering were forgotten. Calculate how much information is truly available at the cutoff and test whether propagated stress double-counts a cycle. Submit a small comparison including one task where expansion returns irrelevant context.

## Companion files

- [starter.cypher](starter.cypher) · Read-only Neo4j query for a matching scratch graph.
- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 26
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [23.04 Benchmark](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/04_rag_comparison_benchmark.ipynb) · Notebook · ML4T 3e · rag comparison benchmark
2. [22.03 Retrieval](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/22_rag_financial_research/03_hybrid_retrieval.ipynb) · Notebook · ML4T 3e · hybrid retrieval
3. [L10 · Research & ML](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/10-research-ml/README.md) · Lesson · Quant Trading Math

## Applied exercise

Compare dated lexical search, merged rankings and graph retrieval on the same frozen questions. Label relevance manually before seeing outputs.

In the notebook, implement **a dated evidence score**. Compare lexical, fused and graph rankings at identical depth and latency limits. Reuse the original SQL and Cypher timing checks before scoring. Identify whether missing evidence or duplicate paths explain the graph’s loss.

**Check your result**
Match evidence and latency budgets. Report three dated features, one simple-search win and zero future edges.

## Five two-hour sessions

### Monday · 6 Sep 2027 · Match retrieval budgets

[Microsoft GraphRAG / Query methods · Local, global and basic query methods](https://microsoft.github.io/graphrag/query/overview/)

Write eight single-source and eight multi-hop questions. Compare keyword retrieval with a two-hop expansion using the same eligible corpus and maximum number of documents.

### Tuesday · 7 Sep 2027 · Measure useful retrieval

[Ragas / Context recall by document ID · ID-based context recall](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Score recall at five results, source precision, median time and wrong-date count per question. Keep unanswered cases. List three examples where additional documents dilute precision.

### Thursday · 9 Sep 2027 · Make three numeric features

[Neo4j / Cypher MATCH clause · Relationship patterns and multiple hops](https://neo4j.com/docs/cypher-manual/current/clauses/match/)

Define dated supplier count, mean age of verified claims and share of conflicting claims. Record numerator, denominator, units and expiry. Test an issuer with no evidence.

### Friday · 10 Sep 2027 · Stress a dependency

[W3C / PROV model primer · Derivation and provenance bundles](https://www.w3.org/TR/prov-primer/)

Apply a hypothetical 10% supplier shock over two known edges at fixed exposure weights. Compare the result with a no-propagation case. Prevent cycles from double-counting losses.

### Saturday · 11 Sep 2027 · Find a past analogue

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §5.10, time series cross-validation](https://otexts.com/fpppy/05-toolbox.html)

At each origin retrieve the nearest earlier state using training-only scaling. Remove overlapping outcome windows. Compare with the latest available state and retain the simpler method on a tie.

## Weekly evidence

A retrieval comparison, three dated features and a scenario note. Include a case where a simple lookup wins. Any future edge invalidates the result.

## Extension

Use D1 as the flat result. Compare both methods for gold sets {D1} and {D1,D2} at day 3. Add timed runs on 16 labelled tasks and report precision, recall and wrong-date violations.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=261)

Run `python tools/check_course.py --week 26 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W25](../week-25/) · [W27 →](../week-27/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-26)
