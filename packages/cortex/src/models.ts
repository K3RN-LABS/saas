/**
 * Cortex Core — Modèles TypeScript (Brique 1)
 * Entités: User, Project, CortexNode, CortexHistory
 */

export type CortexLayer = 'brut' | 'interprete' | 'valide';

export interface User {
  id: string;
  email: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  owner_id: string | null;
  name: string | null;
  description: string | null;
  created_at: string;
}

export interface CortexNode {
  id: string;
  project_id: string;
  type: string;
  content: Record<string, unknown> | null;
  layer: CortexLayer;
  created_by: string | null;
  created_at: string;
}

export interface CortexHistory {
  id: string;
  node_id: string;
  action: string;
  from_layer: string | null;
  to_layer: string | null;
  author_id: string | null;
  timestamp: string;
}
