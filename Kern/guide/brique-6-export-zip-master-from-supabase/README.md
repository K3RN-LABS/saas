# Brique 6 — Export Zip Master (Supabase → Zip Master) (V1)

## Intention
Implémenter un export **déterministe** du Zip Master à partir de Supabase + artefacts labs :
- extraction DB (projets, membres, cortex_nodes, cortex_history, k0 ingestions/scores/validations, décisions),
- génération structure Zip Master (V1.1 INDUSTRIAL + 4.2),
- génération MANIFEST.json,
- génération decision_chain.json,
- génération hashes.json (_self),
- packaging en .zip,
- exécution du Verify Engine (Brique 5) sur le Zip Master généré.

Aucun contenu fictif n’est autorisé : tout provient de la DB ou d’artefacts présents.
