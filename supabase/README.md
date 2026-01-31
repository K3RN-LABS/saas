# Supabase — Cortex Core (Brique 1)

## Appliquer le schéma

### Option A — Supabase Cloud (Dashboard)

1. Créer un projet sur [supabase.com](https://supabase.com)
2. SQL Editor → New query
3. Copier-coller le contenu de `migrations/00001_cortex_core.sql`
4. Run

### Option B — Supabase CLI (local)

```bash
supabase init   # si pas déjà fait
supabase start  # démarre PostgreSQL local
supabase db push
```

### Option C — Supabase CLI (lien cloud)

```bash
supabase link --project-ref <votre-project-ref>
supabase db push
```

## Vérification (PROOFS Brique 1)

Après application du schéma :

1. **Tables visibles** : Supabase Dashboard → Table Editor
2. **Exemple projet** : `INSERT INTO projects (id, owner_id, name) VALUES (gen_random_uuid(), '<user_id>', 'Test');`
3. **Exemple noeud** : utiliser `@k3rn/cortex` → `createNode()`
4. **Historique** : `SELECT * FROM cortex_history;`
