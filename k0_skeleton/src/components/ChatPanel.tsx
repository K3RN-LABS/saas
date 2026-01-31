'use client';

import { useState } from 'react';

type ExpertId = 'innovation' | 'produit' | 'critique';

interface ChatPanelProps {
  projectId: string;
  expertId: ExpertId;
}

export function ChatPanel({ projectId, expertId }: ChatPanelProps) {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);

  async function startSession() {
    const res = await fetch('/api/k0/session/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId }),
    });
    const data = (await res.json()) as { sessionId?: string };
    if (data.sessionId) setSessionId(data.sessionId);
  }

  async function sendText() {
    if (!sessionId || !text.trim()) return;
    const res = await fetch('/api/k0/ingest/text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, sessionId, text }),
    });
    if (res.ok) {
      setMessages((m) => [...m, { role: 'user', content: text }]);
      setText('');
    }
  }

  async function askExpert() {
    if (!sessionId || !text.trim()) return;
    const res = await fetch('/api/k0/expert/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, sessionId, expertId, message: text }),
    });
    const data = (await res.json()) as { response?: string };
    if (data.response) {
      const response = data.response;
      setMessages((m) => [
        ...m,
        { role: 'user', content: text },
        { role: 'assistant', content: response },
      ]);
      setText('');
    }
  }

  return (
    <div>
      {!sessionId && (
        <button type="button" onClick={startSession}>
          Démarrer session
        </button>
      )}
      {sessionId && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: 16, minHeight: 200 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <strong>{m.role}:</strong> {m.content}
              </div>
            ))}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Entrée texte..."
            rows={3}
            style={{ width: '100%', marginBottom: 8 }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" onClick={sendText}>
              Envoyer
            </button>
            <button type="button" onClick={askExpert}>
              Demander à l&apos;expert
            </button>
          </div>
        </>
      )}
    </div>
  );
}
