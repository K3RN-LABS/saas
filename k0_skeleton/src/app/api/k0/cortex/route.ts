import { NextResponse } from 'next/server';
import { cortex } from '@/app/api/_shared/k0Db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId required' }, { status: 400 });
  }
  const nodes = await cortex.listNodes(projectId);
  return NextResponse.json({ nodes });
}
