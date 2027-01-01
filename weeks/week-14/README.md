# Week 14 · Macro releases and the revision problem

**Step 20 of 64** · Financial evidence and agents · 17 May 2027 – 22 May 2027 · 10 hours

Combine a release calendar, economic vintages and market data without silently granting the model tomorrow’s information.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-14) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W14) · [Main guide, p. 83](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=83)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-14/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-14/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-14/lab.ipynb)

## Weekly lab

**Build a release-aware macro feature**

A monthly indicator is first released after the observation period and revised later. Build an information set that respects the calendar, then compare it with an intentionally leaked version that uses the latest values regardless of release time. Calculate market breadth with an explicit denominator and check how a missing industry changes the interpretation. Submit a compact dashboard table with the selected month, value, vintage and breadth. Identify the exact decision dates affected by postponing a release by one day. All dates represent end-of-day cutoffs.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 14
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [04.07 Macro](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/07_macro_data_alignment.ipynb) · Notebook · ML4T 3e · macro data alignment
2. [Fed model](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/fed-model.py#L40-L96) · Code · Papers With Backtest
3. [ALFRED vintages](https://alfred.stlouisfed.org/) · Data · Supplement
4. [pystlouisfed](https://github.com/TomasKoutek/pystlouisfed) · Library · Awesome Quant

## Applied exercise

Contrast scheduled release lags with actual vintages. Join a macro observation twice, once as first released and once as revised. Inspect the example’s stale-data rule.

In the notebook, implement **a release-vintage join**. Extend starter.sql to return both vintages for each decision. Compare the actual day with a calendar-lag approximation. Vary the stale rule from the Fed model example without letting a later revision enter the early row.

**Check your result**
Return a dated feature table, show the changed value and reconstruct the old answer.

## Five two-hour sessions

### Monday · 17 May 2027 · Separate economic and publication time

[Federal Reserve Bank of St. Louis / Real-time periods · Introduction and real-time period examples](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Draw the observation month, first release, revision and local receipt for one statistic. Explain why a vintage date alone cannot support a minute-by-minute event study.

### Tuesday · 18 May 2027 · Retrieve two vintages

[ALFRED / UNRATE vintage data · UNRATE, vintage selection and download](https://alfred.stlouisfed.org/series?seid=UNRATE)

Record the same month from two available vintages. Measure the revision even when it is zero. Add a synthetic revision with a known change to exercise the correction path.

### Thursday · 20 May 2027 · Build a lagged macro feature

[Forecasting, Python ed. / Ch. 10, dynamic regression · §§10.1–10.2 and 10.6, lagged predictors](https://otexts.com/fpppy/10-dynamic-regression.html)

Carry forward only a released value. Compare the lagged change in unemployment with a dated market series. Shift the release one day later and find exactly which rows change.

### Friday · 21 May 2027 · Measure market breadth

[Kenneth R. French / Factors and industry portfolios, daily files · 10 Industry Portfolios, daily file](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Calculate the fraction of valid industries with positive returns. Remove one observation and recompute the denominator. Compare breadth with the equal-weight return on a stressed date.

### Saturday · 22 May 2027 · Detect the leak

[DuckDB / AsOf join guide · Left as-of joins and explicit keys](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Run observation-date, latest-revised and availability-aware joins on the same small panel. Print every differing row, then write a test that fails on either leaked alternative.

## Weekly evidence

A two-vintage feature table and a release memo. Preserve the original series, show where the two joins differ and reproduce a past answer after a later revision.

## Extension

Delay both March 7 releases by one day. Compare the valid feature with a latest-vintage join on March 6, 7 and 8. Decide which observations are missing, revised or unchanged.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 14 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W13](../week-13/) · [W14A →](../week-14A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-14)
