# Week 23 · A financial graph with stable identity

**Step 32 of 64** · Markets, replay and temporal graphs · 9 Aug 2027 – 14 Aug 2027 · 10 hours

Represent issuers, instruments, evidence and hypotheses independently. Preserve a chain from every computed value to the specific document version that supports it.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-23) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W23) · [Main guide, p. 128](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=128)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-23/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-23/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-23/lab.ipynb)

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

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [04.05 Entities](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/04_fundamental_alternative_data/05_entity_resolution.ipynb) · Notebook · ML4T 3e · entity resolution
2. [23.02 Supply](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/02_supply_chain_kg_construction.ipynb) · Notebook · ML4T 3e · supply chain kg construction
3. [23.05 Holdings](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/23_knowledge_graphs/05_institutional_holdings_kg.ipynb) · Notebook · ML4T 3e · institutional holdings kg

## Applied exercise

Adapt entity resolution and holdings edges to two issuers and two securities. Preserve filing accession, claim source and a ticker change.

In the notebook, implement **an alias interval resolver**. Extend starter.sql and starter.cypher with the alias interval. Preserve each filing accession as a separate source. Compare the five answers above and show the false merger produced by joining on the raw ticker.

**Check your result**
Keep six claims and five labelled queries. A reused ticker must never silently merge two issuers.

## Five two-hour sessions

### Monday · 9 Aug 2027 · Choose entities and edges

[W3C / PROV model primer · §§2.1–2.4, entities and activities](https://www.w3.org/TR/prov-primer/)

List issuer, security, filing, fact, claim and experiment. Give every relationship a direction. Show how one filing can support two claims without duplicating its source.

### Tuesday · 10 Aug 2027 · Resolve an identifier

[SEC / Submissions and XBRL company facts APIs · Submission histories and entity metadata](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

Use stable issuer IDs and separate dated symbol aliases. Create a toy ticker reused by a second firm. Query before and after reassignment and reject an undated ambiguous lookup.

### Thursday · 12 Aug 2027 · Write a traversal

[Neo4j / Cypher MATCH clause · MATCH, node and relationship patterns](https://neo4j.com/docs/cypher-manual/current/clauses/match/)

Write a two-hop query from issuer through filing to fact. Execute in Cypher or implement an equivalent SQL join. Return the source ID and check the row count against a manual list.

### Friday · 13 Aug 2027 · Attribute a transformation

[W3C / PROV model primer · §§3.3–3.6, derivation and responsibility](https://www.w3.org/TR/prov-primer/)

Trace operating margin to its inputs, extraction process and reviewer. Add a correction link. Distinguish the person or model who asserted a claim from the source that evidences it.

### Saturday · 14 Aug 2027 · Make import repeatable

[Python / sqlite3 tutorial and connection backup · Transactions and uniqueness](https://docs.python.org/3/library/sqlite3.html)

Ingest the fixture twice. Assert unchanged entity and edge counts. Introduce one unresolved alias and one orphaned fact. Quarantine both without losing the accepted records.

## Weekly evidence

A small graph with two issuers, two securities, one ticker change and at least six claims. Run five queries with hand-labelled results and reject ambiguous identifiers.

## Extension

Add a second alias whose interval overlaps the first. The ambiguous lookup must abstain. Implement a transactional batch loader and prove a second identical import leaves counts unchanged.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=259)

Run `python tools/check_course.py --week 23 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W22A](../week-22A/) · [W24 →](../week-24/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-23)
