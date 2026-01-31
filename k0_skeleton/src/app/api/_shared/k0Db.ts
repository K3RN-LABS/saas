/**
 * k0 DB — accès Supabase pour sessions, ingestions, scores, validations
 */
import { supabase } from './supabaseClient';
import { createCortexClient } from '@/lib/cortex';

export const cortex = createCortexClient(supabase);

export async function createSession(projectId: string, userId: string) {
  const id = crypto.randomUUID();
  const { data, error } = await supabase
    .from('k0_sessions')
    .insert({ id, project_id: projectId, started_by: userId })
    .select()
    .single();
  return error ? null : data;
}

export async function createIngestion(
  projectId: string,
  sessionId: string | null,
  source: 'user_text' | 'file' | 'llm_raw',
  payload: Record<string, unknown>,
  userId: string | null
) {
  const id = crypto.randomUUID();
  const { data, error } = await supabase
    .from('k0_ingestions')
    .insert({
      id,
      project_id: projectId,
      session_id: sessionId,
      source,
      payload,
      created_by: userId,
    })
    .select()
    .single();
  return error ? null : data;
}

export async function createScore(
  projectId: string,
  sessionId: string | null,
  score: number,
  breakdown: Record<string, unknown>,
  userId: string | null
) {
  const id = crypto.randomUUID();
  const { data, error } = await supabase
    .from('k0_scores')
    .insert({
      id,
      project_id: projectId,
      session_id: sessionId,
      score,
      breakdown,
      created_by: userId,
    })
    .select()
    .single();
  return error ? null : data;
}

export async function createValidation(
  projectId: string,
  userId: string,
  scoreAtValidation: number,
  softGatePassed: boolean
) {
  const id = crypto.randomUUID();
  const { data, error } = await supabase
    .from('k0_validations')
    .insert({
      id,
      project_id: projectId,
      validated_by: userId,
      score_at_validation: scoreAtValidation,
      soft_gate_passed: softGatePassed,
    })
    .select()
    .single();
  return error ? null : data;
}
