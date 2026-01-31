# RUNBOOK — Export Zip Master

## Pré-requis
- Supabase env vars (URL + SERVICE_ROLE_KEY) disponibles localement
- Verify engine (brique 5) présent dans repo : verify/

## Exécution
node --version
npm install

npx ts-node scripts/export_zip_master.ts --projectId <UUID> --mode ai_dev --policy industrial

## Output attendu
- exports/zip-master-<projectId>-<timestamp>.zip
