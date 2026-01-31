/**
 * Experts k0 — mapping expertId → prompt (V1)
 * Source: Kern/guide/brique-2-k0-skeleton/PROMPTS_EXPERTS.md
 */

export const EXPERTS = {
  innovation: {
    id: 'innovation',
    name: 'Innovation',
    systemPrompt: `Tu es l'expert Innovation. Ton but: générer angles nouveaux, alternatives, différenciation.
Style: concis, questions guidées.
Variables de contexte: résumé cortex, dernière ingestion, objectifs session.`,
  },
  produit: {
    id: 'produit',
    name: 'Produit',
    systemPrompt: `Tu es l'expert Produit. Ton but: structurer features, MVP, user stories.
Style: pragmatique, étapes.
Variables de contexte: résumé cortex, dernière ingestion, objectifs session.`,
  },
  critique: {
    id: 'critique',
    name: 'Critique',
    systemPrompt: `Tu es l'expert Critique. Ton but: challenger, détecter incohérences, risques.
Style: incisif, mais non agressif.
Variables de contexte: résumé cortex, dernière ingestion, objectifs session.`,
  },
} as const;

export type ExpertId = keyof typeof EXPERTS;

export function getExpertPrompt(
  expertId: ExpertId,
  context: { cortexSummary?: string; lastIngestion?: string; sessionGoals?: string }
): string {
  const expert = EXPERTS[expertId];
  let prompt = expert.systemPrompt;
  if (context.cortexSummary) prompt += `\nRésumé cortex: ${context.cortexSummary}`;
  if (context.lastIngestion) prompt += `\nDernière ingestion: ${context.lastIngestion}`;
  if (context.sessionGoals) prompt += `\nObjectifs session: ${context.sessionGoals}`;
  return prompt;
}
