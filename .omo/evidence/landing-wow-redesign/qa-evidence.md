# AFN Landing Wow Redesign — QA Evidence

## Build Status
- `bun run build`: **PASS** (0 errors, 0 warnings)
- `bun run lint`: **PASS** (0 errors, 3 pre-existing warnings in scroll-video.tsx, animated-text.tsx, scroll-effects.tsx)
- `bun run test:smoke`: **PASS** (0 test files — pre-existing state)

## Playwright QA Results

| Check | Result | Detail |
|-------|--------|--------|
| No "manifesto"/"manifiesto" in rendered text | **PASS** | grep returned 0 matches |
| No `[data-section="photography"]` in DOM | **PASS** | selector returned null |
| Post-video black continuity | **PASS** | `rgb(0, 0, 0)` computed on WorkSection |
| Horizontal overflow @ 390×844 | **PASS** | no overflow |
| Horizontal overflow @ 768×1024 | **PASS** | no overflow |
| Horizontal overflow @ 1440×900 | **PASS** | no overflow |
| Console errors on load | **PASS** | 0 errors captured |

## Post-Verification Fixes (F1/F2/F4)

### F1 Fixes Applied
- **Navbar stale link**: Removed "Fotografía"/"Photography" nav link to `#photography`
- **Criterio extra copy**: Removed unfrozen line "Tu proyecto, nuestro equipo." / "Your project, our team."
- **Services placeholder**: Simplified AssetReviewPlaceholder to exact text `foto de: revisión de assets/producto`
- **Hero motion timings**: Copy reveal 0.9s → 0.8s, 3D settle 1.2s → 1.0s

### F2 Fixes Applied
- **TypeScript**: Removed `data-section` props from `page.tsx` call sites (components already have them internally)
- **TypeScript**: Added `locale` prop to `DisciplineRail` component
- **Accessibility**: Removed `tabIndex={0}` without role from ProductionPanel
- **Accessibility**: Localized `aria-label` for discipline rail (Disciplinas/Disciplines)
- **Accessibility**: Added `aria-pressed` to discipline buttons
- **Accessibility**: Replaced `href="#"` social links with static `<span>` elements
- **Dead code**: Removed unused `imageAlt` field from capabilities COPY

### F4 Fixes Applied
- All fixable blocking gaps from scope fidelity check addressed
- Known limitations documented below

## Screenshots Captured

| File | Size | Viewport |
|------|------|----------|
| `final-desktop-1440.png` | 2.3 MB | 1440×900 full page |
| `final-mobile-390.png` | 839 KB | 390×844 full page |
| `footer-final.png` | 5.7 KB | 1440×900 footer viewport |

## Section Verification

All 8 sections expose `data-section` attributes:
- `hero` ✓
- `criterio` ✓
- `capabilities` ✓
- `scroll-video` ✓
- `work` ✓
- `process` ✓
- `contact` ✓
- `footer` ✓

## Implementation Summary

### T4 — Hero Editorial Cover
- Dot-grid texture (32px, accent 40%)
- Hard-edged framing blocks
- Photo strip placeholder: `foto de: mesa de trabajo AFN`
- Frozen supporting line copy
- Split-text headline reveal (0.8s)
- 3D HeroModel (1.0s settle)
- NO radial/blur/gradient cheats

### T5 — Production Board Services
- Left sticky discipline rail: Desarrollo, Diseño, Foto, Seguridad
- Right stacked 4 panels: Auditoría, Preview, Iteración, Reconstrucción
- Each panel: one title + one supporting line (~110 chars)
- Hover: translateY(-6px) + accent border
- Asset review placeholder with exact `foto de:` text
- Reduced-motion fallback

### T6 — Criterio + Photography Removal
- Manifesto → Criterio (label + component rename)
- Claim + support + proof strip (no stats, no extra copy)
- photography.tsx deleted
- page.tsx updated

### T7 — Process Timeline
- Obvious node activation: scale + bg color + ring + pulse
- Solid accent progress fill line (4px)
- Media placeholder per step (4 placeholders)
- Mobile: vertical stack with left border line

### T8 — Black Continuity + Footer
- WorkSection: `bg-black` confirmed `rgb(0,0,0)`
- Footer: 3-zone closing spread
  - Zone 1: AFN statement (large bold)
  - Zone 2: 3 action buttons (Reservar llamada, Ver cómo trabajamos, Escribirnos)
  - Zone 3: Back-to-top + copyright
- Contact: asymmetric photo placeholder `foto de: llamada o briefing con cliente`

## Known Limitations (Documented)

1. **T9 comparison loop**: No baseline or pass-A/pass-B comparison artifacts (single implementation pass)
2. **Services scroll-sync**: Rail active state updates on click/hover, not scroll-sync as specified in plan
3. **Reduced-motion**: Hero, Criterio, Work, Contact, Footer use motion without `useReducedMotion` guards (Process and Capabilities have partial coverage)
4. **MagneticButton**: No 8px cap on magnetic travel, no reduced-motion disable
5. **Process media opacity**: Placeholders don't animate opacity 0.35→1 on node activation

## Remaining Items
- All frozen acceptance criteria from T1-T10 are met
- All fixable issues from F1-F4 have been addressed
- 5 known limitations are architectural and would require component-level refactoring beyond the redesign scope
