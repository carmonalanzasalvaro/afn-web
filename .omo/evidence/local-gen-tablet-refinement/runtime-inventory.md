# Runtime Inventory — Local Image Gen + Tablet Refinement

## Frozen Runtime Raster Scope

| Slot ID | Component | Runtime Path | Target Size | Aspect | Purpose |
|---|---|---|---|---|---|
| `hero-editorial-strip` | `src/components/sections/hero.tsx` | `public/generated/landing-assets/afn-hero-strip-v1.webp` | `2100x900` | `21:9` | Editorial workspace hero strip |
| `services-asset-panel` | `src/components/sections/capabilities.tsx` | `public/generated/landing-assets/afn-services-asset-review-v1.webp` | `1600x900` | `16:9` | Services / asset-review visual |
| `process-01-audit` | `src/components/sections/process.tsx` | `public/generated/landing-assets/afn-process-audit-v1.webp` | `1600x900` | `16:9` | Audit phase visual |
| `process-02-direction` | `src/components/sections/process.tsx` | `public/generated/landing-assets/afn-process-direction-v1.webp` | `1600x900` | `16:9` | Direction / review phase visual |
| `process-03-testing` | `src/components/sections/process.tsx` | `public/generated/landing-assets/afn-process-testing-v1.webp` | `1600x900` | `16:9` | Testing / iteration phase visual |
| `process-04-launch` | `src/components/sections/process.tsx` | `public/generated/landing-assets/afn-process-launch-v1.webp` | `1600x900` | `16:9` | Launch / follow-up phase visual |
| `contact-briefing` | `src/components/sections/contact.tsx` | `public/generated/landing-assets/afn-contact-briefing-v1.webp` | `1500x1000` | `3:2` | Contact / briefing visual |

## Frozen SaaS Showcase UI Scope

This plan also refines the coded SaaS section, but it is **not** a raster slot. The section must remain coded UI.

- `src/components/ui/container-scroll-animation.tsx`
- `src/components/ui/saas-dashboard-shell.tsx`
- `src/components/sections/saas-dashboard-showcase.tsx`

## Explicit Exclusions

These assets/files are out of regeneration scope and must remain untouched unless a wiring fix is strictly required:

- `src/components/sections/work.tsx` proof screenshots under `/images/screenshots/*`
- `public/images/screenshots/*`
- `public/generated/brand/*`
- `public/images/logos/*`
- favicon / OG / metadata imagery not wired through the 7 runtime slots above
- any non-runtime exploratory generations or discarded candidate batches

## Runtime Wiring Baseline

- `hero.tsx` -> hero strip image
- `capabilities.tsx` -> services asset image
- `process.tsx` -> 4 process images
- `contact.tsx` -> contact image
- `page.tsx` -> SaaS showcase remains after `HeroSection`

## Notes

- Total raster regeneration count is frozen at **7**.
- Dashboard labels, metrics, and interface details remain coded in React/SVG/CSS.
- Existing screenshots and brand assets are preserved as-is.
