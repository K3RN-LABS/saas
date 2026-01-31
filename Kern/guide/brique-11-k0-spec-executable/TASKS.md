# TASKS — Brique 11 (exécutable)

## 0. Git
- Branche : br/brick-11-k0-spec-executable

## 1. DB
- Appliquer DB_MIGRATIONS.sql (k0_event_log, k0_decisions, k0_contradictions)

## 2. Event logging
- Implémenter un writer append-only :
  - compute canonical json
  - sha256 hash
  - insert k0_event_log

## 3. Decision objects + chain
- Implémenter création decision_object conforme schema
- Calcul decision_hash + chain_hash (genesis + cumul)
- Stocker dans k0_decisions

## 4. Contradictions
- Stocker contradiction_object conforme schema dans k0_contradictions
- Relier si possible via source_refs (sinon laisser null, pas d’inférence)

## 5. API
- Stabiliser endpoints listés dans API_CONTRACTS_V1_1.md
- Chaque endpoint écrit les events requis

## 6. Export integration
- L’exporter (brique 6) doit lire :
  - k0_event_log → 06_LABS/k0/artefacts/event_log.jsonl
  - k0_decisions → 06_LABS/k0/decisions/*
  - k0_contradictions → 02_CORTEX/contradictions.json + 06_LABS/k0/artefacts/contradictions.json

## 7. Proofs
- Respecter PROOFS.md
