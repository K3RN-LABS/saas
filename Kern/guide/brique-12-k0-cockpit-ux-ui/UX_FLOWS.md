# UX Flows — k0 (V1.1)

## Flow A — Ingestion texte
1. user tape dans command bar
2. submit → message apparaît dans session
3. event log écrit (ingest)
4. cortex_upsert brut (UI met à jour colonne Cortex/Brut)

## Flow B — Chat expert
1. user sélectionne expert
2. envoie message
3. llm_response apparaît (raw accessible via “voir brut”)
4. contradictions éventuelles apparaissent dans onglet Contradictions

## Flow C — Drag & drop couche
1. user drag un nœud Brut → Interprété : UI appelle /api/k0/layer/transition (sans décision) si autorisé
2. user drag vers Validé :
   - UI ouvre modale décision (rationale obligatoire)
   - UI crée decision_object via /api/k0/decision
   - UI exécute transition vers Validé
   - UI écrit preuve visuelle (badge “Validé par <auteur>”)

## Flow D — Score
1. user déclenche score (bouton ou command bar)
2. UI affiche ScoreCard + breakdown
3. “Pourquoi ?” explique les critères (completude/diversité/contradictions/gaps)
