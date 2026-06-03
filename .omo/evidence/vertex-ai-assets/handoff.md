# AFN Asset Handoff

## Technical outcome
- Landing now renders with real runtime assets for hero, services, process, and contact.
- SaaS tablet showcase is integrated immediately after `HeroSection`.
- Build passes (`bun run build`), lint has only 3 pre-existing warnings unrelated to this asset workflow.
- Final screenshots captured at:
  - `.omo/evidence/vertex-ai-assets/final-desktop.png`
  - `.omo/evidence/vertex-ai-assets/final-mobile.png`

## Important deviation from original matrix
The original plan designated these slots as `vertex-generated`:
- hero-editorial-strip
- services-asset-panel
- process-02-direction
- process-03-testing

A real Gemini API-key attempt was made, but `generativelanguage.googleapis.com` is disabled for project `823696171613`, so those four slots currently ship with stock-edited fallback assets instead of Gemini-native outputs.

## AFN review required
Review these assets for aesthetic acceptance and provenance sign-off:
- `public/generated/landing-assets/afn-hero-strip-v1.webp`
- `public/generated/landing-assets/afn-services-asset-review-v1.webp`
- `public/generated/landing-assets/afn-process-audit-v1.webp`
- `public/generated/landing-assets/afn-process-direction-v1.webp`
- `public/generated/landing-assets/afn-process-testing-v1.webp`
- `public/generated/landing-assets/afn-process-launch-v1.webp`
- `public/generated/landing-assets/afn-contact-briefing-v1.webp`
- `src/components/sections/saas-dashboard-showcase.tsx`

## Documentary / future upgrade note
Existing `public/images/photography/*` remains reference-only. It is useful for future documentary upgrade shoots, but none of those files were used directly in the landing runtime.

## Exact unblock for Gemini-native rerender
1. Enable `generativelanguage.googleapis.com` in project `823696171613`.
2. Retry the `gemini-3.1-flash-image` calls documented in `.omo/evidence/vertex-ai-assets/env-discovery.md`.
3. Replace the four stock fallback files listed above with Gemini-native outputs while keeping the same target paths.
