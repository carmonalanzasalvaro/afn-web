# AFN Landing Architecture Map

## Section Decisions

| Section | Decision | Path | Notes |
|---------|----------|------|-------|
| Navbar | KEEP | `src/components/sections/navbar.tsx` | Unchanged |
| HeroSection | REPLACE (texture) | `src/components/sections/hero.tsx` | Remove radial/blur, add grain+dot-grid+photo strip+framing |
| ManifestoSection | REPLACE → CriterioSection | `src/components/sections/criterio.tsx` | Rename label to `Criterio`/`Criteria`, compress to claim+proof strip |
| CapabilitiesSection | REPLACE (layout) | `src/components/sections/capabilities.tsx` | Kill 3×2 grid. Build left sticky rail + right stacked production board |
| VideoAnimationSection | KEEP | `src/components/sections/scroll-video.tsx` | Preserve scroll-video logic, do not touch cursor behavior |
| WorkSection | KEEP (style) | `src/components/sections/work.tsx` | Ensure true black background at top edge |
| ProcessSection | REPLACE (interaction) | `src/components/sections/process.tsx` | Strengthen scroll activation, add media placeholders |
| PhotographySection | REMOVE | — | Delete component and import. Redistribute photos |
| ContactSection | KEEP (style) | `src/components/sections/contact.tsx` | Integrate closing-support image/placeholder |
| Footer | REPLACE | `src/components/sections/footer.tsx` | Closing spread: statement + actions + return control |

## New Section Order (page.tsx)

1. `<Navbar locale={l} />`
2. `<HeroSection locale={l} data-section="hero" />`
3. `<CriterioSection locale={l} data-section="criterio" />`
4. `<CapabilitiesSection locale={l} data-section="capabilities" />`
5. `<VideoAnimationSection locale={l} data-section="scroll-video" />`
6. `<WorkSection locale={l} data-section="work" />`
7. `<ProcessSection locale={l} data-section="process" />`
8. `<ContactSection locale={l} data-section="contact" />`
9. `<Footer locale={l} data-section="footer" />`

## Photo Placeholder Distribution

| Location | Placeholder | Aspect Ratio |
|----------|-------------|--------------|
| Hero support strip | `foto de: mesa de trabajo AFN` | 21:9 or 3:1 |
| Services production board | `foto de: revisión de assets/producto` | 16:9 |
| Process step 1 (Auditoría) | `foto de: auditoría técnica en pantalla` | 16:9 |
| Process step 2 (Mesa de dirección) | `foto de: mesa de dirección y revisión` | 16:9 |
| Process step 3 (Pruebas) | `foto de: pruebas de interfaz y contenido` | 16:9 |
| Process step 4 (Lanzamiento) | `foto de: lanzamiento y seguimiento` | 16:9 |
| Contact/closing | `foto de: llamada o briefing con cliente` | 3:2 |

## Removed Elements

- `Manifesto` / `Manifiesto` label (all locales)
- `PhotographySection` component and route
- 3-column × 2-row grid in capabilities
- Floating blurred organic shapes in hero
- Radial glow as primary hero texture
- Single-row footer layout

## Anti-Pattern Bans

- No gradient-cheat hero backgrounds
- No 3×2 service card grids
- No standalone photography gallery sections
- No fake stats / testimonials / metrics
- No decorative SVG line-webs as filler
- No default AI rounded-card SaaS layouts
