# EXECUTION PLAN (V1.1 INDUSTRIAL)

## SECTION 01 — CONTEXTE
PRE:
- 01_CONTEXT/user_profile.json existe
ACTION:
- lire 01_CONTEXT/*
POST:
- écrire une note de lecture dans 99_PROOFS/execution_logs/context_read.txt
PROOFS:
- fichier context_read.txt

## SECTION 02 — CORTEX
PRE:
- 02_CORTEX/facts.json existe (peut être vide mais présent)
ACTION:
- valider la présence de tous les fichiers 02_CORTEX/*
POST:
- écrire 99_PROOFS/execution_logs/cortex_presence.txt
PROOFS:
- cortex_presence.txt

## SECTION 03 — BUILD (placeholder)
PRE:
- guide PR_SEQUENCE présent si build requis
ACTION:
- exécuter PRs dans 05_EXECUTION/PR_SEQUENCE/ si présents
POST:
- logs build dans 99_PROOFS/build_logs/
PROOFS:
- build logs
