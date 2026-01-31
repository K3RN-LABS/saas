# Export décisions (V1)

## Sources possibles
- décisions explicitement stockées (table future) : si absente, fallback :
- k0_validations → décision type "validation"
- transitions vers layer=valide (cortex_history) → décisions type "selection|validation" (si explicite)

## Règle anti-inférence
Si une décision n’est pas explicitement identifiable, ne pas la créer.
À la place :
- lister dans 99_PROOFS/execution_logs/export_warnings.txt :
  "decision_missing: <description>"

## Output
- 03_DECISIONS/decisions_index.json (liste)
- 03_DECISIONS/decision_objects/<decision_id>.json
- 03_DECISIONS/decision_chain.json
