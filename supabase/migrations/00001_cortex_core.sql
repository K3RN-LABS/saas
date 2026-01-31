-- Brique 1 — Cortex Core
-- SCHEMA SUPABASE — Cortex Core
-- Source: Kern/guide/brique-1-cortex-core/SCHEMA.sql

create table if not exists users (
  id uuid primary key,
  email text,
  created_at timestamp default now()
);

create table if not exists projects (
  id uuid primary key,
  owner_id uuid references users(id),
  name text,
  description text,
  created_at timestamp default now()
);

create table if not exists cortex_nodes (
  id uuid primary key,
  project_id uuid references projects(id),
  type text,
  content jsonb,
  layer text check (layer in ('brut','interprete','valide')),
  created_by uuid references users(id),
  created_at timestamp default now()
);

create table if not exists cortex_history (
  id uuid primary key,
  node_id uuid references cortex_nodes(id),
  action text,
  from_layer text,
  to_layer text,
  author_id uuid references users(id),
  timestamp timestamp default now()
);
