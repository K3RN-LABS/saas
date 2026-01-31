# SPEC — Brique 7

## Seeds
- Un jeu de données minimal mais complet :
  - 1 user
  - 1 project
  - membres (owner/collaborator/viewer)
  - cortex_nodes (3 couches)
  - cortex_history
  - k0_session
  - k0_ingestions (user_text, file, llm_raw)
  - k0_score
  - k0_validation (si soft gate atteint)

## Golden export
- Exécuter l’exporter (Brique 6) sur ce dataset.
- Produire un zip master “golden” stocké dans /golden/.
- Produire un fichier hashes attendu (expected_hashes.json).

## Tests
- Un script compare_export.py :
  - génère export
  - extrait structure
  - compare hashes vs expected_hashes.json
  - sort code non-zero si mismatch

## Règles
- Determinism strict : timestamps figés dans seeds.
- Tri stable sur exports.
