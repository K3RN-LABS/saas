# SPEC — LLM Guardrails k0 (V1)

## Principes
1. Aucun appel LLM sans garde-fous.
2. Tout input/output LLM est traçable (audit trail).
3. Les prompts sont des artefacts versionnés, jamais générés à la volée.
4. Les limites (tokens, rate) sont déterministes et explicables.
5. Les données sensibles sont redacted avant sortie UI/export.

## Périmètre V1
- Un fournisseur LLM.
- Prompts experts k0 uniquement.
- Budgets et rate au niveau projet + session.
