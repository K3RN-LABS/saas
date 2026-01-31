# Brique 9.1 — CI Unzip Compatibility (Doctrine A + B)

## Intention
Rendre la CI compatible :
- Doctrine A : briques dézippées dans le repo
- Doctrine B : briques stockées en .zip

Cette brique ajoute un step CI qui :
- détecte les .zip dans Kern/guide/
- les extrait dans un workspace temporaire
- exécute verify / rules compile depuis ce workspace
