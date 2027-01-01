# Week 23 · A financial graph with stable identity

Represent issuers, instruments, evidence and hypotheses independently. Preserve a chain from every computed value to the specific document version that supports it.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-23) · [Main guide](../../guide/QuantLab.pdf#page=33)

## Weekly lab

**Resolve a reused ticker and trace its claims**

In a compact financial graph, two securities share the same ticker in different periods. Use in-memory SQLite to resolve the issuer at an explicit date and traverse the issuer-to-filing-to-fact path. Each fact must retain its accession. Test the loader with duplicates and an orphan filing. Submit five dated lookups and describe when a query should return no match rather than silently selecting the most recent issuer.

## Companion files

- [starter.cypher](starter.cypher) · Read-only Neo4j query for a matching scratch graph.
- [starter.sql](starter.sql) · Editable SQLite statements with a disposable fixture.

Run the fixture in a new in-memory SQLite database from the repository root.

~~~sh
python tools/sql_lab.py 23
~~~

## Five two-hour sessions

### Monday · Choose entities and edges

[W3C / PROV model primer · §§2.1–2.4, entities and activities](https://www.w3.org/TR/prov-primer/)

List issuer, security, filing, fact, claim and experiment. Give every relationship a direction. Show how one filing can support two claims without duplicating its source.

### Tuesday · Resolve an identifier

[SEC / Submissions and XBRL company facts APIs · Submission histories and entity metadata](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Use stable issuer IDs and separate dated symbol aliases. Create a toy ticker reused by a second firm. Query before and after reassignment and reject an undated ambiguous lookup.

### Thursday · Write a traversal

[Neo4j / Cypher MATCH clause · MATCH, node and relationship patterns](https://neo4j.com/docs/cypher-manual/current/clauses/match/)

Write a two-hop query from issuer through filing to fact. Execute in Cypher or implement an equivalent SQL join. Return the source ID and check the row count against a manual list.

### Friday · Attribute a transformation

[W3C / PROV model primer · §§3.3–3.6, derivation and responsibility](https://www.w3.org/TR/prov-primer/)

Trace operating margin to its inputs, extraction process and reviewer. Add a correction link. Distinguish the person or model who asserted a claim from the source that evidences it.

### Saturday · Make import repeatable

[Python / sqlite3 tutorial and connection backup · Transactions and uniqueness](https://docs.python.org/3/library/sqlite3.html)

Ingest the fixture twice. Assert unchanged entity and edge counts. Introduce one unresolved alias and one orphaned fact. Quarantine both without losing the accepted records.

## Weekly evidence

A small graph with two issuers, two securities, one ticker change and at least six claims. Run five queries with hand-labelled results and reject ambiguous identifiers.

## Extension

Add a second alias whose interval overlaps the first. The ambiguous lookup must abstain. Implement a transactional batch loader and prove a second identical import leaves counts unchanged.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=65)

[All weeks](../../README.md) · [Previous week](../week-22/) · [Next week](../week-24/)
