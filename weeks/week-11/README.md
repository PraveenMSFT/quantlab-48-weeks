# Week 11 · Read a business through three statements

**Step 17 of 64** · Financial evidence and agents · 26 Apr 2027 – 1 May 2027 · 10 hours

Build a dated financial record for one nonfinancial issuer. Keep the unit, consolidation scope, reporting period and source line for every input.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-11) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W11) · [Main guide, p. 71](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=71)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-11/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-11/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-11/lab.ipynb)

## Weekly lab

**Reconcile a fictional annual report**

A company reports stronger revenue and a drop in cash conversion. Decide whether the three statements agree before interpreting the change. All amounts are synthetic and expressed in millions of the same currency. Revenue and profit are flows over a year, whereas assets and debt are measured at the reporting date. Submit a two-period worksheet with the three independent checks below, plus a note proposing one benign and one concerning reason for weaker cash conversion. Identify one additional disclosure you would need to distinguish them.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [04.04 XBRL](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/04_sec_xbrl_fundamentals.ipynb) · Notebook · ML4T 3e · sec xbrl fundamentals
2. [edgartools](https://github.com/dgunning/edgartools) · Library · Awesome Quant
3. [Accrual rule](https://github.com/paperswithbacktest/awesome-systematic-trading/blob/17c6963222ce378a70cc6836fab432a6e67a87dc/static/strategies/accrual-anomaly.py#L59-L138) · Code · Papers With Backtest
4. [SEC EDGAR](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) · Data · Supplement

## Applied exercise

Trace two annual reports to original filings. Match XBRL context, scale, period and consolidated entity. Recompute scaled accruals for one firm.

In the notebook, implement **a context-aware accrual calculation**. Trace each component to its filing accession and context. Compare this cash-flow definition with the balance-sheet fields in the linked implementation. Explain a discrepancy without assuming the two definitions coincide.

**Check your result**
Ten sourced facts and three reconciliations. Distinguish a legitimate zero liability from a missing field.

## Five two-hour sessions

### Monday · 26 Apr 2027 · Rebuild operating margin

[Zerodha Varsity / Fundamental analysis · Chs. 3–5, annual report and profit and loss](https://zerodha.com/varsity/module/fundamental-analysis/)

From one annual report extract revenue, cost of sales and operating income. Recreate gross and operating margins. Reconcile each numerator to the exact statement line.

### Tuesday · 27 Apr 2027 · Read the balance sheet

[Zerodha Varsity / Fundamental analysis · Chs. 6–7, assets and liabilities](https://zerodha.com/varsity/module/fundamental-analysis/)

Check assets = liabilities + equity for two years. Calculate working capital and net debt. Mark stock variables as snapshots and flow variables as intervals.

### Thursday · 29 Apr 2027 · Trace cash conversion

[SEC / Beginners’ guide to financial statements · Cash flow statements and the related statements](https://www.sec.gov/investor/pubs/begfinstmtguide.htm)

Bridge profit to operating cash using selected noncash and working-capital changes. Reconcile beginning to ending cash including currency effects where disclosed.

### Friday · 30 Apr 2027 · Investigate earnings quality

[Zerodha Varsity / Fundamental analysis · Chs. 8–10, cash flow and ratios](https://zerodha.com/varsity/module/fundamental-analysis/)

Compare operating cash flow with net income. Compute accruals divided by average assets. Draft one benign and one adverse explanation for a gap. Find a note that could distinguish them.

### Saturday · 1 May 2027 · Value a change in returns

[Zerodha Varsity / Fundamental analysis · Chs. 11 and 14, ratios and DCF primer](https://zerodha.com/varsity/module/fundamental-analysis/)

Define after-tax operating income and average invested capital. At 80 and 800 compute ROIC. Change the denominator to 1,000 and explain the effect of the accounting definition.

## Weekly evidence

A filing worksheet with two annual periods, at least ten sourced facts and three reconciliations. Document any discrepancy before computing ratios.

## Extension

Map each field to its original statement and period. In a separate scenario, hold after-tax operating income at 80 and change average invested capital from 800 to 1,000. Quantify the ROIC change.

Run `python tools/check_course.py --week 11 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W10A](../week-10A/) · [W12 →](../week-12/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-11)
