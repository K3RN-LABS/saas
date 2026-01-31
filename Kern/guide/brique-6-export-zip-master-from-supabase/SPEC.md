# SPEC — Export Zip Master (V1)

## Entrées
- projectId (uuid)
- exportMode: ai_dev | human_dev
- policy: default | industrial

## Sources DB (minimum)
- projects
- project_members
- cortex_nodes
- cortex_history
- k0_sessions
- k0_ingestions
- k0_scores
- k0_validations

## Outputs
- dossier zip-master/ rempli (structure contractuelle)
- zip-master.zip
- verify report (json + md)

## Règles
- Zéro invention de contenu.
- Toute date = ISO8601.
- Toute décision exportée doit être un objet conforme (DECISION_OBJECT_SCHEMA.json).
- Séparation stricte :
  facts / structures / decisions / hypotheses / contradictions / history
- Si un élément est manquant, l’export doit :
  - l’écrire vide (json {} / []), mais présent,
  - tracer dans 99_PROOFS/execution_logs/export_warnings.txt.

## Localisation
- Langue par défaut : fr-FR
- Region scope : eu
