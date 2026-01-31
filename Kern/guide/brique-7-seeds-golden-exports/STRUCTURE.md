# Structure — Brique 7

seeds/
├── users.json
├── projects.json
├── project_members.json
├── cortex_nodes.json
├── cortex_history.json
├── k0_sessions.json
├── k0_ingestions.json
├── k0_scores.json
├── k0_validations.json

golden/
├── zip-master-golden/
│   ├── MANIFEST.json
│   ├── 02_CORTEX/
│   ├── 03_DECISIONS/
│   ├── 99_PROOFS/
│   └── ...
├── hashes.json
└── README.md

tools/
├── load_seeds.ts
├── export_golden.ts
├── diff_zip_master.ts
