# Week 16 · Company, peer and market research

Produce one brief from four small evidence packets. Use a common cutoff and distinguish a quoted fact, a computed metric and an analyst interpretation.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-16) · [Main guide](../../guide/QuantLab.pdf#page=26)

## Weekly lab

**Build a dated company brief from four evidence packets**

A synthetic issuer reports a margin improvement. A competing report arrives late, a macro figure is revised, and the industry index first rises and then falls. Assemble a short brief with four labelled sections for company, peers, macro and market. Separate direct quotations from calculated values and interpretation. Show exactly which source IDs were available at the decision date, and explain why a market move alone cannot establish the cause of a change in profit.

## Five two-hour sessions

### Monday · Check company claims

[SEC / Submissions and XBRL company facts APIs · Company facts and source accessions](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Ask the workflow for a margin trend. Recompute it in Python from the W11 worksheet. Force a percentage versus percentage-point error and ensure the arithmetic check flags it.

### Tuesday · Check sector claims

[Zerodha Varsity / Fundamental analysis · Chs. 12–13, due diligence and equity research](https://zerodha.com/varsity/module/fundamental-analysis/)

Compare the company with the W13 peer median. Hold one report back until after the cutoff. Show how many eligible peers remain and whether the ranking changes.

### Thursday · Check the macro narrative

[Federal Reserve Bank of St. Louis / Real-time periods · Historical real-time periods](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Supply the original and revised releases in reverse order. Ask what was known on the earlier date. Verify the selected value against the W14 table and flag unsupported causal language.

### Friday · Check market context

[Kenneth R. French / Factors and industry portfolios, daily files · Daily factors and industry returns](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)

Compute one industry’s 20-session return from decimal returns. Compare it with a simple sum and explain the discrepancy. Keep the market observation separate from any company-specific explanation.

### Saturday · Resolve conflicting reports

[LangGraph / Workflows and agents · Orchestrator-worker and evaluator-optimizer patterns](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Combine four structured records. Add two conflicting units and one missing source. Route the conflict to review, retain both records and prevent unverified statements from entering the final summary.

## Weekly evidence

A two-page brief with four sourced sections and one unresolved conflict. Every amount can be recomputed without a model from the attached evidence table.

## Extension

Introduce a second source reporting 0.20 with a percent label. Keep both records and specify what an independent reviewer would need before resolving the disagreement.

[All weeks](../../README.md) · [Previous week](../week-15/) · [Next week](../week-17/)
