RÔLE
Tu exécutes la Brique 7 — Seeds + Golden Exports.

INSTRUCTIONS (ordre impératif)
1) Lis README.md
2) Lis SPEC.md
3) Lis SEED_DATA.md
4) Applique seeds/seed.sql (dans Supabase)
5) Exécute l’exporter (Brique 6) sur le project_id seed
6) Produis un golden zip master et remplis golden/expected_hashes.json
7) Implémente compare_export.py pour comparer réellement les hashes
8) Respecte PROOFS.md

RÈGLES
- Déterminisme strict : IDs + timestamps figés.
- Zéro invention.
- NO PROOF = NO DONE.
