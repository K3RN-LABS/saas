# SPEC — CI Gates (V1)

## Workflows
1. ci.yml
- déclenché sur push + PR
- jobs :
  - node: install, lint, build
  - verify: run verify engine on a provided zip-master-template
  - rules-compile: compile Rules/*.md (brique 8)

2. golden.yml (optionnel)
- déclenché manuellement (workflow_dispatch)
- seed + export + verify + compare golden (brique 7)
- nécessite secrets Supabase

## Règles
- CI doit échouer si verify échoue (exit code != 0)
- CI doit publier artifacts (verify_report) en artifacts GitHub
