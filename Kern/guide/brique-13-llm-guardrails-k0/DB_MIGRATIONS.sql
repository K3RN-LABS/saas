-- Brique 13 — LLM guardrails tables (V1)

create table if not exists k0_llm_audit (
  id uuid primary key,
  project_id uuid references projects(id) on delete cascade,
  session_id uuid references k0_sessions(id) on delete set null,
  expert_id text,
  prompt_id text,
  prompt_version text,
  prompt_hash text,
  input_redacted text,
  output_raw text,
  tokens_input int,
  tokens_output int,
  latency_ms int,
  created_at timestamp default now()
);
