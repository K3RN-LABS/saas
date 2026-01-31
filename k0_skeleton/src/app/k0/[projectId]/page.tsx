'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { ExpertSelector } from '@/components/ExpertSelector';
import { ChatPanel } from '@/components/ChatPanel';
import { CortexPreview } from '@/components/CortexPreview';
import { ScorePanel } from '@/components/ScorePanel';

export default function K0Page() {
  const params = useParams();
  const projectId = params.projectId as string;
  const [expertId, setExpertId] = useState<'innovation' | 'produit' | 'critique'>('innovation');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: 16, padding: 16, minHeight: '100vh' }}>
      <aside style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16 }}>
        <h2>Experts</h2>
        <ExpertSelector selected={expertId} onSelect={setExpertId} />
      </aside>
      <main style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column' }}>
        <h2>Session</h2>
        <ChatPanel projectId={projectId} expertId={expertId} />
      </main>
      <aside style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16 }}>
        <h2>Cortex</h2>
        <CortexPreview projectId={projectId} />
        <hr style={{ margin: '16px 0' }} />
        <ScorePanel projectId={projectId} />
      </aside>
    </div>
  );
}
