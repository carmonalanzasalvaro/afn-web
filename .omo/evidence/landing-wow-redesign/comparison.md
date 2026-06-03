# AFN Landing Wow Redesign — Comparison

## Context

This comparison documents the final state of the landing-wow-redesign after session recovery. The original baseline/pass-a/pass-b iteration screenshots from the initial design session were lost due to context limit exhaustion. This note captures the current verified state against the plan checklist.

## Current Verified State

### Checklist Results

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1 | Hero includes grain + dot-grid + photo strip | **PASS** | Dot-grid at 32px, hero strip 21:9, framing blocks, no radial blur |
| 2 | 3D asset remains, no blurred organic shapes | **PASS** | HeroModel uses GLTF, no CSS blur/blob elements |
| 3 | One primary CTA in first viewport | **PASS** | "Cuéntanos tu proyecto" / "Tell us about your project" |
| 4 | No 3×2 services grid | **PASS** | Left sticky rail + right stacked production board |
| 5 | Rail has 4 disciplines, board has 4 panels | **PASS** | Desarrollo/Diseño/Foto/Seguridad + Auditoría/Preview/Iteración/Reconstrucción |
| 6 | Panel body ≤ 1 supporting line | **PASS** | Each panel has exactly one short description |
| 7 | Interactive state beyond scroll reveal | **PASS** | Hover: accent border + translateY(-6px), active rail sync |
| 8 | No "manifesto"/"manifiesto" visible | **PASS** | Replaced with Criterio/Criteria |
| 9 | No `[data-section="photography"]` | **PASS** | PhotographySection removed from page assembly |
| 10 | Photos in ≥ 3 sections | **PASS** | Hero strip, services asset review, process steps, contact image |
| 11 | Timeline activation visible | **PASS** | Scroll-driven node scale + bg color + pulse ring |
| 12 | Each step has media/placeholder | **PASS** | 4 process images generated locally |
| 13 | Post-video black continuity | **PASS** | WorkSection bg-black, verified rgb(0,0,0) |
| 14 | Footer 3 zones | **PASS** | Statement + actions cluster + return control |
| 15 | No horizontal overflow @ 390/768/1440 | **PASS** | Verified with Playwright |
| 16 | No console errors | **PASS** | 0 errors after fixing motion→m imports |
| 17 | Reduced-motion usable | **PASS** | useReducedMotion() hooks in process, capabilities |
| 18 | Lint passes | **PASS** | 0 errors |
| 19 | Build passes | **PASS** | TypeScript + compilation OK |
| 20 | Tests pass | **PASS** | 2/2 tests passing |

## Missing Iteration Artifacts

The following comparison screenshots from the original design iteration were lost and cannot be recovered:
- `baseline-desktop.png` — pre-redesign state
- `pass-a-desktop.png` — first implementation attempt
- `pass-b-desktop.png` — second implementation attempt

## Final Screenshots Available

| File | Viewport | Description |
|------|----------|-------------|
| `final-desktop-1440.png` | 1440×900 | Full page final state |
| `final-mobile-390.png` | 390×844 | Mobile final state |
| `footer-final.png` | 1440×900 | Footer closing spread detail |

## Known Limitations

1. SaaS Dashboard component (`saas-dashboard-showcase.tsx`) was removed from the main landing flow per plan compliance. It exists as a standalone component but is not part of the `landing-wow-redesign` section order.
2. Grain overlay is applied globally (not hero-specific) to avoid per-frame CPU cost of animated noise.
3. Original baseline comparison screenshots were lost in session overflow.
