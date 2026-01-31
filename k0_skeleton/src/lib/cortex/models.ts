/**
 * Cortex Core — Modèles (Brique 1)
 */

export type CortexLayer = 'brut' | 'interprete' | 'valide';

export interface CortexNode {
  id: string;
  project_id: string;
  type: string;
  content: Record<string, unknown> | null;
  layer: CortexLayer;
  created_by: string | null;
  created_at: string;
}
