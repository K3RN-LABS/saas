# Brique 8 — Rule Compiler (Rules/*.md → Policies JSON enforceables) (V1)

## Intention
Transformer les règles globales rédigées en Markdown (Kern/guide/Rules/*.md) en policies JSON
utilisables par le Policy Engine (Brique 5).

Objectifs :
- extraction déterministe (pas d'inférence)
- mapping explicite severity/enforcement
- production d'un artefact policies_compiled/
- traçabilité : source_rule_file → compiled_rules

Aucun contenu de règle n'est inventé.
