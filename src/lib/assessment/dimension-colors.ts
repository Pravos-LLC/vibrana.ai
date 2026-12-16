import type { ArchetypeType } from '@/src/types/assessment';

// The same swatches resolve against the local theme, including light mockups on Midnight.
// Use on HTML and SVG elements, not when serializing colors for a PDF or scoring response.
export const DIMENSION_COLORS = [
  'var(--visual-plum)',
  'var(--blue-strong)',
  'var(--visual-rose)',
  'var(--copper)',
  'var(--visual-gold)',
  'var(--visual-ink)',
] as const;

export const ARCHETYPE_COLORS: Record<ArchetypeType, string> = {
  'Apex Integrator': 'var(--visual-plum)',
  'Visionary Architect': 'var(--blue-strong)',
  'Tactical Powerhouse': 'var(--visual-rose)',
  'Calculated Scout': 'var(--copper)',
};
