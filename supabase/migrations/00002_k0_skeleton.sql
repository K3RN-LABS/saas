-- Brique 2 — Migrations additionnelles (à appliquer dans Supabase)
-- Source: Kern/guide/brique-2-k0-skeleton/DB_MIGRATIONS.sql

create table if not exists project_members (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  role text check (role in ('owner','collaborator','viewer')),
  created_at timestamp default now(),
  unique(project_id, user_id)
);

create table if not exists k0_sessions (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  started_by uuid references users(id),
  created_at timestamp default now(),
  closed_at timestamp
);

create table if not exists k0_ingestions (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  session_id uuid references k0_sessions(id) on delete set null,
  source text check (source in ('user_text','file','llm_raw')),
  payload jsonb,
  created_by uuid references users(id),
  created_at timestamp default now()
);

create table if not exists k0_scores (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  session_id uuid references k0_sessions(id) on delete set null,
  score int check (score >= 0 and score <= 100),
  breakdown jsonb,
  created_by uuid references users(id),
  created_at timestamp default now()
);

create table if not exists k0_validations (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  validated_by uuid references users(id),
  score_at_validation int check (score_at_validation >= 0 and score_at_validation <= 100),
  soft_gate_passed boolean,
  created_at timestamp default now()
);
