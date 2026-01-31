# Structure — Verify Engine

verify/
├── run_verify.sh
├── run_verify.py
├── checks/
│   ├── check_structure.py
│   ├── check_manifest.py
│   ├── check_hashes.py
│   ├── check_decision_chain.py
│   └── check_pr_sequence.py
├── policies/
│   ├── policy_default.json
│   └── policy_industrial.json
└── outputs/
    ├── verify_report.json
    └── verify_report.md
