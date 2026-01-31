# PREUVES — Brique 11

## DB
- preuve tables créées :
  - k0_event_log
  - k0_decisions
  - k0_contradictions

## Event log
- 5 events minimum écrits (ingest, llm_response, cortex_upsert, score_update, decision_created)
- preuve hash non vide sur chaque event

## Decisions
- 1 décision créée (validation ou layer->valide)
- preuve decision_hash + chain_hash

## Contradictions
- 1 contradiction stockée (même si status=open)
- preuve structure conforme schema

## API
- exemples de requêtes / logs pour :
  - /api/k0/ingest/text
  - /api/k0/expert/chat
  - /api/k0/score
  - /api/k0/decision
  - /api/k0/layer/transition
