# Data model — exigences (V1)

## Tables minimales (rappel)
- projects, project_members
- cortex_nodes, cortex_history
- k0_sessions, k0_ingestions, k0_scores, k0_validations

## Ajout requis (V1) pour k0 spec exécutable
- k0_event_log (append-only)
- k0_decisions (objets décision)
- k0_contradictions (objets contradiction)

## Champs recommandés (sans inférence)
- k0_event_log: (id, project_id, session_id, actor_type, actor_id, event_type, payload, hash, created_at)
- k0_decisions: (id, project_id, decision_json, decision_hash, chain_hash, created_at)
- k0_contradictions: (id, project_id, contradiction_json, created_at)
