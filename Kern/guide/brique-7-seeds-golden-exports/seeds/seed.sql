-- Seeds déterministes (V1)
-- NOTE: adapter aux schémas existants (brique 1 + brique 2)

-- Users
insert into users (id, email, created_at)
values ('00000000-0000-0000-0000-000000000001', 'seed@k3rn.local', '2026-01-01T00:00:00Z')
on conflict do nothing;

-- Project
insert into projects (id, owner_id, name, description, created_at)
values ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000001', 'Seed Project', 'Deterministic fixture', '2026-01-01T00:00:00Z')
on conflict do nothing;

-- Members (requires project_members from brique 2)
insert into project_members (id, project_id, user_id, role, created_at)
values
  ('00000000-0000-0000-0000-000000000301','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000001','owner','2026-01-01T00:00:00Z')
on conflict do nothing;

-- Cortex nodes (3 layers)
insert into cortex_nodes (id, project_id, type, content, layer, created_by, created_at)
values
  ('00000000-0000-0000-0000-000000000401','00000000-0000-0000-0000-000000000101','problem','{"text":"Pain point"}','brut','00000000-0000-0000-0000-000000000001','2026-01-01T00:01:00Z'),
  ('00000000-0000-0000-0000-000000000402','00000000-0000-0000-0000-000000000101','solution','{"text":"Idea"}','interprete','00000000-0000-0000-0000-000000000001','2026-01-01T00:02:00Z'),
  ('00000000-0000-0000-0000-000000000403','00000000-0000-0000-0000-000000000101','target','{"text":"Users"}','valide','00000000-0000-0000-0000-000000000001','2026-01-01T00:03:00Z')
on conflict do nothing;

-- History
insert into cortex_history (id, node_id, action, from_layer, to_layer, author_id, timestamp)
values
  ('00000000-0000-0000-0000-000000000501','00000000-0000-0000-0000-000000000401','create',null,'brut','00000000-0000-0000-0000-000000000001','2026-01-01T00:01:00Z'),
  ('00000000-0000-0000-0000-000000000502','00000000-0000-0000-0000-000000000403','validate','interprete','valide','00000000-0000-0000-0000-000000000001','2026-01-01T00:03:00Z')
on conflict do nothing;

-- k0 session
insert into k0_sessions (id, project_id, started_by, created_at)
values ('00000000-0000-0000-0000-000000000201','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000001','2026-01-01T00:00:00Z')
on conflict do nothing;

-- ingestions
insert into k0_ingestions (id, project_id, session_id, source, payload, created_by, created_at)
values
  ('00000000-0000-0000-0000-000000000601','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000201','user_text','{"text":"hello"}','00000000-0000-0000-0000-000000000001','2026-01-01T00:05:00Z'),
  ('00000000-0000-0000-0000-000000000602','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000201','llm_raw','{"text":"response"}','00000000-0000-0000-0000-000000000001','2026-01-01T00:06:00Z')
on conflict do nothing;

-- score
insert into k0_scores (id, project_id, session_id, score, breakdown, created_by, created_at)
values ('00000000-0000-0000-0000-000000000701','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000201',50,'{"completeness":15,"diversity":10,"contradictions":10,"gaps":15}','00000000-0000-0000-0000-000000000001','2026-01-01T00:10:00Z')
on conflict do nothing;

-- validation
insert into k0_validations (id, project_id, validated_by, score_at_validation, soft_gate_passed, created_at)
values ('00000000-0000-0000-0000-000000000801','00000000-0000-0000-0000-000000000101','00000000-0000-0000-0000-000000000001',50,true,'2026-01-01T00:20:00Z')
on conflict do nothing;
