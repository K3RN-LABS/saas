# SPEC — CI Unzip Compatibility

## Principe
- La CI ne dépend plus du format de stockage des briques.
- Les chemins d’exécution sont résolus dynamiquement.

## Règles
- Ne jamais modifier les sources zippées.
- Extraire dans ./_ci_workspace/
- Nettoyage automatique à la fin du job.
