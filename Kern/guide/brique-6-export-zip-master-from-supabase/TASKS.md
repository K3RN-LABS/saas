# TASKS — Brique 6 (exécutable)

## 0. Git
- Branche : br/brick-6-export-zip-master

## 1. Implémenter l’exporter
- scripts/export_zip_master.ts
  - args: --projectId --mode --policy
- libs (builder/manifest/hashing/decision_chain)

## 2. Extraction Supabase
- requêtes déterministes
- pagination si nécessaire
- tri stable (order by created_at asc)

## 3. Builder Zip Master
- créer dossier zip-master/ tmp
- remplir fichiers (json/md) sans invention
- écrire warnings si manquants

## 4. Packaging
- zipper en zip-master-<projectId>-<timestamp>.zip
- déposer dans exports/

## 5. Verify
- exécuter verify policy
- déposer reports dans zip-master/99_PROOFS/execution_logs/

## 6. Preuves
- logs d’export
- listing structure
- hash file
- verify reports

## 7. Docs
- docs/export_zip_master.md (usage)
