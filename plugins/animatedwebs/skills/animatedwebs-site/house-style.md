# AnimatedWebs house style

Measured on 1 December 2026 from the 1,797 templates in the AnimatedWebs catalog (websites, sections, backgrounds and components). Use these as defaults when the brief does not decide; the user's brand and the chosen template always win.

## Ground

- 58% of templates sit on a dark ground (1,036), 40% on a light one (720), 2% in between. Dark suits 3D, particles, shaders and night scenes; light suits editorial, wellness, food, hospitality and anything that sells by daylight.
- Dark grounds are near-black with a hue (blue-black, green-black, warm brown-black), never pure #000 behind WebGL: a tinted ground makes glow and bloom read as light rather than noise.
- Light grounds are off-white or paper (#f4f1ea to #fafaf7 range), with ink at #111 to #1f2933, never grey text on grey.

## Accent

One accent per page. Accent hue across the catalog: orange 510, blue 403, teal 231, green 189, red 158, neutral 101, pink 73, violet 68, yellow 64. Orange and blue together are half the catalog: safe, but common. For a page that should stand out, reach for teal, green or a warm red, and keep it to buttons, the moment's highlight and one line of type.

## Type

Most used families in template briefs: Inter (848), JetBrains Mono (333), IBM Plex (235), Space Grotesk (224), Outfit (193), DM Sans (183), Fraunces (166), Cormorant (142), Manrope (135), Syne (130), Archivo (124), Geist (103), Instrument Serif (77).

- Pair one display face with one text face, plus a mono for labels and numbers when the page shows data.
- Display: big and tight (letter-spacing -0.02 to -0.05em, line-height 0.95 to 1.05) for grotesks; italic serif for one emphasised word in an otherwise sans headline.
- Body: 16 to 18px, line-height 1.5 to 1.65, about 65 characters per line.
- Mono labels: 11 to 12px, uppercase, letter-spacing 0.14 to 0.3em.

## Stack

Tailwind 957, GSAP 869, plain CSS 759, React 640, HTML 574, Next.js 531, React Three Fiber 448, Lenis 353, Three.js 249, Canvas 188, WebGL 176, Framer Motion 176. A single HTML file with three.js from a CDN, plain canvas or raw WebGL ports cleanly into any of these.

## Motion

Most common motion tags: WebGL 429, 3D 263, particles 148, scroll 146, shader 142, canvas 115, cinematic 107, interactive 106, SVG 84, scroll film 73, scrollytelling 66.

- One moment per page, everything else quiet: sections rise 12 to 24px and fade in over 500 to 700ms, once.
- Easing: cubic-bezier(.2,.8,.2,1) for UI, linear for scroll-bound values (scroll is already the easing).
- Scroll-bound scenes read progress from one place (one scroll handler or one GSAP ScrollTrigger) and never animate on their own clock at the same time.
- Pinned stages last 200 to 500% of the viewport height; longer feels stuck, shorter feels like a jump cut.
- Particle counts: 5,000 to 50,000 on desktop, a third of that under 768px.
- Always: `prefers-reduced-motion` still frame, render loop paused when off screen, DPR cap.

## Layout

- Hero: copy column (headline, one-sentence lede, one primary and one secondary button) over or beside the moment. The moment takes at least half the first screen.
- Sections: one idea per screen, generous vertical space (96 to 160px between sections on desktop), content width 1100 to 1280px.
- Proof only from facts the user gave: numbers they own, logos they may use, quotes they have permission for.
