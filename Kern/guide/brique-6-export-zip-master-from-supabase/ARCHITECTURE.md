# Architecture — Exporter (V1)

Fichiers à créer dans le repo (proposé) :
- scripts/export_zip_master.ts
- scripts/lib/supabase.ts
- scripts/lib/zip_master_builder.ts
- scripts/lib/hashing.ts
- scripts/lib/decision_chain.ts
- scripts/lib/manifest.ts
- scripts/lib/verify_runner.ts

Le script doit :
1. Lire env vars Supabase.
2. Fetch DB data (projectId).
3. Construire zip-master/ dans un dossier temporaire.
4. Générer manifest + decision chain + hashes.
5. Zipper.
6. Exécuter verify (policy).
7. Écrire preuves.
