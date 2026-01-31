'use client';

import { useEffect, useState } from 'react';

interface CortexPreviewProps {
  projectId: string;
}

interface Node {
  id: string;
  type: string;
  layer: string;
  content: Record<string, unknown>;
}

export function CortexPreview({ projectId }: CortexPreviewProps) {
  const [nodes, setNodes] = useState<Node[]>([]);

  useEffect(() => {
    async function fetchNodes() {
      const res = await fetch(
        `/api/k0/cortex?projectId=${encodeURIComponent(projectId)}`
      );
      const data = (await res.json()) as { nodes?: Node[] };
      setNodes(data.nodes ?? []);
    }
    fetchNodes();
    const id = setInterval(fetchNodes, 3000);
    return () => clearInterval(id);
  }, [projectId]);

  return (
    <ul style={{ listStyle: 'none', padding: 0, fontSize: 12 }}>
      {nodes.map((n) => (
        <li key={n.id} style={{ marginBottom: 4 }}>
          <span style={{ color: '#666' }}>[{n.layer}]</span> {n.type}:{' '}
          {JSON.stringify(n.content).slice(0, 40)}...
        </li>
      ))}
      {nodes.length === 0 && <li>—</li>}
    </ul>
  );
}
