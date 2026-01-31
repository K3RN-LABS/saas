# Implémentation — Guardrails LLM (V1)

## Flux d’appel LLM
1. Sélection expert (id + version).
2. Charger prompt depuis prompts/.
3. Vérifier budgets tokens + rate.
4. Redacter input utilisateur (selon config).
5. Appeler LLM.
6. Capturer output raw.
7. Enregistrer audit (llm_audit_schema).
8. Écrire events k0 :
   - llm_call_started
   - llm_call_completed
   - llm_call_blocked (si limite dépassée)

## Stockage
- Table recommandée :
  - k0_llm_audit (jsonb + index project/session)

## UI
- L’UI n’affiche jamais l’output non redacted par défaut.
- Bouton “voir brut” réservé aux rôles autorisés.
