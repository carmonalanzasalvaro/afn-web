# Hero → Galaxy → Timeline Transition Rebuild

## TL;DR
> **Summary**: Rebuild the active hero-to-process transition so the existing green field itself morphs into a deterministic organic galaxy, condenses into a dot, and injects into a centered AeroTF-inspired vertical timeline. Preserve the correct green right-shift/full-green behavior exactly, and replace the current central rotating SVG galaxy plus off-center timeline.
> **Deliverables**:
> - Baseline evidence proving the current correct green states before edits.
> - Deterministic Canvas 2D green-field morph/condense/inject system.
> - Centered desktop vertical timeline adapted from AeroTF patterns.
> - Clean mobile/reduced-motion static timeline fallback.
> - Dense iterative screenshot evidence across scroll phases/viewports.
> **Effort**: Large
> **Parallel**: YES - 4 waves
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 4 → Task 7 → Final Verification

## Context

### Original Request
The user wants a second iteration of an existing hero-to-section-two transition. Current green background movement to the right is correct and must not be touched. The full-green state is also correct and must not be touched. The failure begins when a galaxy appears from nowhere as a central rotating SVG. The green background itself must mold into a galaxy, condense into a small ball, and inject into a vertical timeline like the timeline in `https://github.com/afn-studio/aerotf`. Section two/timeline is currently messy, overlapping, and not centered. Quality, composition, and non-generated feel matter more than token consumption. The plan must include UI skill research and be compactable across long Codex 5.5 sessions. The user additionally required many screenshots “almost recursively” after relevant changes.

### Interview Summary
- Scope: reconstruct section two/timeline with freedom, preserving content and brand.
- Verification: tests-after + heavy visual QA, not strict TDD.
- QA style: repeated capture → review → adjust → capture loops after each meaningful visual cluster.
- Context strategy: build explicit compaction checkpoints so execution can compact without losing key invariants.

### Metis Review (gaps addressed)
- Added baseline-before-edit contract for green shift/full-green.
- Added explicit no-SVG/no-asset galaxy guardrails.
- Added deterministic Canvas acceptance criteria and particle/performance budgets.
- Added exact viewport/phase screenshot requirements.
- Added reduced-motion/mobile behavior and no-new-dependencies constraints.
- Added context compaction checkpoints after baseline, motion core, timeline reconstruction, and final QA.

## Work Objectives

### Core Objective
Create one continuous, scroll-scrubbed visual chain: **AFN green field → organic galaxy/particle matter → condensed dot → centered process timeline activation**, without regressing the existing correct green transition.

### Deliverables
- Updated active implementation in `src/components/sections/hero-timeline.tsx` only unless helper extraction is justified.
- Optional helper component in `src/components/ui/` only if Canvas code becomes too large for maintainability.
- Evidence under `.sisyphus/evidence/hero-timeline-transition/`.
- No token system, brand parser, or unrelated section rewrites.

### Definition of Done (verifiable conditions with commands)
- `bunx tsc --noEmit` exits 0.
- `bun run lint` exits 0.
- `bun run test` exits 0.
- `bun run test:smoke` exits 0 or records existing missing-smoke-file behavior if unchanged.
- `bun run build` exits 0.
- Browser QA captures all required phase screenshots for `/es`, `/en`, `/es#proceso`, `/en#proceso`.
- Static search confirms no `framer-motion` import, no SVG/PNG/Lottie/path asset used as galaxy replacement, no new purple/pink AI gradient colors, and no edits to `src/lib/brand.ts` or `src/lib/tokens.ts`.

### Must Have
- Preserve current green shift/full-green phase before morph begins.
- Use generated deterministic Canvas 2D particles/field math for galaxy morph.
- Make the dot visibly condense from the same particles/matter.
- Center desktop timeline axis around 50% viewport width.
- Adapt AeroTF timeline mechanics: sticky desktop, centered vertical line, `1fr 3rem 1fr` alternating card grid, scaling dots, progressive line fill.
- Simplify mobile: stacked timeline cards, readable content, no squeezed desktop complexity.
- Reduced-motion static fallback.
- Dense screenshot QA loops.

### Must NOT Have
- No pasted/rotating SVG galaxy, PNG/WebP galaxy, Lottie galaxy, static `<path>` spiral, or orbit ellipse stack pretending to be particles.
- No modification to correct green transition timing/shape except connecting post-full-green morph.
- No new animation dependency; use existing `motion/react` and Canvas.
- No `framer-motion`.
- No purple/pink/blue generic AI SaaS gradients.
- No per-frame React state updates in animation loop.
- No edits to `.opencode/`, `src/lib/brand.ts`, `src/lib/tokens.ts`, or unrelated landing sections.

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: tests-after + browser visual QA. Existing Vitest exists but app tests are effectively absent, so browser evidence is mandatory.
- QA policy: Every task has agent-executed scenarios.
- Evidence root: `.sisyphus/evidence/hero-timeline-transition/`
- Dense visual cadence: after each visual task, capture phase sequence, inspect results, adjust if failed, and recapture. Do not defer visual judgment to the final pass.

### Required Visual Phase Targets
Capture screenshots at these scroll/phase targets whenever browser QA is requested:
1. `00-hero-top`
2. `18-hero-hold-end`
3. `42-green-shift-start`
4. `52-full-green-preserved`
5. `60-particle-morph-mid`
6. `68-galaxy-formed`
7. `73-condensing-dot`
8. `80-dot-injection`
9. `88-timeline-first-reveal`
10. `95-timeline-mid`
11. `100-timeline-final`

### Required Viewports
- Desktop: `1440x900`, `1280x800`, `1440x650`.
- Tablet: `768x1024`, `1024x768`.
- Mobile: `390x844`, `375x667`, `320x568`.
- Reduced motion: at least `1440x900` and `390x844`.

### Context Compaction Protocol
At the end of Tasks 1, 3, 4, and 7, write a compact checkpoint in that task’s evidence file with exactly:
- Invariants preserved.
- Files changed.
- Current phase mapping.
- Known failures still open.
- Screenshot set path.
- Next task input summary.

## Execution Strategy

### Parallel Execution Waves
Wave 1: Task 1 only — baseline and green contract must happen before edits.
Wave 2: Tasks 2 and 5 can run after Task 1; Task 3 begins after Task 2.
Wave 3: Tasks 3, 4, and 6 after foundation; Task 4 depends on Task 3 for dot injection semantics.
Wave 4: Task 7 final integration QA and stabilization.

### Dependency Matrix (full, all tasks)
- Task 1 blocks all implementation.
- Task 2 blocked by Task 1; blocks Task 3.
- Task 3 blocked by Task 2; blocks Task 4.
- Task 4 blocked by Tasks 2 and 3; blocks Task 7.
- Task 5 blocked by Task 1; can run parallel with Task 2/3 if careful.
- Task 6 blocked by Tasks 3/4 conceptually; can start after Task 2 for fallback scaffolding.
- Task 7 blocked by Tasks 2-6.

### Agent Dispatch Summary
- Wave 1 → 1 task → visual-engineering.
- Wave 2 → 2 tasks → visual-engineering + quick/unspecified-high.
- Wave 3 → 3 tasks → visual-engineering + unspecified-high.
- Wave 4 → 1 task → unspecified-high.

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [x] 1. Capture baseline and lock the green transition contract

  **What to do**: Start/detect dev server from `/home/alvaro/AFN/web-workspace/workspace/afn`. Capture current behavior before edits for `/es`. Document exact scroll positions where right-shift and full-green are correct. Save screenshots and a short metrics report. Do not modify implementation files in this task.
  **Must NOT do**: Do not edit code. Do not “improve” the green transition. Do not skip baseline because prior evidence exists.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: visual baseline and scroll-state evidence require design QA judgment.
  - Skills: [`visual-qa`] - Use screenshot/evidence workflow.
  - Omitted: [`landing-builder`] - This is not a full landing generation.

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: Tasks 2-7 | Blocked By: none

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:459-470` - current green clip logic to preserve.
  - Pattern: `src/components/sections/hero-timeline.tsx:515-522` - current green source layer to preserve.
  - Evidence: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/` - prior convention only, not a substitute for fresh baseline.

  **Acceptance Criteria**:
  - [ ] Evidence folder `.sisyphus/evidence/hero-timeline-transition/baseline/` exists.
  - [ ] Screenshots exist for `00-hero-top`, `42-green-shift-start`, and `52-full-green-preserved` at `1440x900`.
  - [ ] Baseline report states exact URL/port used and confirms no implementation files changed.
  - [ ] Checkpoint section records invariants: green shift right and full-green state are preserved targets.

  **QA Scenarios**:
  ```
  Scenario: Baseline green states
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900; scroll to phase targets 00, 42, 52; save screenshots with names baseline-00-hero-top.png, baseline-42-green-shift-start.png, baseline-52-full-green-preserved.png.
    Expected: 42 shows rightward green shift; 52 shows full green viewport with no premature galaxy/dot requirement.
    Evidence: .sisyphus/evidence/hero-timeline-transition/baseline/BASELINE.md

  Scenario: Baseline console and overflow
    Tool: Playwright / Chrome DevTools MCP
    Steps: On /es at 1440x900, run console collection and evaluate document.documentElement.scrollWidth <= window.innerWidth.
    Expected: No console errors caused by current page; no horizontal overflow.
    Evidence: .sisyphus/evidence/hero-timeline-transition/baseline/console-overflow.json
  ```

  **Commit**: NO | Message: n/a | Files: evidence only

- [x] 2. Replace SVG galaxy with deterministic scroll-bound Canvas green-field morph

  **What to do**: In `src/components/sections/hero-timeline.tsx`, remove/refactor the separate central SVG galaxy layer (`data-task4-galaxy-spiral`) and implement a deterministic Canvas 2D particle field clipped/aligned to the green source. It must start visually as the same green field material after full-green, then progressively reveal 2-3 asymmetrical spiral arms using seeded particle positions, lime/olive/off-white token colors, and scroll progress refs. Use `requestAnimationFrame` + refs, not per-frame React state. Keep `HERO_HOLD_END`, `GREEN_FULLSCREEN_START`, `GREEN_HOLD_END`, and the green clip behavior intact.
  **Must NOT do**: Do not use SVG/PNG/Lottie/path galaxy. Do not add dependencies. Do not alter the correct green right-shift/full-green timing. Do not hardcode non-token AI colors.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: complex front-end motion/composition.
  - Skills: [`ui-ux-pro-max`] - Enforce motion/accessibility/performance guardrails.
  - Omitted: [`google-assets`] - No generated external assets allowed for galaxy.

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: Task 3 | Blocked By: Task 1

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:472-486` - current galaxy motion values to replace with field phase values.
  - Pattern: `src/components/sections/hero-timeline.tsx:523-584` - current SVG galaxy layer to remove/replace.
  - Pattern: `src/components/ui/floating-particles-background.tsx:63-77` - canvas initialization reference, but replace random init with deterministic seeded particles.
  - API/Type: `motion/react useScroll/useTransform/useMotionValueEvent` from existing active file.

  **Acceptance Criteria**:
  - [ ] Static search finds no remaining active `data-task4-galaxy-spiral` SVG orbit ellipse implementation.
  - [ ] Particle field uses deterministic seed values and does not reinitialize particles every render.
  - [ ] Particle count is capped between 600-1400 desktop and lower for non-desktop if enabled.
  - [ ] Full-green phase at 52 remains visually unchanged versus baseline except negligible anti-aliasing.
  - [ ] Morph phase 60/68 shows particles emerging causally from the green field, not appearing as a separate centered asset.

  **QA Scenarios**:
  ```
  Scenario: Green preserved then field morphs
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 1440x900; capture 42, 52, 60, 68 phase screenshots after implementation.
    Expected: 42 and 52 match baseline green contract; 60 and 68 show generated green/olive/off-white particle matter within the same scene, with no central SVG orbit asset.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-2-canvas-morph/phase-sequence-desktop/

  Scenario: No forbidden assets/dependencies
    Tool: Bash
    Steps: Run static searches for framer-motion imports, new galaxy image/SVG/Lottie references, and hardcoded purple/pink gradients in changed files.
    Expected: No forbidden imports/assets/colors introduced.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-2-canvas-morph/static-guardrails.md
  ```

  **Commit**: NO | Message: `feat(hero): rehacer galaxia como campo canvas determinista` | Files: `src/components/sections/hero-timeline.tsx` and optional `src/components/ui/*`

- [x] 3. Make the galaxy condense into the same traveling dot

  **What to do**: Extend the Canvas phase mapping so particles interpolate toward one centroid from `0.68` to `0.78`, creating the visible dot from the same particle matter. Replace the independent ball appearance with a dot state fed by the particle condensation. The final dot should share lime gradient/glow language and become the timeline injector.
  **Must NOT do**: Do not simply scale down a group or reveal an unrelated `div` dot. Do not use cartoon bounce. Do not let the dot appear before the galaxy condensation begins.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: motion continuity and causal visual narrative.
  - Skills: [`ui-ux-pro-max`] - Validate organic motion and anti-slop.
  - Omitted: [`landing-builder`] - Scope is transition refinement.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Task 4 | Blocked By: Task 2

  **References**:
  - Pattern: `src/components/sections/hero-timeline.tsx:487-495` - current ball travel values to refactor.
  - Pattern: `src/components/sections/hero-timeline.tsx:690-698` - current independent ball render to replace or bind to condensation state.
  - UI finding: phases `0.68-0.78` condensation, `0.78-0.84` injection.

  **Acceptance Criteria**:
  - [ ] At phase 68, galaxy is still field-like; at phase 73, particles visibly move toward centroid; at phase 78, a small dot is formed.
  - [ ] Dot color/glow clearly derives from lime field tokens.
  - [ ] No separate unrelated dot appears at center; visual continuity is evident frame-to-frame.
  - [ ] Checkpoint documents current phase mapping and screenshot set path.

  **QA Scenarios**:
  ```
  Scenario: Condensation continuity
    Tool: Playwright / Chrome DevTools MCP
    Steps: Capture /es at 1440x900 phases 68, 70, 73, 76, 78.
    Expected: Particle field progressively condenses into a dot without popping, teleporting, or unrelated overlay reveal.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-3-condensation/desktop-condense-sequence/

  Scenario: Reduced jank in condensation
    Tool: Chrome DevTools MCP
    Steps: Record short performance trace while slowly scrolling 68-78 phase range.
    Expected: No console errors; no obvious runaway RAF or severe main-thread jank attributable to particle loop.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-3-condensation/perf-notes.md
  ```

  **Commit**: NO | Message: `feat(hero): condensar galaxia en punto de timeline` | Files: `src/components/sections/hero-timeline.tsx` and optional helper

- [x] 4. Rebuild desktop timeline as centered AeroTF-inspired vertical process

  **What to do**: Rework `PinnedTimelineShell` so the vertical axis is centered on desktop. Use AeroTF reference mechanics: sticky desktop section, vertical line at `left: 50%`, `translateX(-50%)`, progress fill, grid `1fr 3rem 1fr`, alternating cards, scaling dots, progressive card reveal. Preserve AFN `PROCESS_COPY` content and bilingual behavior. Set the injection receiver to the centered axis, not x=20%.
  **Must NOT do**: Do not copy AeroTF brand copy/assets. Do not keep the timeline at x=20%. Do not allow cards to overlap axis or each other. Do not rewrite unrelated `LaptopScrollSection`.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: timeline layout/composition from reference.
  - Skills: [`ui-ux-pro-max`] - Composition and responsive guardrails.
  - Omitted: [`memory`] - External reference already identified.

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Task 7 | Blocked By: Tasks 2, 3

  **References**:
  - Local: `src/components/sections/hero-timeline.tsx:286-345` - current `PinnedTimelineShell` to rebuild.
  - Local: `src/components/sections/hero-timeline.tsx:54-97` - process copy to preserve.
  - Local: `src/components/sections/hero-timeline.tsx:496-505` - timeline reveal progress values to keep/refine.
  - AeroTF: `https://github.com/afn-studio/aerotf/blob/6e7b142fe9080119e0990219e63e95ef05cfe680/src/components/sections/services.tsx#L247-L394` - desktop timeline pattern.
  - AeroTF: `https://github.com/afn-studio/aerotf/blob/6e7b142fe9080119e0990219e63e95ef05cfe680/src/components/sections/services.tsx#L318-L386` - centered line and `1fr 3rem 1fr` grid.

  **Acceptance Criteria**:
  - [ ] Desktop timeline axis is visually centered around 50% viewport width at `1440x900` and `1280x800`.
  - [ ] Cards alternate left/right and do not overlap the center axis.
  - [ ] Dot injection lands exactly on the first timeline receiver/ring.
  - [ ] Existing process copy remains available in ES and EN.
  - [ ] `#proceso` anchor behavior is preserved.

  **QA Scenarios**:
  ```
  Scenario: Centered desktop timeline
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es#proceso at 1440x900; capture phases 80, 88, 95, 100; evaluate axis bounding box center against window.innerWidth / 2.
    Expected: Axis center within 24px of viewport center; cards do not overlap axis; first receiver aligns with injected dot.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-4-centered-timeline/desktop-axis.json

  Scenario: Bilingual content preserved
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es#proceso and /en#proceso; capture timeline final state.
    Expected: ES and EN process items render in the correct locale; no missing labels or duplicate untranslated content.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-4-centered-timeline/i18n-screenshots/
  ```

  **Commit**: NO | Message: `feat(timeline): centrar proceso vertical inspirado en aerotf` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 5. Preserve mobile and reduced-motion as clean static timeline experiences

  **What to do**: Update/verify `StaticProcessAnchor` and responsive classes so non-desktop and reduced-motion users see a readable green intro/process panel plus stacked timeline cards. Disable pinned choreography, particle animation, blur morphs, and traveling dot motion when `prefers-reduced-motion: reduce` is active.
  **Must NOT do**: Do not force the desktop Canvas/pinned timeline onto mobile. Do not hide timeline content behind animation completion.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: responsive/accessibility integration.
  - Skills: [`ui-ux-pro-max`] - Accessibility and mobile UX rules.
  - Omitted: [`visual-qa`] - QA is included through task scenarios, no standalone report needed here.

  **Parallelization**: Can Parallel: YES | Wave 3 | Blocks: Task 7 | Blocked By: Task 1

  **References**:
  - Local: `src/components/sections/hero-timeline.tsx:348-392` - current static fallback.
  - Local: `src/app/providers.tsx:18-21` - `MotionConfig reducedMotion="user"`.
  - Local: `src/app/globals.css:293-302` - global reduced motion CSS.
  - AeroTF: `https://github.com/afn-studio/aerotf/blob/6e7b142fe9080119e0990219e63e95ef05cfe680/src/components/sections/services.tsx#L400-L539` - mobile stacked cards pattern.

  **Acceptance Criteria**:
  - [ ] At `390x844`, `375x667`, and `320x568`, no horizontal overflow.
  - [ ] Mobile shows readable process/timeline content without requiring long pinned animation.
  - [ ] Reduced-motion desktop and mobile show static fallback, no aggressive scrubbed Canvas animation.
  - [ ] Decorative Canvas is `aria-hidden="true"` if present.

  **QA Scenarios**:
  ```
  Scenario: Mobile stacked timeline
    Tool: Playwright / Chrome DevTools MCP
    Steps: Open /es at 390x844, 375x667, 320x568; capture process/timeline area and evaluate horizontal overflow.
    Expected: Cards stack cleanly; no clipped text; document scrollWidth <= viewport width.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-5-mobile-reduced/mobile/

  Scenario: Reduced motion fallback
    Tool: Playwright / Chrome DevTools MCP
    Steps: Emulate prefers-reduced-motion: reduce at 1440x900 and 390x844; open /es and /en; capture process area.
    Expected: Static readable timeline appears; Canvas/dot travel is disabled or static; content order remains logical.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-5-mobile-reduced/reduced-motion/
  ```

  **Commit**: NO | Message: `fix(timeline): estabilizar fallback movil y reduced motion` | Files: `src/components/sections/hero-timeline.tsx`

- [x] 6. Add static guardrail checks and lightweight implementation documentation in evidence

  **What to do**: Create evidence scripts/notes only under `.sisyphus/evidence/hero-timeline-transition/` documenting how to verify forbidden patterns manually with commands/searches. Run the static checks after implementation changes. Do not add project scripts unless explicitly necessary.
  **Must NOT do**: Do not mutate package scripts or introduce a full Playwright test suite in this task. Do not write docs outside `.sisyphus/evidence/`.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: command/evidence focused.
  - Skills: [] - No specialized skill required.
  - Omitted: [`visual-qa`] - Not a visual review task.

  **Parallelization**: Can Parallel: YES | Wave 3 | Blocks: Task 7 | Blocked By: Task 2

  **References**:
  - QA infra: `package.json` scripts `build`, `lint`, `test`, `test:smoke`.
  - QA infra: `vitest.config.ts` with `passWithNoTests: true`.
  - Evidence convention: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/task-7-command-results.md`.

  **Acceptance Criteria**:
  - [ ] Evidence file lists exact commands run and exit status.
  - [ ] Static guardrail checks include no `framer-motion`, no forbidden galaxy assets, no hardcoded AI gradient colors, and unchanged token files.
  - [ ] Any skipped check is recorded with reason.

  **QA Scenarios**:
  ```
  Scenario: Static command suite
    Tool: Bash
    Steps: Run bunx tsc --noEmit; bun run lint; bun run test; bun run test:smoke; bun run build from project root.
    Expected: Required commands exit 0; if test:smoke still references absent file, record as pre-existing behavior only if unchanged.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-6-static-guardrails/command-results.md

  Scenario: Forbidden pattern scan
    Tool: Bash
    Steps: Search changed files for framer-motion, .lottie, galaxy svg/png imports, purple/pink hex/class gradients, edits to src/lib/brand.ts and src/lib/tokens.ts.
    Expected: No forbidden patterns and no token infrastructure changes.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-6-static-guardrails/forbidden-patterns.md
  ```

  **Commit**: NO | Message: n/a | Files: `.sisyphus/evidence/hero-timeline-transition/task-6-static-guardrails/*`

- [x] 7. Run recursive visual QA loop and stabilize composition

  **What to do**: Perform dense visual QA after Tasks 2-6. For each viewport, capture all required phase targets. Review for popping, overlap, off-center axis, premature galaxy, poor palette, horizontal overflow, console errors, and reduced-motion failures. Fix implementation issues discovered, then recapture the failed phase set until all pass. Produce final `VISUAL-QA.md` and `IMPLEMENTATION-SUMMARY.md`.
  **Must NOT do**: Do not accept one final screenshot as enough. Do not rely on user approval for pass/fail. Do not mark complete if any required viewport/phase is missing.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: iterative visual stabilization and composition QA.
  - Skills: [`visual-qa`, `ui-ux-pro-max`] - Screenshot workflow plus design guardrails.
  - Omitted: [`review-landing`] - Final plan verification separately includes review agents.

  **Parallelization**: Can Parallel: NO | Wave 4 | Blocks: Final Verification | Blocked By: Tasks 2-6

  **References**:
  - Required phase targets in this plan.
  - Required viewports in this plan.
  - Local: `src/components/sections/hero-timeline.tsx` active implementation.
  - Prior evidence convention: `.sisyphus/evidence/hero-green-to-pinned-timeline-repair/VISUAL-QA.md`.

  **Acceptance Criteria**:
  - [ ] All required phase targets captured for `1440x900` and `1280x800`.
  - [ ] Mobile/tablet screenshots captured for static/fallback timeline with no overflow.
  - [ ] Reduced-motion screenshots captured at desktop and mobile.
  - [ ] Failed phase sets are recaptured after fixes; evidence shows iteration count.
  - [ ] Final `VISUAL-QA.md` includes PASS/FAIL matrix and no unresolved HIGH/CRITICAL findings.
  - [ ] Final compaction checkpoint summarizes invariants, changed files, phase mapping, evidence paths, and remaining notes.

  **QA Scenarios**:
  ```
  Scenario: Full recursive desktop phase QA
    Tool: Playwright / Chrome DevTools MCP
    Steps: For /es at 1440x900 and 1280x800, capture all phase targets 00/18/42/52/60/68/73/80/88/95/100. If any target fails, fix and recapture that full adjacent cluster.
    Expected: Continuous causal chain green → galaxy → dot → timeline; no popping; no central SVG galaxy; centered timeline; no card overlap.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-7-recursive-visual/desktop-matrix/

  Scenario: Edge viewport and accessibility QA
    Tool: Playwright / Chrome DevTools MCP
    Steps: Test 1440x650, 768x1024, 1024x768, 390x844, 375x667, 320x568 plus reduced-motion desktop/mobile; collect console and overflow metrics.
    Expected: No horizontal overflow; readable timeline; reduced-motion static fallback; no console errors.
    Evidence: .sisyphus/evidence/hero-timeline-transition/task-7-recursive-visual/edge-a11y-matrix/
  ```

  **Commit**: YES | Message: `feat(hero): transformar fondo verde en timeline organica` | Files: changed implementation files + evidence summary if project convention allows evidence commit

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.
- [x] F1. Plan Compliance Audit — oracle
- [x] F2. Code Quality Review — unspecified-high
- [x] F3. Real Manual QA — unspecified-high (+ playwright)
- [x] F4. Scope Fidelity Check — deep

## Commit Strategy
- One final commit only after implementation, QA, and user approval.
- Suggested message: `feat(hero): transformar fondo verde en timeline organica`
- Follow AFN commit policy if committing: Spanish semantic message and explicit personal authorship if required by repo rules.
- Stage only intended implementation/evidence files; never stage `.opencode/` changes.

## Success Criteria
- The correct green shift and full-green moment are preserved against baseline.
- The galaxy no longer appears as a central rotating SVG; it is a generated green-field particle morph.
- The condensed dot is causally formed from the field and injects into the timeline.
- Desktop timeline is centered and inspired by AeroTF without copying brand/content.
- Mobile/reduced-motion are readable and stable.
- Dense screenshot evidence proves the visual result across phases and viewports.
- Static/build checks pass or pre-existing smoke-test limitation is documented without new regression.
