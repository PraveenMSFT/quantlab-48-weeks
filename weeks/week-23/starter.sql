-- SQLite. Run in a new in-memory database. The initial query returns
-- blank matches deliberately. Replace the guard with your eligibility rule.
-- Match the issuer and its valid interval. Test an expired alias by shortening valid_to.
-- Expected: Include both source IDs for A when the date falls inside their valid interval. B has none.
CREATE TABLE decisions(id INTEGER PRIMARY KEY, asset TEXT, economic TEXT, cutoff TEXT);
INSERT INTO decisions VALUES (1,'A','2024-03-15','2024-05-04'),
 (2,'A','2024-03-15','2024-05-06'), (3,'A','2024-03-15','2024-06-11'),
 (4,'B','2024-03-15','2024-06-11');
CREATE TABLE facts(asset TEXT,source TEXT,val REAL,valid_from TEXT,valid_to TEXT,
 known_at TEXT,replaced_at TEXT);
INSERT INTO facts VALUES ('A','r1',2.0,'2024-01-01','2024-04-01','2024-05-05','2024-06-10'),
 ('A','r2',1.8,'2024-01-01','2024-04-01','2024-06-10','9999-12-31');
SELECT d.id,d.asset,d.cutoff,f.source,f.val
FROM decisions AS d
LEFT JOIN facts AS f ON f.asset=d.asset
  AND 0 = 1  -- TODO: replace with date tests. Keep them in ON.
ORDER BY d.id, f.known_at;
