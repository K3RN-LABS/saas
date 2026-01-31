# @k3rn/cortex — Brique 1

Noyau logique et persistant du cortex k3rn.

## Usage

```ts
import { createClient } from '@supabase/supabase-js';
import { createCortexClient } from '@k3rn/cortex';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const cortex = createCortexClient(supabase);

const node = await cortex.createNode(
  projectId,
  'fact',
  { text: '...' },
  'brut',
  userId
);
```

## Invariants

- Zéro suppression de données
- Toute modification crée une trace dans cortex_history
- L'historique est immuable
