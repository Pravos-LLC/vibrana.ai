/**
 * curriculum-content.ts, structured copy + content for the /curriculum landing
 * page (Phase 3 deliverable; rendered by the Phase 4 build).
 *
 * Sourced from research (ws2 personas, ws3 competitor landscape) and the brand
 * voice in enterprise-content.ts. Pricing is calibrated to a reference engagement
 * (internal). NDA-safe: no client is named anywhere; all proof is anonymized and
 * testimonial quotes are PLACEHOLDERS pending John's approval.
 *
 * The hero is already applied in src/views/CurriculumPage.tsx; it's mirrored here
 * so the whole page's content lives in one place for the Phase 4 rebuild.
 */

export const CURRICULUM_HERO = {
  eyebrow: 'Agentic Learning Journeys',
  h1: 'Daily learning for the AI-native organization.',
  subhead:
    "Your team already has the domain expertise. We build role-specific learning journeys on your team's actual projects and priorities, so every function learns to work in an AI-native way and turns repetitive work into capacity for the work that matters.",
  primaryCta: { label: 'Take the assessment', href: '/ai-readiness' },
  secondaryCta: { label: 'See the roles', href: '#roles' },
}

export const CURRICULUM_POSITIONING =
  'Most AI training is horizontal: "Intro to LLMs," the same content for Finance and Legal and Support. It sits unused because it never touches the work. Our curricula are built from a structured assessment of your company\'s readiness, the skills that make up each job, your actual tools, and your objectives and key results, plus the working methods AI-native teams use today, such as spec-driven development and agent-readable context files.'

export interface ComparisonRow {
  dimension: string
  /** Order matches `CURRICULUM_COMPARISON.columns`. */
  cells: [string, string, string, string]
}

export const CURRICULUM_COMPARISON: {
  columns: [string, string, string, string]
  rows: ComparisonRow[]
} = {
  columns: ['Vibrana', 'Big-4 firms', 'AI training platforms', 'DIY / internal'],
  rows: [
    { dimension: 'Time to value', cells: ['12 weeks', '6–12 months', 'Instant, but shallow', 'Months, stalls'] },
    { dimension: 'Cost', cells: ['$120–250k', '$1M+ minimum', '~$750/user/yr', 'Hidden, high churn'] },
    { dimension: 'Job-family depth', cells: ['20+ role curricula', 'One-off, not reusable', 'Generic, horizontal', 'Whatever you build'] },
    { dimension: 'Who owns it after', cells: ['You do', 'The firm', 'The vendor', 'You, if it survives'] },
    { dimension: 'Adoption measured by', cells: ['Workflow adoption + outcomes', 'Final report', 'Usage dashboards', 'Rarely measured'] },
    { dimension: 'Best for', cells: ['Mid-market, role-specific', 'Fortune 500', 'Individuals, light teams', 'Teams with spare bench'] },
  ],
}

// Each step has its own engraved illustration.
export const CURRICULUM_HOW_IT_WORKS = [
  { title: 'Map the org', description: 'We build a machine-readable Company Brain: how work flows between the teams, projects, tools, and information sources in scope. Your team decides what goes in.', image: '/assets/curriculum/engraved/how-it-works/map-the-org.webp', imageAlt: 'An unfolded map', accents: ['124,58,237', '59,130,246'] as [string, string] },
  { title: 'Interview stakeholders', description: 'We sit with the people who run the work to learn how each function actually operates today.', image: '/assets/curriculum/engraved/how-it-works/interview-stakeholders.webp', imageAlt: 'Two people in conversation', accents: ['59,130,246', '45,212,191'] as [string, string] },
  { title: 'Assess AI-readiness per department', description: 'A structured readiness assessment for every team, so we build for where each one really is, not an average.', image: '/assets/curriculum/engraved/how-it-works/assess-readiness.webp', imageAlt: 'A checklist', accents: ['45,212,191', '74,222,128'] as [string, string] },
  { title: 'Inventory the workflows', description: 'With the leads you name, we catalog the repetitive work worth handing to AI and rank it by impact, factoring in your quarterly and annual OKRs.', image: '/assets/curriculum/engraved/how-it-works/inventory-workflows.webp', imageAlt: 'A file of index cards', accents: ['74,222,128', '245,158,11'] as [string, string] },
  { title: 'Ship role-specific curricula', description: 'Each function gets a learning journey built from your Company Brain, with real assignments tied to live company work, not toy exercises.', image: '/assets/curriculum/engraved/how-it-works/ship-curricula.webp', imageAlt: 'A stack of books', accents: ['245,158,11', '239,68,68'] as [string, string] },
  { title: 'Hand it over', description: 'You keep the Company Brain and every curriculum, and re-run them as you hire and grow. No retainer required.', image: '/assets/curriculum/engraved/how-it-works/hand-it-over.webp', imageAlt: 'One hand passes a book to another', accents: ['239,68,68', '124,58,237'] as [string, string] },
]

/**
 * Pricing, 3-part model (base + per-seat + per-week). Public ranges calibrated
 * to a reference engagement. Validate the base fee against true delivery cost
 * before publishing (see pricing notes). NOTE: per CLAUDE.md, marketing email
 * templates use literal hex; this is page content, not pricing logic.
 */
export const CURRICULUM_PRICING = {
  framing:
    "We build a learning system mapped to how your company actually works, then run it live and improve it every week. When we're done, the Company Brain and the curriculum are yours.",
  tiers: [
    { name: 'Base / setup', price: 'from $30,000', detail: 'Discovery, stakeholder interviews, Company Brain build, per-department customization.' },
    { name: 'Per learner', price: '$250–$600', detail: 'Every enrolled learner. 6-week and 12-week tiers.' },
    { name: 'Per week, live', price: 'from $2,000', detail: 'Daily feedback + weekly curriculum adaptation, for the run of the program.' },
  ],
  note: 'Our price range for a mid-market engagement: $120k–$250k, set by headcount and job families in scope. You own the Company Brain and the curriculum after the engagement.',
  finalCta: { headline: "Pick the roles. We'll build the journeys.", button: { label: 'Take the assessment', href: '/ai-readiness' } },
  // Plain-language "why three parts" for the model explainer on the page.
  modelExplainer: [
    { part: 'Base', plain: 'A one-time build', detail: "Interview your stakeholders, map your Company Brain, customize a journey for each department.", image: '/assets/curriculum/engraved/pricing/pricing-base.webp', imageAlt: 'A carved stone base', accents: ['124,58,237', '59,130,246'] as [string, string] },
    { part: 'Per learner', plain: 'Scales with who you enroll', detail: 'Every person on a journey. Enroll a department, a function, or the whole company.', image: '/assets/curriculum/engraved/pricing/pricing-per-learner.webp', imageAlt: 'A learner at a laptop', accents: ['59,130,246', '45,212,191'] as [string, string] },
    { part: 'Per week', plain: 'Scales with how long we run it', detail: 'We adapt the curriculum every week off daily feedback, so a 12-week program compounds more than a 6-week one.', image: '/assets/curriculum/engraved/pricing/pricing-per-week.webp', imageAlt: 'A desktop calendar', accents: ['45,212,191', '124,58,237'] as [string, string] },
  ],
}

/**
 * Closing CTA — the page's landing point. The whole business model rewards one
 * anchor: after the engagement, the Company Brain AND the curriculum are yours,
 * and you re-run them yourself. Keep every line truthful to the pricing/how-it-
 * works copy above (phased by department, no retainer, you own it, you re-run it).
 */
export const CURRICULUM_CLOSING = {
  eyebrow: 'The handover',
  headlineLead: 'Pick the roles. We build the journeys.',
  headlineAccent: 'Then we hand you the keys.',
  subhead:
    'We map your Company Brain, run a live curriculum for every department, and sharpen it every week off real learner signal. When the engagement ends, the Company Brain and the curriculum are yours to keep.',
  points: [
    'You own the Company Brain and every curriculum. No retainer, no lock-in.',
    'Rolled out phased by department, not a one-day training everyone forgets.',
    'You re-run the journeys yourself as you grow: new hires, backfills, new teams.',
  ],
  primaryCta: { label: 'Book a curriculum walkthrough', href: '/contact' },
  secondaryCta: { label: 'See every role', href: '#roles' },
  kicker: 'A live look at the journeys we would build for your roles. No slide deck.',
}

/**
 * Worked cost examples for the pricing section. Honest framing: you enroll a
 * first-wave cohort (priority departments), not the whole company at once, then
 * re-run the curricula yourself as you expand. Total = Base + per-learner×people
 * + per-week×weeks. Figures are illustrative; final scope is set on a call.
 */
export const CURRICULUM_PRICING_EXAMPLES = {
  columns: ['Company', 'First-wave cohort', 'Program', 'Setup', 'Learners', 'Live weeks', 'Est. total'],
  rows: [
    { company: '~100 people', cohort: '80 learners · 4 depts', program: '6 weeks', setup: '$30k', learners: '$24k', live: '$12k', total: '~$66k' },
    { company: '~500 people', cohort: '200 learners · 7 depts', program: '12 weeks', setup: '$45k', learners: '$95k', live: '$33k', total: '~$173k' },
    { company: '~1,000 people', cohort: '320 learners · 10 depts', program: '12 weeks', setup: '$60k', learners: '$152k', live: '$33k', total: '~$245k' },
  ],
  note: "You don't train everyone at once, we phase by department and priority, and you re-run the curricula yourself as you grow (you own them). Final scope is set on a call.",
}

export const CURRICULUM_PROOF = {
  // Framing: lead with RELATIVE outperformance + scale, not the raw ~50%. Self-paced
  // online courses finish at 3–20%; our self-paced 2-week sprints held ~50%, steady
  // sprint over sprint, so 3–5× the typical completion. (3–5× framing approved by JE.)
  context:
    'From our flagship rollout, hundreds of personalized journeys, dozens of cities, four languages, and over 3,200 pieces of applied work submitted.',
  stats: [
    { value: '3–5×', label: 'the completion of typical self-paced training (industry norm: 3–20%)' },
    { value: '20+', label: 'role-specific journeys, each mapped to real department workflows' },
    { value: '3,200+', label: 'pieces of applied work submitted, real tasks, not logins' },
  ],
  // NDA: prior client is protected. `placeholder: true` marks quotes John will
  // replace with real anonymized client attributions (role-level only) later.
  // The visible "pending review" tag is intentionally NOT rendered (per JE).
  // TODO: real anonymized testimonials. Placeholders removed (per JE) until we have them.
  quotes: [] as { quote: string; attribution: string; placeholder?: boolean }[],
  // { quote: "We'd run four pilots and only one stuck. The difference here was they fixed the workflow, not just the tool.", attribution: 'COO, 150-person financial-marketing company', placeholder: true },
  // { quote: 'Our managers run the curriculum themselves now. We didn’t have to keep anyone on retainer.', attribution: 'VP People, ~120-person consumer platform', placeholder: true },
}

/**
 * FAQ, reuse the on-voice, NDA-safe questions already in
 * enterprise-content.ts (ENTERPRISE_FAQS), matched by question text.
 */
export const CURRICULUM_FAQ_QUESTIONS = [
  'How is this different from hiring a Big 4 firm?',
  'Do you only work with technical teams?',
  'What do we actually get at the end?',
  "We've already run AI pilots. Why aren't they scaling?",
]

/**
 * Section headers, the eyebrow + heading shown above each block of the
 * /curriculum page. Kept here (NOT hardcoded in CurriculumPage.tsx) so every
 * piece of page copy is editable in this one file.
 * See the "Page copy is data, never hardcoded" rule in DESIGN.md.
 */
export const CURRICULUM_SECTIONS = {
  roles: {
    eyebrow: 'Curricula by role family',
    heading: 'Learn how to become AI-native in your role.',
    gradientWord: 'AI-native',
    gradient: 'prism' as const,
  },
  howItWorks: {
    eyebrow: 'How it works',
    heading: 'A holistic approach to AI transformation.',
    gradientWord: 'AI transformation',
    gradient: 'warm' as const,
  },
  comparison: {
    eyebrow: 'Vs the alternatives',
    heading: "A learning experience that grows with your organization.",
  },
  flywheel: {
    eyebrow: 'The flywheel',
    heading: 'Curriculum is one node in a compounding system.',
  },
  proof: {
    eyebrow: 'Proof',
    heading: 'It works, and we measured it.',
    gradientWord: 'we measured it',
    gradient: 'prism' as const,
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Priced as a system, not a seat license.',
    gradientWord: 'system',
    gradient: 'warm' as const,
  },
}

export const CURRICULUM_HERO_GEOMETRY = { width: 1200, height: 760 }
