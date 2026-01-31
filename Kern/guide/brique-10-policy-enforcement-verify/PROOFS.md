# PREUVES — Brique 10

- run_verify.py accepte policy=compiled
- policies_compiled.json chargé quand présent
- outputs/policy_applied.json généré
- verify_report.json et .md incluent policy + règles
- en mode compiled :
  - si une règle stop+block fail → exit code != 0
