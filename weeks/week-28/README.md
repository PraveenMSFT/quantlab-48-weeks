# Week 28 · Features and labels at three horizons

**Step 39 of 64** · Forecasting and strategy validation · 27 Sep 2027 – 2 Oct 2027 · 10 hours

Write a feature contract that states when each input becomes usable and when each target matures. Prevent overlap from entering model evaluation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-28) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28) · [Main guide, p. 154](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=154)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-28/lab.ipynb)

## Weekly lab

**Audit a three-horizon feature registry**

A prediction has three distinct times. Features must already exist at the decision, the assumed execution comes later and the label matures later still. Build a synthetic panel with two instruments per session. Label five-session outcomes with a one-session execution lag and remove training rows whose outcomes reach validation. Submit a table of the last accepted and first excluded rows at three cutoffs. Document the corresponding rules for a short quote horizon and a monthly macro target.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [07.03 Labels](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/03_label_methods.ipynb) · Notebook · ML4T 3e · label methods
2. [07.05 Signals](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/05_signal_evaluation.ipynb) · Notebook · ML4T 3e · signal evaluation
3. [ETF assumptions](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/config/setup.yaml) · Code · ML4T 3e
4. [ETF 02 · labels](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/02_labels.ipynb) · Notebook · ML4T 3e · labels

## Applied exercise

Contrast seconds, daily and monthly targets. Use the 21-session ETF target to distinguish a feature timestamp, a decision, a fill and a matured label.

In the notebook, implement **a label maturity filter**. Implement the three horizon-specific registry rows using your actual calendar. For the ETF exercise advance by 21 eligible sessions. Show which rows would leak if eligibility were based only on the decision clock.

**Check your result**
A registry row per horizon. No training outcome remains unresolved at its validation cutoff.

## Five two-hour sessions

### Monday · 27 Sep 2027 · Define the micro target

[Cont, Kukanov & Stoikov / The price impact of order book events · §2, quote changes and depth](https://arxiv.org/pdf/1011.6402)

Freeze imbalance at the end of a ten-second bin. Label the next bin’s midpoint move. Preserve the event indices and exclude bins that cross the session close.

### Tuesday · 28 Sep 2027 · Define the daily target

[Kenneth R. French / Factors and industry portfolios, daily files · Daily industry series and daily factors](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

On each date rank industries by a trailing 20-session return. Use the execution lag in the main guide on p. 8 to create a five-session forward target. Keep all industries on a date together.

### Thursday · 30 Sep 2027 · Define the slow target

[Forecasting, Python ed. / Ch. 10, dynamic regression · §10.6, distributed lags](https://otexts.com/fpppy/10-dynamic-regression.html)

Use a release known by the cutoff to predict a 21-session aggregate return. Compare with a one-release lag. Count nonoverlapping windows too. They may still be dependent.

### Friday · 1 Oct 2027 · Join a research feature

[DuckDB / AsOf join guide · Grouped as-of joins](https://duckdb.org/docs/stable/guides/sql_features/asof_join.html)

Attach one W26 feature to a matched toy issuer tape. Add a future source. Verify all earlier features are unchanged. Never attach a single issuer’s margin to an unrelated industry return.

### Saturday · 2 Oct 2027 · Audit the boundaries

[scikit-learn / TimeSeriesSplit · Examples with gap and test_size](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

Emit three expanding date folds. Remove any training label whose outcome interval reaches the next test start. Show one irregular or panel example where a fixed row gap is insufficient.

## Weekly evidence

A feature registry for seconds, days and months plus a split audit. Every target starts after the decision and every training label is known before the next validation block.

## Extension

Repeat for ten-second bins and 21-session releases. Change the final eligible time for one late outcome. Compare filtering actual end times with blindly deleting six rows from the panel.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 28 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W27A](../week-27A/) · [W28A →](../week-28A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-28)
