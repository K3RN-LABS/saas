# TASKS — Brique 13

1. Créer le registry prompts/ + REGISTRY.md.
2. Implémenter le loader de prompts (id + version).
3. Implémenter budgets tokens + rate limiting.
4. Implémenter redaction selon config.
5. Implémenter audit LLM (k0_llm_audit).
6. Écrire les events k0 correspondants.
7. Connecter l’UI existante (brique 12) sans la modifier.

## Règle
- Si une limite est dépassée : bloquer l’appel + event explicite.
