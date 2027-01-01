-- W24A / Run from the repository root with python tools/sql_lab.py 24A
-- The runner creates a fresh in-memory database. This is the same graph as
-- lab.ipynb, with its backdated amendment already appended. All dates are
-- integer days. The starter abstains on every row until you complete the TODO.
CREATE TABLE edges (
    edge TEXT, revision INTEGER, src TEXT, dst TEXT, effective INTEGER,
    public_day INTEGER, extracted INTEGER, citation TEXT,
    PRIMARY KEY(edge,revision)
);
INSERT INTO edges VALUES
    ('e1',1,'A','B',1,2,3,'F1:p2'),
    ('e2',1,'B','C',3,4,6,'F2:p8'),
    ('e3',1,'C','E',5,5,7,'F3:p1');
INSERT INTO edges VALUES ('e2',2,'B','D',3,10,12,'F2A:p3');

-- decisions.valid and decisions.known play the roles of the notebook's
-- :valid and :known bindings. For each decision return one row per path.
WITH decisions(id,valid,known) AS (
    VALUES (1,8,5), (2,8,8), (3,8,11), (4,8,12), (5,2,12)
), visible AS (
    SELECT d.id, e.*
    FROM decisions d JOIN edges e ON e.effective <= d.valid
    WHERE 0 -- TODO: require public disclosure AND extraction by d.known, inclusive.
), versions AS (
    SELECT *, row_number() OVER (
        PARTITION BY id,edge ORDER BY extracted DESC, revision DESC
    ) AS rn
    FROM visible
), paths AS (
    SELECT a.id, a.src, a.dst AS via, b.dst,
           a.citation AS first_source, b.citation AS second_source
    FROM versions a JOIN versions b ON a.id=b.id AND a.dst=b.src
    WHERE a.src='A' AND a.rn=1 AND b.rn=1
)
-- Expect abstention on 1 and 5, A-B-C on 2 and 3, A-B-D on 4.
-- Control: omit extraction from your eligibility test. Identify the exact
-- citation that leaks on row 3. Restore the predicate and replay row 2.
SELECT d.id, d.valid, d.known,
       COALESCE(p.src || '-' || p.via || '-' || p.dst,'ABSTAIN') AS path,
       p.first_source, p.second_source
FROM decisions d LEFT JOIN paths p ON p.id=d.id
ORDER BY d.id, p.first_source, p.second_source;
