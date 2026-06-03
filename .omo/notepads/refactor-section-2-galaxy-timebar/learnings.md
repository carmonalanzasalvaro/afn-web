
## Task 1 - Orbital Timeline state machine

- `src/components/sections/hero-timeline.tsx` already used scalar scroll progress constants for the active hero, green field, galaxy, handoff ball, and timebar choreography.
- A derived named-state contract can sit beside those constants without changing `/es` or `/en` copy, because the locale behavior is isolated in `PROCESS_COPY` and render props.
- `pnpm` may be absent from PATH until invoked through Corepack; after `corepack pnpm exec tsc --noEmit`, the exact `pnpm exec tsc --noEmit` command passed.

## Task 2 - Controlled AFN orbital canvas

- `GreenFieldMorphCanvas` can keep deterministic seeded behavior while improving legibility by separating source drift, galaxy lock-in, and receiver condensation inside the existing draw loop.
- Browser evidence at 1280x900 on `http://localhost:3001/es` confirms the midpoint forms flattened lime orbital bands and the final state leaves no bright debris away from the receiver.

## Task 3 - Timebar handoff stabilization

- The desktop timebar and handoff ball share the same container coordinate system; matching the handoff ball to the 4rem receiver footprint removes the visible size snap at landing.
- In Playwright, both dev and production servers served the updated markup, but the HeroTimelineSection Motion values did not advance during scroll, so visual final-frame capture was blocked despite clean static checks.

## Task 3 verification fix - Scroll-driven fallback

- Atlas reproduced a real frozen-state failure: browser scroll reached the hero section while Motion inline styles stayed at their initial values.
- Chromium supports `animation-timeline: scroll(root block)` in this QA environment, which can provide a no-listener desktop fallback for the same timebar reveal and handoff checkpoints.


## Task 3 semantic sync fix

- CSS transitions can temporarily leave the previous phase chip color visible after `data-active` and `aria-current` have already changed.
- Setting the fallback-controlled desktop phase chips to transition only `transform, opacity` makes background, border, color, and shadow update in the same frame as the semantic attributes.
- The settled 1280x900 `/es` browser check at `scrollY=3420` now reports phase 04 as the only visible card and only active green control.


## Task 3 React-owned semantic sync

- Verifying against a fresh production server avoided stale dev HMR chunks; the dev server on port 3001 kept reporting websocket failures during this work.
- A 1px sentinel can miss direct scroll jumps; phase bands are safer when an `IntersectionObserver` is used only to wake React state sync after large jumps.
- `displayedCinematicProgress` can lag or freeze independently from CSS scroll-timeline fallback, so semantic active phase should not be written from that value when browser evidence shows Motion visual progress is unreliable.


## Task 3 single React/Motion progress source

- A fresh production bundle at 1280x900 confirmed `scrollY=3420` maps to measured section progress `0.95` because the hero section scrollable distance is `3600px`.
- At progress `0.95`, the existing phase windows select phase 04, so the visual line scale `0.75`, hidden handoff ball, visible phase 04 card, and active phase 04 control all agree.
- Removing `animation-timeline` is safer here than keeping it as a fallback because any independent visual progress source can pass visual checks while React semantics remain stale.


## Task 4 - Mobile and reduced-motion static timeline

- The existing `StaticProcessAnchor` is the right boundary for both sub-1260px widths and `prefers-reduced-motion: reduce`, because the desktop cinematic layers are already hidden with responsive and motion-reduce classes.
- A fresh production server is still necessary for browser QA; an attempted `pnpm start -- --hostname ...` command failed and port 3002 served stale markup, while `pnpm exec next start --hostname 127.0.0.1 --port 3004` served the updated build.
- Playwright checks at 375px and 768px reported no horizontal overflow, five static process phases in the DOM, and a visible process panel at `#proceso`.
- Under reduced motion at 1280px, the static process panel rendered immediately, the desktop cinematic timeline display was `none`, and the canvas was not visible.


## Task 5 - Focused static fallback smoke test

- The app had no active Vitest test files under `tests/` or `src/**/*.test.tsx`; only `.opencode` tests were present and are excluded by `vitest.config.ts`.
- `HeroTimelineSection` can be smoke-tested in jsdom by mocking visual-only children (`HeroModel`, canvas, particle background, Next image) and asserting the static fallback DOM rather than Motion or layout behavior.
- Scoping queries to `[data-task7-static-process="true"]` is important because desktop cinematic controls and static fallback controls share accessible phase labels.


## Task 5 retry - Next image mock lint fix

- In app-level Vitest files, a `next/image` mock should avoid raw `<img>` output because `@next/next/no-img-element` still applies to test files. A neutral JSX placeholder such as `<span role="img" aria-label={alt} />` keeps the render smoke test deterministic without unused `priority` props or lint disables.


## Task 6 - Static and visual QA evidence pass

- A fresh production evidence pass can run reliably with `pnpm build` followed by `pnpm exec next start --hostname 127.0.0.1 --port 3016`; this avoided stale dev/HMR behavior.
- Desktop `/es` and `/en` keyframes at 1280x900 were captured at progress 0, 0.62, 0.80, 0.95, and 1.0, matching hero initial, galaxy midpoint, timebar midpoint, final handoff, and section-2 boundary evidence.
- Tablet/mobile and reduced-motion QA confirmed the static process panel displays `block`, exposes five phase headings, and avoids horizontal overflow at 768x1024 and 375x812.
- Manual `.dark` class toggles can be used as a forced-light runtime stress check; in Task 6 the desktop midpoint remained readable on both `/es` and `/en`.
