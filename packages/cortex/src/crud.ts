/**
 * Cortex Core — CRUD + historisation (Brique 1)
 * Invariants: zéro suppression, toute modification crée une trace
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

  updateNodeLayer(
    nodeId: string,
    toLayer: CortexLayer,
    authorId: string | null
  ): Promise<CortexNode | null>;

  getNode(nodeId: string): Promise<CortexNode | null>;

  listNodes(projectId: string): Promise<CortexNode[]>;

  appendHistory(
    nodeId: string,
    action: string,
    fromLayer: string | null,
    toLayer: string | null,
    authorId: string | null
  ): Promise<void>;
}

export function createCortexClient(supabase: SupabaseClient): CortexClient {
  return {
    async createNode(projectId, type, content, layer, createdBy) {
      const id = crypto.randomUUID();
      const { data, error } = await supabase
        .from('cortex_nodes')
        .insert({
          id,
          project_id: projectId,
          type,
          content,
          layer,
          created_by: createdBy,
        })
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

    async updateNodeLayer(nodeId, toLayer, authorId) {
      const { data: node } = await supabase
        .from('cortex_nodes')
        .select('layer')
        .eq('id', nodeId)
        .single();

      if (!node) return null;

      const { data, error } = await supabase
        .from('cortex_nodes')
        .update({ layer: toLayer })
        .eq('id', nodeId)
        .select()
        .single();

      if (error) return null;

      await supabase.from('cortex_history').insert({
        id: crypto.randomUUID(),
        node_id: nodeId,
        action: 'layer_change',
        from_layer: node.layer,
        to_layer: toLayer,
        author_id: authorId,
      });

      return data as CortexNode;
    },

    async getNode(nodeId) {
      const { data, error } = await supabase
        .from('cortex_nodes')
        .select()
        .eq('id', nodeId)
        .single();
      return error ? null : (data as CortexNode);
    },

    async listNodes(projectId) {
      const { data, error } = await supabase
        .from('cortex_nodes')
        .select()
        .eq('project_id', projectId)
        .order('created_at', { ascending: false });
      return error ? [] : (data as CortexNode[]);
    },

    async appendHistory(nodeId, action, fromLayer, toLayer, authorId) {
      await supabase.from('cortex_history').insert({
        id: crypto.randomUUID(),
        node_id: nodeId,
        action,
        from_layer: fromLayer,
        to_layer: toLayer,
        author_id: authorId,
      });
    },
  };
}
