# Week 16 · Company, peer and market research

**Step 23 of 64** · Financial evidence and agents · 7 Jun 2027 – 12 Jun 2027 · 10 hours

Produce one brief from four small evidence packets. Use a common cutoff and distinguish a quoted fact, a computed metric and an analyst interpretation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-16) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W16) · [Main guide, p. 94](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=94)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-16/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-16/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-16/lab.ipynb)

## Weekly lab

**Build a dated company brief from four evidence packets**

A synthetic issuer reports a margin improvement. A competing report arrives late, a macro figure is revised, and the industry index first rises and then falls. Assemble a short brief with four labelled sections for company, peers, macro and market. Separate direct quotations from calculated values and interpretation. Show exactly which source IDs were available at the decision date, and explain why a market move alone cannot establish the cause of a change in profit.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [22.01 Filings](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/22_rag_financial_research/01_sec_filing_pipeline.ipynb) · Notebook · ML4T 3e · sec filing pipeline
2. [10.09 Filings](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/10_text_feature_engineering/09_filing_text_signals.ipynb) · Notebook · ML4T 3e · filing text signals
3. [PEAD survey guide](https://paperswithbacktest.com/strategies/years-in-pead-research) · Paper · Papers With Backtest

## Applied exercise

Compare a filing excerpt, peer metric, market observation and review article at one cutoff. Mark the observation, calculation and interpretation separately.

In the notebook, implement **a claim-level evidence gate**. In the brief, retain both accessions until you establish whether a correction, different period or scale explains the disagreement. Give the survey a separate row for the mechanism it actually discusses.

**Check your result**
Deliver the two-page brief. The review cannot supply its own simulated performance. Preserve a genuine conflict.

## Five two-hour sessions

### Monday · 7 Jun 2027 · Check company claims

[SEC / Submissions and XBRL company facts APIs · Company facts and source accessions](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Ask the workflow for a margin trend. Recompute it in Python from the W11 worksheet. Force a percentage versus percentage-point error and ensure the arithmetic check flags it.

### Tuesday · 8 Jun 2027 · Check sector claims

[Zerodha Varsity / Fundamental analysis · Chs. 12–13, due diligence and equity research](https://zerodha.com/varsity/module/fundamental-analysis/)

Compare the company with the W13 peer median. Hold one report back until after the cutoff. Show how many eligible peers remain and whether the ranking changes.

### Thursday · 10 Jun 2027 · Check the macro narrative

[Federal Reserve Bank of St. Louis / Real-time periods · Historical real-time periods](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Supply the original and revised releases in reverse order. Ask what was known on the earlier date. Verify the selected value against the W14 table and flag unsupported causal language.

### Friday · 11 Jun 2027 · Check market context

[Kenneth R. French / Factors and industry portfolios, daily files · Daily factors and industry returns](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Compute one industry’s 20-session return from decimal returns. Compare it with a simple sum and explain the discrepancy. Keep the market observation separate from any company-specific explanation.

### Saturday · 12 Jun 2027 · Resolve conflicting reports

[LangGraph / Workflows and agents · Orchestrator-worker and evaluator-optimizer patterns](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Combine four structured records. Add two conflicting units and one missing source. Route the conflict to review, retain both records and prevent unverified statements from entering the final summary.

## Weekly evidence

A two-page brief with four sourced sections and one unresolved conflict. Every amount can be recomputed without a model from the attached evidence table.

## Extension

Introduce a second source reporting 0.20 with a percent label. Keep both records and specify what an independent reviewer would need before resolving the disagreement.

Run `python tools/check_course.py --week 16 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W15](../week-15/) · [W17 →](../week-17/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-16)
