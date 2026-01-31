# API contracts — k0 (V1)

Les routes ci-dessous sont proposées en Next.js App Router (route handlers).
L’implémentation doit respecter les invariants (historisation, couches, etc.).

## POST /api/k0/session/start
Crée une session k0.
Réponse: { sessionId }

## POST /api/k0/ingest/text
Body: { projectId, sessionId, text }
Effets:
- insert k0_ingestions (source=user_text)
- création/MAJ cortex_nodes en couche `brut`
- écriture cortex_history

## POST /api/k0/ingest/file
Body: multipart (file + projectId + sessionId)
Effets:
- extraction texte (si txt/md/json)
- insert k0_ingestions (source=file)
- création/MAJ cortex_nodes en couche `brut`
- écriture cortex_history

## POST /api/k0/expert/chat
Body: { projectId, sessionId, expertId, message }
Effets:
- appel LLM (provider unique)
- persist réponse brute dans k0_ingestions (source=llm_raw)
- création/MAJ cortex_nodes en couche `brut` ou `interprete` (selon stratégie explicitée dans code)
- écriture cortex_history

## POST /api/k0/score
Body: { projectId, sessionId }
Effets:
- calcul score 0–100 (indicatif)
- insert k0_scores
Réponse: { score, breakdown }

## POST /api/k0/validate
Body: { projectId, sessionId }
Précondition:
- soft gate atteint (défini dans SCORING.md)
Effets:
- insert k0_validations
Réponse: { ok: true }
