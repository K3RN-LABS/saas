# Règles MANIFEST

- zip_master_version : "v1.1-industrial"
- generated_at : ISO8601 now
- project_id : projectId
- locale : "fr-FR"
- region_scope : "eu"
- compat : { k3rn_min: "1.0.0", k3rn_max: "1.x" }
- labs_order : ["k0","k1"]
- rules_loaded : lire depuis Kern/guide/Rules (si accessible) ou accepter paramètre injecté
- execution_modes : ["ai_dev","human_dev"]
- hashing : { algorithm:"sha256", hashes_file:"99_PROOFS/hashes.json", decision_chain_file:"03_DECISIONS/decision_chain.json" }
