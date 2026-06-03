# Proceso AFN Timeline UI Refinement

## TL;DR
> **Summary**: Refactor the rendered Proceso AFN section from five crowded desktop cards into a premium hybrid timeline: five visible phase markers/controls plus one active detail card aligned to the selected dot. Also sharpen the section copy so it speaks more directly to what clients care about: clarity, control, leads, operations, and working systems.
> **Deliverables**:
> - More direct Spanish process copy, client-oriented and still aligned with AFN's attitude.
> - Desktop cinematic process timeline with one active card and five aligned markers.
> - Tablet/mobile fallback with five selectable chips/steps and one active detail card, kept functional but secondary to desktop polish.
> - Keyboard/touch accessible phase selection, no timed auto-rotation.
> - Iterative visual QA evidence, with repeated desktop checks after meaningful layout changes and final tablet/mobile regressions.
> **Effort**: Large
> **Parallel**: NO for implementation sequencing; YES for final verification reviewers
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 4 → Final Verification

## Context
### Original Request
The user wants section 2 adapted so it looks aesthetically good, without crowded cards, and with cards visually framed/aligned to each process dot. User suggested that one active/rotating card per selected dot may be more interesting, but delegated the final UI decision.

### Interview Summary
- Maintain existing AFN web aesthetic.
- Do not change unrelated sections.
- Update the process copy so it is more direct and more focused on client outcomes, without becoming generic or losing AFN personality.
- The screenshot shows five large right-side cards crowding the viewport and weakly aligned with the vertical dots.
- Desktop is the primary quality target. Mobile must remain functional and clean, but desktop polish is the first priority.
- The execution should be iterative and evidence-heavy, suitable for a high-context model with no token-pressure shortcuts.

### Metis Review (gaps addressed)
- Interaction model decided: desktop uses scroll-derived active phase plus dot click/keyboard selection that scrolls to the corresponding phase progress; no timer/auto-rotation.
- Mobile pattern decided: horizontal/wrapping step chips above one active card; no side-by-side rail on mobile.
- File scope decided: modify `src/components/sections/hero-timeline.tsx` only. Do not touch `process.tsx` unless a build/type error directly requires it.
- Objective QA added: exact viewport checks, overflow assertions, five controls, one active primary detail card.
- New user requirement added before Momus: revise the section copy to be more direct and client-interest-oriented; prioritize desktop visual quality and use repeated visual QA loops rather than a one-pass change.

## Work Objectives
### Core Objective
Make the Proceso AFN section feel intentional, premium, and commercially sharper by replacing the visible stack of five full cards with a focused active-card timeline and rewriting the section copy to communicate client outcomes more directly.

### Deliverables
- `src/components/sections/hero-timeline.tsx` refactored so the live Proceso AFN timeline has:
  - five visible phase markers/controls;
  - one active phase detail card;
  - active marker and card visually connected;
  - no card crowding or overlap;
  - accessible click/touch/keyboard selection;
  - reduced-motion-safe behavior.
- Section copy rewritten in Spanish for direct client value while preserving the five-phase structure and AFN tone.
- Evidence files in `.sisyphus/evidence/` for QA screenshots and automated viewport assertions.

### Definition of Done (verifiable conditions with commands)
- `bun run lint` exits 0.
- `bun run build` exits 0 and completes TypeScript checks.
- Playwright viewport checks pass for:
  - desktop `1440x900`;
  - short desktop `1440x700`;
  - tablet `768x1024`;
  - mobile `390x844`;
  - reduced-motion desktop `1440x900`.
- In every checked viewport, `document.documentElement.scrollWidth <= window.innerWidth` or measured browser scrollbar compensation is non-positive/no horizontal overflow.
- The rendered page includes the five Spanish phase titles and no old process copy (`Imaginación sin plantilla`, `Producción con oficio`, `La idea cruza una tensión`).
- Desktop Proceso section shows exactly one primary phase detail card at a time and five phase controls/markers.
- Desktop screenshots must be captured repeatedly after Task 2 and Task 4, not only at the end.
- Final desktop result must be visually checked at `1440x900`, `1536x864`, `1920x1080`, and short desktop `1440x700`.

### Must Have
- Preserve `#proceso` anchor behavior.
- Preserve the five-phase concept while rewriting copy to be more direct and client-oriented:
  - Diagnose what blocks growth/control before designing.
  - Define what must be built and why.
  - Build practical web/e-commerce/automation/internal systems.
  - Launch connected, measurable, operational solutions.
  - Improve/support what the business actually uses.
- Preserve existing AFN design tokens/classes direction: black/green accent, large editorial type, subtle glow/line treatments, soft card surface.
- Use existing Motion/React dependencies only.
- Make markers/chips interactive with accessible labels and active state.
- Prioritize desktop finish quality before mobile refinement. Mobile cannot break, but desktop receives the strongest iteration loop.

### Must NOT Have
- No auto-rotating/timed carousel.
- No new dependencies.
- No global token/theme changes.
- No hero, projects, FAQ, footer, route, or config edits.
- No hover-only access to phase content.
- No hardcoded new brand colors outside existing CSS variables/color-mix patterns.
- No five large full cards visible at once on desktop.
- No generic copy such as “transformación digital”, “soluciones 360”, “innovación”, or “te ayudamos a crecer” without concrete business meaning.

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: tests-after + existing scripts (`bun run lint`, `bun run build`) and Playwright QA.
- QA policy: Every task has agent-executed scenarios.
- Iteration policy: After any substantial desktop layout change, run a quick Playwright desktop screenshot/check before continuing. Do not wait until final QA to discover layout issues.
- Evidence: `.sisyphus/evidence/task-{N}-{slug}.{ext}`

## Execution Strategy
### Parallel Execution Waves
> Target: 5-8 tasks per wave. <3 per wave (except final) = under-splitting.
> Extract shared dependencies as Wave-1 tasks for max parallelism.

Wave 1: Task 1 copy rewrite and client-value messaging.
Wave 2: Task 2 foundation state/accessibility.
Wave 3: Task 3 desktop active-card layout with repeated desktop screenshots.
Wave 4: Task 4 mobile/static fallback, secondary polish.
Wave 5: Task 5 QA/tuning after desktop and mobile patterns exist.

### Dependency Matrix (full, all tasks)
- Task 1: no blockers; blocks Tasks 2, 3, and 4 because UI renders revised copy.
- Task 2: blocked by Task 1; blocks Tasks 3 and 4.
- Task 3: blocked by Tasks 1 and 2; blocks Task 5.
- Task 4: blocked by Tasks 1 and 2; blocks Task 5.
- Task 5: blocked by Tasks 3 and 4.

### Agent Dispatch Summary (wave → task count → categories)
- Wave 1 → 1 task → `writing`
- Wave 2 → 1 task → `visual-engineering`
- Wave 3 → 1 task → `visual-engineering`
- Wave 4 → 1 task → `visual-engineering`
- Wave 5 → 1 task → `unspecified-high`
- Final Verification → 4 review tasks → oracle, unspecified-high, unspecified-high, deep

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [x] 1. Rewrite process copy for direct client value

  **What to do**: In `src/components/sections/hero-timeline.tsx`, revise only the Proceso AFN copy inside `PROCESS_COPY.es` so the section is more direct, more client-oriented, and less abstract. Keep the five-phase structure and the general AFN tone, but make each line answer “why does this matter to the client?” The copy should focus on leads, clarity, business operations, connected tools, launch readiness, support, and useful systems. Keep the text concise enough for a single active card layout. Recommended Spanish copy direction:
  - `sceneHeadline`: keep the idea of tension/direction, but allow a sharper version if it fits better visually, e.g. `ENTRAMOS EN EL PROBLEMA. SALIMOS CON UN SISTEMA.` or `LA IDEA ENTRA EN TENSIÓN. SALE CON DIRECCIÓN.` Choose the option that is strongest and fits desktop line breaks.
  - `sceneBody`: replace abstract phrasing with a direct business promise: “Aterrizamos qué necesita tu negocio —captar mejor, vender online, ordenar procesos o automatizar tareas— y lo convertimos en una solución digital clara, viable y lista para usarse.”
  - Phase 01 title/body should communicate understanding the real business problem before design/code.
  - Phase 02 title/body should communicate scope, priorities, UX, and decisions that avoid wasted work.
  - Phase 03 title/body should communicate building web, e-commerce, dashboards, automations, integrations, or internal tools.
  - Phase 04 title/body should communicate launch, forms, analytics, domain/hosting, integrations, and operational readiness.
  - Phase 05 title/body should communicate maintenance, iteration, support, and improving what the business uses.
  Also update `PROCESS_COPY.en` only enough to keep locale parity; Spanish is the priority.
  **Must NOT do**: Do not use generic phrases: “innovación digital”, “transformación digital”, “soluciones 360”, “experiencias únicas”, or vague growth claims. Do not edit hero/FAQ/footer/projects copy.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: precise commercial copy rewrite while preserving brand voice.
  - Skills: [`ui-ux-pro-max`] - Needed to keep copy length suitable for layout and hierarchy.
  - Omitted: [`landing-builder`] - Full landing generation is not needed.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: Tasks 2, 3, 4 | Blocked By: none

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `PROCESS_COPY` - live copy source for rendered Proceso section.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `HeroTimelineSection` - desktop intro renders `copy.sceneHeadline` and `copy.sceneBody` inside the timeline overlay.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `PinnedTimelineShell` - phase eyebrow/title/body rendering for desktop cinematic timeline.
  - User requirement: copy must be more direct and oriented to what interests clients, while keeping the current meaning.

  **Acceptance Criteria**:
  - [ ] Spanish Proceso copy is rewritten in `PROCESS_COPY.es` only for this section.
  - [ ] Five phases remain present and semantically equivalent.
  - [ ] No banned generic phrases appear in `hero-timeline.tsx`.
  - [ ] Each phase body is concise enough to fit the planned active card: target 110-150 Spanish characters per body, never exceeding 180 unless visually verified.
  - [ ] `bun run lint` exits 0.
  - [ ] `bun run build` exits 0.

  **QA Scenarios**:
  ```
  Scenario: Copy is direct and client-oriented
    Tool: Bash + Playwright
    Steps: Search `hero-timeline.tsx` for banned phrases; build/start app; navigate to /es?task=1#proceso; inspect body text for the five revised phases.
    Expected: No banned phrases; copy mentions concrete client outcomes such as captar/vender/ordenar/automatizar/sistema/operativo; no old copy remains.
    Evidence: .sisyphus/evidence/task-1-copy-audit.json

  Scenario: Desktop headline/body fit before layout refactor
    Tool: Playwright
    Steps: Navigate to /es?task=1#proceso at 1440x900 and capture the current process section before UI refactor.
    Expected: Copy is visible and no obvious text overflow occurs before starting the layout refactor.
    Evidence: .sisyphus/evidence/task-1-copy-desktop.png
  ```

  **Commit**: NO | Message: `copy(proceso): enfoca fases en valor para cliente` | Files: [`src/components/sections/hero-timeline.tsx`]

- [x] 2. Establish active phase state and accessible phase controls

  **What to do**: In `src/components/sections/hero-timeline.tsx`, define the active-phase interaction contract for the live process timeline after Task 1 copy is in place. Add a small internal helper/constant structure for phase thresholds/indexing based on the existing `phaseOne`…`phaseFive` scroll windows. Add user selection state only inside `HeroTimelineSection`, with behavior: selecting a phase control scrolls the document to the matching cinematic progress point on desktop; on static/mobile it updates the active phase directly. Ensure scroll-derived active phase remains source of truth while the user is scrolling. Use real `<button>` controls for phase markers/chips with `aria-label`, `aria-current="step"` on the active phase, and no focus jumps caused by scroll progress.
  **Must NOT do**: Do not introduce external state libraries, carousel libraries, timed rotation, new routes, or copy changes.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: UI behavior and accessible interaction design are central.
  - Skills: [`ui-ux-pro-max`] - Needed for accessible step/timeline behavior.
  - Omitted: [`landing-builder`] - Full landing generation is not needed.

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: Tasks 3, 4 | Blocked By: Task 1

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `PROCESS_COPY` - phase copy already exists here; do not alter text beyond Task 1 copy rewrite.
  - Pattern: `src/components/sections/hero-timeline.tsx` constants `TIMELINE_START_X_PERCENT`, `TIMELINE_START_Y_PERCENT`, `TIMELINE_PHASE_MARKER_TOPS`, `TIMELINE_PHASE_CARD_TOPS`, `TIMELINE_ANCHOR_TOP` - current timeline/card/anchor positioning controls.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `HeroTimelineSection` - owns scroll progress, reduced motion, smoothed cinematic progress, and phase transforms.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `PinnedTimelineShell` - receives phase opacity/Y/marker arrays and renders desktop timeline.
  - External: UI recommendation from planning research - hybrid step rail + one active card; no auto-rotation; buttons/tabs accessible by keyboard.

  **Acceptance Criteria** (agent-executable only):
  - [ ] `bun run lint` exits 0 after this task.
  - [ ] `bun run build` exits 0 after this task.
  - [ ] A script or Playwright evaluation on `/es?task=1#proceso` confirms five phase controls/buttons exist in the process section.
  - [ ] Active phase control exposes a machine-readable active state (`aria-current="step"`, `data-active="true"`, or equivalent documented in code).

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: Keyboard-accessible phase controls
    Tool: Playwright
    Steps: Build/start app, navigate to http://localhost:3000/es?task=1#proceso at 1440x900, query phase controls by accessible name containing FASE/phase title, press Tab until controls are reachable, press Enter/Space on phase 03.
    Expected: Exactly five controls are reachable; pressing a control updates the active state without console errors.
    Evidence: .sisyphus/evidence/task-2-phase-controls.json

  Scenario: Reduced-motion state does not require animation
    Tool: Playwright
    Steps: Emulate reduced motion, navigate to /es?task=1#proceso, inspect active phase state and controls.
    Expected: Controls render and active state is readable without requiring scroll animation to reveal content.
    Evidence: .sisyphus/evidence/task-2-reduced-motion.json
  ```

  **Commit**: NO | Message: `refactor(proceso): prepara estado activo accesible` | Files: [`src/components/sections/hero-timeline.tsx`]

- [x] 3. Replace desktop stacked cards with one aligned active detail card

  **What to do**: Refactor `PinnedTimelineShell` in `src/components/sections/hero-timeline.tsx` so desktop cinematic mode renders the five timeline markers/controls but only one prominent phase detail card. Position the active card in a stable right-side zone, vertically aligned with or visually connected to the active marker through a subtle connector line/glow. Use existing color-mix/tokens and AFN card styling. Remove the current five absolute full-card layout that causes crowding. The card content should update based on active phase index and use a subtle fade/translate transition respecting reduced motion. This task is desktop-first: after the first implementation pass, capture desktop screenshots, inspect them, tune, and repeat until the desktop layout is clearly better than the provided screenshot.
  **Must NOT do**: Do not show five large detail cards at once. Do not shrink typography until unreadable. Do not change the section headline/body or phase copy.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: visual layout and animation polish.
  - Skills: [`ui-ux-pro-max`] - Needed for premium active-card timeline pattern.
  - Omitted: [`review-landing`] - This is implementation; review happens in final verification.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Task 5 | Blocked By: Tasks 1, 2

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `PinnedTimelineShell` - current desktop timeline maps all phase cards and markers.
  - Pattern: `src/components/sections/hero-timeline.tsx` constants `TIMELINE_CARD_SIDE_OFFSET`, `TIMELINE_CARD_WIDTH`, `TIMELINE_PHASE_MARKER_TOPS`, `TIMELINE_PHASE_CARD_TOPS`, `TIMELINE_PHASE_CARD_SHORT_TOPS` - current card width/position and marker top controls causing crowded right column.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `HeroTimelineSection` desktop timeline overlay - mount point that passes `lineScaleY`, phase opacity/Y arrays, and marker-active arrays into `PinnedTimelineShell`.
  - Pattern: `src/components/sections/hero-timeline.tsx` constants/transforms `TIMELINE_INTRO_LOCK_END`, `TIMELINE_PHASE_ONE_END`, `TIMELINE_PHASE_TWO_START`, `TIMELINE_PHASE_TWO_END`, `TIMELINE_PHASE_THREE_START`, `TIMELINE_PHASE_THREE_END`, `TIMELINE_PHASE_FOUR_START`, `TIMELINE_PHASE_FOUR_END`, `TIMELINE_PHASE_FIVE_START`, `phaseOne`...`phaseFive`, `markerOne`...`markerFive` - current phase/marker motion transforms.

  **Acceptance Criteria**:
  - [ ] `bun run lint` exits 0.
  - [ ] `bun run build` exits 0.
  - [ ] At `1440x900`, Playwright confirms exactly one primary detail card container is rendered/visible in the desktop process timeline.
  - [ ] At `1440x900`, all five markers/controls are visible and the active marker has a distinct selected state.
  - [ ] At `1440x700`, active card remains inside viewport bounds and does not overlap the section intro text.
  - [ ] No horizontal overflow at `1440x900` or `1440x700`.
  - [ ] Evidence includes at least two desktop screenshot iterations if the first pass has any overlap, weak alignment, excessive whitespace, or poor hierarchy.

  **QA Scenarios**:
  ```
  Scenario: Desktop active card alignment
    Tool: Playwright
    Steps: Navigate to /es?task=2#proceso at 1440x900, scroll through the sticky process segment to each phase threshold, collect bounding boxes for active marker and active card.
    Expected: Five markers are present; one primary card is visible; card top/connector aligns to the active marker within a visually acceptable tolerance or has an explicit connector element linking them; no card overlap occurs.
    Evidence: .sisyphus/evidence/task-3-desktop-alignment.png

  Scenario: Short desktop viewport resilience
    Tool: Playwright
    Steps: Resize to 1440x700, navigate to /es?task=2#proceso, scroll through all five active states, check bounding boxes.
    Expected: Active card remains within viewport; intro and card do not collide; no horizontal overflow.
    Evidence: .sisyphus/evidence/task-3-short-desktop.json
  ```

  **Commit**: NO | Message: `feat(proceso): muestra una card activa en desktop` | Files: [`src/components/sections/hero-timeline.tsx`]

- [x] 4. Convert tablet/mobile static fallback to chips plus one active card

  **What to do**: Update `StaticProcessAnchor` in `src/components/sections/hero-timeline.tsx` so non-cinematic widths (`max-xl`) show compact selectable phase chips/steps followed by one active detail card. Chips may wrap but must stay readable and touch-friendly. Use the same active-phase state contract from Task 2 where possible. On mobile, avoid a side-by-side vertical rail; prioritize legibility and no overflow. Keep the static fallback accessible and reduced-motion safe. Mobile polish is secondary to desktop: do not over-iterate mobile aesthetics, but it must remain readable, selectable, and overflow-free.
  **Must NOT do**: Do not keep five large stacked cards in the mobile fallback. Do not rely on hover. Do not add new CSS files.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: responsive UI pattern and touch accessibility.
  - Skills: [`ui-ux-pro-max`] - Needed for mobile step/chip pattern.
  - Omitted: [`frontend-ui-ux`] - Built-in skill optional; ui-ux-pro-max is sufficient.

  **Parallelization**: Can Parallel: NO | Wave 4 | Blocks: Task 5 | Blocked By: Tasks 1, 2

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `StaticProcessAnchor` - static fallback currently maps all phases into stacked cards.
  - Pattern: `src/components/sections/hero-timeline.tsx` symbol `HeroTimelineSection` - parent state should be passed down or localized consistently.
  - Pattern: `src/components/sections/hero-timeline.tsx` hero copy block inside `HeroTimelineSection` - preserve AFN typography hierarchy and spacing discipline without editing hero text.

  **Acceptance Criteria**:
  - [ ] `bun run lint` exits 0.
  - [ ] `bun run build` exits 0.
  - [ ] At `768x1024`, all five phase chips/controls are visible or reachable without horizontal scrolling.
  - [ ] At `390x844`, all five phases are selectable and only one primary detail card is expanded/displayed.
  - [ ] No horizontal overflow at `768x1024`, `390x844`, or `360x800`.
  - [ ] Touch target boxes for phase chips are at least approximately 40px tall or have equivalent padding.

  **QA Scenarios**:
  ```
  Scenario: Mobile chips select content
    Tool: Playwright
    Steps: Resize to 390x844, navigate to /es?task=3#proceso, tap each phase chip/control in order.
    Expected: The single active card updates to each selected phase; old full stacked card list is absent; no horizontal overflow.
    Evidence: .sisyphus/evidence/task-4-mobile-chips.png

  Scenario: Tablet fallback stays readable
    Tool: Playwright
    Steps: Resize to 768x1024, navigate to /es?task=3#proceso, inspect phase controls and active card bounds.
    Expected: Controls wrap/read cleanly; one active card is visible; no clipped text or horizontal scrolling.
    Evidence: .sisyphus/evidence/task-4-tablet.json
  ```

  **Commit**: NO | Message: `feat(proceso): adapta fallback responsive con fases activas` | Files: [`src/components/sections/hero-timeline.tsx`]

- [x] 5. Visual QA tuning, regression cleanup, and evidence capture

  **What to do**: Run full validation and tune only section-2 layout details needed to pass objective QA: copy fit, card width, active card placement, marker top values, connector placement, chip wrapping, reduced-motion behavior, and section height/pacing if needed. Keep tuning limited to `hero-timeline.tsx`. Capture final evidence screenshots and JSON assertions. Confirm old process copy is gone from rendered page and no unrelated sections are modified. This is an iterative visual QA task: use as many screenshot/adjust cycles as needed, with desktop as the priority, until the result is visually balanced and no longer resembles the crowded screenshot.
  **Must NOT do**: Do not redesign the page beyond Proceso AFN. Do not hide phases on mobile. Do not accept visual overlap as “good enough.”

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: hands-on QA and precise tuning across browser states.
  - Skills: [`visual-qa`, `ui-ux-pro-max`] - Needed for viewport evidence and design checks.
  - Omitted: [`landing-builder`] - No full landing rebuild.

  **Parallelization**: Can Parallel: NO | Wave 5 | Blocks: Final Verification | Blocked By: Tasks 3, 4

  **References**:
  - Command: `bun run lint` - project lint script.
  - Command: `bun run build` - production build and TypeScript validation.
  - Browser path: `http://localhost:3000/es?qa=proceso#proceso` after `bun run start`.
  - Pattern: Metis QA requirements from planning: desktop, short desktop, tablet, mobile, reduced motion, no overflow, one active card.

  **Acceptance Criteria**:
  - [ ] `bun run lint` exits 0.
  - [ ] `bun run build` exits 0.
  - [ ] Playwright captures screenshots for `1440x900`, `1536x864`, `1920x1080`, `1440x700`, `768x1024`, `390x844`, and reduced-motion `1440x900`.
  - [ ] Browser evaluation confirms no old process copy remains in `document.body.textContent`.
  - [ ] Browser evaluation confirms no horizontal overflow in all target viewports.
  - [ ] `git diff -- src/components/sections/hero-timeline.tsx` shows no unrelated section/copy changes beyond process timeline UI/copy.
  - [ ] A final desktop screenshot review explicitly checks: card not crowding, active dot/card relationship obvious, intro text balanced, no excessive blank gap, and hierarchy still matches AFN.

  **QA Scenarios**:
  ```
  Scenario: Full viewport regression sweep
    Tool: Playwright
    Steps: Build/start app; test /es?qa=proceso#proceso at 1440x900, 1536x864, 1920x1080, 1440x700, 768x1024, 390x844, 360x800. For each viewport, assert no horizontal overflow and capture screenshot.
    Expected: Desktop Proceso AFN is balanced and premium; five phases are reachable; only one detail card is primary; no crowding/overlap. Tablet/mobile are functional, readable, and overflow-free.
    Evidence: .sisyphus/evidence/task-5-viewport-sweep.json and .sisyphus/evidence/task-5-*.png

  Scenario: Reduced motion and old-copy regression
    Tool: Playwright
    Steps: Emulate reduced motion at 1440x900, navigate to /es?qa=proceso#proceso, inspect text and motion-dependent visibility.
    Expected: New copy is visible/reachable; old copy absent; content does not depend on animation; no console errors.
    Evidence: .sisyphus/evidence/task-5-reduced-motion.json
  ```

  **Commit**: NO | Message: `test(proceso): valida timeline activa responsive` | Files: [`src/components/sections/hero-timeline.tsx`, `.sisyphus/evidence/*`]

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.
- [x] F1. Plan Compliance Audit — oracle

  **Tool/Agent**: `task(subagent_type="oracle")`
  **Steps**:
  1. Read `.sisyphus/plans/proceso-timeline-ui.md` and inspect the final diff for `src/components/sections/hero-timeline.tsx`.
  2. Verify every Must Have/Must NOT Have item was satisfied.
  3. Verify implementation changed only Proceso AFN UI/copy inside `hero-timeline.tsx`, unless a documented build fix required otherwise.
  4. Verify no timed auto-rotation, no new dependencies, no global tokens, and `#proceso` anchor remains.
  **Expected**: APPROVE only if implementation matches plan scope and constraints exactly; otherwise return concrete blockers.
  **Evidence**: `.sisyphus/evidence/f1-plan-compliance.md`

- [x] F2. Code Quality Review — unspecified-high

  **Tool/Agent**: `task(category="unspecified-high")`
  **Steps**:
  1. Inspect `src/components/sections/hero-timeline.tsx` for React state complexity, stale closures, inaccessible buttons, duplicated phase logic, and brittle magic values.
  2. Run `bun run lint`.
  3. Run `bun run build`.
  4. Confirm no TypeScript/build errors and no console errors from Playwright navigation to `/es?final=f2#proceso`.
  **Expected**: APPROVE only if code is maintainable, typed, accessible, and build-clean.
  **Evidence**: `.sisyphus/evidence/f2-code-quality.md`

- [x] F3. Real Manual QA — unspecified-high (+ playwright)

  **Tool/Agent**: `task(category="unspecified-high")` with Playwright/browser tools
  **Steps**:
  1. Build/start app.
  2. Capture screenshots for `/es?final=f3#proceso` at `1440x900`, `1536x864`, `1920x1080`, `1440x700`, `768x1024`, `390x844`, and `360x800`.
  3. For desktop viewports, scroll through all five phase states and capture at least one screenshot per active phase if feasible.
  4. Evaluate `document.documentElement.scrollWidth <= window.innerWidth` or equivalent no-overflow check in every viewport.
  5. Test keyboard selection of phase controls and touch/click selection on mobile/tablet.
  **Expected**: APPROVE only if desktop is visually balanced, one active detail card is primary, active dot/card relationship is obvious, all phases are reachable, and no horizontal overflow exists.
  **Evidence**: `.sisyphus/evidence/f3-manual-qa.md` plus `.sisyphus/evidence/f3-*.png/json`

- [x] F4. Scope Fidelity Check — deep

  **Tool/Agent**: `task(category="deep")`
  **Steps**:
  1. Compare original user request, added high-accuracy/copy/desktop-priority requirement, and final implementation.
  2. Confirm copy is more direct and client-oriented, not generic.
  3. Confirm desktop was prioritized and mobile remained functional but not over-scoped.
  4. Confirm adjacent sections still render and were not redesigned.
  5. Review final evidence from Tasks 1-5 and F1-F3.
  **Expected**: APPROVE only if the final result solves the screenshot problem and stays faithful to scope and intent.
  **Evidence**: `.sisyphus/evidence/f4-scope-fidelity.md`

## Commit Strategy
- Do not commit unless user explicitly asks.
- If committing later, use Spanish semantic message per repo policy, e.g. `feat(proceso): mejora timeline con fase activa`.
- Commit only relevant files: `src/components/sections/hero-timeline.tsx` and evidence files if requested.

## Success Criteria
- The screenshot issue is resolved: no stack of five oversized cards competing for space.
- The active card is visually paired with the active dot/phase control.
- The section still feels like AFN: bold editorial type, green accent line/dots, clean premium card surface.
- All five phases remain discoverable and accessible.
- No unrelated landing sections change.
