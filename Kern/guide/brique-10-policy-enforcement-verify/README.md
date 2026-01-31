# Brique 10 — Policy Enforcement intégré au Verify (V1)

## Intention
Faire de `policies_compiled.json` (Brique 8) la **source unique** des politiques appliquées par le Verify Engine (Brique 5).

Objectifs :
- enforcement réel par severity (info/warn/error/block)
- compatibilité fallback si policies_compiled absent
- rapport enrichi (règles appliquées + checks + preuves)
- comportement déterministe (pas d'inférence)
