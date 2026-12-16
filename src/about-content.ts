// About page content. Copy is data (repo rule).
//
// Vibrana presents as a small, senior, hands-on studio — no Collective framing
// (shelved until more revenue is in). Titles are kept short on purpose.
//
// TEAM: bios + photos are SLOTS for JE to fill. Marked [DRAFT]. Sample16d516d6680b removed;
// Stephan omitted until confirmed.

// The About hero — a "Center-Seam Duality" treatment: a full-height diptych
// with the headline broken across the seam, machine/AI imagery on the left,
// planetary-crisis imagery on the right. Narrative-led rather than a plain
// description, so `topEyebrow` says outright what Vibrana is, and `eyebrow`
// labels the panel below the headline.
export const ABOUT_HERO = {
  topEyebrow: 'AI Transformation Studio',
  eyebrow: 'About Vibrana',
  seamLeft: 'We build for',
  seamWord: 'the edge',
  seamRight: 'of two futures.',
  subtitle:
    'Vibrana sits between transhumanist ambition and planetary crisis, building the agentic systems that let organizations move fast without losing what matters.',
  ctaPrimary: { label: 'Start a project', href: '/contact' },
  ctaSecondary: { label: 'See our approach', href: '#approach' },
}

// These plates illustrate the two sides of the existing About proposition.
function plate(name: string, alt: string) {
  return { src: `/assets/imagery/engraving/${name}.webp`, alt, kind: 'photo' as const }
}

export const ABOUT_HERO_IMAGES = {
  machine: [
    plate('servers', 'An aisle of data center racks'),
    plate('robot', 'A humanoid robot in profile'),
    plate('processor', 'Gold filaments rising from a processor'),
    plate('wafer', 'An array of chips on a silicon wafer'),
  ],
  crisis: [
    plate('wildfire', 'Wildfire spreading through a mountain forest'),
    plate('foundry', 'Steam above a chip factory'),
    plate('quarry', 'Terraces of an open pit mine'),
    plate('sapling', 'A sapling in cracked earth'),
    plate('planet', 'Earth surrounded by a fine thread'),
  ],
}

export const ABOUT_WHAT = {
  eyebrow: 'What we do',
  title: 'We implement. We don\'t advise.',
  body: `Most AI initiatives stall because someone wrote a plan and left. We do the opposite: we pair with your internal teams to build in your environment, mapping how the organization really works, standing up the agentic systems that run on that map, and training every person for their actual job. When we leave, your people own the systems and know how to evolve them.`,
}

export const ABOUT_WHY = {
  eyebrow: 'Why it matters',
  title: 'AI transformation is a people change first.',
  body: "The hard part of AI isn't the tools - it's the redesign. The habits, hand-offs, and org structures built for a pre-AI world quietly smother new capability before it takes hold. We believe the goal of transformation should be to build lasting capacity - for your people, your organization, and the world we all depend on. We treat this work as what it is: the hardest professional change most teams will go through, and one worth doing properly.",
}

// How we work — three plain principles (no collective language).
export const ABOUT_PRINCIPLES = {
  eyebrow: 'How we work',
  title: 'Senior-led. Hands-on. Yours to keep.',
  principles: [
    {
      title: 'Senior people do the work',
      description: 'The people you meet are the people on your engagement, with no hand-off to a pyramid of juniors.',
    },
    {
      title: 'We build in your environment',
      description: 'We pair with your teams and ship inside your stack, so the systems and the know-how stay with you.',
    },
    {
      title: 'We leave you self-sufficient',
      description: 'Every engagement trains a named internal lead who can run and evolve what we built after we go.',
    },
  ],
}

// Team roster. Abe + Chetan + JE + FGE. Bios/photos are SLOTS — JE to fill.
// photo: null renders an initials avatar placeholder.
export interface TeamMember {
  name: string
  role: string
  /** Two short credential tags rendered as badges under the role, e.g. "16 years building" / "Stanford-trained". */
  credentials?: [string, string]
  /** [DRAFT], JE to finalise. */
  bio: string
  /** Path under /public, or null for an initials placeholder. */
  photo: string | null
  /**
   * Path under /public to the Polaroid-treatment source — already light-graded
   * (warm cast, fine grain, face stays fully clear; see research/homepage-visual-
   * exploration/05-photographic-blur/06-polaroid-treatment.md). Falls back to
   * `photo` if unset.
   */
  polaroidPhoto?: string
  /** Fixed rotation in degrees for the Polaroid card, e.g. -3.5. Hand-picked, not random. */
  polaroidAngle?: number
  /**
   * Revealed when the Polaroid is clicked/tapped — a real candid, off-duty photo,
   * not a studio shot. Unset shows a "coming soon" placeholder back; never
   * fabricate a stand-in photo of a real person here.
   */
  polaroidBackPhoto?: string
  links?: { label: string; href: string }[]
}

// DRAFT bios — synthesised from public sources (john-ellison.com, cooncircles.com,
// stephanledain.com/AdaptAI, the Sample235fedd93a54 deck, AIOS, LinkedIn). JE to review + tweak.
// Photos are still slots (only JE's is set) — null renders an initials avatar.
export const ABOUT_TEAM: { eyebrow: string; title: string; members: TeamMember[] } = {
  eyebrow: 'The team',
  title: 'The people who do the work.',
  members: [
    {
      name: 'Fatma Ghedira',
      role: 'Co-founder · People & Change',
      credentials: ['Org psychology', 'Google · Snapchat · WEF'],
      bio: "Leads the human side of transformation: the habits, hand-offs, and org design work that decide whether AI actually sticks. An organizational psychologist (master's degrees in social & organizational and forensic psychology), she has worked with Google, Snapchat, and the World Economic Forum.",
      photo: '/assets/team/portraits/fatma-ghedira.webp',
      polaroidPhoto: '/assets/team/polaroid/fatma-ghedira.webp',
      polaroidAngle: 3.5,
      links: [{ label: 'Website', href: 'https://cooncircles.com' }],
    },
    {
      name: 'John Ellison',
      role: 'Founder',
      credentials: ['16 years building', 'BJ Fogg certified teacher'],
      bio: "16 years turning vision into working software, including two exits (Peak Democracy to OpenGov; Goodery) and co-founding ReFi DAO. Trained directly under Dr. BJ Fogg through his Behavior Design Teacher Team Training Program and is on his official certified teaching team. Now helps companies put AI to work in how they actually operate.",
      photo: '/assets/team/portraits/john-ellison.webp',
      polaroidPhoto: '/assets/team/portraits/john-ellison.webp',
      polaroidAngle: -4.5,
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/johnellison/' },
        { label: 'Website', href: 'https://john-ellison.com' },
      ],
    },
    {
      name: 'Abe Isleem',
      role: 'Principal · AI Engineering',
      credentials: ['8+ years AI eng', 'Formerly Microsoft'],
      bio: "A senior AI engineer with 8+ years in the field, formerly at Microsoft. An end-to-end builder across LLMs, RAG, and agent systems, and the lead technical hand who ships production systems on our engagements.",
      photo: '/assets/team/portraits/abe-isleem.webp',
      // Provisional, John expects a new source photo from Abe directly.
      polaroidPhoto: '/assets/team/polaroid/abe-isleem.webp',
      polaroidAngle: 2,
      links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/abeisleem' }],
    },
    {
      name: 'Stephan Ledain',
      role: 'Principal · Governance & Adoption',
      credentials: ['EU AI Act specialist', 'Founder, AdaptAI'],
      bio: "An executive coach and organizational psychologist, founder of AdaptAI. Leads our governance and compliance work, including the EU AI Act, and paces adoption so your people's questions are heard and answered before anything changes.",
      photo: '/assets/team/portraits/stephan-ledain.webp',
      polaroidPhoto: '/assets/team/polaroid/stephan-ledain.webp',
      polaroidAngle: 4.5,
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stephanledain' },
        { label: 'Website', href: 'https://www.stephanledain.com' },
      ],
    },
    {
      name: 'Chetan Nandakumar',
      role: 'Principal · AI & Machine Learning',
      credentials: ['AI PhD, UC Berkeley', 'Founder & CEO, Rio'],
      bio: "An AI PhD (UC Berkeley) with 10+ years launching AI products, now founder and CEO of Rio. Builds the machine-learning core of our work, including the Insights Engine behind AIOS.",
      photo: '/assets/team/portraits/chetan-nandakumar.webp',
      polaroidPhoto: '/assets/team/polaroid/chetan-nandakumar.webp',
      polaroidAngle: -1.5,
      links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/cnandakumar' }],
    },
  ],
}

// The recruiting card that sits in the team grid, next to the last real teammate.
export const ABOUT_JOIN_US = {
  image: '/assets/team/polaroid/join-us.webp',
  imageAlt: 'A soft, anonymous silhouette — a placeholder for whoever joins next',
  caption: 'Your photo here?',
  role: 'We’re hiring',
  body: "We're looking for principal-level, multidisciplinary AI transformation specialists: deep expertise in one domain, 10+ years of experience, comfortable being the senior person in the room on day one.",
  cta: { text: 'Get in touch', href: '/contact' },
  angle: -2.5,
}

// Life on Film culture strip. Reuses the same five real, already-graded team
// photos as the /prism FilmRoll demo (public/assets/team/polaroid/). No
// silhouette/join-us frame, no AI-generated people, per the imagery hard
// rules. Alt text still carries each real name for accessibility even though
// FilmRoll never renders name labels visually. See
// research/homepage-visual-exploration/13-life-on-film-language.md.
export const ABOUT_FILM_ROLL = {
  frames: [
    { src: '/assets/team/polaroid/fatma-ghedira.webp', alt: 'Fatma Ghedira, co-founder' },
    { src: '/assets/team/portraits/john-ellison.webp', alt: 'John Ellison, founder' },
    { src: '/assets/team/polaroid/abe-isleem.webp', alt: 'Abe Isleem, principal' },
    { src: '/assets/team/polaroid/stephan-ledain.webp', alt: 'Stephan Ledain, principal' },
    { src: '/assets/team/polaroid/chetan-nandakumar.webp', alt: 'Chetan Nandakumar, principal' },
  ],
}

export const ABOUT_CTA = {
  title: 'See where your organization stands.',
  subtitle: 'Take the AI readiness assessment: 24 questions, with your scores on screen when you finish.',
  primary: { text: 'Take the assessment', href: '/ai-readiness' },
  secondary: { text: 'Contact us', href: '/contact' },
}
