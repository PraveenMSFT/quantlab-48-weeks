# Week 43 · Compress memory without changing history

**Step 59 of 64** · Independent review and capstone · 14 Feb 2028 – 19 Feb 2028 · 10 hours

Measure whether a smaller representation preserves answers about the past. Keep summarisation and lossless storage as separate experiments.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-43) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W43) · [Main guide, p. 229](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=229)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-43/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-43/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-43/lab.ipynb)

## Weekly lab

**Compress a revision history without losing answers**

A revised claim can describe the same economic period yet produce different answers at different cutoffs. Keep the dates and evidence IDs in the source table. Encode repeated identifiers, reconstruct the records and compare answers before and after compression. Submit a table of boundary probes showing exactly where a latest-only summary loses information.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 43
~~~

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [24.03 Memory](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/24_autonomous_agents/03_state_and_memory.ipynb) · Notebook · ML4T 3e · state and memory
2. [23.07 As-of KG](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/07_dynamic_kg_temporal.ipynb) · Notebook · ML4T 3e · dynamic kg temporal

## Applied exercise

Compare memory snapshots, exact encoding and summaries on the original dated graph. Requery after introducing a correction and a changed ticker.

In the notebook, implement **a citation-preserving round trip**. Decode into the original schema and run all 12 probes with starter.sql. Compare with a latest-only summary after adding a correction. Measure dictionary bytes as well as encoded rows, and count historical citation changes separately.

**Check your result**
All 12 probes must survive lossless encoding. Report size, missing citations and any change in the historical answer separately.

## Five two-hour sessions

### Monday · 14 Feb 2028 · Freeze the source history

[XTDB / SQL quickstart, control the timeline · Control the timeline and historical queries](https://docs.xtdb.com/quickstart/sql-overview)

Version W24’s records and preserve both interval axes, source ID and revision chain. Save answers to the 12 boundary probes before changing storage.

### Tuesday · 15 Feb 2028 · Encode repeated fields

[Apache Parquet / Dictionary and delta encodings · Dictionary encoding and delta binary packing](https://parquet.apache.org/docs/file-format/data-pages/encodings/)

Create 10,000 repeated entity IDs and ordered timestamps. Compare raw and encoded representations. Record compressed bytes and decode time, including the dictionary cost.

### Thursday · 17 Feb 2028 · Build a lossy view

[Microsoft GraphRAG / Query methods · Local and global search](https://microsoft.github.io/graphrag/query/overview/)

Summarise the history into five claims with source IDs. Test an earlier cutoff against the original evidence. Explicitly mark details that were lost in summarisation.

### Friday · 18 Feb 2028 · Detect duplicate evidence

[W3C / PROV model primer · Revision, primary source and attribution](https://www.w3.org/TR/prov-primer/)

Insert three copies of one release and one independent conflicting source. Count event families, preserve disagreements and expire stale claims. Confirm repetition alone cannot increase evidence weight.

### Saturday · 19 Feb 2028 · Compare fidelity with cost

[Ragas / Context recall by document ID · ID-based context recall](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Measure bytes, median and tail lookup time, source recall and future leakage for each representation. Drop a timestamp intentionally and demonstrate that at least one probe detects the error.

## Weekly evidence

A size and accuracy table for raw, encoded and summarised records. All 12 historical probes must survive lossless encoding. Record missing citations in the summary.

## Extension

Run the twelve probes on the original and decoded rows. Compare with the latest version per source. Measure encoded bytes including the dictionary on 10,000 rows.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 43 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W42](../week-42/) · [W44 →](../week-44/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-43)
