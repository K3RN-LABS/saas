# Patch — run_verify.py

## Modifs requises (Brique 5 → Brique 10)
- Ajouter mode policy "compiled"
- Charger policies_compiled.json via policy_loader.resolve_compiled_policy
- Appliquer via policy_enforcer.apply_compiled_policy
- Écrire outputs/policy_applied.json
- Exit code:
  - fail si overall fail (compiled policy stop+error/block)
