import { NextResponse } from 'next/server';
import { createSession } from '@/app/api/_shared/k0Db';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { projectId: string; userId?: string };
    const { projectId, userId } = body;
    if (!projectId) {
      return NextResponse.json({ error: 'projectId required' }, { status: 400 });
    }
    const uid = userId ?? crypto.randomUUID(); // V1: mock user si non auth
    const session = await createSession(projectId, uid);
    if (!session) {
      return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }
    return NextResponse.json({ sessionId: session.id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
