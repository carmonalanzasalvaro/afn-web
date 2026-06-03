# Timeline + Galaxy Refinement Iteration

## TL;DR
> **Summary**: Iterate the already-approved hero → green field → galaxy → dot → centered timeline sequence so it feels more premium, starts responding immediately to scroll, resists fast-scroll skipping, feels less stalled on full green, becomes more galaxy-like during collapse, and composes into a higher full-section timeline.
> **Deliverables**:
> - Baseline capture of the current committed sequence before refinement.
> - Shorter perceived full-green dwell by introducing subtle particle matter earlier after the accepted green arrival.
> - Normalized/smoothed shared cinematic progress so the first scroll produces visible motion and fast wheel/trackpad bursts do not visually skip the galaxy/timeline story.
> - GPT‑5.5/context-clean execution packet so the plan can be run in a new session without relying on this conversation.
> - Stronger deterministic Canvas galaxy formation with smoother, non-linear, more spiral-shaped motion.
> - Spiral-in condensation where particles keep rotating while collapsing into the injected dot.
> - Higher centered timeline receiver and a vertical line/marker system that traverses the pinned section, not just the lower half.
> - Dense filmstrip + DOM metric QA across desktop, short desktop, breakpoint, tablet, mobile, and reduced-motion contexts.
> **Effort**: Large
> **Parallel**: YES - 4 waves
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 4 → Task 6 → Final Verification

## Context

### Context-Free Execution Packet for GPT‑5.5
This plan is intentionally self-contained. A fresh GPT‑5.5 session must be able to execute it without reading this conversation history.

**One-sentence mission**: improve the existing, already-good AFN hero transition so it responds immediately to scroll, avoids fast-scroll skipping, forms a more convincing rotating green galaxy, spirals inward into a dot, and injects into a higher centered timeline that spans the full pinned section.

**Current baseline committed before this plan**:
- Last known pushed commit after prior work: `3549172 docs: registra evidencias hero timeline`.
- The previous implementation was accepted and pushed; this plan is a refinement, not a rebuild.
- The existing result should be treated as visually good and directionally correct.

**Primary files to read first in a new session**:
1. `src/components/sections/hero-timeline.tsx`
2. `src/components/ui/green-field-morph-canvas.tsx`
3. `.sisyphus/plans/timeline-galaxy-refinement.md`
4. `.sisyphus/evidence/hero-timeline-transition/IMPLEMENTATION-SUMMARY.md`
5. `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md`
6. `.sisyphus/evidence/hero-timeline-transition/final-blocker-fixes/reduced-motion-section-hydration-followup.md`

**Do not load unless debugging a specific regression**:
- old screenshots en masse;
- entire prior task transcripts;
- unrelated `.sisyphus/evidence/*` folders;
- `.opencode/` skill source;
- unrelated landing sections.

**Current implementation facts discovered during planning**:
- Active route renders `HeroTimelineSection` from `src/app/[locale]/page.tsx`.
- `hero-timeline.tsx` currently uses `useScroll({ target: sectionRef, offset: ["start start", "end end"] })` and feeds raw `scrollYProgress` directly into transforms and Canvas.
- Desktop section height is currently around `420vh`; sticky scene is `100svh`, so effective scrub is around `320vh`.
- Current phase constants include: `HERO_HOLD_END = 0.18`, `GREEN_FULLSCREEN_START = 0.42`, `GREEN_HOLD_END = 0.52`, `SPIRAL_MORPH_END = 0.68`, `BALL_TRAVEL_END = 0.78`, `TIMELINE_START_X_PERCENT = 50`, `TIMELINE_START_Y_PERCENT = 56`, `TIMELINE_INTRO_LOCK_END = 0.84`.
- The initial scroll feels inert mainly because visible motion is held until around progress `0.18+`.
- Fast scroll can skip the story because transforms and Canvas consume raw progress; Canvas batches draw calls but does not smooth/cap progress.
- Current timeline reads lower-half because receiver starts at `56%`, line begins at `calc(56% + 2.5rem)`, and markers are `56% / 69% / 82%`.
- Current Canvas condensation damps orbital motion by `(1 - condensationEase)` and lerps to static compact angles, which creates direct collapse instead of spiral-in.

**Non-negotiable user intent**:
- “Resultado mejor, no diferente.”
- Keep the previous direction; do not redesign.
- Timeline starts higher and traverses the whole section.
- Galaxy remains green-field-derived and gets more galaxy-like/smooth.
- During condensation, the galaxy keeps rotating while collapsing.
- Full-green should no longer feel like a loading/blank state.
- First scroll must show animation response; fast scroll should not skip the visual story.

**Default implementation strategy if uncertain**:
1. Preserve `GREEN_FULLSCREEN_START = 0.42`.
2. Reduce/repurpose initial hold so visible response starts by raw progress `0.02–0.04`.
3. Create one shared displayed/cinematic progress source consumed by hero transforms, Canvas, dot, and timeline.
4. Smooth/cap large raw progress deltas visually; do not block native scroll.
5. Start subtle particle emergence around `0.45–0.47`.
6. Improve Canvas spiral target math and spiral-in condensation.
7. Move receiver Y from `56%` into `42–46%` band after QA.
8. Extend timeline line across the pinned scene and recompose cards/intro with DOM overlap metrics.

**Session hygiene for GPT‑5.5**:
- Keep active context small: read only the files listed above plus task evidence for the current task.
- After each implementation task, write a compact checkpoint in that task’s evidence folder before continuing.
- If context grows too large, compact to: constants changed, files changed, phase table, QA pass/fail, unresolved blockers, next task.
- Never depend on memory of previous chat turns; write facts into evidence.

### Original Request
After the previous `hero-timeline-transition` implementation was completed, committed, and pushed, the user requested a refinement rather than a redesign. The current result is “genial” and on the right path, but the timeline section must start higher, the timeline must traverse the whole section instead of reading as lower-half-only, the galaxy endpoint must move accordingly, condensation should keep the galaxy rotating instead of particles going directly to center, the whole sequence should be smoother and more galaxy-shaped, and the full-green screen currently lasts long enough to feel like the site may not have loaded. The user also observed that the first scroll moves the scrollbar before the animation meaningfully starts, and that very fast scrolling can skip the entire animation; the implementation should normalize the animation for different scroll speeds without feeling like native scrolling is broken.

### Interview Summary
- Direction: improve the existing approved direction, not replace it.
- Green dwell decision: **Galaxia antes** — keep the accepted green arrival but introduce particle/galaxy matter earlier after arrival.
- Scroll normalization decision: implement a shared displayed/cinematic progress layer that starts visible motion near the first useful scroll and smooths/caps large progress jumps; do not block native scroll or trap the user.
- Quality bar: “super currada”, token budget secondary, visual polish primary.
- Scope: targeted hero/timeline/canvas refinement with heavy QA.

### Metis Review (gaps addressed)
- Preserve accepted architecture and green arrival; avoid redesign scope creep.
- Make the new timing table explicit before edits.
- Treat `0.42 -> 0.52` as the perceived dead zone; improve it by earlier particle emergence instead of moving the accepted `0.42` arrival.
- Move receiver, line, markers, cards, intro, and hash anchor as one coordinated composition change.
- Require spiral-in condensation with continued angular motion, staggered radial convergence, and no direct linear collapse.
- Require filmstrip/frame sampling because screenshots alone cannot prove continued rotation.
- Re-run DOM overlap matrices because moving the timeline higher invalidates the previous Task 7 proof.
- Add explicit first-scroll and fast-scroll QA because the current raw `scrollYProgress` mapping has a long initial inert range and can skip intermediate frames on large deltas.

## Work Objectives

### Core Objective
Refine the active scroll sequence into one continuous premium motion story: **first scroll creates immediate visual response → accepted green arrival → earlier living particle field → more legible rotating galaxy → spiral-in condensation → dot injection into a higher full-section centered timeline**, without making it feel like a different concept or hijacking native scroll.

### Deliverables
- Source changes limited to:
  - `src/components/sections/hero-timeline.tsx`
  - `src/components/ui/green-field-morph-canvas.tsx`
- Evidence under `.sisyphus/evidence/timeline-galaxy-refinement/`.
- No copy rewrite, no new assets, no new dependencies, no token/brand parser changes.

### Definition of Done (verifiable conditions with commands)
- `bunx tsc --noEmit` exits 0.
- `bun run lint` exits 0.
- `bun run test` exits 0, including documented no-test-files behavior if unchanged.
- `bun run test:smoke` exits 0, including documented no-test-files behavior if unchanged.
- `bun run build` exits 0, with known Next multi-lockfile warning allowed if unchanged.
- Browser QA proves `/es` and `/en` normal-motion desktop have no console errors and no horizontal overflow.
- Browser QA proves `/es` and `/en` reduced-motion have no hydration mismatch, no console errors, static timeline visible, and visible Canvas count `0` inside `[data-section="hero-timeline"]`.
- Browser QA proves first-scroll response: at small progress samples such as `0.02`, `0.04`, and `0.08`, at least one visible cinematic property has begun changing from the top state without breaking the hero opening.
- Browser QA proves fast-scroll resilience: wheel/trackpad/PageDown bursts do not skip directly from top/green to final timeline without intermediate visible Canvas/galaxy/timeline states being rendered by the shared displayed progress.
- Filmstrip evidence proves condensation keeps angular rotation while radius decreases.
- DOM metrics prove timeline/card/intro/axis/receiver overlaps remain `0px²` or below a documented tiny tolerance across required cinematic viewports.
- Static search confirms no `framer-motion`, no SVG/PNG/WebP/Lottie galaxy asset, no generic purple/pink AI gradient, no `as any`, no `as unknown`, no `@ts-ignore`, no `console.log`, and no edits to `src/lib/brand.ts`, `src/lib/tokens.ts`, lockfiles, or `.opencode/`.

### Must Have
- Preserve the current successful visual language and architecture.
- Make the animation respond visibly near the first useful scroll; the old `0.00 -> 0.18` inert feel must be removed or repurposed.
- Use one shared displayed/cinematic progress source for hero transforms, Canvas, dot, and timeline if smoothing/capping is introduced; avoid separate Canvas-only lag that desynchronizes the dot/receiver.
- Use visual progress damping/max-delta catch-up rather than preventing native scroll, with a strict bounded catch-up duration.
- Preserve accepted fullscreen green arrival around progress `0.42`.
- Reduce perceived blank/full-green dwell by starting subtle particle emergence around `0.45–0.47`, subject to visual QA.
- Keep all galaxy/dot motion deterministic Canvas 2D math.
- Make the galaxy read more clearly as a rotating, flattened spiral field before condensation.
- During condensation, particles must spiral inward with continuing angular motion and staggered radial convergence.
- Move the centered receiver higher than current `56%`, with a default target band of `42–46%` viewport height unless QA proves a nearby value works better.
- Extend the timeline line so it visually traverses the pinned scene: target line top in the upper third and line bottom near the lower safe margin.
- Recompose marker/card/intro positions so the full-section line does not overlap text/cards at `1440x900`, `1366x768`, `1280x800`, `1280x720`, `1280x650`, `1260x700`, and `1260x650`.
- Keep mobile/tablet and reduced-motion as clean static experiences.

### Must NOT Have
- Do not redesign the page, change copy, change brand tokens, add sections, or alter unrelated landing sections.
- Do not move the accepted green arrival earlier/later unless evidence proves absolutely necessary; prefer earlier particle emergence after arrival.
- Do not bring back a central SVG/PNG/Lottie galaxy or static orbit-ellipse fake.
- Do not add dependencies or animation frameworks.
- Do not use per-frame React state updates for Canvas motion.
- Do not create a flashy sci-fi/starscape direction, purple/pink/blue SaaS gradients, or unrelated colors.
- Do not accept screenshots alone for overlap or rotation validation.
- Do not hijack, block, or trap native scroll to force users through the animation.
- Do not apply scroll smoothing in reduced-motion mode; reduced-motion must remain static/readable.
- Do not smooth only the Canvas while DOM timeline/dot continue using raw scroll, unless evidence proves there is no desynchronization.
- Do not leave `.playwright-mcp/`, `.sisyphus/boulder.json`, lockfile drift, or opencode config drift.

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: tests-after + dense browser visual QA; existing Vitest no-test behavior is acceptable only if command exits 0 and is documented.
- QA policy: every task has agent-executed scenarios.
- Evidence root: `.sisyphus/evidence/timeline-galaxy-refinement/`.
- Temporal proof: condensation rotation requires sampled frames/filmstrip, not just a before/after screenshot.
- Layout proof: timeline repositioning requires DOM rectangle intersection metrics, not visual judgment alone.
- Scroll proof: first-scroll and fast-scroll behavior must be tested with wheel bursts, PageDown, Home/End, and hash navigation; do not rely only on slow manual scroll.

### Required Scroll Phase Samples
- Baseline/first-scroll/hero: `0.00`, `0.02`, `0.04`, `0.08`, `0.12`, `0.18`, `0.22`, `0.30`, `0.40`, `0.42`.
- Shortened green dwell / early matter: `0.44`, `0.46`, `0.48`, `0.50`, `0.52`.
- Galaxy formation: `0.56`, `0.60`, `0.64`, `0.68`.
- Rotating condensation: `0.70`, `0.72`, `0.74`, `0.76`, `0.78`.
- Timeline activation: `0.80`, `0.84`, `0.88`, `0.92`, `0.95`, `0.96`, `1.00`.

### Required Viewports
- Cinematic desktop: `1920x1080`, `1440x900`, `1366x768`, `1280x800`, `1280x720`, `1280x650`.
- Breakpoint boundary: `1260x700`, `1260x650`, `1259x800`.
- Tablet/mobile fallback: `1024x768`, `768x1024`, `390x844`, `375x667`, `320x568`.
- Reduced motion: `1440x900`, `1280x800`, `390x844` for both `/es` and `/en` where feasible.

### DOM Metrics Required
- `document.documentElement.scrollWidth <= window.innerWidth`.
- Section/sticky shell rects.
- Receiver center vs dot center at handoff: `deltaX <= 2px`, `deltaY <= 2px` unless a documented visual tolerance is superior.
- Timeline line top/bottom/height; line should begin in upper/mid scene and extend near the lower safe margin.
- Marker centers and ordering.
- Intro/card/card/axis/receiver intersections: target `0px²`; any allowed tolerance must be justified and visually invisible.
- Static fallback visibility and phase-card count.
- Visible Canvas count under reduced motion.
- Proof marquee remains pinned under reduced motion after the prior hydration fix.
- Raw scroll progress vs displayed/cinematic progress when smoothing is enabled; max visual lag/catch-up duration must be recorded.

### Context Compaction Protocol
At the end of Tasks 1, 3, 4, and 6, write a checkpoint in that task evidence with:
- Invariants preserved.
- Files changed.
- Current phase table.
- Known failures still open.
- Screenshot/filmstrip/metrics paths.
- Next task input summary.

### GPT‑5.5 Execution Discipline
- Execute tasks in order unless the dependency matrix explicitly permits parallel work.
- Each task prompt should include this plan path and the relevant task number; do not paste the entire plan into subagents unless needed.
- Prefer concrete DOM/browser metrics over qualitative claims.
- Keep one short `CHECKPOINT.md` per task with the exact state a fresh session would need.
- Before any compaction or handoff, update the active task evidence with:
  - current constants;
  - files changed;
  - commands run and results;
  - browser QA matrix status;
  - remaining blockers.
- If a task discovers that the plan references line numbers drifted, use symbol/selector intent over stale line numbers and record the drift in evidence.

## Execution Strategy

### Parallel Execution Waves
Wave 1: Task 1 only — current committed baseline and timing table before edits.
Wave 2: Tasks 2 and 3 after baseline — scroll/timing normalization and galaxy math can be developed together but must merge through one visual pass.
Wave 3: Tasks 4 and 5 after motion math — timeline composition and fallbacks/static guardrails.
Wave 4: Task 6 recursive visual QA and stabilization.

### Dependency Matrix (full, all tasks)
- Task 1 blocks Tasks 2-6.
- Task 2 blocked by Task 1; blocks Tasks 3, 4, 5, and 6 because all downstream transforms must consume the same displayed/cinematic progress contract.
- Task 3 blocked by Tasks 1 and 2; blocks Tasks 4 and 6.
- Task 4 blocked by Task 3 because receiver position and handoff path must match the new spiral-in endpoint; blocks Task 6.
- Task 5 blocked by Tasks 2-4 for final reduced-motion/mobile checks; can start static scans earlier after Task 2.
- Task 6 blocked by Tasks 2-5.

### Agent Dispatch Summary
- Wave 1 → 1 task → visual-engineering.
- Wave 2 → 2 tasks → visual-engineering.
- Wave 3 → 2 tasks → visual-engineering + unspecified-high.
- Wave 4 → 1 task → visual-engineering.

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [x] 1. Capture current baseline and freeze the refinement timing table

  **What to do**: From `/home/alvaro/AFN/web-workspace/workspace/afn`, verify the current committed state after `3549172 docs: registra evidencias hero timeline`. Capture the existing sequence before edits at the required phase samples around first-scroll `0.00 -> 0.18`, green dwell `0.42 -> 0.52`, condensation `0.68 -> 0.78`, and timeline `0.84 -> 1.00`. Record the current constants and compute a proposed target timing/progress table before touching source. Use the current code as baseline, not older `hero-green-to-pinned-timeline-repair` evidence.
  **Must NOT do**: Do not edit source in this task. Do not rely only on old screenshots. Do not change git state.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: visual baseline and timing judgment.
  - Skills: [`visual-qa`, `ui-ux-pro-max`] - Dense capture and motion/UX guardrails.
  - Omitted: [`landing-builder`] - This is a targeted refinement, not a new landing.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: Tasks 2-6 | Blocked By: none

  **References**:
  - Context-free packet: `.sisyphus/plans/timeline-galaxy-refinement.md:16-79` - read first in a clean GPT‑5.5 session.
  - Current plan baseline: `.sisyphus/plans/hero-timeline-transition.md:34-62` - original invariant and success criteria.
  - Current summary: `.sisyphus/evidence/hero-timeline-transition/IMPLEMENTATION-SUMMARY.md:84-90` - phase mapping and preserved invariants from last accepted pass.
  - Current QA: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md:36-59` - accepted viewport matrix and DOM overlap proof.
  - Source constants: `src/components/sections/hero-timeline.tsx:100-129` - current timing/position control surface.
  - Scroll source: `src/components/sections/hero-timeline.tsx:440-443` - current raw `useScroll({ offset: ["start start", "end end"] })` mapping.
  - Section height/sticky shell: `src/components/sections/hero-timeline.tsx:536-538` - current `420vh` section and `100svh` sticky viewport.
  - Canvas subscription: `src/components/ui/green-field-morph-canvas.tsx:248-298` - currently batches redraws but does not smooth progress.

  **Acceptance Criteria**:
  - [ ] Evidence folder `.sisyphus/evidence/timeline-galaxy-refinement/task-1-baseline/` exists.
  - [ ] Baseline screenshots or frame captures exist for phases `0.00`, `0.02`, `0.04`, `0.08`, `0.12`, `0.18`, `0.42`, `0.46`, `0.50`, `0.52`, `0.68`, `0.72`, `0.76`, `0.78`, `0.88`, `0.95`, `1.00` at `1440x900` and `1280x800`.
  - [ ] Baseline report documents current constants and proposed target table:
    - keep `GREEN_FULLSCREEN_START = 0.42`;
    - start visible particle emergence target `0.45–0.47`;
    - start some visible cinematic response by `0.02–0.04` without rushing the hero;
    - replace the old inert hold with a shorter opening beat or immediate subtle motion;
    - if smoothing is implemented, define raw-progress vs displayed-progress behavior and max catch-up duration;
    - keep or slightly rebalance galaxy formed target near `0.66–0.68`;
    - keep handoff target near `0.78` unless timeline move requires a small adjustment;
    - move receiver target to `42–46%` viewport Y;
    - extend timeline line across upper/mid-to-lower scene.
  - [ ] Report confirms no source files changed.
  - [ ] `CHECKPOINT.md` exists and contains the compact state needed for a fresh GPT‑5.5 session to continue Task 2 without prior chat context.

  **QA Scenarios**:
  ```
  Scenario: Baseline dead-green perception
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900 and 1280x800; capture phases 0.42/0.46/0.50/0.52; record visible Canvas alpha/visibility and screenshot filenames.
    Expected: Baseline proves why the old 0.42->0.52 interval reads as mostly fullscreen green and needs earlier particle emergence.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-1-baseline/green-dwell-baseline.md

  Scenario: Baseline first-scroll and fast-scroll skip
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900 and 1280x800; capture phases 0.00/0.02/0.04/0.08/0.12/0.18; then trigger a large wheel burst and PageDown from top while sampling visible states and raw scroll progress.
    Expected: Baseline documents the current inert opening and whether fast scroll skips directly past galaxy/timeline frames.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-1-baseline/scroll-normalization-baseline.md

  Scenario: Baseline timeline lower-half metrics
    Tool: Playwright / Chrome DevTools MCP
    Steps: Capture phases 0.88/0.95/1.00; measure receiver top, line top, line bottom, marker tops, card/intro overlaps.
    Expected: Current line/marker layout is documented before moving timeline higher.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-1-baseline/timeline-baseline-metrics.json
  ```

  **Commit**: NO | Message: n/a | Files: evidence only

- [x] 2. Normalize cinematic scroll progress and rebalance timing

  **What to do**: In `src/components/sections/hero-timeline.tsx`, create a single shared displayed/cinematic progress source for the hero transforms, Canvas props, dot, and timeline. It should follow raw `scrollYProgress`, but remove the inert opening by starting visible motion around `0.02–0.04`, and cap/smooth large raw progress deltas so fast wheel/trackpad/PageDown bursts do not visually skip the galaxy/timeline story. Use visual catch-up/damping, not native scroll blocking. Then recalibrate post-green-arrival timing so the accepted full-green arrival still lands around `0.42`, but particle matter begins subtly around `0.45–0.47`. Introduce or rename constants so the phase table is readable: first-response, green arrival, particle emergence, galaxy legibility, condensation start, handoff, timeline start.
  **Must NOT do**: Do not move the accepted green arrival at `0.42`. Do not make particles appear before the viewport is convincingly green. Do not remove the cinematic breathing entirely. Do not block native scroll or trap users. Do not smooth Canvas independently from DOM transforms. Do not use smoothing under reduced-motion mode. Do not use assets or extra dependencies.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: scroll choreography and timing calibration.
  - Skills: [`ui-ux-pro-max`] - Motion sensitivity, easing, and performance guardrails.
  - Omitted: [`google-assets`] - No assets allowed.

  **Parallelization**: Can Parallel: YES with Task 3 after Task 1, but merge carefully | Wave 2 | Blocks: Tasks 3, 5, 6 | Blocked By: Task 1

  **References**:
  - Source timing: `src/components/sections/hero-timeline.tsx:100-129` - constants to rebalance, including current `HERO_HOLD_END = 0.18` inert opening.
  - Raw scroll mapping: `src/components/sections/hero-timeline.tsx:440-443` - source MotionValue to wrap/normalize.
  - Direct transforms: `src/components/sections/hero-timeline.tsx:481-528` - currently consume raw `scrollYProgress`; update to consume shared cinematic/displayed progress.
  - Green clip: `src/components/sections/hero-timeline.tsx:496-508` - current full-green then circle shrink logic.
  - Canvas wiring: `src/components/sections/hero-timeline.tsx:547-557` - current `morphStart`, `morphEnd`, condensation props.
  - UI guidance: ui-ux-pro-max result - respect reduced motion, avoid excessive motion, avoid robotic linear feel.

  **Acceptance Criteria**:
  - [ ] A named shared progress value exists for cinematic transforms and Canvas; hero, green, Canvas, dot, and timeline consume the same displayed progress contract.
  - [ ] First visible motion begins by raw progress `0.02–0.04`; the old inert `0.00 -> 0.18` feel is gone.
  - [ ] Large wheel/trackpad/PageDown deltas are visually smoothed/capped with a documented maximum catch-up duration, without preventing native scroll.
  - [ ] Home/End and hash navigation still settle correctly; no user is trapped waiting for a long delayed animation.
  - [ ] Reduced-motion mode bypasses/suppresses cinematic smoothing and keeps static fallback behavior.
  - [ ] `CHECKPOINT.md` documents raw vs displayed progress behavior, constants changed, and max catch-up/cap settings.
  - [ ] `GREEN_FULLSCREEN_START` remains `0.42` unless evidence documents a safer equivalent.
  - [ ] The old `0.42 -> 0.52` static-feeling green interval is gone; by phase `0.46` or `0.48`, subtle particle matter is visible without looking like a late-loading overlay.
  - [ ] Phase `0.42` still reads as accepted fullscreen green arrival, not premature galaxy.
  - [ ] The sequence remains continuous from green field to particle matter; no hard pop.
  - [ ] Reduced-motion CSS/classes still hide cinematic Canvas and show static fallback.

  **QA Scenarios**:
  ```
  Scenario: Earlier particle emergence without breaking green arrival
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900; capture phases 0.42/0.44/0.46/0.48/0.50/0.52 before and after change.
    Expected: 0.42 remains fullscreen green; 0.46-0.48 shows controlled living particle emergence; no blank-green loading sensation persists through 0.52.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-2-timing/green-dwell-after/

  Scenario: First-scroll response and fast-scroll normalization
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900 and 1280x800. From top, sample raw/displayed progress and visible motion at 0.00/0.02/0.04/0.08. Then trigger rapid wheel burst, PageDown, Home, End, and hash /es#proceso; record raw progress, displayed progress, visible phase, and final settled state.
    Expected: Visible motion begins near first scroll; fast scroll does not visually jump straight from top/green to final timeline; catch-up is bounded; hash and keyboard navigation settle correctly.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-2-timing/scroll-normalization.md

  Scenario: Timing constants audit
    Tool: Bash + Read
    Steps: Inspect `hero-timeline.tsx` constants and progress normalization logic; produce a phase table in evidence.
    Expected: Named constants explain first-response/arrival/emergence/galaxy/condensation/handoff/timeline phases plus smoothing/catch-up behavior; no magic-number sprawl.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-2-timing/phase-table.md
  ```

  **Commit**: NO | Message: `feat(hero): acelera entrada de galaxia verde` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 3. Make the Canvas galaxy more legible and condense with continued spiral rotation

  **What to do**: In `src/components/ui/green-field-morph-canvas.tsx`, improve the particle target math so the galaxy reads as a more intentional flattened spiral with 2-3 dominant arms, subtle depth/brightness variation, and smoother easing. Rework condensation so particles keep angular motion while radius shrinks: remove the full orbit damping that kills rotation, compute a condensation-time angular offset, stagger radial convergence per particle, and allow the compact core to inherit spiral direction before resolving to the dot. The visual must stay organic, green/olive/off-white, and deterministic.
  **Must NOT do**: Do not add random non-deterministic motion. Do not create tentacles/pulpo arms, starfield sci-fi noise, or a separate overlay galaxy. Do not draw a static SVG path. Do not increase particle count beyond performance budget without evidence.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: Canvas animation math and temporal visual quality.
  - Skills: [`ui-ux-pro-max`] - Smooth motion/performance/accessibility.
  - Omitted: [`landing-builder`] - Existing component refinement only.

  **Parallelization**: Can Parallel: YES with Task 2 after Task 1 | Wave 2 | Blocks: Tasks 4, 5, 6 | Blocked By: Tasks 1 and 2 timing table

  **References**:
  - Particle creation: `src/components/ui/green-field-morph-canvas.tsx:77-114` - source/target spiral distribution.
  - Easing: `src/components/ui/green-field-morph-canvas.tsx:59-61` - current cubic ease.
  - Draw phase math: `src/components/ui/green-field-morph-canvas.tsx:161-164` - morph/condensation/visibility.
  - Current orbit damping: `src/components/ui/green-field-morph-canvas.tsx:184-195` - replace direct/static condensation behavior.
  - Current core/ring: `src/components/ui/green-field-morph-canvas.tsx:218-240` - keep deriving final dot/core from same matter.

  **Acceptance Criteria**:
  - [ ] At phases `0.56/0.60/0.64/0.68`, galaxy shape has visible flattened spiral/arm structure, not random confetti or a circle of dots.
  - [ ] At phases `0.70/0.72/0.74/0.76/0.78`, sampled frames prove particles rotate while radial distance decreases.
  - [ ] Particle convergence is staggered; not all particles arrive at the compact core at the same time.
  - [ ] Final compact dot still aligns with the timeline receiver after Task 4.
  - [ ] Canvas remains deterministic for same viewport/particle count.
  - [ ] No per-frame React state updates are introduced.
  - [ ] `CHECKPOINT.md` documents the spiral-in math in plain language: angular offset, radial convergence, stagger, and deterministic seed behavior.

  **QA Scenarios**:
  ```
  Scenario: Rotating spiral-in filmstrip
    Tool: Playwright / Chrome DevTools MCP
    Steps: Capture a frame sequence at 1440x900 for phases 0.68/0.70/0.72/0.74/0.76/0.78 and record particle/core centroid measurements if possible.
    Expected: Arms rotate inward between frames; collapse is spiral-like and continuous, not straight-line drift to a static point.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-3-spiral-condense/filmstrip/

  Scenario: Canvas static guardrails
    Tool: Bash + Read
    Steps: Search changed Canvas file for Math.random, per-frame React state, forbidden asset imports, `as any`, `as unknown`, TODO/FIXME/HACK, and console logging.
    Expected: No forbidden patterns; deterministic seed remains the source of particle variation.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-3-spiral-condense/static-guardrails.md
  ```

  **Commit**: NO | Message: `feat(hero): refina condensacion espiral de galaxia` | Files: `src/components/ui/green-field-morph-canvas.tsx`, possibly `src/components/sections/hero-timeline.tsx` for prop/timing names

- [x] 4. Raise receiver and rebuild timeline as a full-section vertical traversal

  **What to do**: In `src/components/sections/hero-timeline.tsx`, move the centered receiver/timeline start higher as a coordinated composition change. Default target: keep `TIMELINE_START_X_PERCENT = 50`, set `TIMELINE_START_Y_PERCENT` in the `42–46%` range after QA. Extend the timeline line so it begins near the upper/mid scene and continues near the lower safe margin. Reposition markers/cards/intro so the timeline visually traverses the section rather than starting halfway down. Update dot travel and Canvas target to the same receiver, preserving exact handoff alignment.
  **Must NOT do**: Do not make the timeline collide with the intro, hero copy, cards, axis, receiver, or viewport edges. Do not break `#proceso` anchor behavior. Do not make the timeline feel detached from the galaxy endpoint.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: complex responsive composition and DOM metric stabilization.
  - Skills: [`ui-ux-pro-max`, `visual-qa`] - Layout composition plus evidence workflow.
  - Omitted: [`google-assets`] - No visual assets needed.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Tasks 5 and 6 | Blocked By: Task 3

  **References**:
  - Timeline receiver constants: `src/components/sections/hero-timeline.tsx:112-123`.
  - Timeline shell: `src/components/sections/hero-timeline.tsx:305-383`.
  - Static fallback: `src/components/sections/hero-timeline.tsx:385-428`.
  - Dot travel: `src/components/sections/hero-timeline.tsx:509-516`.
  - Timeline render: `src/components/sections/hero-timeline.tsx:674-694`.
  - Prior overlap proof: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md:13-53` - proves why DOM metrics are mandatory.

  **Acceptance Criteria**:
  - [ ] Receiver is centered on X and moved meaningfully higher than old `56%` Y.
  - [ ] Timeline line reads as a full-section traversal: upper/mid start, long vertical run, lower safe end.
  - [ ] Dot/Canvas final centroid lands on receiver with `deltaX <= 2px` and `deltaY <= 2px` at handoff.
  - [ ] Markers progress down the line with clear separation and no lower-half-only feel.
  - [ ] Cards remain readable and alternate left/right without card/card, card/intro, card/axis, or card/receiver collisions.
  - [ ] `#proceso` and bilingual `/es#proceso`, `/en#proceso` still land on a meaningful process view.
  - [ ] `CHECKPOINT.md` documents receiver Y, line top/bottom, marker tops, card tops, and any viewport-specific compact layout constants.

  **QA Scenarios**:
  ```
  Scenario: Full-section timeline DOM matrix
    Tool: Playwright / Chrome DevTools MCP
    Steps: For 1440x900, 1366x768, 1280x800, 1280x720, 1280x650, 1260x700, 1260x650, capture phases 0.78/0.84/0.88/0.92/0.95/1.00 and compute receiver, line, markers, intro, cards, axis, overlap rectangles.
    Expected: Receiver higher than old 56%; long line traverses section; max forbidden overlap is 0px² or documented tiny invisible tolerance.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-4-full-section-timeline/dom-matrix.md

  Scenario: Dot receiver alignment after endpoint move
    Tool: Playwright / Chrome DevTools MCP
    Steps: At phase 0.78 in /es 1440x900 and 1280x800, measure center of `[data-task3-condensed-dot]` and `[data-task4-timeline-start]`.
    Expected: `abs(deltaX) <= 2`, `abs(deltaY) <= 2`; no duplicate green dot remains.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-4-full-section-timeline/dot-receiver-alignment.json

  Scenario: Hash anchor process view
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es#proceso and /en#proceso at 1440x900 and 1280x800; collect screenshots and phase/scroll metrics.
    Expected: Anchor lands on a readable process/timeline state, not blank green or awkward pre-handoff frame.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-4-full-section-timeline/hash-anchor/
  ```

  **Commit**: NO | Message: `feat(timeline): eleva recorrido vertical completo` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 5. Preserve mobile, reduced-motion, hydration, and static guardrails

  **What to do**: Verify and minimally adjust responsive/reduced-motion behavior after timing and timeline changes. Preserve the static process fallback for `<1260px` and `prefers-reduced-motion: reduce`. Confirm the prior hydration fixes in `services.tsx`, `proof.tsx`, and `cta.tsx` remain stable without editing them unless a regression is directly caused and proven. Run static guardrail checks for forbidden patterns and protected files.
  **Must NOT do**: Do not force cinematic timeline onto mobile/tablet. Do not edit unrelated sections unless a new regression is proven and scoped. Do not reintroduce hydration mismatch by render-time media branching.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: accessibility/responsive/static verification.
  - Skills: [`ui-ux-pro-max`] - Reduced motion/accessibility and responsive guardrails.
  - Omitted: [`landing-builder`] - No generation.

  **Parallelization**: Can Parallel: YES after Tasks 2-4 source changes settle | Wave 3 | Blocks: Task 6 | Blocked By: Tasks 2-4

  **References**:
  - Static fallback: `src/components/sections/hero-timeline.tsx:385-428`.
  - Section responsive classes: `src/components/sections/hero-timeline.tsx:530-698`.
  - Final blocker evidence: `.sisyphus/evidence/hero-timeline-transition/final-blocker-fixes/reduced-motion-section-hydration-followup.md:6-30`.
  - Providers: `src/app/providers.tsx:18-21` - global MotionConfig still exists outside local hero override.

  **Acceptance Criteria**:
  - [ ] `1259x800`, `1024x768`, `768x1024`, `390x844`, `375x667`, and `320x568` show static process content with no horizontal overflow.
  - [ ] Reduced-motion `/es` and `/en` at `1440x900`, `1280x800`, and `390x844` show static process, visible Canvas count `0`, and no hydration mismatch.
  - [ ] Proof marquee remains pinned under reduced motion.
  - [ ] Static scans show no forbidden assets/dependencies/colors/casts/logs and no protected file drift.
  - [ ] `.playwright-mcp/`, `.sisyphus/boulder.json`, and lockfile/opencode drift are absent after QA.
  - [ ] Evidence includes a compact “safe to continue in new session” summary if any fallback/hydration issue remains under observation.

  **QA Scenarios**:
  ```
  Scenario: Mobile/tablet static fallback
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1259x800, 1024x768, 768x1024, 390x844, 375x667, 320x568; verify static process selector visible, three phase cards present, no horizontal overflow.
    Expected: Static process path remains readable and stable; cinematic Canvas/timeline does not leak below breakpoint.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-5-fallback-guardrails/mobile-static.md

  Scenario: Reduced-motion hydration and canvas suppression
    Tool: Playwright / Chrome DevTools MCP
    Steps: Emulate reduced motion; open /es and /en at 1440x900, 1280x800, 390x844; collect console, hydration messages, visible Canvas count, static fallback visibility, proof marquee movement.
    Expected: 0 console errors, 0 hydration messages, visible Canvas count 0, static process visible, marquee not moving.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-5-fallback-guardrails/reduced-motion.md

  Scenario: Static build and forbidden scan
    Tool: Bash
    Steps: Run `bunx tsc --noEmit`, `bun run lint`, `bun run test`, `bun run test:smoke`, `bun run build`, plus grep scans for forbidden patterns in changed files and protected file drift.
    Expected: Commands pass; no forbidden patterns; known no-test/no-lockfile warnings documented only if unchanged.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-5-fallback-guardrails/command-results.md
  ```

  **Commit**: NO | Message: `fix(hero): conserva fallback y reduced motion` | Files: expected only `src/components/sections/hero-timeline.tsx`, `src/components/ui/green-field-morph-canvas.tsx`, and evidence

- [x] 6. Run recursive visual QA loop and polish until the refinement is strictly better

  **What to do**: Perform the final dense QA loop after Tasks 2-5. Capture full phase filmstrips across required viewports. Judge the result specifically against the user’s intent: better, not different; timeline starts higher; line traverses the section; galaxy feels smoother and more galaxy-shaped; condensation rotates inward; full-green no longer feels like loading. Fix any HIGH/CRITICAL visual or runtime issue and recapture the affected cluster. Produce final `VISUAL-QA.md` and `IMPLEMENTATION-SUMMARY.md` under the new evidence root.
  **Must NOT do**: Do not accept a single nice screenshot. Do not stop if DOM metrics pass but the filmstrip shows abrupt popping. Do not stop if visuals look good at `1440x900` but fail at `1280x720` or `1260x650`.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: iterative high-quality visual stabilization.
  - Skills: [`visual-qa`, `ui-ux-pro-max`, `frontend-ui-ux`] - Evidence, UX rules, and visual craft review.
  - Omitted: [`google-assets`] - No assets.

  **Parallelization**: Can Parallel: NO | Wave 4 | Blocks: Final Verification | Blocked By: Tasks 2-5

  **References**:
  - New phase samples and viewport matrix in this plan.
  - Prior dev-run overlap failure: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md:13-24`.
  - Prior accepted overlap proof: `.sisyphus/evidence/hero-timeline-transition/VISUAL-QA.md:36-59`.
  - Current active files: `src/components/sections/hero-timeline.tsx`, `src/components/ui/green-field-morph-canvas.tsx`.

  **Acceptance Criteria**:
  - [ ] Final `VISUAL-QA.md` has PASS/FAIL matrix for all required phase clusters and viewports.
  - [ ] Filmstrip proves earlier particle emergence and spiral-in condensation.
  - [ ] DOM matrix proves full-section timeline has no forbidden overlap.
  - [ ] Reduced-motion/mobile/static fallback pass remains intact.
  - [ ] Top-level `IMPLEMENTATION-SUMMARY.md` records exact constants changed, why, and before/after behavior.
  - [ ] No unresolved HIGH or CRITICAL findings remain.
  - [ ] Final `CHECKPOINT.md` can serve as handoff context for commit/final review without reading this conversation.

  **QA Scenarios**:
  ```
  Scenario: Full cinematic sequence filmstrip
    Tool: Playwright / Chrome DevTools MCP
    Steps: For /es at 1920x1080, 1440x900, 1366x768, 1280x800, 1280x720, and 1280x650, capture required phase samples from 0.00 through 1.00; if any cluster fails, fix and recapture that cluster.
    Expected: Sequence reads as one improved version of the previous direction: no loading-like green pause, stronger galaxy, rotating spiral-in condensation, higher full-section timeline.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-6-recursive-visual/desktop-filmstrip/

  Scenario: Boundary and fallback regression matrix
    Tool: Playwright / Chrome DevTools MCP
    Steps: Test 1260x700, 1260x650, 1259x800, 1024x768, 768x1024, 390x844, 375x667, 320x568; collect screenshots, DOM metrics, console, overflow.
    Expected: Cinematic branch works exactly at 1260; static branch works below; no horizontal overflow; no console errors.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-6-recursive-visual/boundary-fallback-matrix.md

  Scenario: Bilingual and hash anchors
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es, /en, /es#proceso, /en#proceso at 1440x900; capture final timeline/process state and collect scroll metrics.
    Expected: Correct locale content, meaningful process landing, no hydration/runtime errors.
    Evidence: .sisyphus/evidence/timeline-galaxy-refinement/task-6-recursive-visual/i18n-hash/
  ```

  **Commit**: YES | Message: `feat(hero): pule galaxia y timeline vertical` | Files: changed implementation files + evidence summary if project convention allows evidence commit

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.
- [x] F1. Plan Compliance Audit — oracle
- [x] F2. Code Quality Review — unspecified-high
- [x] F3. Real Manual QA — unspecified-high (+ playwright)
- [x] F4. Scope Fidelity Check — deep

## Commit Strategy
- Commit only after implementation, QA, and user approval.
- Suggested atomic split:
  1. `feat(hero): pule galaxia y condensacion` — Canvas/timing source changes.
  2. `feat(timeline): eleva recorrido vertical completo` — timeline composition changes.
  3. `docs: registra evidencias de refinamiento hero` — evidence/plan/notepad artifacts if committing evidence.
- Follow AFN commit policy: Spanish semantic messages, authorized personal author, no coauthor/tool trailers.
- Stage only intended files; never stage `.opencode/`, lockfiles, protected token/brand files, or disposable QA artifacts.

## Success Criteria
- The result feels like a better version of the current successful sequence, not a new direction.
- Fullscreen green arrival remains intentional, but the old blank-feeling dwell is gone.
- Galaxy formation is more legible, smoother, and more organic.
- Condensation visibly spirals inward while rotating.
- The dot lands on a higher centered receiver.
- The timeline line traverses the whole pinned process scene and no longer reads as lower-half-only.
- Desktop, short desktop, boundary, mobile, and reduced-motion experiences are verified with evidence.
- Static/build checks pass without new protected-file drift.
