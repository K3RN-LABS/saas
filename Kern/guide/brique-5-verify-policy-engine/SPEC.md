# SPEC — Verify/Policy Engine (V1)

## Verify Engine
Doit vérifier automatiquement :
1. Structure Zip Master (dossiers/fichiers obligatoires)
2. MANIFEST.json présent et valide (schema)
3. Hashes sha256 générés + _self cohérent
4. Decision chain cohérente (hash chain)
5. PR_SEQUENCE contractuelle présente si mode build actif

## Policy Engine
- Les règles sont des fichiers .json dans verify/policies/
- Chaque règle a :
  - id
  - description
  - severity (info|warn|error|block)
  - check (nom de check)
  - enforcement (stop|report)

## Sorties
- verify_report.json (machine)
- verify_report.md (humain)
