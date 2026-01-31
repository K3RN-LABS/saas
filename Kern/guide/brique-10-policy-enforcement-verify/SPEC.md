# SPEC — Policy Enforcement (V1)

## Entrées
- zip master path
- policy mode: default | industrial | compiled
- policies_compiled.json (optionnel) :
  - par défaut à : compiler/outputs/policies_compiled.json (workspace CI ou repo)

## Comportement
- Si mode = compiled :
  - charger policies_compiled.json
  - appliquer chaque règle :
    - check(s) listés
    - severity + enforcement
- Si mode != compiled :
  - comportement actuel (policy_default/policy_industrial)

## Mapping checks
Les `checks` référencent les noms de check Verify :
- structure
- manifest
- hashes
- decision_chain
- pr_sequence
(uniquement ceux disponibles, sinon INVALID)

## Enforcement
- enforcement=stop :
  - si status fail et severity ∈ {error, block} → exit non-zero
- enforcement=report :
  - n'affecte pas l'exit code (mais apparaît dans le rapport)

## Sorties
- verify_report.json (machine)
- verify_report.md (humain)
- policy_applied.json (détail de policy compilée appliquée)
