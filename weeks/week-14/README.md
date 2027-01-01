# Week 14 · Macro releases and the revision problem

Combine a release calendar, economic vintages and market data without silently granting the model tomorrow’s information.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-14) · [Main guide](../../guide/QuantLab.pdf#page=24)

## Weekly lab

**Build a release-aware macro feature**

A monthly indicator is first released after the observation period and revised later. Build an information set that respects the calendar, then compare it with an intentionally leaked version that uses the latest values regardless of release time. Calculate market breadth with an explicit denominator and check how a missing industry changes the interpretation. Submit a compact dashboard table with the selected month, value, vintage and breadth. Identify the exact decision dates affected by postponing a release by one day. All dates represent end-of-day cutoffs.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 14
~~~

## Five two-hour sessions

### Monday · Separate economic and publication time

[Federal Reserve Bank of St. Louis / Real-time periods · Introduction and real-time period examples](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Draw the observation month, first release, revision and local receipt for one statistic. Explain why a vintage date alone cannot support a minute-by-minute event study.

### Tuesday · Retrieve two vintages

[ALFRED / UNRATE vintage data · UNRATE, vintage selection and download](https://alfred.stlouisfed.org/series?seid=UNRATE)

Record the same month from two available vintages. Measure the revision even when it is zero. Add a synthetic revision with a known change to exercise the correction path.

### Thursday · Build a lagged macro feature

[Forecasting, Python ed. / Ch. 10, dynamic regression · §§10.1–10.2 and 10.6, lagged predictors](https://otexts.com/fpppy/10-dynamic-regression.html)

Carry forward only a released value. Compare the lagged change in unemployment with a dated market series. Shift the release one day later and find exactly which rows change.

### Friday · Measure market breadth

[Kenneth R. French / Factors and industry portfolios, daily files · 10 Industry Portfolios, daily file](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Calculate the fraction of valid industries with positive returns. Remove one observation and recompute the denominator. Compare breadth with the equal-weight return on a stressed date.

### Saturday · Detect the leak

[DuckDB / AsOf join guide · Left as-of joins and explicit keys](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Run observation-date, latest-revised and availability-aware joins on the same small panel. Print every differing row, then write a test that fails on either leaked alternative.

## Weekly evidence

A two-vintage feature table and a release memo. Preserve the original series, show where the two joins differ and reproduce a past answer after a later revision.

## Extension

Delay both March 7 releases by one day. Compare the valid feature with a latest-vintage join on March 6, 7 and 8. Decide which observations are missing, revised or unchanged.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=65)

[All weeks](../../README.md) · [Previous week](../week-13/) · [Next week](../week-15/)
