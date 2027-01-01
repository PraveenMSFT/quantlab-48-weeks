# Week 28 · Features and labels at three horizons

Write a feature contract that states when each input becomes usable and when each target matures. Prevent overlap from entering model evaluation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-28) · [Main guide](../../guide/QuantLab.pdf#page=38)

## Weekly lab

**Audit a three-horizon feature registry**

A prediction has three distinct times. Features must already exist at the decision, the assumed execution comes later and the label matures later still. Build a synthetic panel with two instruments per session. Label five-session outcomes with a one-session execution lag and remove training rows whose outcomes reach validation. Submit a table of the last accepted and first excluded rows at three cutoffs. Document the corresponding rules for a short quote horizon and a monthly macro target.

## Five two-hour sessions

### Monday · Define the micro target

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, quote changes and depth](https://arxiv.org/pdf/1011.6402)

Freeze imbalance at the end of a ten-second bin. Label the next bin’s midpoint move. Preserve the event indices and exclude bins that cross the session close.

### Tuesday · Define the daily target

[Kenneth R. French / Factors and industry portfolios, daily files · Daily industry series and daily factors](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

On each date rank industries by a trailing 20-session return. Use the execution lag in the main guide on p. 8 to create a five-session forward target. Keep all industries on a date together.

### Thursday · Define the slow target

[Forecasting, Python ed. / Ch. 10, dynamic regression · §10.6, distributed lags](https://otexts.com/fpppy/10-dynamic-regression.html)

Use a release known by the cutoff to predict a 21-session aggregate return. Compare with a one-release lag. Count nonoverlapping windows too. They may still be dependent.

### Friday · Join a research feature

[DuckDB / AsOf join guide · Grouped as-of joins](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Attach one W26 feature to a matched toy issuer tape. Add a future source. Verify all earlier features are unchanged. Never attach a single issuer’s margin to an unrelated industry return.

### Saturday · Audit the boundaries

[scikit-learn / TimeSeriesSplit · Examples with gap and test_size](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Emit three expanding date folds. Remove any training label whose outcome interval reaches the next test start. Show one irregular or panel example where a fixed row gap is insufficient.

## Weekly evidence

A feature registry for seconds, days and months plus a split audit. Every target starts after the decision and every training label is known before the next validation block.

## Extension

Repeat for ten-second bins and 21-session releases. Change the final eligible time for one late outcome. Compare filtering actual end times with blindly deleting six rows from the panel.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=65)

[All weeks](../../README.md) · [Previous week](../week-27/) · [Next week](../week-29/)
