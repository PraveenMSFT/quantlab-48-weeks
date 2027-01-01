# Week 14A · Reconstruct an information vintage

**Step 21 of 64** · Financial evidence and agents · 24 May 2027 – 29 May 2027 · 10 hours

Build a point-in-time join that preserves past answers through delayed releases, revisions and missing records.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-14A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W14A) · [Main guide, p. 87](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=87)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-14A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-14A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-14A/lab.ipynb)

Build on [W14](../week-14/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Recover a feature from a filing and a macro vintage**

Economic events, public releases and local observations have distinct clocks. A year-end balance may appear in a later filing and change again in an amendment. Retain each version, source identifier, period and availability time. For a decision, first exclude versions released or observed after its timestamp. Rank the eligible versions within series and event period by source revision. A late arrival of an older revision must not displace a newer eligible one. Reproduce the same snapshot independently with SQLite and Python. Compare it with a deliberately retrospective join and trace the earliest difference to a source record.

### Worked example

A synthetic year-end filing shows 80 and an index has level 100 at Friday’s close. A weekend revision to 104 reaches the store on Monday at 10:00 UTC. The feature falls from 80/100 = 0.8000 to 80/104 = 0.7692. Tuesday’s filing amendment changes the numerator to 74, giving 74/104 = 0.7115.

## Companion files

- [starter.sql](starter.sql) · Compare the SQLite result with the Python implementation at each cutoff.

From the repository root, run the fixture with `python tools/sql_lab.py 14A`. Replace the marked conditions before treating the output as evidence.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [04.07 Macro](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/07_macro_data_alignment.ipynb) · Notebook · ML4T 3e · macro data alignment
2. [ALFRED vintages](https://alfred.stlouisfed.org/) · Data · Supplement
3. [Accrual rule](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/accrual-anomaly.py#L59-L138) · Code · Papers With Backtest
4. [edgartools](https://github.com/dgunning/edgartools) · Library · Awesome Quant

## Five two-hour sessions

### Monday · 24 May 2027 · Freeze one filing correction and one revised release

[04.07 Macro](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/07_macro_data_alignment.ipynb) · Compare with [Accrual rule](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/accrual-anomaly.py#L59-L138)

Record original values and amendments under immutable source IDs. Mark which version a retrospective query would show on Friday.

### Tuesday · 25 May 2027 · Create event, release and observation timestamps

[ALFRED vintages](https://alfred.stlouisfed.org/)

Parse timestamps as timezone-aware instants. Test a decision exactly at observation time and one minute before it.

### Thursday · 27 May 2027 · Run both latest-value and as-known joins

[Accrual rule](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/accrual-anomaly.py#L59-L138) · Compare with [04.07 Macro](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/07_macro_data_alignment.ipynb)

Build independent Python and SQLite snapshots. Reconcile values and source IDs at Friday, Monday and Tuesday cutoffs.

### Friday · 28 May 2027 · Test a weekend release and missing revision

[edgartools](https://github.com/dgunning/edgartools) · Compare with [ALFRED vintages](https://alfred.stlouisfed.org/)

Delete the weekend revision from a copy. Inject a delayed older version and verify the newer available release still wins.

### Saturday · 29 May 2027 · Explain the first changed feature using source records

[04.07 Macro](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/07_macro_data_alignment.ipynb) · Compare with [edgartools](https://github.com/dgunning/edgartools)

Compare the feature path with a latest-value calculation. Identify the first divergence and name the responsible source versions.

## Weekly evidence

Two cutoffs reproduce distinct known values. A later amendment cannot change the previously available answer.

## Check your assumptions

Event dates alone cannot establish availability. Use UTC timestamps of uniform precision and a declared equality rule. Retain a missing result if no eligible value exists. Never fill a historical gap with a revision published later.

Run `python tools/check_course.py --week 14A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W14](../week-14/) · [W15 →](../week-15/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-14A)
