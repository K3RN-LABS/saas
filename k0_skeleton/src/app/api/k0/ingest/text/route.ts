import { NextResponse } from 'next/server';
import { createIngestion, cortex } from '@/app/api/_shared/k0Db';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      projectId: string;
      sessionId: string;
      text: string;
      userId?: string;
    };
    const { projectId, sessionId, text, userId } = body;
    if (!projectId || !sessionId || !text) {
      return NextResponse.json(
        { error: 'projectId, sessionId, text required' },
        { status: 400 }
      );
    }
    const uid = userId ?? null;

    const ingestion = await createIngestion(
      projectId,
      sessionId,
      'user_text',
      { text },
      uid
    );
    if (!ingestion) {
      return NextResponse.json({ error: 'Failed to create ingestion' }, { status: 500 });
    }

    await cortex.createNode(
      projectId,
      'user_input',
      { text, ingestionId: ingestion.id },
      'brut',
      uid
    );

    return NextResponse.json({ ingestionId: ingestion.id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
