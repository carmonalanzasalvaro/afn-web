# Draft: Landing Wow Redesign

## Requirements (confirmed)
- Hero background must use texture and depth, not a simple gradient wash.
- Research and borrow stronger component / art-direction patterns from sources like 21st.dev, Uilora, and similar high-taste libraries/pattern galleries.
- After the scroll-video section, the next section must be truly black so the transition reads as continuous.
- Services section must stop being a static 3x2 card grid; it needs a more dynamic composition, less text, and more animation.
- Manifesto wording/tone is wrong; avoid the word “manifiesto” and reduce copy density.
- Process section keeps the vertical timeline idea, but the scroll-driven animation must be visually obvious and likely needs photo support or richer media.
- Photography should not remain its own standalone section; redistribute photos across the page where they strengthen narrative. Where a specific image is missing, use placeholders in the form “foto de: <tema>”.
- Footer needs personality and a stronger closing beat.
- Avoid AI-slop patterns, avoid too many decorative SVG lines, and avoid weak “just add gradients” styling.
- Use Kimi-oriented implementation routing; subagents for execution must be compatible with Kimi 2.6 / visual-engineering category.

## Technical Decisions
- Treat this as a redesign, not iterative polish.
- Preserve existing stack and dependencies unless a plan task explicitly justifies adding one.
- Reuse current 3D asset and scroll-video architecture, but redesign surrounding framing and transitions.
- Replace standalone photography section with embedded photographic moments inside hero/services/process/work/contact as appropriate.
- Replace `Manifiesto` with `Criterio`.
- Replace services grid with a fixed `Mesa de producción` layout: left sticky rail + right stacked production board.
- Freeze copy with competitor-informed studio tone: sober, direct, no startup/growth language.

## Research Findings
- `.omo/evidence/open-design-comparison/diagnosis-and-direction.md`: prior strong direction already identified black/white/gray + lime as the right family, and explicitly called out the current danger of SaaS-card layouts.
- Competitor scan across Dgrees, Calmo, Hanzo, Several, HausNative, Wonder Makers, SOUR, and Merlin shows premium agencies frame outcomes, proof, and risk-reduction — not laundry-list services.
- Editorial/pattern scan across 21st.dev, Uilora, KR8TIV, Bow & Arrow, and premium galleries supports textured light substrates, asymmetric layouts, chapter-like process pacing, and strong black closing chambers.
- Current `hero.tsx` uses floating blurred shapes and radial treatments the user now rejects as gradient-like rather than textured.
- Current `capabilities.tsx` is still a predictable grid despite visual polish.
- Current `photography.tsx` remains a dedicated gallery section, which now conflicts with confirmed scope.
- Current `footer.tsx` is structurally minimal and visually flat.

## Frozen Copy Decisions
- Hero support line: `Web, identidad, contenido visual y estructura técnica pensados como un mismo sistema.`
- `Criterio` title: `Cómo protegemos el resultado`.
- `Criterio` intro claim: `Antes de diseñar una landing, reducimos incertidumbre.`
- `Criterio` support copy: `Definimos dirección, revisamos riesgo técnico y bajamos a preview lo que otras agencias dejan en promesa.`
- `Criterio` proof strip: `preview temprano` / `auditoría técnica` / `assets propios` / `reconstrucción si hace falta`.
- Services title: `Mesa de producción`.
- Services thesis: `No contratamos disciplinas sueltas. Montamos un sistema de trabajo que une desarrollo, dirección visual, fotografía y revisión técnica.`
- Services panel lines:
  - `Auditoría`: `Vemos estructura, riesgo y puntos débiles antes de prometer nada.`
  - `Preview`: `Bajamos el criterio a una dirección visible pronto, no al final.`
  - `Iteración`: `Corregimos con material real y decisiones claras, no con capas de ruido.`
  - `Reconstrucción si hace falta`: `Si la primera dirección no sostiene marca ni negocio, rehacemos.`
- Footer statement: `AFN diseña y desarrolla experiencias digitales con criterio visual, estructura clara y atención real al detalle.`
- Footer actions: `Reservar llamada`, `Ver cómo trabajamos`, `Escribirnos`.
- Process media placeholders:
  - `foto de: auditoría técnica en pantalla`
  - `foto de: mesa de dirección y revisión`
  - `foto de: pruebas de interfaz y contenido`
  - `foto de: lanzamiento y seguimiento`

## Open Questions
- None blocking. User already specified direction strongly enough to proceed.

## Scope Boundaries
- INCLUDE: hero art direction, services architecture, section sequencing, embedded photography use, process storytelling, footer redesign, visible motion choreography, texture systems, black transition continuity.
- EXCLUDE: cursor behavior, scroll animation internals of the video section unless needed only for transition continuity, opencode/shared runtime files.
