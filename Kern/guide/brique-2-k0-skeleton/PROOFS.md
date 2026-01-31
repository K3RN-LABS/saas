# PREUVES OBLIGATOIRES — Brique 2

## Repo / Git
- git status
- git diff (ou PR diff)
- git log --oneline --decorate -n 20
- arbre du dossier (ls -R ou équivalent)

## Build / Run
- npm install (log)
- npm run build (log)
- npm run dev (démarrage OK)

## DB (Supabase)
- preuve tables ajoutées (project_members, k0_sessions, k0_ingestions, k0_scores, k0_validations)
- insertion réelle:
  - 1 projet
  - 1 session k0
  - 1 ingestion user_text
  - 1 réponse llm_raw
  - 1 score
  - 1 validation (si soft gate atteint)

## API
- exemples de requêtes (curl ou logs) pour:
  - /api/k0/session/start
  - /api/k0/ingest/text
  - /api/k0/expert/chat
  - /api/k0/score

## UI (minimum)
- preuve route /k0/[projectId] accessible (log + description des composants rendus)
