# TASKS — Brique 12 (exécutable)

## 0. Git
- Branche : br/brick-12-k0-cockpit-ui

## 1. UI
- Implémenter la page k0 cockpit (3 colonnes) ou refactor l’existante :
  - Experts / Session / Cortex
- Appliquer design tokens (brique 3 v1.1)

## 2. Command Bar
- Ajouter CommandBar persistante sur k0
- Cmd/Ctrl+K focus

## 3. Cortex DnD
- Implémenter drag & drop entre couches
- Transition vers Validé :
  - modale décision
  - rationale obligatoire
  - call /api/k0/decision puis /api/k0/layer/transition
- Afficher auteur de validation

## 4. Timeline & présence
- Presence avatars sur header projet
- Activity timeline (events récents k0_event_log)
- Afficher auteur sur chaque message

## 5. Explicabilité
- “Pourquoi ?” sur score + recommandations/questions si présentes

## 6. Tests UI minimaux
- vérifier desktop layout
- vérifier mobile empilement
- vérifier DnD fonctionne (au moins visuellement + calls)

## 7. Proofs
- Respecter PROOFS.md
