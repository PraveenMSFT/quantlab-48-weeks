# Week 12 · Which facts were available then?

**Step 18 of 64** · Financial evidence and agents · 3 May 2027 – 8 May 2027 · 10 hours

Reconstruct the information available at a decision time. A date describing the business period is insufficient to establish when a researcher could act.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-12) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W12) · [Main guide, p. 75](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=75)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-12/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-12/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-12/lab.ipynb)

## Weekly lab

**Replay a filing before and after correction**

An earnings figure for the first quarter was published on 5 May, entered the local warehouse five minutes later and changed on 10 June. A backtest must reconstruct both the public announcement and what the local system could actually use. Model versions without overwriting old rows. Then check that a corporate action cannot manufacture a loss. Deliver a cutoff-by-cutoff evidence table naming the chosen filing ID, a correction test and the total return across a synthetic stock split. All timestamps in this exercise are UTC.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 12
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [02.14 As-of dates](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/14_point_in_time_validation.ipynb) · Notebook · ML4T 3e · point in time validation
2. [02.15 Survival](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/02_financial_data_universe/15_survivorship_bias_detection.ipynb) · Notebook · ML4T 3e · survivorship bias detection
3. [SEC downloader](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/data/equities/fundamentals/xbrl_download.py) · Data · ML4T 3e

## Applied exercise

Use point-in-time validation to reconstruct what a filing amendment changed. Keep source availability, ingestion and business period in separate fields.

In the notebook, implement **an amendment availability test**. Extend the starter.sql fixture with publication and receipt columns. Compare its output against this oracle at all four boundaries, including the amendment published but not yet ingested. Preserve rows without matches.

**Check your result**
Four boundary tests. Moving a later correction cannot change a replay that ends before it arrived.

## Five two-hour sessions

### Monday · 3 May 2027 · Capture one filing

[SEC / Submissions and XBRL company facts APIs · Submissions API and Company Facts API](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Find the issuer’s zero-padded CIK and accession. Save a small local extract with retrieval time and units. Compare one figure with the original filing. Use manual entry if offline.

### Tuesday · 4 May 2027 · Normalise without losing meaning

[Pydantic / Models, validation and extra fields · Models and nested types](https://docs.pydantic.dev/latest/concepts/models/)

Represent concept, value, currency, scale, fiscal period, form and consolidation. Distinguish standalone quarter from year-to-date. Reject an ambiguous duplicate instead of averaging it.

### Thursday · 6 May 2027 · Preserve a correction

[Martin Fowler / Bitemporal history · Actual and record history](https://martinfowler.com/articles/bitemporal-history.html)

Use a quarter ending March 31 with EPS 2.00 first seen May 5 and 1.80 on June 10. Query May 4, May 6 and June 11. Retain both versions and the original source IDs.

### Friday · 7 May 2027 · Handle corporate actions

[Kenneth R. French / Factors and industry portfolios, daily files · Library notes on changes in data construction](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Build a synthetic two-for-one split from 100 to 50. Reconcile share count, cash and total value. Add a 1-unit dividend on the new share basis. Document raw and adjusted conventions.

### Saturday · 8 May 2027 · Test an as-of join

[DuckDB / AsOf join guide · AsOf joins and left joins](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Join decisions to facts by issuer and eligible availability. Include a missing issuer, after-close filing, tied timestamp and revision. Compare all four with a hand-labelled answer table.

## Weekly evidence

A versioned fact table, a source manifest and four time-boundary tests. Replaying a decision before a correction must reproduce the original value.

## Extension

Add a second quarter for issuer A. Confirm that a later Q2 release cannot change an earlier Q1 answer. Explain why a correction is different from an independent conflicting source.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 12 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W11](../week-11/) · [W13 →](../week-13/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-12)
