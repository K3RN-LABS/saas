# SPEC — Rule Compiler (V1)

## Entrées
- dossier de règles : Kern/guide/Rules/*.md
- fichier de mapping : compiler/mapping.json

## Sorties
- compiler/outputs/policies_compiled.json
- compiler/outputs/policies_compiled.md (résumé humain)

## Format attendu des règles (Markdown)
Chaque règle globale doit contenir explicitement une section YAML-like (sans inférence) :

---
id: REMOTE_ACCESS_GATE
version: v1.4
severity: block
enforcement: stop
checks:
  - manifest
  - structure
---

Si une règle ne contient pas ces champs, elle est marquée INVALID et n'est pas compilée
(sauf si mapping.json fournit une exception explicite).

## Règles
- pas d'OCR, pas d'IA, pas de parsing heuristique complexe
- parsing strict : frontmatter obligatoire
- compilation stable (tri alpha)
