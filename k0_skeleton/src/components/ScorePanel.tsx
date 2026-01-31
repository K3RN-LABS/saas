'use client';

import { useState } from 'react';

interface ScorePanelProps {
  projectId: string;
}

export function ScorePanel({ projectId }: ScorePanelProps) {
  const [score, setScore] = useState<number | null>(null);
  const [breakdown, setBreakdown] = useState<Record<string, number> | null>(null);
  const [softGatePassed, setSoftGatePassed] = useState(false);

  async function calculateScore() {
    const res = await fetch('/api/k0/score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId }),
    });
    const data = (await res.json()) as {
      score?: number;
      breakdown?: Record<string, number>;
      softGatePassed?: boolean;
    };
    if (data.score !== undefined) {
      setScore(data.score);
      setBreakdown(data.breakdown ?? null);
      setSoftGatePassed(data.softGatePassed ?? false);
    }
  }

  async function validate() {
    const res = await fetch('/api/k0/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, userId: crypto.randomUUID() }),
    });
    if (res.ok) alert('k0 validé');
    else alert((await res.json()).error ?? 'Erreur');
  }

  return (
    <div>
      <button type="button" onClick={calculateScore}>
        Calculer score
      </button>
      {score !== null && (
        <div style={{ marginTop: 8 }}>
          <div>Score: {score}/100</div>
          {breakdown && (
            <div style={{ fontSize: 11, color: '#666' }}>
              {Object.entries(breakdown).map(([k, v]) => (
                <div key={k}>{k}: {v}</div>
              ))}
            </div>
          )}
          <div style={{ marginTop: 8 }}>
            Soft gate: {softGatePassed ? 'OK' : 'Non atteint (40 min)'}
          </div>
          <button
            type="button"
            onClick={validate}
            disabled={!softGatePassed}
            style={{ marginTop: 8 }}
          >
            Valider k0
          </button>
        </div>
      )}
    </div>
  );
}
