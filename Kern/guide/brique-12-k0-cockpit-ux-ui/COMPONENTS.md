# Components — k0 Cockpit (V1.1)

## Layout
- K0CockpitShell
- K0ColumnExperts
- K0ColumnSession
- K0ColumnCortex

## Session
- ChatMessage (user/llm/system)
- MessageMeta (author, time, source)
- AttachmentChip (si ingestion file)
- RawToggle (voir brut LLM)

## Cortex
- CortexTabs (Brut/Interprété/Validé/Contradictions)
- CortexNodeCard (surface-first, large)
- LayerBadge (brut/interprété/validé)
- DragHandle + DropZone
- DecisionModal (rationale obligatoire, preview impact)
- ContradictionCard (open/resolved)

## Controls
- CommandBar (persistante)
- WhyPopover (explications)
- PresenceAvatars
- ActivityTimeline (light)
