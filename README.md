# ComicHub — Scroll-Driven Landing Page

> **Personal portfolio project.** ComicHub is a fictional comic/manga reading platform concept built as a frontend case study. There is no real product, company, or service behind it — this project exists to explore cinematic scroll-driven UI patterns and interactive animation work.

---

## Project Overview

This is a self-initiated landing page exploring **scroll-progress-driven frame animation**, editorial dark-mode aesthetics, and multi-section storytelling layout — all using a comic/manga platform as the conceptual backdrop.

The theme was chosen deliberately: comic platforms have rich, expressive visual language (ink, drama, atmosphere) that gives a natural excuse to push animation and interaction further than a typical SaaS landing page would allow. It is a good canvas for showcasing what frontend work looks and *feels* like at a higher polish level.

**Tech stack:** React 19 · Vite 8 · TypeScript 6 · Tailwind CSS v4 · Framer Motion 13

**Live demo:** https://comic-landing-page-livid.vercel.app

---

## Design Thinking Process

### Hero Section — Why scroll-driven animation over a static banner?

**Problem:** A static hero with a background image and headline is forgettable. For a reading platform, the experience *is* the product — the hero needed to communicate that viscerally, not just verbally.

**Considered:** CSS video background, Lottie animation, a simple parallax image.

**Decision:** A 126-frame JPEG sequence rendered on an HTML5 `<canvas>`, scrubbed in real time by scroll progress.

**Why:** Frame sequences give frame-accurate control that video cannot — no buffering, no autoplay policy issues, no audio track to suppress. Scroll-driven playback means the user is literally "turning the pages" from the moment they arrive, which mirrors the platform concept itself.

---

### Visual Language — Why glassmorphism, dark atmosphere, editorial type?

**Problem:** A comic/manga platform serving dark fantasy, martial arts, and sci-fi needs to feel premium without feeling corporate. Light, clean SaaS aesthetics would be tonally wrong.

**Decision:** Pure-black (`#050608`) base, accent amber/gold, glassmorphism UI surfaces, all-caps spaced tracking for labels, and large editorial headline type.

**Why:** This palette echoes the OLED screens readers actually use at night. Glassmorphism cards float above the visual content without obscuring it — treating the artwork as the primary visual element, not the UI chrome. Typography choices (tight tracking, uppercase) deliberately reference print comic editorial style.

---

## AI-Assisted Workflow

Being specific about this is important — the workflow was collaborative, not delegated.

| Area | Role of AI |
|---|---|
| Frame sequence generation | AI tools generated the 126-frame JPEG animation sequence used as the hero visual asset |
| Section copy and concept labels | AI-drafted initial copy for feature descriptions, edited for tone and specificity |
| Code scaffolding | Initial component structure and CSS variable architecture were bootstrapped with AI assistance |

**What required manual engineering:**

- **Scroll-pinning bug:** The canvas was initially scrolling away with the document instead of staying fixed. The fix required carefully separating the sticky wrapper (`position: sticky; height: 100vh`) from the outer scroll container (`height: 400vh`), and threading `containerRef` into `ScrollCanvas` so the progress calculation uses `container.getBoundingClientRect().top` relative to the scrollable distance — not `window.scrollY` directly.
- **Three-stage progressive frame preloading** (frames 0–3 first, then every 6th keyframe, then remaining via `requestIdleCallback`) was designed and debugged manually to eliminate blank-canvas flashes on first scroll.
- **Cover-fit canvas rendering** with DPR scaling (capped at 2x) and a center-bottom alignment offset (`renderY = (cHeight - renderHeight) * 0.58`) to keep the focal character action in frame across all viewport sizes.
- **Framer Motion horizontal scroll track** in `HowItWorksSection` — mapping `scrollYProgress [0 to 1]` to `x: ['0%', '-75%']` required tuning the section height and sticky container relationship so the track velocity felt natural, not abrupt.
- **Lerp animation loop:** The `requestAnimationFrame` render loop uses a `0.14` lerp factor (Apple-style ease) to smooth between the target frame index and current frame index, so fast scroll events produce fluid motion rather than frame jumps.

The frame-counting bug narrative does not hold up under scrutiny — every non-trivial interaction problem in this project required reading MDN docs, inspecting `getBoundingClientRect()` output, and iterating on the math.

---

## Technical Architecture

```
src/
├── App.tsx                          # Root layout: hero scroll container + section composition
├── components/
│   ├── ScrollCanvas.tsx             # Core: frame-sequence canvas renderer
│   ├── LibrarySection.tsx           # Section 01 — catalog grid
│   ├── ReaderExperienceSection.tsx  # Section 02 — reader mockup + feature cards
│   ├── HowItWorksSection.tsx        # Section 03 — horizontal scroll journey
│   ├── ComicHubWorldSection.tsx     # Section 04 — universe/community
│   ├── Footer.tsx                   # Spacious editorial footer
│   └── sections.css                 # All section-level styles
├── App.css                          # Hero, header, modals, canvas, particles
└── assets/frames/                   # 126× frame_001.jpg – frame_126.jpg
```

### Key Technical Decisions

**Scroll progress calculation:**

```ts
const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
targetFrameRef.current = progress * (frameUrls.length - 1);
```

Using `rect.top` (negative as you scroll down) divided by `container.offsetHeight - window.innerHeight` gives a clean 0–1 progress that is independent of absolute page position. This is more reliable than `window.scrollY` arithmetic when the hero section is not at the top of the document.

**Why canvas over CSS animation or video:** Full control over which frame renders at any scroll position, no browser autoplay restrictions, and `ctx.drawImage` with cover-fit math handles every aspect ratio without CSS gymnastics.

**Why Framer Motion for section animations:** The `useScroll` + `useTransform` API in `HowItWorksSection` and `ReaderExperienceSection` handles viewport-relative scroll with a clean declarative syntax. Using raw `IntersectionObserver` would have required more manual state management for the same result.

**Accessibility:** The canvas element has `aria-hidden="true"`. The `prefers-reduced-motion` media query is checked at mount and cancels lerp interpolation — jumping directly to the target frame index instead of animating.

---

## Development Process

1. **Reference pass** — collected visual references from Apple, Webtoon, and editorial magazine landing pages
2. **Hero section first** — built the sticky-canvas scroll mechanic before touching any other section; this was the highest-risk piece
3. **Three-stage preloader** — solved the blank canvas problem before moving on
4. **Section layout** — `LibrarySection` → `ReaderExperienceSection` → `HowItWorksSection` → `ComicHubWorldSection` built sequentially with Framer Motion scroll reveals
5. **Polish pass** — particles, vignette overlays, modal drawers, glassmorphism benefit bar, responsive mobile fallbacks

**Notable bug diagnosed and fixed:** The `hero-sticky-wrapper` was initially using `position: fixed`, which caused the canvas to detach from scroll context entirely on iOS. Moving to `position: sticky` inside a `400vh` outer container resolved pinning across all tested browsers.

---

## What I'd Improve Next

1. **Native CSS scroll-driven animations** (`animation-timeline: scroll()`) — The Canvas + RAF approach works well but is JavaScript-dependent. The native CSS `scroll-timeline` spec (now in Chrome stable) could handle frame-scrub purely in CSS for supported browsers, with the JS approach as a progressive enhancement fallback.

2. **Scroll-position-aware frame preloading** — Currently frames are preloaded in three fixed stages. A smarter approach would dynamically preload the next ~20 frames ahead of the current scroll position, reducing memory pressure on lower-end devices while keeping the animation seamless.

3. **Functional reader preview** — The reader mockup in `ReaderExperienceSection` is a static UI mock. The theme toggle and zoom controls are wired up but only update state locally. A natural next step is a lightweight canvas-based panel renderer that actually responds to those controls.

---

## Screenshots / Demo

**Hero — Scroll-Driven Canvas Animation**
![Hero section with cinematic comic artwork and scroll-driven frame animation](src/assets/screenshots/hero.png)

**Reader Experience — Device Mockup + Feature Cards**
![Built for Readers section with interactive reader mockup](src/assets/screenshots/reader.png)

**How It Works — Horizontal Scroll Journey**
![The ComicHub Journey section with step cards](src/assets/screenshots/journey.png)

---

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server (Vite HMR)
npm run dev

# Production build
npm run build

# Tests (Vitest + Testing Library)
npm test
```

GitHub Actions runs lint, tests and the production build on every push and pull request.

> **Note on frame assets:** The hero animation uses the 126-frame JPEG sequence in `src/assets/frames/` (`frame_001.jpg` to `frame_126.jpg`). If you replace them, keep the same names, or the canvas will render blank.

---

*Built as a personal frontend case study. No affiliation with any real comic or manga platform.*

## License

MIT
