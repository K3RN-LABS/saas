# SPEC — Zip Master Contractuel (V1.1 INDUSTRIAL)

## Définition
Le Zip Master est un artefact autonome, déterministe, auditable.
Il doit être exploitable :
- par un humain (lecture + exécution),
- par une IA Dev (exécution bout en bout).

## Règles absolues
1. Aucun contenu implicite.
2. Aucune fusion entre catégories (facts ≠ decisions ≠ recommendations).
3. Toute étape d’exécution a :
   - PRE (préconditions)
   - ACTION
   - POST (postconditions)
   - PROOFS attendues
4. Les décisions sont des objets signés (structure canonique).
5. Chaque lab produit des contracts (input/output) et des proofs.

## Formats autorisés
- .md, .json, .txt
- Aucun format propriétaire
