# SPEC — Brique 4.2

## Règles
1. Le Zip Master doit inclure un MANIFEST racine.
2. Toute preuve inclut des hashes sha256.
3. Les décisions sont chainées :
   - decision_hash = sha256(decision_json_canonique)
   - chain_hash = sha256(prev_chain_hash + decision_hash)
4. PR_SEQUENCE est contractuelle :
   - chaque PR a un id, un objectif, des pre/post, des proofs.
