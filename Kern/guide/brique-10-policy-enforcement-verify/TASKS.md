# TASKS — Brique 10 (exécutable)

1. Dans verify/run_verify.py (Brique 5) :
   - ajouter support mode "compiled"
   - intégrer policy_loader.py + policy_enforcer.py

2. Ajouter écriture outputs/policy_applied.json

3. Mettre à jour la génération des rapports (json + md) pour inclure :
   - policy name
   - règles appliquées (id/version/severity/enforcement/status)

4. Proposer un fallback :
   - si compiled policy absente :
     - fail en mode compiled (blocage) OU
     - fallback industrial (si paramètre explicitement donné)
   -> ici : fail, et message clair (pas d'inférence)

5. Fournir preuves (exécution)
