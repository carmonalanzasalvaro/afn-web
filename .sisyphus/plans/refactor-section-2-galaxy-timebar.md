# Refactor Section 2 Galaxy to Timebar

## TL;DR
> **Summary**: Refactor the AFN hero-to-section-2 transition so the current 3D asset, galaxy formation, condensation, and timebar handoff become one cohesive Orbital Timeline sequence with a deterministic final frame.
> **Deliverables**:
> - Polished galaxy to timebar choreography in the existing active transition.
> - Stable desktop, mobile, and reduced-motion variants.
> - Visual QA evidence for `/es` and `/en` at scroll keyframes.
> **Effort**: Medium
> **Parallel**: YES - 3 waves
> **Critical Path**: Task 1 -> Task 2 -> Tasks 3-5 -> Task 6 -> Final Verification

## Context

### Original Request
The user wants to refactor the web's second-section transition. Current behavior: the hero has a 3D asset, then a galaxy animation leads into the second section and ends in a timebar. It is half-finished, has visual problems at the final animation state, and lacks taste and cohesion. The user explicitly wants to save the galaxy concept, not replace it.

### Interview Summary
- Preserve the galaxy to timebar direction.
- Treat Magic/21st.dev as optional only if it clearly improves a primitive. Based on research, do not use Magic for this iteration because the core work is bespoke Motion + Canvas choreography.
- Focus only on the hero/galaxy/timebar/entry-to-section-2 boundary. Do not review or complete the rest of the landing.
- Verification strategy: tests-after plus visual QA.

### Metis Review (gaps addressed)
- Defined exact default final state: the galaxy condenses into the first timebar node, then resolves into a stable AFN lime timeline object with readable phase labels and no lingering particle noise.
- Defined section-2 entry behavior: no hard snap. The final timeline state should overlap/fade into the first visible state of the following section boundary.
- Defined scroll distance target: keep the existing pinned architecture, but compress the meaningful transition so galaxy formation, condensation, and timebar reveal complete inside the final 40 percent of the pinned sequence.
- Defined 3D asset relation: hero 3D asset exits before galaxy formation; it does not morph into the galaxy.
- Defined unacceptable aesthetics: no cheesy sci-fi, no neon overload, no tunnel warp, no generic particle explosion, no unrelated dashboard UI.
- Defined mobile behavior: simplified static or low-motion orbital poster plus readable timebar, no long scroll trap.

## Work Objectives

### Core Objective
Create a tasteful, cohesive AFN transition from hero 3D asset to galaxy to timebar, preserving the current concept while removing unfinished visual artifacts and making the final frame stable, branded, and readable.

### Deliverables
- Updated choreography in `src/components/sections/hero-timeline.tsx`.
- Updated canvas galaxy/condensation behavior in `src/components/ui/green-field-morph-canvas.tsx`.
- Optional lightweight tests only if pure helpers or rendering assertions are introduced.
- Evidence in `.sisyphus/evidence/task-*` and final `.sisyphus/evidence/visual-qa-*` directories.

### Definition of Done (verifiable conditions with commands)
- `pnpm exec tsc --noEmit` passes.
- `pnpm lint` passes.
- `pnpm build` passes.
- `pnpm test` passes, or the result documents that no relevant app tests exist and static plus visual gates passed.
- Playwright or visual-qa captures `/es` and `/en` at desktop and mobile widths.
- Reduced-motion emulation shows readable content without long pinned animation.
- No browser console errors during initial load, fast scroll through transition, reverse scroll, and direct `/es#proceso` navigation.

### Must Have
- Preserve AFN brand tokens: lime `#AFD60D`, black/white/gray system, no unrelated accent colors.
- One metaphor only: orbital galaxy becoming an information timeline.
- Deterministic final frame: clean timebar/timeline with no stray particles, no broken alignment, no unreadable labels.
- Responsive behavior for desktop, tablet, and mobile.
- Reduced-motion behavior honoring user preference.
- Keep implementation contained to the transition surface unless a boundary adjustment is required.

### Must NOT Have
- No full landing redesign.
- No review or completion of unrelated sections.
- No new heavy animation library.
- No generic sci-fi visuals, tunnel warp, particle explosion, random star soup, or neon overload.
- No storage or repetition of the Magic MCP API key.
- No Magic/21st.dev component unless a future separate plan explicitly authorizes and scopes it.
- No `window.addEventListener("scroll", ...)` React state loops.
- No new `framer-motion` import. Use existing `motion/react` patterns.
- No em dash characters in visible copy.

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: tests-after + visual QA. Framework: Vitest where applicable, Playwright/visual-qa for behavior.
- QA policy: Every task has agent-executed scenarios.
- Evidence: `.sisyphus/evidence/task-{N}-{slug}.{ext}`.

## Execution Strategy

### Parallel Execution Waves
> Target: 5-8 tasks per wave. This refactor is intentionally contained, so waves are smaller to preserve choreography consistency.

Wave 1: Task 1 state-machine audit and final-frame spec.
Wave 2: Tasks 2, 3, and 4 after Task 1 locks choreography.
Wave 3: Tasks 5 and 6 after implementation is stable.

### Dependency Matrix (full, all tasks)
- Task 1 blocks Tasks 2, 3, 4, 5, 6.
- Task 2 blocks Tasks 3, 4, 5, 6.
- Task 3 blocks Tasks 5 and 6.
- Task 4 blocks Tasks 5 and 6.
- Task 5 blocks Task 6.
- Task 6 blocks Final Verification Wave.

### Agent Dispatch Summary
- Wave 1 -> 1 task -> visual-engineering
- Wave 2 -> 3 tasks -> visual-engineering
- Wave 3 -> 2 tasks -> quick, unspecified-high

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [x] 1. Lock the Orbital Timeline state machine and final frame

  **What to do**: Inspect only the active transition surface and write an implementation-local choreography spec in comments or constants near the existing phase constants. Keep existing architecture. Define named states: `heroExit`, `greenField`, `galaxyFormation`, `orbitalCondensation`, `timebarReveal`, `sectionHandoff`. Set the final frame as: condensed lime core lands on the first timebar node, particles fade to zero, timebar labels are fully opaque, and the following section boundary is visible without a snap. Align state windows to existing progress constants instead of creating competing timing systems.
  **Must NOT do**: Do not inspect or redesign unrelated landing sections. Do not change `LaptopScrollSection` except if a later task needs a boundary-only continuity fix.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: visual choreography and motion timing decisions drive the implementation.
  - Skills: `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` - Needed for taste, motion, and brand-quality guardrails.
  - Omitted: `landing-builder` - This is a contained refactor, not a full landing rebuild.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2, 3, 4, 5, 6 | Blocked By: none

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:122-198` - existing animation phase constants and timing windows.
  - Pattern: `src/components/sections/hero-timeline.tsx:777-824` - current scroll-derived transforms for hero, green field, handoff ball, and timeline.
  - Pattern: `src/components/sections/hero-timeline.tsx:699-732` - current RAF smoothing for cinematic progress.
  - Pattern: `DESIGN.md:27-33` - AFN palette, typography, motion, and density expectations.
  - Pattern: `config/brand.json:21-35` - source brand colors and design dials.

  **Acceptance Criteria**:
  - [ ] Existing timing constants are reorganized or annotated so each visual state has a single source of truth.
  - [ ] Final-frame behavior is encoded as constants or documented in adjacent comments.
  - [ ] No unrelated section files are modified.
  - [ ] `pnpm exec tsc --noEmit` passes after changes.

  **QA Scenarios**:
  ```
  Scenario: Choreography constants are coherent
    Tool: Bash
    Steps: Run `pnpm exec tsc --noEmit` and inspect changed diff for exactly one timing source in hero-timeline constants.
    Expected: TypeScript passes; no duplicate independent phase map is introduced.
    Evidence: .sisyphus/evidence/task-1-state-machine.txt

  Scenario: Scope boundary is respected
    Tool: Bash
    Steps: Run `git diff --name-only` after task changes.
    Expected: Only `src/components/sections/hero-timeline.tsx` is changed in this task.
    Evidence: .sisyphus/evidence/task-1-scope.txt
  ```

  **Commit**: NO | Message: `refactor(animacion): fija maquina de estados orbital` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 2. Rework the galaxy canvas into a controlled AFN orbital system

  **What to do**: Update `GreenFieldMorphCanvas` so the field forms a clean orbital galaxy, not random particle soup. Reduce stray particles near the end state. Ensure condensation moves into the receiver target with stable opacity, scale, and radius. Use AFN lime as the primary energy color with restrained white/gray depth. Keep all animation in canvas draw loop and existing props. Preserve resize cleanup.
  **Must NOT do**: Do not add Three.js for this transition. Do not add new particle libraries. Do not introduce neon purple/blue accents. Do not make the canvas the only source of important content.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: canvas rendering and visual polish.
  - Skills: `design-taste-frontend`, `impeccable` - Needed to avoid generic sci-fi and enforce high craft.
  - Omitted: `google-assets` - No new generated imagery is needed.

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 3, 5, 6 | Blocked By: 1

  **References**:
  - API/Type: `src/components/ui/green-field-morph-canvas.tsx:7-24` - particle data fields including galaxy angle, radius, depth, and tilt.
  - Pattern: `src/components/ui/green-field-morph-canvas.tsx:82-130` - seeded particle generation and galaxy target positions.
  - Pattern: `src/components/ui/green-field-morph-canvas.tsx:176-271` - draw loop, morph progress, condensation, core, and ring rendering.
  - Pattern: `src/components/ui/green-field-morph-canvas.tsx:279-329` - RAF scheduling and ResizeObserver cleanup.
  - Pattern: `DESIGN.md:29-32` - lime accent and motion as explanatory control.

  **Acceptance Criteria**:
  - [ ] Galaxy has readable orbital structure at midpoint, not random uniform particles.
  - [ ] At final condensation, particle opacity reaches a clean stable state with no visual debris around the receiver.
  - [ ] Canvas still resizes correctly and cancels RAF on unmount.
  - [ ] `pnpm exec tsc --noEmit` passes.

  **QA Scenarios**:
  ```
  Scenario: Desktop galaxy midpoint is structured
    Tool: Playwright
    Steps: Open `/es` at 1280x900, scroll to the galaxy formation midpoint, capture screenshot.
    Expected: Visible orbital structure centered in the transition; no noisy full-screen random particle soup.
    Evidence: .sisyphus/evidence/task-2-galaxy-midpoint.png

  Scenario: Final condensation has no debris
    Tool: Playwright
    Steps: Open `/es` at 1280x900, scroll to final timebar handoff, capture screenshot.
    Expected: Condensed core aligns to the first timebar node; no stray bright particles remain away from the timebar.
    Evidence: .sisyphus/evidence/task-2-condensation-final.png
  ```

  **Commit**: NO | Message: `refactor(animacion): controla galaxia orbital afn` | Files: `src/components/ui/green-field-morph-canvas.tsx`

- [x] 3. Stabilize timebar reveal and handoff in HeroTimelineSection

  **What to do**: Refine timeline and handoff transforms so the condensed galaxy lands on the timeline receiver without jitter, snap, or misalignment. Make the timebar feel like a designed information object: readable labels, clear active node, controlled connector, and no decorative status-dot spam. Use existing `PinnedTimelineShell` and current phase copy. The timebar should be fully stable before the user reaches the section boundary.
  **Must NOT do**: Do not replace the timeline with a generic Magic/21st component. Do not add fake metrics or new copy. Do not change other sections.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: scroll choreography, composition, and motion refinement.
  - Skills: `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` - Needed for layout, timeline clarity, and anti-slop review.
  - Omitted: `memory` - Existing brand/design docs are sufficient.

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 5, 6 | Blocked By: 1, 2

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:403-529` - `PinnedTimelineShell`, receiver marker, progress line, connector/card, phase controls.
  - Pattern: `src/components/sections/hero-timeline.tsx:137-159` - timeline positioning constants.
  - Pattern: `src/components/sections/hero-timeline.tsx:805-824` - handoff ball and timeline transform definitions.
  - Pattern: `src/components/sections/hero-timeline.tsx:978-998` - rendered handoff ball and timeline.
  - Pattern: `src/components/sections/hero-timeline.tsx:61-120` - existing process copy.

  **Acceptance Criteria**:
  - [ ] Handoff ball lands on the timeline receiver within the same visual coordinate system as the timebar.
  - [ ] Timeline final state is readable at 1280px and 768px widths.
  - [ ] Active phase updates remain tied to scroll progress and phase controls still scroll to expected positions.
  - [ ] No new visible copy contains em dash or generic filler phrasing.
  - [ ] `pnpm lint` passes.

  **QA Scenarios**:
  ```
  Scenario: Timebar final frame is stable
    Tool: Playwright
    Steps: Open `/es` at 1280x900, scroll slowly from galaxy formation to final timebar state, capture the final frame.
    Expected: No jump at reveal; receiver, active node, connector, and labels are aligned and legible.
    Evidence: .sisyphus/evidence/task-3-timebar-final.png

  Scenario: Fast scroll does not break active phase
    Tool: Playwright
    Steps: Open `/es` at 1280x900, rapidly scroll past the pinned transition, then scroll back into the timebar.
    Expected: Active phase and progress line reflect current scroll; no stuck hidden or overfilled state.
    Evidence: .sisyphus/evidence/task-3-fast-scroll.txt
  ```

  **Commit**: NO | Message: `refactor(animacion): estabiliza timebar orbital` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 4. Build mobile and reduced-motion variants for the transition

  **What to do**: Ensure users below the desktop cinematic breakpoint and users with reduced motion see a tasteful static or low-motion Orbital Timeline. Prefer a poster-like composition: concise process copy, static orbital motif, and readable timebar/phase list. Use existing `StaticProcessAnchor` where possible. Remove any long mobile scroll trap. Respect global `MotionConfig reducedMotion="user"` instead of overriding reduced-motion behavior unnecessarily.
  **Must NOT do**: Do not hide process information on mobile. Do not force the full pinned cinematic on small screens. Do not rely on canvas motion to communicate essential content.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: responsive UI and accessibility.
  - Skills: `design-taste-frontend`, `impeccable` - Needed for mobile composition and motion restraint.
  - Omitted: `playwright` - Use browser tools in QA, but no special skill is required for implementation.

  **Parallelization**: Can Parallel: YES with Task 3 only after Task 2 API is stable | Wave 2 | Blocks: 5, 6 | Blocked By: 1, 2

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:531-612` - `StaticProcessAnchor` mobile/reduced-motion fallback.
  - Pattern: `src/components/sections/hero-timeline.tsx:638-660` - desktop and reduced-motion media handling.
  - Pattern: `src/app/providers.tsx:18-22` - global LazyMotion and `MotionConfig reducedMotion="user"`.
  - Pattern: `src/app/globals.css` - global reduced-motion CSS exists.
  - Pattern: `src/components/sections/process.tsx` - legacy examples only; do not mount unless explicitly justified.

  **Acceptance Criteria**:
  - [ ] At 375px, the process/timeline content is visible without horizontal overflow.
  - [ ] At 768px, layout remains coherent and does not rely on desktop-only coordinates.
  - [ ] With reduced motion enabled, no long pinned cinematic or animated particle dependency is required to understand the section.
  - [ ] `pnpm build` passes.

  **QA Scenarios**:
  ```
  Scenario: Mobile process is readable
    Tool: Playwright
    Steps: Open `/es` at 375x812, scroll from hero into process/section-2 boundary, capture screenshot.
    Expected: Static or low-motion orbital timeline appears; no clipped labels, no horizontal overflow, no blank canvas.
    Evidence: .sisyphus/evidence/task-4-mobile.png

  Scenario: Reduced motion remains complete
    Tool: Playwright
    Steps: Emulate `prefers-reduced-motion: reduce`, open `/es` at 1280x900, navigate to `#proceso`, capture screenshot.
    Expected: Content and timebar/process are readable immediately; no long scroll trap or empty transition state.
    Evidence: .sisyphus/evidence/task-4-reduced-motion.png
  ```

  **Commit**: NO | Message: `refactor(animacion): adapta timeline a movil y reduce motion` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 5. Add focused tests or smoke assertions for the refactor

  **What to do**: Add tests only where they provide real value. Preferred: render/smoke test for `HeroTimelineSection` fallback content, or pure helper tests if timing helpers were extracted. If no testable pure code was introduced, document why `pnpm test` is low-confidence and rely on static plus visual gates. Keep tests small and deterministic under jsdom.
  **Must NOT do**: Do not write brittle pixel tests in Vitest. Do not assert animation frame internals in jsdom. Do not create broad tests for unfinished unrelated sections.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: small focused test or documentation of no-test rationale.
  - Skills: none - Existing Vitest setup is enough.
  - Omitted: `visual-qa` - Visual evidence is covered in Task 6.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 6 | Blocked By: 3, 4

  **References**:
  - Test config: `vitest.config.ts` - jsdom config, excludes `.opencode`, allows no app tests.
  - Scripts: `package.json:19-27` - `pnpm test`, `pnpm lint`, `pnpm build`.
  - Target: `src/components/sections/hero-timeline.tsx:531-612` - static fallback is the safest test target.

  **Acceptance Criteria**:
  - [ ] If helper or fallback tests are added, `pnpm test` passes.
  - [ ] If no tests are added, `.sisyphus/evidence/task-5-test-rationale.txt` explains why jsdom tests would be brittle and lists the visual QA replacement.
  - [ ] No tests target unrelated sections.

  **QA Scenarios**:
  ```
  Scenario: Unit test gate
    Tool: Bash
    Steps: Run `pnpm test`.
    Expected: Tests pass, or pass-with-no-tests is accompanied by written rationale in evidence.
    Evidence: .sisyphus/evidence/task-5-vitest.txt

  Scenario: No brittle animation assertions
    Tool: Bash
    Steps: Inspect changed test files and search for RAF timing or pixel-position assertions.
    Expected: Tests assert renderable content/helpers only, not frame-perfect animation internals.
    Evidence: .sisyphus/evidence/task-5-test-scope.txt
  ```

  **Commit**: NO | Message: `test(animacion): cubre fallback de timeline` | Files: `tests/*`, `src/**/*.test.*` if needed

- [x] 6. Run full static and visual QA evidence pass

  **What to do**: Run static gates, then use visual QA or Playwright to capture the transition at key states. Cover `/es` and `/en`, desktop/tablet/mobile, reduced motion, direct hash navigation, fast scroll, reverse scroll, and console errors. Because app runtime forces light theme, dark checks should manually toggle `.dark` on `<html>` and record whether the transition remains readable.
  **Must NOT do**: Do not declare success from screenshots alone if build/lint/typecheck fail. Do not require human visual confirmation as the only acceptance gate.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: hands-on QA with browser, evidence capture, and command gates.
  - Skills: `visual-qa` - Required for screenshot and scroll-frame workflow.
  - Omitted: `review-landing` - Scope is a contained transition refactor, not full landing review.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Final Verification | Blocked By: 5

  **References**:
  - QA commands: `package.json:19-27` - dev, build, lint, test scripts.
  - i18n: `src/i18n/config.ts:1-6` - locales `/es` and `/en`.
  - Visual QA skill: `.opencode/skills/visual-qa/SKILL.md` - screenshots, scroll frames, dark, reduced motion, i18n.
  - MCP: `opencode.json`, `.mcp.json` - Playwright and Chrome DevTools MCP are configured.
  - Theme: `src/app/providers.tsx` - forced light runtime; `.dark` class requires manual QA toggle.

  **Acceptance Criteria**:
  - [ ] `pnpm exec tsc --noEmit` passes.
  - [ ] `pnpm lint` passes.
  - [ ] `pnpm build` passes.
  - [ ] `pnpm test` result is captured.
  - [ ] `/es` and `/en` have no console errors during transition QA.
  - [ ] Screenshots exist for hero initial, galaxy midpoint, timebar midpoint, final handoff, first visible section-2 boundary.
  - [ ] Screenshots exist for widths 375, 768, 1280.
  - [ ] Reduced-motion evidence exists.

  **QA Scenarios**:
  ```
  Scenario: Static gates
    Tool: Bash
    Steps: Run `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, `pnpm test`.
    Expected: Typecheck, lint, and build pass; test result captured with rationale if no app tests exist.
    Evidence: .sisyphus/evidence/task-6-static-gates.txt

  Scenario: Full visual scroll QA
    Tool: Playwright / visual-qa
    Steps: Open `/es` and `/en` at 1280x900, 768x1024, and 375x812; capture hero initial, galaxy midpoint, timebar midpoint, final handoff, and section-2 boundary frames; repeat reduced-motion on desktop and mobile.
    Expected: No blank states, no visual snap, no unreadable labels, no console errors, no horizontal overflow.
    Evidence: .sisyphus/evidence/task-6-visual-qa/
  ```

  **Commit**: NO | Message: `test(animacion): verifica timeline orbital` | Files: `.sisyphus/evidence/**`

## Final Verification Wave (MANDATORY - after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.
- [ ] F1. Plan Compliance Audit - oracle
- [ ] F2. Code Quality Review - unspecified-high
- [ ] F3. Real Manual QA - unspecified-high (+ playwright)
- [ ] F4. Scope Fidelity Check - deep

## Commit Strategy
- No commit is required unless the user explicitly requests it.
- If a commit is requested later, use the repository commit policy and Spanish semantic message.
- Recommended single commit message if authorized: `refactor(animacion): pule transicion galaxia timeline afn`.

## Success Criteria
- The transition reads as AFN: bold, professional, experimental, lime-accented, and controlled.
- The galaxy concept survives, but becomes an intentional orbital metaphor for process and control.
- The final timebar frame is stable, legible, and aesthetically cohesive.
- Mobile and reduced-motion users receive complete content without being trapped in the cinematic.
- The rest of the unfinished landing remains untouched except for minimal boundary work if absolutely required by the transition.
