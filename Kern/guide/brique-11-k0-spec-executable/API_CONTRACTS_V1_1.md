# API Contracts — k0 (V1.1)

Tous les endpoints doivent écrire un event log.

## POST /api/k0/session/start
Input: { projectId }
Output: { sessionId }
Events:
- ingest (payload: session_start)

## POST /api/k0/ingest/text
Input: { projectId, sessionId, text }
Events:
- ingest (source=user_text)
- cortex_upsert (layer=brut)
DB writes:
- k0_ingestions
- cortex_nodes/history

## POST /api/k0/ingest/file
Input: multipart (file + projectId + sessionId)
Constraint: types txt/md/json uniquement (V1)
Events:
- ingest (source=file, payload includes filename + extracted_text)
- cortex_upsert (layer=brut)

## POST /api/k0/expert/chat
Input: { projectId, sessionId, expertId, message }
Events:
- ingest (source=user_text or chat_message)
- llm_response (raw)
- cortex_upsert (layer=brut OR interprete) [doit être explicitement défini par le code, pas implicite]
- contradiction_detected (si détectée, sinon absent)

## POST /api/k0/score
Input: { projectId, sessionId }
Output: { score, breakdown }
Events:
- score_update

## POST /api/k0/decision
Input: decision_object (conforme schema)
Output: { decisionId }
Events:
- decision_created

## POST /api/k0/layer/transition
Input: { projectId, nodeId, fromLayer, toLayer, rationale }
Constraint: toLayer=valide => décision explicite préalable ou incluse
Events:
- layer_transition
- decision_created (si transition vers valide)
