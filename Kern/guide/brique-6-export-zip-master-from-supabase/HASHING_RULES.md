# Hashing (V1)

- sha256 pour fichiers cibles (au minimum):
  - 02_CORTEX/*.json
  - 03_DECISIONS/decision_objects/*.json
  - MANIFEST.json
  - 05_EXECUTION/* (hors logs)
  - verify reports (optionnel)
- Écrire 99_PROOFS/hashes.json incluant "_self".
- "_self" = sha256 du fichier hashes.json lui-même.
