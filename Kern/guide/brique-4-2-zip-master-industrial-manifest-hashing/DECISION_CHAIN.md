# Decision Chain — V1.1 INDUSTRIAL+

## Objectif
Rendre les décisions infalsifiables par chaîne.

## Calcul
- decision_hash = sha256(canonical_json(decision_object))
- chain_hash_0 = sha256("GENESIS" + decision_hash_0)
- chain_hash_n = sha256(chain_hash_(n-1) + decision_hash_n)

## Output
- 03_DECISIONS/decision_chain.json :
  - ordre
  - decision_id
  - decision_hash
  - chain_hash
