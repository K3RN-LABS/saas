# SPEC — k0 Skeleton (V1)

## Portée
Implémenter k0 de façon fonctionnelle et testable, sans “polish invisible”.
Aucune inférence n’est autorisée. Tout ce qui n’est pas explicitement demandé ici est hors périmètre.

## k0 — définition
k0 = laboratoire de brainstorming structurant :
- structure, challenge, prépare,
- ne décide jamais à la place de l’utilisateur,
- produit un cortex (source de vérité) et des artefacts persistés,
- produit un scoring de maturité indicatif (structuration, pas viabilité business).

## UI minimale requise (sans design final)
Une page k0 par projet avec 3 zones visibles :
1) Experts (liste + sélection)
2) Session (chat + questions)
3) Cortex (preview live + couches)

La UI doit permettre au minimum :
- sélectionner un expert,
- envoyer une entrée (texte) à un expert,
- voir une réponse,
- voir un aperçu cortex,
- déclencher scoring,
- cliquer “Valider k0” (si soft gate atteint).

## Ingestion (V1)
- Texte : textarea (entrée libre) → ingestion API.
- Fichiers : upload de fichiers simples (txt, md, json) → extraction brute (texte) → ingestion.
- Les outputs LLM non filtrés sont enregistrés en couche `brut`.

## Experts LLM (V1)
- 1 provider LLM.
- Profils spécialisés (rôle fixe, prompt cadré).
- Accès contrôlé : l’expert ne peut écrire que via les API k0, et uniquement sur le projet courant.

Profils minimaux (V1) :
- Expert “Innovation”
- Expert “Produit”
- Expert “Critique/Challenge”

## Cortex (V1)
- Chaque contribution (user + LLM) peut créer/mettre à jour des noeuds.
- Chaque noeud a une couche : `brut` | `interprete` | `valide`.
- Les transitions de couche sont historisées.
- `valide` ne peut être atteint que par action utilisateur explicite.

## Scoring maturité (V1)
- Score composite 0–100.
- Basé sur :
  - complétude du cortex,
  - diversité des noeuds,
  - contradictions identifiées,
  - zones non explorées.
- Indication seulement : ne bloque jamais l’avancement.
- Le score alimente les labs suivants (persisté comme artefact).

## Fin de k0 (V1)
k0 est terminé si :
- l’utilisateur clique explicitement “Valider k0”
ET
- un seuil minimal de structuration est atteint (soft gate).

## Collaboration (V1)
k0 est multi-utilisateur (par projet) :
- owner
- collaborator (édition)
- viewer (lecture)

Impacts :
- cortex partagé,
- décisions tracées par auteur,
- historique multi-acteurs.

## Fonction éducative explicable (V1)
k0 doit expliquer :
- pourquoi une question est posée,
- pourquoi le score évolue,
- pourquoi une recommandation apparaît.

Forme V1 (minimum) :
- composant “Pourquoi ?” (tooltip/encart) associé aux éléments ci-dessus.
