# Week 24 · Ask what was known on a past date

**Step 33 of 64** · Markets, replay and temporal graphs · 16 Aug 2027 – 21 Aug 2027 · 10 hours

Implement two independent clocks for facts and corrections. Recover both the history as believed then and the history currently believed about a past period.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-24) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W24) · [Main guide, p. 132](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=132)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-24/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-24/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-24/lab.ipynb)

Use the **Socratic tutor** in the [tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-24) before the lab. The [tutor guide](../../TUTOR.md) explains diagnostics, practice and review.

## Weekly lab

**Reconstruct a correction on two independent clocks**

A company corrects an earlier quarter’s earnings. Both values describe the same economic period, but they were known to your system at different times. Use half-open intervals for both facts and a related classification. Audit the result at exact boundaries. Submit a matrix with twelve expected answers and a multi-hop example explaining why filtering the fact time alone can still attach the wrong classification to a historical decision.

## Companion files

- [starter.cypher](starter.cypher) · Read-only Neo4j query for a matching scratch graph.
- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 24
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [23.07 As-of KG](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/07_dynamic_kg_temporal.ipynb) · Notebook · ML4T 3e · dynamic kg temporal
2. [23.08 Events](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/08_8k_event_extraction.ipynb) · Notebook · ML4T 3e · 8k event extraction
3. [02.14 As-of dates](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/14_point_in_time_validation.ipynb) · Notebook · ML4T 3e · point in time validation

## Applied exercise

Read extraction before temporal-graph construction. Store provided events locally and translate the timing rules into the original SQL and Cypher exercises.

In the notebook, implement **a two-clock path validator**. Require the same cutoff on every join in starter.sql and every relationship in starter.cypher. Introduce a deliberately late second edge. Trace which earlier answer would change if only the first edge were filtered.

**Check your result**
All twelve expected answers pass. Check the availability of every edge and preserve superseded versions.

## Five two-hour sessions

### Monday · 16 Aug 2027 · Draw the two axes

[Martin Fowler / Bitemporal history · Actual history versus record history](https://martinfowler.com/articles/bitemporal-history.html)

Sketch one effective date and two recorded dates. Ask what was true in March according to records available in April and again in June. Label any time that remains unknown.

### Tuesday · 17 Aug 2027 · Apply a backdated correction

[XTDB / SQL quickstart, control the timeline · Control the timeline, insert into the past](https://docs.xtdb.com/quickstart/sql-overview)

Use half-open intervals [start,end). Close the old record interval on correction and add the new version. Check the instant before, at and just after the boundary.

### Thursday · 19 Aug 2027 · Manage competing assertions

[W3C / PROV model primer · Revisions, invalidation and attribution](https://www.w3.org/TR/prov-primer/)

Record two sources that disagree. Distinguish an explicit supersession from an independent contradiction. Retain both sources and require adjudication before using a disputed amount.

### Friday · 20 Aug 2027 · Join without hindsight

[DuckDB / AsOf join guide · AsOf left join and partition keys](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Compare latest eligible lookup with full interval predicates. Add a fact that expired before the decision. Show why the nearest earlier timestamp alone can be wrong.

### Saturday · 21 Aug 2027 · Audit a historical answer

[XTDB / SQL quickstart, control the timeline · What did you know? When did you know it?](https://docs.xtdb.com/quickstart/sql-overview)

Query an issuer, its classification and a derived ratio at three dates. Change a later classification. Assert that all earlier answers and source paths remain identical.

## Weekly evidence

A two-clock query and 12 expected answers. A superseded value remains visible to the earlier query. Every multi-hop answer filters all edges at the same cutoff.

## Extension

Add a publication time and later local processing time. Demonstrate a query when a release is public but the system cannot use it yet. Verify that a later correction leaves earlier answers unchanged.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 24 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W23](../week-23/) · [W24A →](../week-24A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-24)
