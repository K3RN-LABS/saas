import { NextResponse } from 'next/server';
import { createIngestion, cortex } from '@/app/api/_shared/k0Db';
import { getExpertPrompt, type ExpertId } from '@/app/api/_shared/experts';
import { callLLM } from '@/app/api/_shared/provider';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      projectId: string;
      sessionId: string;
      expertId: ExpertId;
      message: string;
      userId?: string;
    };
    const { projectId, sessionId, expertId, message, userId } = body;
    if (!projectId || !sessionId || !expertId || !message) {
      return NextResponse.json(
        { error: 'projectId, sessionId, expertId, message required' },
        { status: 400 }
      );
    }
    const uid = userId ?? null;

    const systemPrompt = getExpertPrompt(expertId, { lastIngestion: message });
    const llm = await callLLM(systemPrompt, message, expertId);

    const ingestion = await createIngestion(
      projectId,
      sessionId,
      'llm_raw',
      { message, response: llm.content, expertId },
      uid
    );
    if (!ingestion) {
      return NextResponse.json({ error: 'Failed to create ingestion' }, { status: 500 });
    }

    await cortex.createNode(
      projectId,
      'llm_response',
      { expertId, content: llm.content, ingestionId: ingestion.id },
      'brut',
      uid
    );

    return NextResponse.json({ response: llm.content, ingestionId: ingestion.id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
