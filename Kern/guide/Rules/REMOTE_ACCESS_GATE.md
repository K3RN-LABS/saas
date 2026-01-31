# RULE — REMOTE ACCESS GATE (V1.4)
# PRIORITÉ BLOQUANTE — RÈGLE GLOBALE

## INTENTION
Garantir que toute exécution autonome dispose d’un accès Git distant fonctionnel.
Éviter toute exécution locale non synchronisable, source de dette et de perte de traçabilité.

---

## RÈGLE BLOQUANTE

Aucune exécution autonome n’est autorisée si l’accès remote Git (push) n’est pas fonctionnel.

Cette règle est prioritaire sur toute autre instruction.

---

## CONDITIONS DE DÉTECTION (AUTOMATIQUES)

La règle est considérée comme NON SATISFAITE si au moins une des conditions suivantes est vraie :
- Aucun remote Git configuré.
- Remote configuré mais invalide.
- Droits insuffisants pour push.
- Authentification manquante ou expirée.

---

## POINTS DE CONTRÔLE

La vérification DOIT être effectuée :
- en phase de preflight,
- en phase de verify,
- avant toute PR ou push.

Scripts attendus :
- Kern/preflight/check_remote_access.sh
- Kern/verify/verify_remote_access.sh

---

## COMPORTEMENT EN CAS D’ÉCHEC

Si la règle n’est pas satisfaite :
- Arrêt immédiat de l’exécution autonome.
- Passage obligatoire en MODE ASSISTED.
- Production :
  - d’un diagnostic clair,
  - des commandes exactes à exécuter par l’humain,
  - d’un patch si applicable.

Aucune PR ne peut être poussée tant que la règle n’est pas satisfaite.

---

## INTERDICTIONS

- Aucun contournement.
- Aucune désactivation temporaire.
- Aucun fallback silencieux.

Toute tentative de violation entraîne l’échec immédiat de la brique courante.

---

## STATUT

- Version : V1.4
- Type : RèGLE GLOBALE BLOQUANTE
- Chargée dynamiquement par PROMPT_MASTER_ORCHESTRATOR.md
