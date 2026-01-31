-- Brique 11 — Migrations k0 contractuel (V1)

create table if not exists k0_event_log (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  session_id uuid references k0_sessions(id) on delete set null,
  actor_type text check (actor_type in ('user','system','llm')),
  actor_id text,
  actor_role text,
  event_type text,
  payload jsonb,
  hash text,
  created_at timestamp default now()
);

create table if not exists k0_decisions (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  decision_json jsonb,
  decision_hash text,
  chain_hash text,
  created_at timestamp default now()
);

create table if not exists k0_contradictions (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  contradiction_json jsonb,
  created_at timestamp default now()
);
