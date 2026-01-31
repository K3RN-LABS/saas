# Event Log — Canonique (V1)

## Format
- JSON Lines : `event_log.jsonl`
- Append-only : jamais de modification en place.
- Chaque ligne = 1 event conforme à `schemas/event_log_schema.json`.

## Canonicalisation
- JSON canonique : keys triées, separators compacts, UTF-8.
- hash = sha256(canonical_json(event sans champ hash)).

## Event types minimum (k0)
- ingest
- llm_response
- cortex_upsert
- layer_transition
- score_update
- decision_created
- contradiction_detected
- validation

## Règle anti-inférence
Si un event ne peut pas être produit avec certitude :
- produire un event `missing` n’est pas autorisé.
- à la place : produire un event `ingest` avec payload `{ "warning": "missing:<description>" }`.
