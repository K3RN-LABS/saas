import { NextResponse } from 'next/server';
import { cortex, createScore, createValidation } from '@/app/api/_shared/k0Db';

const SOFT_GATE = 40;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      projectId: string;
      sessionId?: string;
      userId: string;
    };
    const { projectId, sessionId, userId } = body;
    if (!projectId || !userId) {
      return NextResponse.json(
        { error: 'projectId, userId required' },
        { status: 400 }
      );
    }

    const nodes = await cortex.listNodes(projectId);
    const completeness = Math.min(25, nodes.length * 2);
    const types = new Set(nodes.map((n) => n.type));
    const diversity = Math.min(25, types.size * 8);
    const score = Math.min(100, completeness + diversity);

    if (score < SOFT_GATE) {
      return NextResponse.json(
        { error: 'Soft gate non atteint (40/100 minimum)', score },
        { status: 400 }
      );
    }

    await createScore(
      projectId,
      sessionId ?? null,
      score,
      { completeness, diversity },
      userId
    );

    const validation = await createValidation(
      projectId,
      userId,
      score,
      true
    );
    if (!validation) {
      return NextResponse.json({ error: 'Failed to create validation' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
