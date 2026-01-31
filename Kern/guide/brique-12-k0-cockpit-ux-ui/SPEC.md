# SPEC — k0 Cockpit UX/UI (V1.1)

## Layout (desktop prioritaire)
- Colonne gauche (Experts)
  - liste experts actifs
  - switch expert
  - “rôle fixe” affiché + badge
- Colonne centre (Session)
  - chat session
  - messages user/llm + metadata (auteur, timestamp, source)
  - composants dynamiques (cards/checkbox/slider) si disponibles
- Colonne droite (Cortex)
  - onglets: Brut | Interprété | Validé | Contradictions
  - liste nœuds par couche
  - drag & drop : déplacer un nœud entre couches
  - passage vers Validé = nécessite décision explicite (brique 11) :
    - UI déclenche une modale “Créer décision” (rationale obligatoire)

## IA Command Bar (persistante)
- visible sur k0
- actions :
  - poser question
  - invoquer expert
  - créer action (score, export, décision)
- raccourcis clavier :
  - Cmd/Ctrl + K : focus command bar

## Explicabilité (“Pourquoi ?”)
- Score : bouton “Pourquoi ?” → breakdown + explication courte
- Recommandations : “Pourquoi ?” → source(s) (event refs si possible)
- Questions experts : “Pourquoi cette question ?”

## Multi-user présence (V1)
- header projet : avatars des membres actifs
- chaque message + event affiche l’auteur
- timeline d’activité : actions récentes, non bruyante

## Responsiveness
- Mobile : colonnes empilées (Session en premier), sidebar collapsée
