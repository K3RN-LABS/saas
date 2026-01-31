# Brique 13 — LLM Guardrails k0 (V1)

## Intention
Sécuriser et rendre auditables les usages LLM dans k0 :
- prompts experts verrouillés et versionnés,
- budgets tokens et rate limiting,
- redaction des données sensibles,
- audit trail LLM (inputs/outputs raw + métadonnées),
- intégration stricte à l’event log k0.

Cette brique n’altère pas l’UX (brique 12) ni les contrats k0 (brique 11).
