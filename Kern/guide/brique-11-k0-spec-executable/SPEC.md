# SPEC — k0 Spec Exécutable (V1)

## Principes
1. k0 ne décide jamais à la place de l’utilisateur.
2. Tout ce qui arrive dans k0 est :
   - tracé (event log)
   - versionné (hash)
   - attribué (author)
3. Toute montée en couche `valide` est une décision explicite.
4. Aucun delete : append-only + corrections via nouveaux events.
5. Multi-user V1 : owner / collaborator / viewer (trace auteur partout).

## Objets canoniques
- input_contract.json : ce que k0 accepte
- output_contract.json : ce que k0 produit
- event_log.jsonl : vérité temporelle append-only
- decision_object.json : décision signée
- contradiction_object.json : contradiction détectée

## Règle anti-inférence
Si une information n’est pas explicitement exprimée/identifiable :
- ne pas la créer
- la tracer comme `missing` dans l’event log
