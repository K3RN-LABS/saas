import { NextResponse } from 'next/server';
import { cortex, createScore } from '@/app/api/_shared/k0Db';

const SOFT_GATE = 40;

function computeScore(nodes: { type: string; layer: string }[]): {
  score: number;
  breakdown: Record<string, number>;
} {
  const completeness = Math.min(25, nodes.length * 2);
  const types = new Set(nodes.map((n) => n.type));
  const diversity = Math.min(25, types.size * 8);
  const contradictions = 0;
  const gaps = Math.max(0, 25 - completeness - diversity);
  const score = Math.min(100, completeness + diversity + contradictions + gaps);
  return {
    score,
    breakdown: {
      completeness,
      diversity,
      contradictions,
      gaps,
    },
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      projectId: string;
      sessionId?: string;
      userId?: string;
    };
    const { projectId, sessionId, userId } = body;
    if (!projectId) {
      return NextResponse.json({ error: 'projectId required' }, { status: 400 });
    }
    const uid = userId ?? null;

    const nodes = await cortex.listNodes(projectId);
    const { score, breakdown } = computeScore(nodes);

    const record = await createScore(
      projectId,
      sessionId ?? null,
      score,
      breakdown,
      uid
    );
    if (!record) {
      return NextResponse.json({ error: 'Failed to create score' }, { status: 500 });
    }

    return NextResponse.json({
      score,
      breakdown,
      softGatePassed: score >= SOFT_GATE,
    });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
