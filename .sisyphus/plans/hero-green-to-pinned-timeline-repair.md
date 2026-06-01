# Hero Green To Pinned Timeline Repair

## TL;DR
> **Summary**: Replace the failed separate-process-section transition with one measured hero-origin choreography: the real hero green panel expands to fullscreen, hero copy/model exit naturally, the green field spirals into a ball, and that ball lands exactly at the start of a pinned timeline whose scroll advances only the line/markers.
> **Deliverables**:
> - Shared `HeroTimelineSection` client choreography replacing the current independent `HeroSection -> ProcessSection` handoff.
> - Desktop pinned timeline with fixed shell and derived moving progress line.
> - Mobile/tablet and reduced-motion accessible fallbacks.
> - Frame-by-frame visual evidence and command validation in `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`.
> **Effort**: Large
> **Parallel**: YES - 4 waves
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 4 → Task 5 → Task 6/7 → Task 8 → Final Verification

## Context

### Original Request
The previous result is not good enough. The green moving surface must be the existing hero green area, not a new lower section. On scroll, the hero green part must occupy the full viewport while the 3D asset and text disappear naturally. Once everything is green, the green should transform into a ball through a spiral or similar animation. Once the ball is visibly a ball, it should move to the beginning of the time bar. The time bar must be a pinned/blocked section where scroll only moves the line, similar to the referenced `aerotf` project but with AFN styles. The repair must be checked with screenshots or videos frame-by-frame. Execution should happen in a separate session.

The user also explicitly requested the plan be designed for `gpt-5.5`, not `gpt-5.4`, with no concern for high token usage.

### Interview Summary
- The current implementation is considered a failed halfway version.
- The visual origin is wrong: the current green wipe is a new `ProcessSection` scene rather than the hero panel.
- The current ball morph is insufficient: it disappears/appears rather than feeling like the fullscreen green becomes the ball.
- The current timeline is insufficient: the section scrolls upward instead of reading as a blocked/pinned time bar.
- Visual proof is mandatory; screenshots/video/filmstrip evidence must drive iteration.

### Research Findings
- Current page order in `src/app/[locale]/page.tsx`: `HeroSection -> ProcessSection -> LaptopScrollSection -> Services -> Proof -> FAQ -> CTA`.
- `src/components/sections/hero.tsx` contains the real hero green panel (`panelRef`), hero copy, nav/rule contrast clipping via `createContrastClip`, and `HeroModel`; it is not scroll-synchronized.
- `src/components/sections/hero-model.tsx` owns the Three.js GLTF logo scene and should not be rewritten except for visibility/unmount choreography.
- `src/components/sections/process.tsx` currently owns the separate green wipe, ball-like clip path, and timeline using `motion/react` (`LazyMotion`, `m`, `useReducedMotion`, `useScroll`, `useTransform`) and `useScroll({ target: sectionRef, offset: ['start start', 'end end'] })`.
- `process.tsx` uses desktop `h-[360vh]`, `sticky top-0 h-[100svh]`, `DesktopTimeline` roughly at `left-[20%]`, `top-[15%]`, and a lower always-visible white/timeline block that contributes to the “whole section pulled upward” failure.
- There is no shared client-side scroll owner between the current `hero.tsx` and `process.tsx`.
- Exact command set available: `bun run dev`, `bun run lint`, `bun run test`, `bun run test:smoke`, `bun run build`; review docs also reference `bunx tsc --noEmit`.
- Visual QA is MCP/skill-driven; no checked-in standalone `visual-qa-cli.ts` exists.
- `afn-studio/aerotf` was not publicly reachable. Closest public patterns found:
  - `frogfromlake/aer/services/dashboard/src/lib/components/TimeScrubber.svelte`: fixed scrubber/time bar, derived selection state.
  - `frogfromlake/aer/services/dashboard/src/routes/+page.svelte`: fixed full-bleed stage with fixed scrubber slot.
  - `immich-app/immich/web/src/lib/components/timeline/Scrubber.svelte`: scrubber separated from content scroll; line position derived from scroll.
  - `immich-app/immich/web/src/lib/components/timeline/Timeline.svelte`: scrollable content area owns scroll while scrubber occupies reserved side space.
- Plan-safe remote takeaway: fixed timeline shell + derived moving progress line + one scroll owner. Do not copy styles/domain code.

### Metis Review (gaps addressed)
- Decide breakpoint scope: desktop gets the full choreography; tablet/mobile get simplified non-pinned fallbacks unless explicitly upgraded later.
- Decide reduced motion: no spiral, no pinned trap; static accessible timeline.
- Decide scroll semantics: use tall scroll container + sticky viewport; no JS wheel/touch prevention or body scroll locking.
- Decide architecture: one shared client choreography; no independent `HeroSection` and `ProcessSection` scroll owners.
- Decide old-code removal: replace the independent process green wipe and lower duplicate timeline block.
- Define exact animation stages, destination alignment, and visual evidence acceptance criteria.

## Work Objectives

### Core Objective
Repair the AFN hero-to-timeline experience so the animation visibly begins from the real hero green panel, becomes a full green viewport, spirals into a green ball, and lands on a pinned timeline whose progress line advances while the timeline shell remains visually locked.

### Deliverables
- New or refactored `src/components/sections/hero-timeline.tsx` client component owning the combined hero + transition + pinned timeline choreography.
- Updated `src/app/[locale]/page.tsx` to replace `HeroSection` + `ProcessSection` with the combined section.
- `src/components/sections/hero.tsx` and `src/components/sections/process.tsx` either simplified into compatibility wrappers or retired from page composition; no active independent green wipe remains in `process.tsx`.
- Preserved `src/components/sections/hero-model.tsx` internals; only parent-level visibility/opacity/transform control may change.
- Dedicated evidence package at `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`.

### Definition of Done (verifiable conditions with commands)
- `bunx tsc --noEmit` exits 0.
- `bun run lint` exits 0.
- `bun run test` exits 0 or keeps the existing documented no-test behavior if this repo still has no test files.
- `bun run test:smoke` exits 0 if the smoke script is available and stable; otherwise record exact failure reason in evidence and do not mark final QA passed until browser route checks cover `/es` and `/en`.
- `bun run build` exits 0.
- Desktop visual evidence at `1440x1000` proves: hero panel origin → full green viewport → spiral-to-ball → ball aligned to timeline start → pinned timeline progress only.
- Tablet/mobile evidence at `1024x768` and `390x844` proves no overflow, no inaccessible content, and the selected fallback behavior.
- Reduced-motion evidence proves no spiral/pinned trap and readable timeline content.

### Must Have
- Use `gpt-5.5` for execution/review agents where agent selection allows it; do not optimize for token reduction.
- Load broad context before edits: current source files, previous evidence, this plan, and remote pattern notes.
- Use `motion/react`; do not add `framer-motion` imports or new animation libraries.
- Single scroll progress owner for desktop choreography.
- The green visual source must be measured from or visually continuous with the real hero panel.
- The ball final center must align to the timeline start coordinate from the same layout model used by the timeline.
- Timeline shell remains sticky/fixed in viewport while derived line/markers/content progress changes.
- Every visual issue found in captures must be fixed and recaptured before final review.

### Must NOT Have
- No separate green stage appearing below the hero as the transition origin.
- No duplicated lower white/timeline block that makes the whole section feel pulled upward.
- No JS scroll hijacking: no `wheel`/`touchmove` `preventDefault`, no body scroll lock, no timer-driven fake scrolling.
- No new hardcoded brand colors where CSS variables/tokens exist.
- No unrelated redesign of later sections.
- No rewrite of Three.js internals in `hero-model.tsx` unless a compile/runtime issue forces a minimal fix.
- No manual “looks okay” acceptance without saved evidence.

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.

- Test decision: tests-after + existing project command suite (`bunx tsc --noEmit`, `bun run lint`, `bun run test`, `bun run test:smoke`, `bun run build`).
- QA policy: Every task has agent-executed scenarios.
- Evidence: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-{N}-{slug}.{ext}`.
- Browser route base: detect active dev server port; if none exists, start `bun run dev` and record the chosen URL. Prior evidence used `http://localhost:3001/es`; do not assume port 3000.
- Desktop frame sequence: capture scroll progress frames at 0%, 10%, 20%, 32%, 45%, 58%, 70%, 82%, 92%, 100% of the combined choreography.
- Pinned timeline sequence: capture 0%, 25%, 50%, 75%, 100% through timeline progress after ball handoff.
- Responsive: capture `1440x1000`, `1024x768`, `390x844`.
- Reduced motion: use Playwright/Chrome DevTools reduced-motion emulation and capture route content.

## Execution Strategy

### Parallel Execution Waves
Wave 1: Task 1 baseline/evidence + Task 2 architecture setup can run sequentially only after baseline; no parallel source edits yet.
Wave 2: Task 3 hero-panel choreography then Task 4 spiral/ball alignment; keep one integration owner for shared geometry constants.
Wave 3: Task 5 pinned timeline rebuild then Task 6 responsive/reduced-motion fallback.
Wave 4: Task 7 command validation and Task 8 evidence/final cleanup.

### Dependency Matrix (full, all tasks)
- Task 1: no dependencies; blocks all implementation.
- Task 2: depends on Task 1; blocks Tasks 3-5.
- Task 3: depends on Task 2; blocks Tasks 5-6.
- Task 4: depends on Task 2; blocks Tasks 5-6.
- Task 5: depends on Tasks 3-4; blocks Task 6.
- Task 6: depends on Tasks 3-5; blocks Task 8.
- Task 7: depends on Tasks 3-5; blocks Task 8.
- Task 8: depends on Tasks 6-7.

### Agent Dispatch Summary (wave → task count → categories)
- Wave 1 → 2 tasks → `visual-engineering`, `deep`.
- Wave 2 → 2 tasks → `visual-engineering`, `visual-engineering`.
- Wave 3 → 2 tasks → `visual-engineering`, `unspecified-high`.
- Wave 4 → 2 tasks → `quick`, `writing`.

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [x] 1. Capture corrective baseline and failure evidence

  **What to do**: Create `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`. Capture the current broken behavior before editing: top hero, scroll into current green transition, current ball moment, current timeline behavior, mobile fallback, and reduced-motion route. Record current DOM order and anchor targets. Write `BASELINE.md` with explicit failure observations matching the user complaint.
  **Must NOT do**: Do not edit source. Do not reuse old screenshots as the new baseline without fresh captures.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - needs visual diagnosis and browser captures.
  - Skills: [`visual-qa`] - evidence capture conventions.
  - Omitted: [`landing-builder`] - this is a repair, not a full landing regeneration.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2,3,4,5,6,7,8 | Blocked By: none

  **References**:
  - Plan: `.sisyphus/plans/hero-green-to-pinned-timeline-repair.md` - source of truth.
  - Previous evidence: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md` - compare previous claims against new failures.
  - Page: `src/app/[locale]/page.tsx` - current section order.
  - Components: `src/components/sections/hero.tsx`, `src/components/sections/process.tsx` - current visual origin mismatch.

  **Acceptance Criteria**:
  - [ ] `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/BASELINE.md` exists and lists at least five concrete current failures.
  - [ ] Saved desktop frame sequence at `1440x1000` shows the current separate lower green stage.
  - [ ] Saved timeline frames show whether the whole section moves instead of only line/markers.
  - [ ] Saved mobile and reduced-motion evidence exists.
  - [ ] Browser console errors are recorded as pass/fail.

  **QA Scenarios**:
  ```
  Scenario: Current desktop failure capture
    Tool: Playwright / Chrome DevTools
    Steps: Open /es at detected dev URL, set viewport 1440x1000, capture frames from top through timeline at scrollY positions covering hero start, green transition, ball moment, and timeline.
    Expected: Evidence clearly shows the current wrong visual origin and timeline behavior, or states if a failure is not reproducible.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-1-desktop-baseline-*.png

  Scenario: Current responsive/reduced capture
    Tool: Playwright / Chrome DevTools
    Steps: Capture /es at 390x844 and reduced-motion desktop; record scrollWidth/clientWidth and visible content.
    Expected: Evidence records current fallback state and overflow status without source edits.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-1-responsive-reduced.md
  ```

  **Commit**: NO | Message: n/a | Files: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/**`

- [x] 2. Replace split hero/process architecture with one shared scroll choreography owner

  **What to do**: Create `src/components/sections/hero-timeline.tsx` as the single client component that owns the desktop scroll progress for hero, green morph, ball handoff, and pinned timeline. Move/copy the necessary hero markup from `HeroSection` into this component so the real green panel can be measured and animated in the same coordinate space as the timeline. Update `src/app/[locale]/page.tsx` to render `HeroTimelineSection` instead of separate `HeroSection` and `ProcessSection`. Keep compatibility exports in `hero.tsx`/`process.tsx` if needed, but they must not be composed in the page for this flow.
  **Must NOT do**: Do not keep separate independent `useScroll` owners for hero and process. Do not leave the old process green wipe active below the hero. Do not add a new animation library.

  **Recommended Agent Profile**:
  - Category: `deep` - architectural refactor across section boundaries.
  - Skills: [] - no extra skill needed beyond plan and source context.
  - Omitted: [`visual-qa`] - visual QA comes after there is a working structure.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 3,4,5,6,7,8 | Blocked By: 1

  **References**:
  - Current composition: `src/app/[locale]/page.tsx` - replace first two sections with one combined section.
  - Hero source: `src/components/sections/hero.tsx` - reuse hero copy, nav, panel geometry, `createContrastClip` behavior where still appropriate.
  - 3D model: `src/components/sections/hero-model.tsx` - import and parent-control visibility only.
  - Current process source: `src/components/sections/process.tsx` - reuse timeline copy/data only; remove wrong wipe behavior from active path.
  - Tokens: `src/lib/tokens.ts`, `src/app/globals.css` - preserve CSS variable styling.

  **Acceptance Criteria**:
  - [ ] `src/components/sections/hero-timeline.tsx` exists and is a client component.
  - [ ] `src/app/[locale]/page.tsx` renders the combined section once before `LaptopScrollSection`.
  - [ ] No active page path renders both old `HeroSection` and old `ProcessSection` as separate consecutive transition sections.
  - [ ] Desktop choreography uses one primary `useScroll` source for the combined scene.
  - [ ] Static source inspection confirms no independent process green wipe remains active in the composed route.

  **QA Scenarios**:
  ```
  Scenario: Composition contract
    Tool: Bash + browser evaluate
    Steps: Inspect page imports and render order; open /es and evaluate main section ids/order.
    Expected: First route section is the combined hero/timeline section and there is no separate lower process green-origin section before the timeline.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-2-composition.md

  Scenario: No duplicate scroll owners
    Tool: Bash/search
    Steps: Search relevant section files for useScroll and active green wipe code; document owner file and inactive/removed old code.
    Expected: One desktop choreography owner controls hero-to-timeline progress.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-2-scroll-owner.md
  ```

  **Commit**: NO | Message: `feat: reestructura transición hero timeline` | Files: `src/app/[locale]/page.tsx`, `src/components/sections/hero-timeline.tsx`, optional `src/components/sections/hero.tsx`, `src/components/sections/process.tsx`

- [x] 3. Implement hero-panel fullscreen expansion and natural hero content exit

  **What to do**: In `HeroTimelineSection`, define a measured desktop stage where the visible green hero panel expands from its actual hero bounds to cover the full viewport. The hero text, nav contrast layer, rule, and `HeroModel` must fade/translate/soft-blur out during the expansion before the full-green stage completes. Use `motion/react` transforms from the shared scroll progress. Choose these desktop progress ranges exactly unless a measured capture proves they need minor tuning: `0.00-0.18` hero normal/hold, `0.18-0.42` green panel expands to fullscreen, `0.22-0.40` hero text/model exit, `0.42-0.52` full green hold.
  **Must NOT do**: Do not fake the origin with a separate green rectangle starting below hero. If an overlay is necessary for technical reasons, it must be positioned from measured hero panel bounds and documented as a projection of the actual panel.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - precision motion and measured layout.
  - Skills: [`frontend-ui-ux`] - animation taste and interaction quality.
  - Omitted: [`landing-builder`] - avoid broad landing regeneration.

  **Parallelization**: Can Parallel: CONDITIONAL | Wave 2 | Blocks: 5,6,7,8 | Blocked By: 2 | Can run alongside Task 4 only if one integrator resolves shared constants.

  **References**:
  - Real panel behavior: `src/components/sections/hero.tsx` symbols `panelRef`, `createContrastClip`.
  - Model import: `src/components/sections/hero-model.tsx` component `HeroModel`.
  - Existing motion convention: `src/components/sections/process.tsx` use of `motion/react` and reduced-motion handling.

  **Acceptance Criteria**:
  - [ ] At desktop 1440x1000, frames show the green surface begins exactly where the hero panel is visible at top of page.
  - [ ] At transition midpoint, hero text and model are partially/fully exiting smoothly with no abrupt pop.
  - [ ] At full-green hold, viewport is fully green with no white timeline visible yet and no hero asset/copy still awkwardly visible.
  - [ ] No horizontal overflow is introduced.

  **QA Scenarios**:
  ```
  Scenario: Hero origin and full green coverage
    Tool: Playwright / Chrome DevTools
    Steps: Capture desktop 1440x1000 frames at transition progress 0%, 18%, 30%, 42%, 52%.
    Expected: The green panel expands from the hero panel bounds into full viewport green; no lower-section green origin appears.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-3-hero-green-origin-*.png

  Scenario: Natural content exit
    Tool: Playwright / Chrome DevTools
    Steps: Capture frames at 22%, 30%, 40% and inspect hero copy/model opacity/position/blur.
    Expected: Text and 3D model exit gradually; no hard visibility toggle or forced-looking jump.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-3-content-exit.md
  ```

  **Commit**: NO | Message: `feat: anima panel verde real del hero` | Files: `src/components/sections/hero-timeline.tsx`, optional `src/components/sections/hero.tsx`

- [x] 4. Implement spiral green-to-ball morph and exact ball-to-timeline alignment

  **What to do**: After the full-green hold, animate the green viewport into a ball using a chosen spiral-like approach: render a green overlay field with a CSS/SVG mask or layered conic/radial clip that visually curls inward while shrinking into a circular ball. Use `motion/react` transforms for opacity, scale, rotation, clip/mask stops, and position. Exact desktop ranges: `0.52-0.68` spiral contraction from full green to ball, `0.68-0.78` ball travel to timeline start, `0.78` ball center equals timeline start coordinate. Compute timeline start and ball destination from one shared layout model (`timelineStartX`, `timelineStartY`) rather than duplicating magic constants.
  **Must NOT do**: Do not hard-cut from full green to a dot. Do not land the ball near but misaligned with the time bar. Do not use a second green dot as a proxy if the fullscreen green is still visible.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - complex visual morph and alignment.
  - Skills: [`frontend-ui-ux`] - high-quality animation judgment.
  - Omitted: [] - no external API/library research needed.

  **Parallelization**: Can Parallel: CONDITIONAL | Wave 2 | Blocks: 5,6,7,8 | Blocked By: 2,3 | Should be integrated by the same owner as Task 3 if possible.

  **References**:
  - Current failed ball code: `src/components/sections/process.tsx` green clip/dot transforms - use only as anti-pattern/reference.
  - Timeline destination: new shared layout constants in `src/components/sections/hero-timeline.tsx`.
  - Tokens: `src/app/globals.css` CSS vars for accent green.

  **Acceptance Criteria**:
  - [ ] Frame sequence shows a continuous spiral/curl/contraction from fullscreen green into one ball.
  - [ ] No frame shows two competing green balls or a ball detached from a still-full green field.
  - [ ] Ball final center aligns with the timeline line start/first node within 4 CSS pixels at 1440x1000.
  - [ ] The first timeline marker uses or receives the ball visually; the ball does not vanish before alignment.

  **QA Scenarios**:
  ```
  Scenario: Spiral morph continuity
    Tool: Playwright / Chrome DevTools screenshot sequence or video
    Steps: Capture frames at progress 52%, 56%, 60%, 64%, 68%.
    Expected: Full green field visibly curls/contracts into one circular ball; no cut.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-4-spiral-morph-*.png

  Scenario: Ball alignment measurement
    Tool: Browser evaluate + screenshot
    Steps: At progress 78%, measure ball bounding box center and timeline start/first-node center from DOM refs.
    Expected: Delta X and Y are each <= 4 CSS px; screenshot visually confirms alignment.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-4-ball-alignment.json
  ```

  **Commit**: NO | Message: `feat: transforma verde en bola de timeline` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 5. Rebuild timeline as pinned shell with derived moving line only

  **What to do**: Replace the active timeline implementation with a fixed/sticky shell inside the combined choreography. The shell remains visually locked after ball handoff. Scroll progress after `0.78` advances only the vertical line scale/position, active node states, and phase content. Desktop progress ranges: `0.78-0.84` timeline intro lock, `0.84-1.00` line progresses through the three phases. The timeline container may use tall scroll height, but the viewport composition must be sticky. Keep three AFN phases unless content evidence requires unchanged copy from current `process.tsx`.
  **Must NOT do**: Do not animate the entire section upward. Do not keep the old lower always-visible `DesktopTimeline` block. Do not copy Aer/Immich styles, names, or domain logic.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - pinned scroll interaction and timeline layout.
  - Skills: [`frontend-ui-ux`] - interaction clarity.
  - Omitted: [`librarian`] - remote research already completed.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 6,7,8 | Blocked By: 3,4

  **References**:
  - Remote pattern: fixed shell + derived progress line from `frogfromlake/aer` and `immich-app/immich` research in plan context.
  - Current process content: `src/components/sections/process.tsx` - reuse phase copy/data as needed.
  - Current section order: `src/app/[locale]/page.tsx` - combined section must still precede `LaptopScrollSection`.

  **Acceptance Criteria**:
  - [ ] During timeline scroll, the timeline shell top/major layout coordinates remain stable in viewport screenshots.
  - [ ] Only the line, active marker, and phase content states change across timeline scroll frames.
  - [ ] Browser measurement at 25%, 50%, 75% timeline progress shows shell bounding rect top varies by <= 2 CSS px while line progress changes.
  - [ ] `#proceso` or the chosen process anchor lands on a readable timeline state, not a blank full-green frame.

  **QA Scenarios**:
  ```
  Scenario: Pinned timeline shell
    Tool: Playwright / Chrome DevTools
    Steps: Capture frames at timeline progress 0%, 25%, 50%, 75%, 100%; measure shell top and line height/progress.
    Expected: Shell remains fixed; line/marker/content progress changes.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-5-pinned-timeline.json

  Scenario: No whole-section pull
    Tool: Playwright / Chrome DevTools video/filmstrip
    Steps: Scroll slowly through the timeline range and record filmstrip/video.
    Expected: The user does not visually drag a whole white section upward; the time bar reads blocked/pinned.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-5-pinned-timeline-filmstrip.md
  ```

  **Commit**: NO | Message: `feat: bloquea timeline con línea progresiva` | Files: `src/components/sections/hero-timeline.tsx`, optional `src/components/sections/process.tsx`

- [x] 6. Implement responsive and reduced-motion fallbacks

  **What to do**: Desktop (`min-width` matching existing `md`/`lg` behavior; choose `lg` for full choreography if tablet quality is poor) gets full pinned choreography. Tablet/mobile get a simplified readable sequence: hero normal, no complex spiral pinned trap, static or lightly animated timeline. Reduced-motion gets immediate readable static timeline and no spiral/morph/pinned scroll trap. Ensure anchors work on `/es` and `/en` and no horizontal overflow exists.
  **Must NOT do**: Do not force the complex desktop spiral onto narrow screens if it causes clipping, timing gaps, or inaccessible content. Do not hide content for reduced-motion users.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - responsive motion adaptation.
  - Skills: [`visual-qa`] - breakpoint and reduced-motion evidence.
  - Omitted: []

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 7,8 | Blocked By: 3,4,5

  **References**:
  - Reduced-motion current notes: `.sisyphus/notepads/hero-timeline-transition/learnings.md` - previous hydration/reduced-motion pitfalls.
  - Global reduced-motion: `src/app/globals.css`.
  - Current fallback patterns: `src/components/sections/process.tsx` static timeline branch.

  **Acceptance Criteria**:
  - [ ] `390x844` route is readable with no horizontal overflow.
  - [ ] `1024x768` route is readable and either uses the full choreography cleanly or the documented fallback.
  - [ ] Reduced-motion desktop renders accessible timeline content without sticky trap or spiral.
  - [ ] No hydration mismatch or console runtime error appears.

  **QA Scenarios**:
  ```
  Scenario: Mobile/tablet readability
    Tool: Playwright / Chrome DevTools
    Steps: Capture /es at 390x844 and 1024x768; evaluate documentElement.scrollWidth <= innerWidth; capture relevant section frames.
    Expected: Content readable, no horizontal overflow, fallback behavior matches documented design.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-6-responsive.md

  Scenario: Reduced motion
    Tool: Playwright / Chrome DevTools
    Steps: Emulate prefers-reduced-motion: reduce; open /es and /en; capture hero/timeline region.
    Expected: No spiral/pinned trap; timeline content is immediately readable and scrollable.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-6-reduced-motion.md
  ```

  **Commit**: NO | Message: `feat: adapta transición a responsive y reduced motion` | Files: `src/components/sections/hero-timeline.tsx`, optional `src/app/globals.css`

- [x] 7. Run validation commands and static anti-regression checks

  **What to do**: Run the full validation set and record exact outputs. Search for disallowed patterns: active `framer-motion` imports, active duplicate process green wipe, wheel/touch scroll hijacking, hardcoded non-token greens introduced by the repair, and leftover Playwright temp artifacts. Fix failures if they are within scope.
  **Must NOT do**: Do not skip a failing command without writing the exact blocker and compensating evidence. Do not run formatters that rewrite unrelated files.

  **Recommended Agent Profile**:
  - Category: `quick` - command validation and focused fixes.
  - Skills: []
  - Omitted: [`visual-qa`] - visual QA is covered in Tasks 1/6/8.

  **Parallelization**: Can Parallel: YES | Wave 4 | Blocks: 8 | Blocked By: 3,4,5,6

  **References**:
  - Scripts: `package.json`.
  - Commands from research: `bunx tsc --noEmit`, `bun run lint`, `bun run test`, `bun run test:smoke`, `bun run build`.
  - Previous cleanup pitfall: `.playwright-mcp/` should not remain in git status.

  **Acceptance Criteria**:
  - [ ] `bunx tsc --noEmit` result recorded.
  - [ ] `bun run lint` result recorded.
  - [ ] `bun run test` result recorded.
  - [ ] `bun run test:smoke` result recorded or blocker documented.
  - [ ] `bun run build` result recorded.
  - [ ] Static anti-regression checklist passes or all failures are fixed.

  **QA Scenarios**:
  ```
  Scenario: Command validation
    Tool: Bash
    Steps: Run bunx tsc --noEmit; bun run lint; bun run test; bun run test:smoke; bun run build.
    Expected: Required commands exit 0, or documented existing no-test behavior is explicitly accepted with route QA coverage.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-7-command-results.md

  Scenario: Static anti-regression search
    Tool: Grep/Bash
    Steps: Search source for framer-motion imports, preventDefault wheel/touch handlers, duplicate active ProcessSection wipe, and new hardcoded green hex values.
    Expected: No disallowed pattern remains active.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-7-static-checks.md
  ```

  **Commit**: NO | Message: `fix: valida transición hero timeline` | Files: source files touched by fixes, `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-7-*`

- [x] 8. Produce final visual QA package and implementation summary

  **What to do**: Produce final `VISUAL-QA.md` and `IMPLEMENTATION-SUMMARY.md` in `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`. Include links/paths to all frame sequences, measurements, route checks, reduced-motion checks, and command outputs. Clean temporary artifacts. Prepare a concise handoff for final reviewers.
  **Must NOT do**: Do not claim pass if any required frame sequence is missing. Do not delete useful evidence. Do not mark final wave complete before all four final review agents approve and user explicitly accepts if the active plan runner requires approval.

  **Recommended Agent Profile**:
  - Category: `writing` - evidence synthesis and handoff.
  - Skills: [`visual-qa`] - report conventions.
  - Omitted: []

  **Parallelization**: Can Parallel: YES | Wave 4 | Blocks: Final Verification | Blocked By: 6,7

  **References**:
  - Evidence examples: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md`, `.sisyphus/evidence/hero-timeline-transition/IMPLEMENTATION-SUMMARY.md`.
  - Corrective evidence folder: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`.

  **Acceptance Criteria**:
  - [ ] `VISUAL-QA.md` states PASS/FAIL for origin correctness, full green viewport, spiral morph, ball alignment, pinned timeline, mobile/tablet, reduced-motion, overflow, console errors.
  - [ ] `IMPLEMENTATION-SUMMARY.md` lists changed files, final architecture, command results, route checks, and known non-blocking notes.
  - [ ] `git status --short` contains no unintended temp browser artifacts such as `.playwright-mcp/`.
  - [ ] Evidence package is sufficient for a new session to review without re-running all captures.

  **QA Scenarios**:
  ```
  Scenario: Evidence completeness audit
    Tool: Bash/Read
    Steps: List evidence folder and inspect summary files for required sections and artifact references.
    Expected: Every acceptance category has a concrete artifact path and PASS/FAIL status.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-8-evidence-audit.md

  Scenario: Clean handoff status
    Tool: Bash
    Steps: Run git status --short and verify only intentional source/evidence/plan files are present.
    Expected: No temporary Playwright/MCP artifacts; changed source files match implementation summary.
    Evidence: .sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-8-git-status.md
  ```

  **Commit**: NO | Message: `docs: documenta qa transición hero timeline` | Files: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/**`

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.

- [x] F1. Plan Compliance Audit — oracle
  - Verify every user complaint is directly addressed by source changes and evidence.
  - Reject if the green origin is still a lower-section fake.

- [x] F2. Code Quality Review — unspecified-high
  - Verify one scroll owner, `motion/react` consistency, no scroll hijacking, no hydration/reduced-motion regressions, no unnecessary Three.js rewrite.

- [x] F3. Real Manual QA — unspecified-high (+ playwright)
  - Reproduce `/es` and `/en`, desktop frame sequence, timeline pinned behavior, mobile/tablet, reduced motion, and console checks.

- [x] F4. Scope Fidelity Check — deep
  - Verify the implementation fixes the requested animation only and does not drift into unrelated landing redesign or Aer/Immich cloning.

## Commit Strategy
- Do not commit during implementation unless user asks.
- If user asks to commit, use `commit-policy`: Spanish semantic message, authorized personal author, no co-author trailers.
- Suggested commit message after a clean implementation: `fix: rehace transición hero timeline de afn`.

## Success Criteria
- The first green motion visibly starts from the existing hero green panel.
- Hero text and 3D asset exit gracefully before/during fullscreen green coverage.
- The viewport becomes entirely green before the morph.
- The green field spirals/contracts into one ball, without a hard cut.
- The ball lands exactly on the start of the timeline bar.
- The timeline section reads pinned/blocked; scroll advances only line/markers/content state.
- Mobile/tablet/reduced-motion are accessible and not broken by desktop choreography.
- All command and visual evidence is saved under `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/`.
