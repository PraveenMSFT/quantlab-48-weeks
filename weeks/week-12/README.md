# Week 12 · Which facts were available then?

Reconstruct the information available at a decision time. A date describing the business period is insufficient to establish when a researcher could act.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-12) · [Main guide](../../guide/QuantLab.pdf#page=22)

## Weekly lab

**Replay a filing before and after correction**

An earnings figure for the first quarter was published on 5 May, entered the local warehouse five minutes later and changed on 10 June. A backtest must reconstruct both the public announcement and what the local system could actually use. Model versions without overwriting old rows. Then check that a corporate action cannot manufacture a loss. Deliver a cutoff-by-cutoff evidence table naming the chosen filing ID, a correction test and the total return across a synthetic stock split. All timestamps in this exercise are UTC.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 12
~~~

## Five two-hour sessions

### Monday · Capture one filing

[SEC / Submissions and XBRL company facts APIs · Submissions API and Company Facts API](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Find the issuer’s zero-padded CIK and accession. Save a small local extract with retrieval time and units. Compare one figure with the original filing. Use manual entry if offline.

### Tuesday · Normalise without losing meaning

[Pydantic / Models, validation and extra fields · Models and nested types](https://docs.pydantic.dev/latest/concepts/models/)

Represent concept, value, currency, scale, fiscal period, form and consolidation. Distinguish standalone quarter from year-to-date. Reject an ambiguous duplicate instead of averaging it.

### Thursday · Preserve a correction

[Martin Fowler / Bitemporal history · Actual and record history](https://martinfowler.com/articles/bitemporal-history.html)

Use a quarter ending March 31 with EPS 2.00 first seen May 5 and 1.80 on June 10. Query May 4, May 6 and June 11. Retain both versions and the original source IDs.

### Friday · Handle corporate actions

[Kenneth R. French / Factors and industry portfolios, daily files · Library notes on changes in data construction](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Build a synthetic two-for-one split from 100 to 50. Reconcile share count, cash and total value. Add a 1-unit dividend on the new share basis. Document raw and adjusted conventions.

### Saturday · Test an as-of join

[DuckDB / AsOf join guide · AsOf joins and left joins](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Join decisions to facts by issuer and eligible availability. Include a missing issuer, after-close filing, tied timestamp and revision. Compare all four with a hand-labelled answer table.

## Weekly evidence

A versioned fact table, a source manifest and four time-boundary tests. Replaying a decision before a correction must reproduce the original value.

## Extension

Add a second quarter for issuer A. Confirm that a later Q2 release cannot change an earlier Q1 answer. Explain why a correction is different from an independent conflicting source.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=65)

[All weeks](../../README.md) · [Previous week](../week-11/) · [Next week](../week-13/)
