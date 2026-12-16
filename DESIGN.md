# Vibrana website design

Start with the route and its existing content module. Keep the promise, supporting detail, proof, action labels and link targets together. Preserve structured data, form behavior, assessment logic, previews and analytics. A visitor should be able to name the offer before scrolling.

## Page composition

- **Home** leads with the enterprise proposition in `ENTERPRISE_HERO`, the two existing actions and a quiet harmonic field. Follow with the full credibility row, including its qualification, then the five people. Present AI Build Sprint and Company-Wide Transformation as named offers.
- **Service pages** keep their existing section order, product shots, live demos, FAQs and calls to action. Use the shared page shell, section rhythm, real screenshots and responsive frames.
- **Case studies** lead with the documented engagement and outcomes. Keep anonymization, estimate qualifiers and interactive mockups. The European real estate study credits Fatma Ghedira and John Ellison. Keep the client anonymous. Only show people who worked on the engagement.
- **AIOS** uses its own mark, the licensed workspace diagram and the actual workspace and team brain screens. Preserve each screen's native palette and proportions. The diagram and its MIT notice live together in [public/brand/aios](public/brand/aios).
- **Learning** uses one distinct illustration per role. Keep the curriculum screens readable and the role name in live type. Forms, assessments and calculators favor clear labels and visible states over ornament.

## Theme and type

[app/globals.css](app/globals.css) contains the Tailwind 4 theme, semantic variables and component styles. The document's `data-theme` selects Paper (light) or Midnight (dark). Use [the token exports](src/components/prism/tokens.ts) for other renderers. Keep the existing Prism component names so the same changes reach all routes.

Use `--visual-plum`, `--visual-rose`, `--visual-gold` and `--visual-ink` for diagrams, animated screens and canvas lettering. Check both themes at phone and desktop sizes. Apply photo treatments only to photography. Keep product captures opaque and free of washes. Label simulated data and use a populated example for each dashboard.

| Purpose | Tailwind | Paper | Midnight |
| --- | --- | --- | --- |
| Page | bg-surface-base | #FCF8F1 | #100E1B |
| Raised panel | bg-surface-raised | #FFFDF9 | #1B1729 |
| Overlay | bg-surface-overlay | #F2EBE2 | #262036 |
| Heading | text-ink | #191529 | #FFF8ED |
| Body | text-ink-secondary | #565061 | #C1BBD1 |
| Caption | text-ink-tertiary | #686174 | #ADA4BF |
| Action and italic | text-copper | #8E3F22 | #FFD5AE |
| Link | text-brand-violet-strong | #6741A2 | #D0B3FF |

Use Hanken Grotesk for headings and body. Set major headings at 500, with tight tracking and balanced lines. Use Georgia Italic for a short emphasis within a thought, typically one phrase. Use JetBrains Mono for compact technical labels. The social share renderer embeds the available licensed Playfair italic font as a fallback. Keep text selectable in the website.

Use the existing `Section`, `Button`, `Eyebrow` and `BrowserFrame` components. The opening uses a 1280px maximum width, 24px gutters and two columns from the large breakpoint. Stack the actions and artwork naturally on small screens. Keep the primary action visible before decorative art.

## Artwork

[Wordmark](src/components/identity/Wordmark.tsx) selects the matching vector lockup for each theme. Preserve its proportions. Use [the mark](public/brand/vibrana-mark.svg) alone at icon sizes. Leave partner and client logos intact.

Use the original portraits with [individual color curves](src/components/identity/PortraitGrades.tsx). Preserve facial detail in shadows and retain natural color. Use John's Bali portrait. Order the team Fatma, John, Abe, Stephan, Chetan and use roles from [About](src/about-content.ts).

Use [the hand and stone](public/assets/imagery/engraving) as the reference for new editorial plates. The line should explain something about the scene. Keep it separate from evidence of actual work. Use the subject in alt text and leave decorative alt text empty. Keep generation details in the asset record.

> Draw a small copperplate engraving on warm ivory paper. Show a hand passing an open notebook to a colleague. Build shadows with fine plum hatching. Carry two thin, gently bending threads of violet and gold behind the gesture. Leave open margins with no frame, lettering or logos.

Check hands, expression, line continuity and cropping at the actual display size. Use WebP. Register editorial plates in the [imagery manifest](public/assets/imagery/manifest.json). Keep the role and curriculum filenames under `public/assets/roles` and `public/assets/curriculum` so all current references resolve.

## Motion and verification

[Harmonics](src/components/identity/Harmonics.tsx) shares a slow phase across three groups of curves. Hover holds the current frame. Leaving resumes from the same position. Tap the artwork or use Space or Enter to hold it until a second activation. Hidden tabs and offscreen artwork stop drawing. Reduced motion gives a static composition. The client marquee also pauses on hover and focus. Preserve playback controls on actual video.

Check light and dark at mobile and desktop widths. Follow both service actions, open the product previews, change theme, try the mobile menu and check reduced motion. Compare rendered headings, body text, links, controls, imagery and routes against the previous build. Run lint, type checking, the theme guardrail, tests with coverage and the production build.
