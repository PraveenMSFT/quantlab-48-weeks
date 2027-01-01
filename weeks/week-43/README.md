# Week 43 · Compress memory without changing history

Measure whether a smaller representation preserves answers about the past. Keep summarisation and lossless storage as separate experiments.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-43) · [Main guide](../../guide/QuantLab.pdf#page=53)

## Weekly lab

**Compress a revision history without losing answers**

A revised claim can describe the same economic period yet produce different answers at different cutoffs. Keep the dates and evidence IDs in the source table. Encode repeated identifiers, reconstruct the records and compare answers before and after compression. Submit a table of boundary probes showing exactly where a latest-only summary loses information.

## Companion files

- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 43
~~~

## Five two-hour sessions

### Monday · Freeze the source history

[XTDB / SQL quickstart, control the timeline · Control the timeline and historical queries](https://docs.xtdb.com/quickstart/sql-overview)

Version W24’s records and preserve both interval axes, source ID and revision chain. Save answers to the 12 boundary probes before changing storage.

### Tuesday · Encode repeated fields

[Apache Parquet / Dictionary and delta encodings · Dictionary encoding and delta binary packing](https://parquet.apache.org/docs/file-format/data-pages/encodings/)

Create 10,000 repeated entity IDs and ordered timestamps. Compare raw and encoded representations. Record compressed bytes and decode time, including the dictionary cost.

### Thursday · Build a lossy view

[Microsoft GraphRAG / Query methods · Local and global search](https://microsoft.github.io/graphrag/query/overview/)

Summarise the history into five claims with source IDs. Test an earlier cutoff against the original evidence. Explicitly mark details that were lost in summarisation.

### Friday · Detect duplicate evidence

[W3C / PROV model primer · Revision, primary source and attribution](https://www.w3.org/TR/prov-primer/)

Insert three copies of one release and one independent conflicting source. Count event families, preserve disagreements and expire stale claims. Confirm repetition alone cannot increase evidence weight.

### Saturday · Compare fidelity with cost

[Ragas / Context recall by document ID · ID-based context recall](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/)

Measure bytes, median and tail lookup time, source recall and future leakage for each representation. Drop a timestamp intentionally and demonstrate that at least one probe detects the error.

## Weekly evidence

A size and accuracy table for raw, encoded and summarised records. All 12 historical probes must survive lossless encoding. Record missing citations in the summary.

## Extension

Run the twelve probes on the original and decoded rows. Compare with the latest version per source. Measure encoded bytes including the dictionary on 10,000 rows.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=65)

[All weeks](../../README.md) · [Previous week](../week-42/) · [Next week](../week-44/)
