/** Stable colors for exports that cannot resolve CSS, such as generated SVGs. */
export const visualColors = {
  plum: '#674282',
  rose: '#963f54',
  gold: '#96521d',
  ink: '#191529',
} as const

/** Midtones for translucent decorative strokes on either ground. */
export const visualStrokes = {
  plum: [139, 99, 180],
  rose: [197, 99, 114],
  gold: [218, 150, 80],
} as const

/** The public design tokens mirror app/globals.css. Prefer runtime variables in components. */
/** Accent spectrum + WCAG-deepened text variants (Paper). */
export const prismColors = {
  violet: '#6741a2',
  violetTint: '#8862bc',
  blue: '#4267ba',
  cyan: '#b46536',
  emerald: '#4ade80',
  red: '#ef4444',
  amber: '#f59e0b',
  yellow: '#fcd34d',
  // Deepened accent-as-text colors (WCAG AA on white).
  violetStrong: '#6741a2',
  blueStrong: '#264f92',
  cyanStrong: visualColors.gold,
  emeraldStrong: '#16a34a',
  amberStrong: '#b45309',
  redStrong: '#dc2626',
} as const;

/** Semantic surfaces / text / borders — the LIGHT (vibrana) values. */
export const prismSemantic = {
  surfaceBase: '#fcf8f1',
  surfaceRaised: '#fffdf9',
  surfaceOverlay: '#f2ebe2',
  surfaceCard: '#39295108',
  surfaceCardHover: '#39295111',
  surfaceFrost: '#fffdf9d9',
  surfaceNav: '#fcf8f1f5',
  surfaceInset: '#fffdf9f5',
  borderSubtle: '#19152923',
  borderDefault: '#19152938',
  borderStrong: '#19152965',
  textPrimary: '#191529',
  textSecondary: '#565061',
  textTertiary: '#686174',
} as const;

export const prismMidnight = {
  surfaceBase: '#100e1b',
  surfaceRaised: '#1b1729',
  surfaceOverlay: '#262036',
  surfaceCard: '#fff8ed09',
  surfaceCardHover: '#fff8ed12',
  surfaceFrost: '#1b1729d9',
  surfaceNav: '#100e1bf5',
  surfaceInset: '#1b1729f5',
  borderSubtle: '#fff8ed26',
  borderDefault: '#fff8ed40',
  borderStrong: '#fff8ed70',
  textPrimary: '#fff8ed',
  textSecondary: '#c1bbd1',
  textTertiary: '#ada4bf',
} as const;

/** Named gradients + the masked rainbow accent (light-tuned). */
export const prismGradients = {
  prism: 'linear-gradient(112deg, #4361bb, #8454ca 35%, #cd506c 70%, #ecaa57)',
  warm: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 50%, #fcd34d 100%)',
  regenerative: 'linear-gradient(135deg, #8b63b4, #c56372, #da9650)',
  prismText: 'linear-gradient(105deg, #34519a, #6741a2 48%, #943d51)',
  warmText: 'linear-gradient(135deg, #dc2626 0%, #d97706 50%, #b45309 100%)',
  regenerativeText: 'linear-gradient(135deg, #674282, #963f54, #96521d)',
  rainbow: 'linear-gradient(112deg, #4361bb, #8454ca 35%, #cd506c 70%, #ecaa57)',
} as const;

/** Typography — shared across themes (fluid clamp). */
export const prismType = {
  fontFamily: {
    accent: "Georgia, Times New Roman, serif",
    display: "'Hanken Grotesk', -apple-system, sans-serif",
    body: "'Hanken Grotesk', -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  scale: {
    xs: 'clamp(0.7rem, 0.65rem + 0.25vw, 0.8rem)',
    sm: 'clamp(0.85rem, 0.8rem + 0.25vw, 0.95rem)',
    base: 'clamp(1rem, 0.95rem + 0.25vw, 1.15rem)',
    lg: 'clamp(1.15rem, 1.05rem + 0.5vw, 1.35rem)',
    xl: 'clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem)',
    '2xl': 'clamp(1.75rem, 1.45rem + 1.4vw, 2.5rem)',
    '3xl': 'clamp(2rem, 1.7rem + 1.6vw, 3rem)',
    '4xl': 'clamp(2.5rem, 2.1rem + 1.8vw, 3.75rem)',
  },
  leading: { tight: 1.1, snug: 1.3, normal: 1.5, relaxed: 1.55 },
  tracking: {
    tight: '-0.04em',
    normal: '0',
    wide: '0.05em',
    wider: '0.1em',
    widest: '0.15em',
  },
  weights: [300, 400, 500, 600, 700],
} as const;

/** Shapes — invariant. */
export const prismRadius = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px',
} as const;

/** Layout & spacing — invariant. */
export const prismSpacing = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
} as const;

export const prismContainers = { prose: '56rem', wide: '72rem', full: '80rem' } as const;
export const prismBreakpoints = { mobile: '480px', tablet: '768px', desktop: '1024px' } as const;
export const prismSectionPadding = { block: '6rem', blockLarge: '8rem', inline: '1.5rem' } as const;

/** The full token set, grouped — serialized to Pencil JSON by the export script. */
export const prismTokens = {
  colors: prismColors,
  semantic: prismSemantic,
  gradients: prismGradients,
  type: prismType,
  radius: prismRadius,
  spacing: prismSpacing,
  containers: prismContainers,
  breakpoints: prismBreakpoints,
  sectionPadding: prismSectionPadding,
} as const;

export type PrismTokens = typeof prismTokens;

/**
 * Prism Light token *references* (var() strings) for migrating legacy inline
 * styles off ThemeContext. A migrated view does `const c = PRISM_TOKENS` and its
 * existing `c.foreground` style props resolve to the design-system CSS vars.
 * Prefer the prism / ui components for new code; this map is the porting bridge.
 */
export const PRISM_TOKENS = {
  background: 'var(--surface-base)',
  foreground: 'var(--text-primary)',
  card: 'var(--surface-frost)',
  cardForeground: 'var(--text-primary)',
  border: 'var(--border-default)',
  muted: 'var(--surface-overlay)',
  mutedForeground: 'var(--text-secondary)',
  primary: 'var(--copper)',
  primaryForeground: 'var(--surface-base)',
  accent: 'var(--cyan)',
  accentForeground: '#0a0a0a',
  destructive: 'var(--red)',
  labelColor: 'var(--violet-strong)',
  linkColor: 'var(--violet-strong)',
} as const;
