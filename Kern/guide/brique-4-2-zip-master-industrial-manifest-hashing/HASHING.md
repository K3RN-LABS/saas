# Hashing — V1.1 INDUSTRIAL+

## Objectif
Garantir l’intégrité :
- des artefacts,
- des décisions,
- des preuves.

## Fichiers cibles (minimum)
- 02_CORTEX/*.json
- 03_DECISIONS/decision_objects/*.json
- 05_EXECUTION/* (hors logs)
- 99_PROOFS/* (hashes inclus)

## Règles
- Calculer sha256 pour chaque fichier cible.
- Écrire dans 99_PROOFS/hashes.json.
- Le fichier hashes.json lui-même est hashé et indiqué dans hashes.json sous la clé "_self".
