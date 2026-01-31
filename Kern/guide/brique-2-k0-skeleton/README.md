# Brique 2 — k0 Skeleton (V1)

## Intention
Cette brique rend **k0** utilisable en V1 sous forme de squelette fonctionnel :
- ingestion (texte + fichiers simples),
- experts LLM (1 provider, profils spécialisés, prompts cadrés),
- génération / enrichissement du cortex (couches),
- scoring de maturité (0–100, indicatif),
- validation utilisateur de fin de k0 (soft gate + action explicite),
- base UI 3 colonnes (sans polish final).

Cette brique s’appuie sur :
- Brique 0 (preflight),
- Brique 1 (Supabase + Cortex Core).

## Hors périmètre
- UI/UX finale (branding, animations, perfection graphique)
- Multi-provider LLM
- Labs k1+
- Orchestration “Zip Master final” (sera une brique dédiée)

## Dépendances
- Next.js (App Router) + TypeScript
- Supabase (DB + Auth)
- 1 provider LLM (clé API via secrets)
