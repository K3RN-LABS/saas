'use client';

const EXPERTS = [
  { id: 'innovation', name: 'Innovation' },
  { id: 'produit', name: 'Produit' },
  { id: 'critique', name: 'Critique' },
] as const;

type ExpertId = (typeof EXPERTS)[number]['id'];

interface ExpertSelectorProps {
  selected: ExpertId;
  onSelect: (id: ExpertId) => void;
}

export function ExpertSelector({ selected, onSelect }: ExpertSelectorProps) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {EXPERTS.map((e) => (
        <li key={e.id} style={{ marginBottom: 8 }}>
          <button
            type="button"
            onClick={() => onSelect(e.id)}
            style={{
              width: '100%',
              padding: 8,
              textAlign: 'left',
              background: selected === e.id ? '#e0e0e0' : 'transparent',
              border: '1px solid #ccc',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            {e.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
