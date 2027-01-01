// Neo4j 5+ read-only example. Use in a scratch graph with this schema.
// (:Issuer {id})-[:FILED]->(:Filing {id,known_at})-[:SUPPORTS]->(:Claim {id,valid_from,valid_to})
// All date properties are DATE values. Try cutoffs before and after a correction.
WITH date('2024-06-01') AS cutoff, date('2024-03-15') AS economic
MATCH (i:Issuer)-[:FILED]->(f:Filing)-[:SUPPORTS]->(c:Claim)
WHERE i.id = 'A' AND false  // TODO: replace false with publication and validity conditions
RETURN i.id, f.id, c.id, f.known_at ORDER BY f.known_at;
