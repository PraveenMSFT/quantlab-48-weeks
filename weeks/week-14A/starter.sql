-- W14A / Run from the repository root with python tools/sql_lab.py 14A
-- Each run uses a fresh in-memory SQLite database. No external files are needed.
-- This starter keeps every decision visible. NULL matches are intentional until
-- both TODOs are complete. Compare with the Python snapshot in lab.ipynb.
-- All timestamps are UTC with identical precision and can be compared as text.
CREATE TABLE records (
    series TEXT, event_day TEXT, released TEXT, observed TEXT,
    version INTEGER, value REAL, source_id TEXT PRIMARY KEY
);
INSERT INTO records VALUES
('filing','2025-12-31','2026-01-09T12:00Z','2026-01-09T12:05Z',1,80,'F1'),
('filing','2025-12-31','2026-01-13T12:00Z','2026-01-13T12:05Z',2,74,'F2'),
('macro','2025-12-31','2026-01-09T11:00Z','2026-01-09T11:05Z',1,100,'M1'),
('macro','2025-12-31','2026-01-10T09:00Z','2026-01-12T10:00Z',2,104,'M2');

-- Try removing M2 on a copy of the fixture, then add an older revision
-- observed after M2. Rank by source version, not ingestion order.
WITH decisions(id,event_day,cutoff) AS (
    VALUES (1,'2025-12-31','2026-01-01T00:00Z'),
           (2,'2025-12-31','2026-01-09T15:00Z'),
           (3,'2025-12-31','2026-01-11T12:00Z'),
           (4,'2025-12-31','2026-01-12T09:59Z'),
           (5,'2025-12-31','2026-01-12T10:00Z'),
           (6,'2025-12-31','2026-01-13T13:00Z'),
           (7,'2024-12-31','2026-01-13T13:00Z')
), candidates AS (
    SELECT d.id, d.cutoff, r.*
    FROM decisions d JOIN records r ON r.event_day=d.event_day
    WHERE 0 -- TODO 1: require BOTH release and observation at or before d.cutoff.
), ranked AS (
    -- TODO 2: replace zero with ROW_NUMBER() OVER (...). Restart the count
    -- for each decision, series and period. Choose the highest eligible version.
    SELECT *, 0 AS position
    FROM candidates
)
-- Keep missing features NULL. Rounding is for display only.
-- Expected source pairs for rows 1 through 7:
-- missing, F1/M1, F1/M1, F1/M1, F1/M2, F2/M2, missing.
-- Explain why retrospective F2/M2 is inadmissible on Friday (row 2).
SELECT d.id, d.event_day, d.cutoff, f.source_id AS filing, m.source_id AS macro,
       ROUND(f.value / NULLIF(m.value,0),4) AS feature
FROM decisions d
LEFT JOIN ranked f ON f.id=d.id AND f.series='filing' AND f.position=1
LEFT JOIN ranked m ON m.id=d.id AND m.series='macro' AND m.position=1
ORDER BY d.id;
