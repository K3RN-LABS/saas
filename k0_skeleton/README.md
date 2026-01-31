# k0 Skeleton — Brique 2

Next.js App Router + Supabase + k0 API.

## Setup

1. Copier `.env.example` vers `.env.local`
2. Renseigner `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. (Optionnel) `OPENAI_API_KEY` pour expert/chat
4. Appliquer les migrations Supabase (voir `../supabase/README.md`)

```bash
npm install
npm run dev
```

## Smoke tests (curl)

```bash
# Session
curl -X POST http://localhost:3000/api/k0/session/start \
  -H "Content-Type: application/json" \
  -d '{"projectId":"demo-project"}'

# Ingest text
curl -X POST http://localhost:3000/api/k0/ingest/text \
  -H "Content-Type: application/json" \
  -d '{"projectId":"demo-project","sessionId":"<sessionId>","text":"Mon idée"}'

# Expert chat
curl -X POST http://localhost:3000/api/k0/expert/chat \
  -H "Content-Type: application/json" \
  -d '{"projectId":"demo-project","sessionId":"<sessionId>","expertId":"innovation","message":"Quels angles explorer ?"}'

# Score
curl -X POST http://localhost:3000/api/k0/score \
  -H "Content-Type: application/json" \
  -d '{"projectId":"demo-project"}'
```

## Build

```bash
npm run build
```
