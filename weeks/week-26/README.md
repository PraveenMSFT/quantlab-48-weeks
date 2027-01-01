# Week 26 · Does a graph improve research?

Test a graph against a simple dated search index on the same questions. Measure evidence recovery, delay and failure patterns before using graph features.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-26) · [Main guide](../../guide/QuantLab.pdf#page=36)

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

## Five two-hour sessions

### Monday · Match retrieval budgets

[Microsoft GraphRAG / Query methods · Local, global and basic query methods](https://microsoft.github.io/graphrag/query/overview/)

Write eight single-source and eight multi-hop questions. Compare keyword retrieval with a two-hop expansion using the same eligible corpus and maximum number of documents.

### Tuesday · Measure useful retrieval

[Ragas / Context recall by document ID · ID-based context recall](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Score recall at five results, source precision, median time and wrong-date count per question. Keep unanswered cases. List three examples where additional documents dilute precision.

### Thursday · Make three numeric features

[Neo4j / Cypher MATCH clause · Relationship patterns and multiple hops](https://neo4j.com/docs/cypher-manual/current/clauses/match/)

Define dated supplier count, mean age of verified claims and share of conflicting claims. Record numerator, denominator, units and expiry. Test an issuer with no evidence.

### Friday · Stress a dependency

[W3C / PROV model primer · Derivation and provenance bundles](https://www.w3.org/TR/prov-primer/)

Apply a hypothetical 10% supplier shock over two known edges at fixed exposure weights. Compare the result with a no-propagation case. Prevent cycles from double-counting losses.

### Saturday · Find a past analogue

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §5.10, time series cross-validation](https://otexts.com/fpppy/05-toolbox.html)

At each origin retrieve the nearest earlier state using training-only scaling. Remove overlapping outcome windows. Compare with the latest available state and retain the simpler method on a tie.

## Weekly evidence

A retrieval comparison, three dated features and a scenario note. Include a case where a simple lookup wins. Any future edge invalidates the result.

## Extension

Use D1 as the flat result. Compare both methods for gold sets {D1} and {D1,D2} at day 3. Add timed runs on 16 labelled tasks and report precision, recall and wrong-date violations.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=67)

[All weeks](../../README.md) · [Previous week](../week-25/) · [Next week](../week-27/)
