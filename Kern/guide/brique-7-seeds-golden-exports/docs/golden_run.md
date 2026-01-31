# Golden run — procédure

1. Appliquer seeds :
   - exécuter seeds/seed.sql dans Supabase

2. Exporter :
   - exécuter scripts/export_zip_master.ts (Brique 6) sur project_id seed

3. Vérifier :
   - exécuter verify/run_verify.sh sur le zip master généré

4. Capturer golden :
   - copier le zip master dans golden/
   - extraire hashes.json
   - remplir golden/expected_hashes.json

5. CI :
   - run compare_export.py
