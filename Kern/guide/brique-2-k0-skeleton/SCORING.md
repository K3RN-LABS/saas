# Scoring k0 — V1 (0–100)

## Objectif
Mesurer la structuration du cortex, pas la viabilité business.

## Variables (V1)
Le score est composite et basé sur 4 dimensions (0–25 chacune) :

1) Complétude (0–25)
- nombre de noeuds
- présence de catégories minimales (ex: problème, solution, cible, valeur)

2) Diversité (0–25)
- diversité des types de noeuds

3) Contradictions identifiées (0–25)
- contradictions détectées/stockées (même simples)

4) Zones non explorées (0–25)
- “gaps” identifiés (ex: manque cible, manque canaux, manque pricing)

## Soft gate
- seuil minimal recommandé : 40/100
- la validation k0 requiert soft gate = true
- le scoring ne bloque jamais l’utilisateur, mais le bouton “Valider k0” doit être désactivé tant que le soft gate n’est pas atteint (V1).

## Explicabilité
À chaque variation de score, fournir une explication courte :
- ce qui a augmenté/diminué
- pourquoi
- quelle action pourrait améliorer
