
## Task 1 - Orbital Timeline state machine

- Kept the existing numeric progress constants as the timing source of truth and added `ORBITAL_TIMELINE_STATES` as a derived vocabulary layer only.
- Documented final-frame expectations beside the timeline phase windows so later visual refinements know that section handoff must finish with no snap: shell opacity at 1, lineScaleY at 1, all labels and markers active, and the handoff ball removed.
- Reused the existing Motion value pipeline and avoided new libraries, new scroll listeners, or unrelated section changes.

## Task 2 - Controlled AFN orbital canvas

- Kept the existing props and canvas lifecycle intact, including Motion progress input, `requestAnimationFrame` cancellation, window resize handling, and `ResizeObserver` disconnect.
- Used AFN lime token probes plus restrained off-white and olive depth, then added a galaxy lock phase and compact receiver-centered fade instead of adding libraries, Three.js, or external particle systems.

## Task 3 - Timebar handoff stabilization

- Derived connector spacing from the receiver radius and widened the phase controls slightly so the receiver, connector, labels, and card read as one AFN information object.
- Kept phase state tied to the existing timing constants and Motion value pipeline, with phase controls revealed from marker progress instead of adding new copy, new metrics, or new dependencies.
- Switched the local Motion alias to full `motion as m` and computed section progress from Motion `scrollY` plus existing section geometry to avoid adding raw scroll listeners.

## Task 3 verification fix - Scroll-driven fallback

- Restored the target-based Motion `scrollYProgress` pipeline and added a scoped desktop CSS scroll-timeline fallback instead of adding scroll listeners or React state loops.
- Rendered the existing phase cards as a stack using current `PROCESS_COPY`, then used scroll-timeline keyframes to show the matching card when browser hydration does not advance React state.


## Task 3 semantic sync fix

- Kept the no-scroll-listener constraint by retaining the IntersectionObserver semantic sync and CSS scroll-timeline visual fallback.
- Removed the unused phase opacity Motion props after stacked cards became controlled by active phase semantics and fallback opacity rules.
- Disabled color transitions only for fallback-managed desktop controls so visual highlight cannot lag behind `data-active` or `aria-current`.


## Task 3 React-owned semantic sync

- Removed the inline semantic sync script and global observer because card/control ARIA and visual active state must remain owned by React render output.
- Kept CSS scroll-timeline only for non-semantic timeline opacity, progress line, markers, connector, and handoff ball; cards and controls derive `aria-hidden`, `data-active`, and `aria-current` from `activePhaseIndex`.
- Updated phase sync to use React state from section geometry via Motion page scroll and React `IntersectionObserver` phase bands, avoiding raw scroll listeners and direct DOM mutation.


## Task 3 single React/Motion progress source

- Replaced the divergent CSS scroll-timeline and IntersectionObserver phase fallbacks with one measured section progress source owned by React/Motion.
- Page-level Motion scroll now computes progress from `sectionRef` bounds and writes both `displayedCinematicProgress` for visuals and `activePhaseIndex` for card/control semantics.
- Removed smoothing for Task 3 because the acceptance target requires the timebar visuals and ARIA/data-active state to agree immediately after programmatic scroll.


## Task 4 - Mobile and reduced-motion static timeline

- Removed the local `MotionConfig reducedMotion="never"` wrapper so `src/app/providers.tsx` remains the source of truth for user reduced-motion preferences.
- Reworked only `StaticProcessAnchor` into a poster-style static Orbital Timeline: existing process headline/body remain in the intro and every existing phase title/body is visible in a vertical list.
- Kept the desktop pinned galaxy/timebar path intact for `min-width: 1260px` without reduced motion, while mobile/tablet and reduced-motion desktop use the static list instead of canvas or pinned cinematic state.
- Used token-based AFN lime/black/white styling and clipped static orbital decoration inside the fallback card rather than adding new copy, metrics, dependencies, or alternate scroll systems.


## Task 4 retry - Reduced-motion anchor precedence

- Kept the non-reduced desktop cinematic anchor at `--task5-timeline-anchor-top`, but promoted the reduced-motion desktop `#proceso` top utility with `!top-[100svh]` so hash navigation targets the static panel instead of the old pinned timeline handoff.
- Added a scoped nested reduced-motion desktop utility to the existing `GreenFieldMorphCanvas` call so the child canvas itself computes to `display: none` during reduced-motion QA while preserving the non-reduced desktop canvas path.


## Task 5 - Test scope decision

- Added `tests/hero-timeline-static-fallback.test.tsx` instead of a no-test rationale because the static/mobile/reduced-motion fallback has deterministic renderable content worth guarding.
- Kept the test at content and semantic-control level only: five static phases, existing Spanish copy, headings, and active fallback phase control.
- Avoided production exports, new dependencies, RAF timing checks, canvas assertions, browser layout measurements, and pixel-perfect animation expectations; Task 6 remains responsible for visual/browser QA.
