# TASKS — Brique 2 (exécutable)

## 0. Git
- Créer une branche dédiée : br/brick-2-k0-skeleton

## 1. Next.js
- Initialiser Next.js (App Router) + TypeScript.
- Ajouter scripts standard (dev/build/lint).

## 2. Supabase
- Configurer le client Supabase (env vars).
- Appliquer DB_MIGRATIONS.sql.
- Implémenter l’accès DB pour k0 (sessions, ingestions, scores, validations, members).

## 3. Provider LLM (unique)
- Créer une abstraction minimale:
  - src/llm/provider.ts
  - src/llm/experts.ts (mapping expertId → prompt)
- Lecture des prompts depuis PROMPTS_EXPERTS.md ou fichiers dédiés (au choix, mais versionnés).

## 4. API k0 (route handlers)
- Implémenter les endpoints listés dans API_CONTRACTS.md.
- Chaque endpoint:
  - écrit en DB,
  - met à jour cortex_nodes,
  - écrit cortex_history (via Brique 1).

## 5. UI skeleton k0 (minimum)
- Route: /k0/[projectId]
- Layout 3 colonnes visibles.
- Composants minimum:
  - ExpertSelector
  - ChatPanel
  - CortexPreview (liste simple)
  - ScorePanel + bouton “Calculer score”
  - Bouton “Valider k0” (désactivé si soft gate non atteint)
  - Bloc “Pourquoi ?” (explicabilité) pour score et recommandations.

## 6. Qualité
- Pas de refactor “anticipatif”.
- Pas de dépendances inutiles.
- Types TypeScript stricts.

## 7. Docs
- Ne pas modifier les docs de cette brique.
- Ajouter si nécessaire un RUNBOOK.md (uniquement si indispensable à l’exécution).

## 8. Commit & preuves
- Commits atomiques.
- Fournir les preuves définies dans PROOFS.md.
