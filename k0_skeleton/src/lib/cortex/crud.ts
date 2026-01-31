/**
 * Cortex Core — CRUD + historisation (Brique 1)
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CortexLayer, CortexNode } from './models';

export interface CortexClient {
  createNode(
    projectId: string,
    type: string,
    content: Record<string, unknown>,
    layer: CortexLayer,
    createdBy: string | null
  ): Promise<CortexNode | null>;
  listNodes(projectId: string): Promise<CortexNode[]>;
}

export function createCortexClient(supabase: SupabaseClient): CortexClient {
  return {
    async createNode(projectId, type, content, layer, createdBy) {
      const id = crypto.randomUUID();
      const { data, error } = await supabase
        .from('cortex_nodes')
        .insert({ id, project_id: projectId, type, content, layer, created_by: createdBy })
        .select()
        .single();
      if (error) return null;
      await supabase.from('cortex_history').insert({
        id: crypto.randomUUID(),
        node_id: id,
        action: 'create',
        from_layer: null,
        to_layer: layer,
        author_id: createdBy,
      });
      return data as CortexNode;
    },
    async listNodes(projectId) {
      const { data, error } = await supabase
        .from('cortex_nodes')
        .select()
        .eq('project_id', projectId)
        .order('created_at', { ascending: false });
      return error ? [] : (data as CortexNode[]);
    },
  };
}
