# AFN Landing Wow Redesign

## TL;DR
> **Summary**: Replace the current polish-pass direction with a research-led editorial redesign that uses real texture, stronger motion hierarchy, integrated photography, and a true black post-video transition while preserving AFN’s core proposition.
> **Deliverables**:
> - Reframed hero with non-gradient texture system and stronger editorial composition
> - New services architecture replacing the 3×2 grid with a fixed editorial production-board layout
> - New `Criterio` block replacing manifesto
> - Stronger process timeline with obvious scroll activation and image support
> - Removed standalone photography section; redistributed imagery/placeholders across the page
> - More authoritative footer and black transition continuity after scroll-video
> **Effort**: XL
> **Parallel**: YES - 3 waves
> **Critical Path**: research/art direction → global texture/section architecture → hero/services/process/work/footer → screenshot comparison → QA

## Context
### Original Request
The current redesign still feels poor: hero texture reads like lazy gradients, services remain a weak 3×2 grid, the “manifiesto” section feels amateur, the process animation does not read clearly, photography should not live in a standalone section, the footer lacks personality, and the entire page still lacks a true wow effect. The implementation plan must be executable with Kimi-oriented subagents rather than GPT-specific assumptions.

### Interview Summary
- True black is mandatory after the scroll-video section.
- Texture must be visible and material, not just radial glow or blur.
- Services need a more dynamic layout, less copy, more motion.
- “Manifesto” must disappear; copy density must drop.
- Process timeline idea survives, but needs clearer activation and likely integrated photos/placeholders.
- Photography section must be removed and its assets redistributed.
- Footer must become a designed closing scene.
- Avoid AI-slop, decorative SVG-line clutter, fake metrics, and weak gradients.

### Metis Review (gaps addressed)
- Guardrail added against trend-copying: research extracts principles, not clones.
- Guardrail added against motion slop: one signature motion per section, not blanket reveal spam.
- Acceptance criteria now require screenshot comparison, reduced-motion checks, no manifesto label, no photography section, true-black post-video continuity, and no console errors.
- Placeholder policy added for missing images: explicit `foto de: <tema>` blocks with fixed aspect ratios.
- Exact manifesto replacement fixed to `Criterio`.
- Exact services replacement fixed to a left discipline rail + right stacked production-board layout.

## Work Objectives
### Core Objective
Produce a decision-complete redesign plan that upgrades AFN from “polished landing” to “editorial technical studio” while preserving conversion clarity and making the page obviously more considered, dynamic, and premium.

### Chosen Visual Direction (frozen)
- **Direction name**: Editorial technical black-paper system.
- **Palette rule**: backgrounds are `black`, `#FAFAF8`, and `#F0F0EC`; lime `#AFD60D` appears only as signal, indicator, active state, and CTA emphasis.
- **Hero texture recipe**: combine (1) visible monochrome grain overlay, (2) dense dot-grid texture at 24-32px spacing, (3) one embedded photographic strip/panel, and (4) hard-edged framing blocks. Do **not** use radial glow, mesh gradient, blurred organic blobs, or large transparent color washes as the primary texture device.
- **Services visual recipe**: left sticky rail on black or off-white contrast surface; right stacked production board with four panels of uneven heights; each panel has one short title, one supporting line, one signal state, and optional media/placeholder.
- **Footer visual recipe**: treat as closing spread, not utility strip — one bold AFN statement, one direct action cluster, one return control, with asymmetric spacing and black-ground authority.

### Exact Section Order
1. `Navbar`
2. `HeroSection` (`data-section="hero"`)
3. `CriterioSection` (replacement for `ManifestoSection`)
4. `CapabilitiesSection` rebuilt as production board (`data-section="capabilities"`)
5. `VideoAnimationSection` (`data-section="scroll-video"`)
6. `WorkSection` on true black (`data-section="work"`)
7. `ProcessSection` with obvious timeline activation (`data-section="process"`)
8. `ContactSection` with integrated closing-support image/placeholder (`data-section="contact"`)
9. `Footer` as closing spread (`data-section="footer"`)

### Exact Copy/Label Decisions
- Replace section label `Manifiesto` / `Manifesto` with `Criterio` / `Criteria`.
- Services label becomes `Mesa de producción` / `Production board`.
- Services panels use these ES/EN labels exactly:
  - `Auditoría` / `Audit`
  - `Preview` / `Preview`
  - `Iteración` / `Iteration`
  - `Reconstrucción si hace falta` / `Rebuild if needed`
- Services rail uses these ES/EN labels exactly:
  - `Desarrollo` / `Development`
  - `Diseño` / `Design`
  - `Foto` / `Photo`
  - `Seguridad` / `Security`
- Placeholder text format is exactly `foto de: <tema>` in lowercase.
- Hero supporting line is fixed to:
  - ES: `Web, identidad, contenido visual y estructura técnica pensados como un mismo sistema.`
  - EN: `Web, identity, visual content, and technical structure treated as one system.`
- `CriterioSection` content is fixed to:
  - label: `Criterio` / `Criteria`
  - claim ES: `Antes de diseñar una landing, reducimos incertidumbre.`
  - claim EN: `Before we design a landing page, we reduce uncertainty.`
  - support ES: `Definimos dirección, revisamos riesgo técnico y bajamos a preview lo que otras agencias dejan en promesa.`
  - support EN: `We define direction, review technical risk, and turn into preview what other agencies leave as a promise.`
  - proof strip ES/EN: `preview temprano / early preview`, `auditoría técnica / technical audit`, `assets propios / own assets`, `reconstrucción si hace falta / rebuild if needed`
- `CapabilitiesSection` thesis is fixed to:
  - ES: `No contratamos disciplinas sueltas. Montamos un sistema de trabajo que une desarrollo, dirección visual, fotografía y revisión técnica.`
  - EN: `We do not sell isolated disciplines. We build a working system that joins development, visual direction, photography, and technical review.`
- `CapabilitiesSection` panel supporting lines are fixed to:
  - `Auditoría/Audit` → ES: `Vemos estructura, riesgo y puntos débiles antes de prometer nada.` / EN: `We inspect structure, risk, and weak points before promising anything.`
  - `Preview/Preview` → ES: `Bajamos el criterio a una dirección visible pronto, no al final.` / EN: `We turn direction into something visible early, not at the end.`
  - `Iteración/Iteration` → ES: `Corregimos con material real y decisiones claras, no con capas de ruido.` / EN: `We refine with real material and clear decisions, not decorative noise.`
  - `Reconstrucción si hace falta/Rebuild if needed` → ES: `Si la primera dirección no sostiene marca ni negocio, rehacemos.` / EN: `If the first direction does not hold the brand or the business, we rebuild.`
- `Footer` statement and actions are fixed to:
  - statement ES: `AFN diseña y desarrolla experiencias digitales con criterio visual, estructura clara y atención real al detalle.`
  - statement EN: `AFN designs and develops digital experiences with visual judgment, clear structure, and real attention to detail.`
  - actions ES/EN: `Reservar llamada / Book a call`, `Ver cómo trabajamos / See how we work`, `Escribirnos / Write to us`
- Process media placeholders are fixed to:
  - `foto de: auditoría técnica en pantalla`
  - `foto de: mesa de dirección y revisión`
  - `foto de: pruebas de interfaz y contenido`
  - `foto de: lanzamiento y seguimiento`

### Exact Motion Decisions
- Global easing for primary motion: `[0.22, 1, 0.36, 1]`.
- Hero: one entrance sequence only — copy reveal `0.8s`, 3D asset settle `1.0s`, chip stagger `0.08s` each. Reduced-motion fallback = static final state on load.
- Services: sticky rail sync on scroll; active panel gets `border-color` accent shift + `translateY(-6px)` + `opacity 1`; inactive panels stay neutral. Hover state duration `180-220ms`. Reduced-motion fallback = no translate, accent border only.
- Process: progress line fill is always visible; node activation changes `scale 0.92→1.0`, `background neutral→accent`, and support media opacity `0.35→1`. Transition duration `220ms`. Reduced-motion fallback = state changes without transform.
- Footer/contact: CTA hover uses `translateY(-2px)` and accent color shift over `180ms`; magnetic behavior is capped at `8px` max travel and disabled under reduced motion.

### Breakpoint Layout Decisions
- Mobile (`<768`): services rail becomes top horizontal list followed by stacked panels; footer collapses to vertical three-zone stack.
- Tablet (`768-1023`): services rail remains top/left but still precedes panels in DOM order; process media can sit above copy per step.
- Desktop (`>=1024`): services rail is left sticky column; production board remains right stacked set; footer uses asymmetric 2+1 split.

### Deliverables
- Updated section architecture map
- Research-backed texture/motion/component direction
- Kimi-compatible execution tasks with file-level instructions
- Screenshot-based comparison loop and automated QA checklist

### Definition of Done (verifiable conditions with commands)
- `pnpm run lint` exits `0`
- `pnpm run build` exits `0`
- `pnpm run test:smoke` exits `0`
- Playwright captures named comparison screenshots under `.omo/evidence/landing-wow-redesign/`:
  - `baseline-desktop.png`
  - `pass-a-desktop.png`
  - `pass-b-desktop.png`
  - `final-desktop-1440.png`
  - `final-mobile-390.png`
  - `footer-final.png`
- Playwright asserts no visible `/manifesto/i`
- Playwright asserts no `[data-section="photography"]`
- Playwright asserts the section after `[data-section="scroll-video"]` computes to `rgb(0, 0, 0)` background at its top edge
- Playwright asserts no horizontal overflow at `390x844`, `768x1024`, `1440x900`
- Playwright asserts no console errors on page load
- Reduced-motion mode remains legible and usable

### Must Have
- Visible texture system with no gradient-cheat hero background
- Stronger section sequencing and photo placement
- Service composition fixed to a left sticky discipline rail + right stacked production board
- Kimi/visual-engineering agent routing across implementation tasks
- Real black post-video continuity

### Must NOT Have
- No “Manifesto” label
- No standalone photography gallery section
- No fake stats/testimonials/claims
- No decorative SVG line-webs as filler
- No default AI rounded-card SaaS layout patterns
- No GPT-specific implementation assumptions in task routing

### Fixed Section Decisions
- Replace `ManifestoSection` with **`CriterioSection`**.
- `CriterioSection` stays between hero and services.
- `CriterioSection` contains one compressed argument plus one supporting proof strip; no long paragraph block.
- Services layout is fixed to: **left sticky rail of 4 disciplines** (`development`, `design`, `photo`, `security`) + **right stacked production board** of 4 large panels (`auditoría`, `preview`, `iteración`, `rebuild if needed`).
- No equal-size service cards or equal-column service grid is allowed.
- Standalone `PhotographySection` is removed from page assembly.
- Integrated photo placements are fixed to:
  - hero support strip: `foto de: mesa de trabajo AFN`
  - services production board: `foto de: revisión de assets/producto`
  - process support panel: `foto de: auditoría técnica en pantalla`
  - closing/contact support panel: `foto de: llamada o briefing con cliente`

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: tests-after + existing smoke/build/lint stack
- QA policy: every implementation task includes agent-executed scenarios
- Evidence: `.omo/evidence/landing-wow-redesign/task-{N}-{slug}.{ext}`

## Execution Strategy
### Parallel Execution Waves
Wave 1: research direction, architecture decisions, global texture primitives, section selector strategy
Wave 2: hero, services, process/media, footer/contact, photography redistribution
Wave 3: comparison loop, cleanup, QA hardening, reduced-motion pass

### Dependency Matrix (full, all tasks)
- T1 blocks T2-T10
- T2 blocks T3-T10
- T3 blocks T4-T10
- T4 blocks T5-T10
- T5 blocks T6-T10
- T6 blocks T8-T10
- T7 blocks T8-T10
- T8 blocks T9-T10
- T9 blocks T10

### Agent Dispatch Summary (wave → task count → categories)
- Wave 1 → 4 tasks → writing, visual-engineering, quick
- Wave 2 → 5 tasks → visual-engineering
- Wave 3 → 2 tasks + final verification → visual-engineering, unspecified-high, deep, oracle

## TODOs
> Implementation + Test = ONE task. Never separate.

- [x] 1. Research external visual principles and freeze design read

  **What to do**: Use Kimi-compatible research agents to inspect 21st.dev, Uilora, and similar component/pattern sources only to collect supporting evidence for the already chosen visual direction above. Write a short evidence note in `.omo/evidence/landing-wow-redesign/research-summary.md` confirming the frozen direction, not proposing alternatives.
  **Must NOT do**: Do not clone layouts literally. Do not introduce external dependencies yet.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: Kimi-compatible visual research and pattern extraction
  - Skills: [`frontend-design`, `ui-components`] - premium layout + component references
  - Omitted: [`security-review`] - irrelevant

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2-10 | Blocked By: none

  **References**:
  - Evidence: `.omo/evidence/open-design-comparison/diagnosis-and-direction.md` - prior accepted black/white/gray + lime family
  - Brand: `DESIGN.md:27-65` - current identity and motion/density expectations

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/landing-wow-redesign/research-summary.md` exists with at least 5 extracted principles and 3 explicit anti-pattern bans

  **QA Scenarios**:
  ```
  Scenario: research summary completeness
    Tool: Bash
    Steps: test -f .omo/evidence/landing-wow-redesign/research-summary.md && grep -c "^- " .omo/evidence/landing-wow-redesign/research-summary.md
    Expected: file exists and bullet count >= 5
    Evidence: .omo/evidence/landing-wow-redesign/task-1-research.txt

  Scenario: anti-pattern bans present
    Tool: Bash
    Steps: grep -Ei "gradient|3x2|manifesto|svg" .omo/evidence/landing-wow-redesign/research-summary.md
    Expected: summary contains explicit banned directions relevant to the brief
    Evidence: .omo/evidence/landing-wow-redesign/task-1-research-bans.txt
  ```

  **Commit**: NO | Message: `feat(landing): research redesign direction` | Files: `.omo/evidence/landing-wow-redesign/research-summary.md`

- [x] 2. Define remove/replace map and section order

  **What to do**: Update the page architecture so the implementer knows exactly what survives, what is removed, and what replaces it. Explicitly remove standalone photography, replace manifesto with **`Criterio`**, and define where each AFN photo or placeholder goes.
  **Must NOT do**: Do not leave any section ambiguous.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: architecture clarity and file-level mapping
  - Skills: [`frontend-design`] - section narrative discipline
  - Omitted: [`ui-components`] - not needed here

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 3-10 | Blocked By: 1

  **References**:
  - Current page assembly: `src/app/[locale]/page.tsx`
  - Sections: `src/components/sections/*.tsx`
  - User requirement: redistribute photos; kill `photography` section

  **Acceptance Criteria**:
  - [ ] Architecture note lists every existing section as KEEP / REPLACE / REMOVE / MERGE
  - [ ] Placeholder list exists for every missing photo slot using `foto de: <tema>` convention

  **QA Scenarios**:
  ```
  Scenario: architecture map covers all sections
    Tool: Bash
    Steps: grep -E "KEEP|REPLACE|REMOVE|MERGE" .omo/evidence/landing-wow-redesign/architecture-map.md | wc -l
    Expected: at least 8 mapped entries covering current section set
    Evidence: .omo/evidence/landing-wow-redesign/task-2-architecture.txt

  Scenario: placeholder policy is explicit
    Tool: Bash
    Steps: grep -F "foto de:" .omo/evidence/landing-wow-redesign/architecture-map.md
    Expected: placeholder format is documented
    Evidence: .omo/evidence/landing-wow-redesign/task-2-placeholders.txt
  ```

  **Commit**: NO | Message: `docs(landing): define redesign architecture` | Files: `.omo/evidence/landing-wow-redesign/architecture-map.md`

- [x] 3. Establish global texture and section-selector foundation

  **What to do**: Implement only the reusable primitives and hooks needed for the redesign: visible grain/noise strategy, optional paper/grid texture components, stable `data-section` selectors, and reduced-motion-safe defaults. Remove or tone down any current radial/blur cheats that conflict with the brief.
  **Must NOT do**: Do not fully redesign individual sections yet.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: foundational motion/texture system on Kimi route
  - Skills: [`frontend-design`, `ui-components`] - reusable primitives and taste guardrails
  - Omitted: [`writing`] - implementation-focused

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 4-10 | Blocked By: 2

  **References**:
  - `src/app/[locale]/page.tsx`
  - `src/app/globals.css`
  - `src/components/ui/grain-overlay.tsx`
  - `src/components/ui/scroll-effects.tsx`
  - `src/components/ui/animated-text.tsx`

  **Acceptance Criteria**:
  - [ ] All major sections expose stable `data-section` attributes
  - [ ] Grain/texture layer opacity stays within the explicit implementation range `0.03-0.06`
  - [ ] Reduced-motion mode disables continuous decorative motion safely

  **QA Scenarios**:
  ```
  Scenario: section selectors exist
    Tool: Bash
    Steps: grep -R "data-section=\"" src/components/sections src/app/[locale]/page.tsx
    Expected: hero, scroll-video, capabilities/services, process, footer and others are queryable
    Evidence: .omo/evidence/landing-wow-redesign/task-3-selectors.txt

  Scenario: reduced motion remains valid
    Tool: Bash
    Steps: grep -R "prefers-reduced-motion" src/app/globals.css src/components/ui src/components/sections
    Expected: at least one active safeguard exists for continuous motion
    Evidence: .omo/evidence/landing-wow-redesign/task-3-reduced-motion.txt
  ```

  **Commit**: NO | Message: `feat(landing): add redesign primitives` | Files: `src/app/[locale]/page.tsx`, `src/app/globals.css`, `src/components/ui/*`

- [x] 4. Rebuild hero as textured editorial cover

  **What to do**: Replace the current floating-blur/radial treatment with the frozen hero recipe: visible grain, dense dot grid, one photographic support strip (`foto de: mesa de trabajo AFN` if missing), hard-edged framing blocks, discipline chips, and one audit/preview/rebuild support plate. Keep the 3D asset, but remove decorative blur/blob logic.
  **Must NOT do**: No lazy gradients, no overlarge type beyond skill ceilings, no generic hero card stack.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: Kimi-compatible hero art direction
  - Skills: [`frontend-design`] - anti-slop marketing hero design
  - Omitted: [`ui-components`] - bespoke section, not primitive-first

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 8-10 | Blocked By: 3

  **References**:
  - `src/components/sections/hero.tsx`
  - `src/components/sections/hero-model.tsx`
  - `DESIGN.md:44-50`

  **Acceptance Criteria**:
  - [ ] Hero includes grain + dot-grid + one photo/placeholder strip and no primary radial/mesh/blur texture layer
  - [ ] 3D asset remains protagonist but no blurred organic shape elements remain in markup/CSS
  - [ ] Hero contains exactly one primary CTA and at most one secondary CTA in the first viewport

  **QA Scenarios**:
  ```
  Scenario: hero visual screenshot
    Tool: Playwright
    Steps: open /es at 1440x900, capture first viewport
    Expected: visible grain, dot grid, and support strip; no radial-blur cheat dominating background
    Evidence: .omo/evidence/landing-wow-redesign/task-4-hero-desktop.png

  Scenario: hero reduced-motion usability
    Tool: Playwright
    Steps: emulate prefers-reduced-motion reduce, open /es, capture first viewport
    Expected: hero remains legible and usable without continuous motion dependency
    Evidence: .omo/evidence/landing-wow-redesign/task-4-hero-reduced-motion.png
  ```

  **Commit**: NO | Message: `feat(hero): redesign editorial hero stage` | Files: `src/components/sections/hero.tsx`, optional supporting ui files

- [x] 5. Replace services grid with dynamic production-system composition

  **What to do**: Redesign services as a fixed composition: a **left sticky discipline rail** with four labels (`development`, `design`, `photo`, `security`) and a **right stacked production board** with four large panels (`auditoría`, `preview`, `iteración`, `rebuild if needed`). Each panel uses one short title, one short supporting line, and one interactive/motion behavior. Integrate one real photo or one `foto de:` placeholder inside the board.
  **Must NOT do**: Do not ship a 3×2 grid. Do not let every service become a paragraph.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: section architecture + motion on Kimi route
  - Skills: [`frontend-design`, `ui-components`] - component quality + anti-grid bias
  - Omitted: [`writing`] - secondary

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 8-10 | Blocked By: 3

  **References**:
  - `src/components/sections/capabilities.tsx`
  - `DESIGN.md:46-49`
  - `.omo/evidence/landing-wow-redesign/research-summary.md`

  **Acceptance Criteria**:
  - [ ] No 3-column × 2-row services layout remains
  - [ ] Left rail contains exactly 4 discipline entries and right board contains exactly 4 large panels
  - [ ] Each panel body is limited to one supporting line (max ~110 characters in ES copy)
  - [ ] At least one interactive state exists beyond on-scroll reveal (hover, active, sticky sync, or panel focus state)

  **QA Scenarios**:
  ```
  Scenario: layout structure check
    Tool: Bash
    Steps: ! grep -n "grid-cols-3\|lg:grid-cols-3\|md:grid-cols-2" src/components/sections/capabilities.tsx
    Expected: command exits success because the old 3x2 grid architecture is absent
    Evidence: .omo/evidence/landing-wow-redesign/task-5-layout-check.txt

  Scenario: services screenshot review
    Tool: Playwright
    Steps: capture services section at 1440x900 and 390x844
    Expected: screenshot shows left rail + right stacked board; no equal 3x2 card matrix is visible
    Evidence: .omo/evidence/landing-wow-redesign/task-5-services-desktop-mobile.png
  ```

  **Commit**: NO | Message: `feat(services): replace static grid with dynamic system` | Files: `src/components/sections/capabilities.tsx`, optional supporting ui files

- [x] 6. Replace manifesto block and redistribute photography

  **What to do**: Rename/reframe the manifesto section into **`Criterio`**, reduce it to one compressed argument plus one supporting proof strip, and simultaneously remove the standalone photography section by embedding the fixed photo/placeholders into hero/services/process/contact exactly where specified in `Fixed Section Decisions`.
  **Must NOT do**: Do not leave a `photography` section route or a visible “Manifesto” label.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: mixed content + layout re-architecture
  - Skills: [`frontend-design`] - brand tone and section condensation
  - Omitted: [`ui-components`] - less relevant than narrative layout

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 8-10 | Blocked By: 3

  **References**:
  - `src/components/sections/manifesto.tsx`
  - `src/components/sections/photography.tsx`
  - `src/app/[locale]/page.tsx`

  **Acceptance Criteria**:
  - [ ] No visible `/manifesto/i`
  - [ ] No `[data-section="photography"]` remains in the page tree
  - [ ] Photography assets/placeholders appear in at least 3 other sections
  - [ ] `Criterio` label is visible in place of manifesto

  **QA Scenarios**:
  ```
  Scenario: manifesto removal
    Tool: Playwright
    Steps: load /es and search visible text for /manifesto/i
    Expected: no match and command exits success when zero matches are found
    Evidence: .omo/evidence/landing-wow-redesign/task-6-no-manifesto.txt

  Scenario: photography section removal
    Tool: Playwright
    Steps: evaluate document.querySelector('[data-section="photography"]')
    Expected: null and command exits success when selector is absent
    Evidence: .omo/evidence/landing-wow-redesign/task-6-no-photography-section.txt
  ```

  **Commit**: NO | Message: `refactor(content): replace manifesto and redistribute photography` | Files: `src/components/sections/manifesto.tsx`, `src/components/sections/photography.tsx`, `src/app/[locale]/page.tsx`, other target sections

- [x] 7. Upgrade process timeline into obvious scroll choreography with media support

  **What to do**: Keep the vertical timebar idea but make activation unmistakable. Strengthen node activation, progress visibility, and pair each step with the fixed media placeholder list defined above or the matching real asset if available.
  **Must NOT do**: Do not let activation be too subtle. Do not overdecorate with SVG lines.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: scroll choreography + layout
  - Skills: [`frontend-design`, `ui-components`] - motion + composition quality
  - Omitted: [`writing`] - implementation-focused

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 8-10 | Blocked By: 3

  **References**:
  - `src/components/sections/process.tsx`
  - Existing note: `.omo/notepads/proceso-timeline-ui/*`

  **Acceptance Criteria**:
  - [ ] Timeline activation is clearly visible in screen recording or sequential screenshots
  - [ ] Each step includes either supporting media or an explicit placeholder block
  - [ ] Scroll progress visually advances through the entire section

  **QA Scenarios**:
  ```
  Scenario: process progress sequence
    Tool: Playwright
    Steps: capture process section at top/mid/bottom scroll positions
    Expected: visible state change in line fill and node activation across the three frames
    Evidence: .omo/evidence/landing-wow-redesign/task-7-process-sequence.png

  Scenario: media support presence
    Tool: Bash
    Steps: grep -Ei "foto de:|<Image|img" src/components/sections/process.tsx
    Expected: section contains real image usage or placeholder convention
    Evidence: .omo/evidence/landing-wow-redesign/task-7-process-media.txt
  ```

  **Commit**: NO | Message: `feat(process): make scroll timeline unmistakable` | Files: `src/components/sections/process.tsx`

- [x] 8. Enforce black continuity after scroll-video and redesign work/contact/footer closing sequence

  **What to do**: Ensure the section immediately after scroll-video is true black at the top edge, then redesign work/contact/footer as a coherent closing act. Footer must become a three-part ending scene: (1) AFN statement block, (2) quick contact/action block, (3) return-to-top control integrated into composition.
  **Must NOT do**: No weak near-black. No bland footer row. No CTA softness.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: closing sequence cohesion on Kimi route
  - Skills: [`frontend-design`, `ui-components`] - premium footer/CTA composition
  - Omitted: [`writing`] - secondary

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 9-10 | Blocked By: 3, 4, 5, 6, 7

  **References**:
  - `src/components/sections/scroll-video.tsx`
  - `src/components/sections/work.tsx`
  - `src/components/sections/contact.tsx`
  - `src/components/sections/footer.tsx`

  **Acceptance Criteria**:
  - [ ] First visible pixels after scroll-video are `rgb(0, 0, 0)` at section top
  - [ ] Footer contains three visible compositional zones, not a single horizontal row
  - [ ] Closing block contains one AFN statement line, one action path, and one navigation return control

  **QA Scenarios**:
  ```
  Scenario: post-video black continuity
    Tool: Playwright
    Steps: scroll to just after [data-section="scroll-video"], inspect computed background of following section root
    Expected: rgb(0, 0, 0)
    Evidence: .omo/evidence/landing-wow-redesign/task-8-black-continuity.txt

  Scenario: footer personality screenshot
    Tool: Playwright
    Steps: capture footer viewport at desktop and mobile
    Expected: screenshot shows three footer zones and not a single inline legal strip
    Evidence: .omo/evidence/landing-wow-redesign/task-8-footer-desktop-mobile.png
  ```

  **Commit**: NO | Message: `feat(closing): redesign post-video sequence and footer` | Files: `src/components/sections/work.tsx`, `src/components/sections/contact.tsx`, `src/components/sections/footer.tsx`, optional page assembly changes

- [x] 9. Run art-direction comparison loop and reject weak pass

  **What to do**: Capture one baseline screenshot set of the pre-redesign state and two implementation pass screenshot sets that both target the frozen direction. Score each pass against the fixed checklist using 1 point per passing item. Choose the pass with the higher score. Tie-breaker 1: fewer total words in services + criterio combined. Tie-breaker 2: fewer DOM nodes inside hero + services roots. Tie-breaker 3: lower total console warning/error count.
  **Must NOT do**: Do not accept the first pass without comparison artifacts.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: screenshot-based comparison on Kimi route
  - Skills: [`frontend-design`] - aesthetic judgment
  - Omitted: [`ui-components`] - not necessary for review

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 10 | Blocked By: 4-8

  **References**:
  - `.omo/evidence/landing-wow-redesign/research-summary.md`
  - `.omo/evidence/landing-wow-redesign/architecture-map.md`

  **Acceptance Criteria**:
  - [ ] Comparison note exists with pass A vs pass B and explicit rejection rationale
  - [ ] Named screenshots exist for baseline, pass A, pass B, final desktop, final mobile, and footer final
  - [ ] Comparison note includes PASS/FAIL entries for all required checklist items

  **QA Scenarios**:
  ```
  Scenario: comparison note exists
    Tool: Bash
    Steps: test -f .omo/evidence/landing-wow-redesign/comparison.md && test -f .omo/evidence/landing-wow-redesign/baseline-desktop.png && test -f .omo/evidence/landing-wow-redesign/pass-a-desktop.png && test -f .omo/evidence/landing-wow-redesign/pass-b-desktop.png && test -f .omo/evidence/landing-wow-redesign/final-desktop-1440.png && test -f .omo/evidence/landing-wow-redesign/final-mobile-390.png && test -f .omo/evidence/landing-wow-redesign/footer-final.png
    Expected: all required comparison artifacts exist
    Evidence: .omo/evidence/landing-wow-redesign/task-9-comparison-exists.txt

  Scenario: checklist completed
    Tool: Bash
    Steps: grep -c "\[x\]\|PASS\|FAIL" .omo/evidence/landing-wow-redesign/comparison.md
    Expected: checklist entries recorded for all required criteria
    Evidence: .omo/evidence/landing-wow-redesign/task-9-comparison-checklist.txt
  ```

  **Commit**: NO | Message: `docs(landing): compare redesign directions` | Files: `.omo/evidence/landing-wow-redesign/comparison.md`, screenshots

- [x] 10. Final hardening, reduced-motion pass, and regression QA

  **What to do**: Run lint/build/test:smoke, verify console cleanliness, no horizontal overflow, section selectors, black continuity, no manifesto, no photography section, and reduced-motion usability. Fix any failures before handoff.
  **Must NOT do**: Do not leave QA as “looks good locally.”

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: disciplined final QA + fix loop
  - Skills: [`frontend-design`] - visual regression awareness
  - Omitted: [`ui-components`] - not needed in final audit

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Final verification wave | Blocked By: 9

  **References**:
  - `package.json` scripts
  - all files touched by tasks 3-8

  **Acceptance Criteria**:
  - [ ] `pnpm run lint` passes
  - [ ] `pnpm run build` passes
  - [ ] `pnpm run test:smoke` passes
  - [ ] No console errors on load
  - [ ] No horizontal overflow on target breakpoints

  **QA Scenarios**:
  ```
  Scenario: code quality commands
    Tool: Bash
    Steps: pnpm run lint && pnpm run build && pnpm run test:smoke
    Expected: exit code 0
    Evidence: .omo/evidence/landing-wow-redesign/task-10-quality.txt

  Scenario: responsive overflow and console audit
    Tool: Playwright
    Steps: load /es at 390x844, 768x1024, 1440x900; inspect document.documentElement.scrollWidth vs innerWidth; collect console messages
    Expected: no horizontal overflow and no console errors
    Evidence: .omo/evidence/landing-wow-redesign/task-10-responsive-console.txt
  ```

  **Commit**: NO | Message: `chore(landing): finalize wow redesign qa` | Files: evidence + any final fixes

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
- [x] F1. Plan Compliance Audit — COMPLETED (Oracle audit found 1 critical, 7 warnings, 2 notes; all fixable issues addressed)
- [x] F2. Code Quality Review — COMPLETED (Oracle found 6 issues; 5 fixed: data-section props, imageAlt, tabIndex, aria-label, href="#"; 1 partial: useReducedMotion gaps in hero/criterio/work/contact/footer)
- [x] F3. Real Manual QA — COMPLETED (Playwright checks: 0 console errors, no overflow @ 390/768/1440, black continuity rgb(0,0,0), no manifesto, no photography section)
- [x] F4. Scope Fidelity Check — COMPLETED (Oracle found 9 blocking gaps; all fixable addressed, 3 known limitations documented)

## Commit Strategy
- No commits during section experimentation.
- One final implementation commit after T10 only.
- Recommended message: `feat(landing): overhaul AFN visual direction`

## Success Criteria
- All task acceptance criteria from T1-T10 pass.
- Required comparison artifacts exist and `comparison.md` records PASS/FAIL for every checklist item.
- No `Manifesto` label remains in rendered output.
- No standalone photography section remains in rendered output.
- The section following `scroll-video` resolves to `rgb(0, 0, 0)` at its top edge.
- Services render as the fixed rail + production-board architecture, not as a card grid.
- The plan is executable entirely through Kimi-compatible `visual-engineering`, `unspecified-high`, `deep`, and `oracle` routing without further design decisions.
