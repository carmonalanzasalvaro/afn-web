# Prompt Manifest — Local Image Gen + Tablet Refinement

## Global Style Guardrails

- Palette: black / graphite / off-white base, lime as signal accent only
- Mood: editorial, technical, premium, restrained
- Avoid: readable text, logos, dashboards with legible metrics, stock clichés, glossy AI slop, fake-client evidence
- Human presence: avoid people unless a slot absolutely needs implied presence; prefer hands-off still-life or environment cues
- Surface finish: realistic materials, shallow depth when useful, no oversaturated neons
- Seed policy: each slot gets 4 pass-1 seeds from a single seed family, then 1 selected seed is promoted to pass-2

## slot: hero-editorial-strip
- **Prompt ID**: `hero-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-1 latent override**: `1344x576`
- **Pass-2 latent override**: `2016x864`
- **Runtime target**: `2100x900`
- **Prompt**: Minimal editorial workspace for a high-end digital studio, dark matte desk, precise technical tools, neutral material swatches, one restrained lime signal accent, dramatic side light, negative space for headline feel, no people, no screens with readable UI, premium product-photography realism.
- **Negative prompt**: people, faces, logo, watermark, readable text, coffee-shop cliché, colorful stationery, gaming setup, messy desk, fake UI, oversaturated glow
- **Crop rule**: keep strongest negative space and one structured tool cluster visible
- **Sanitation rule**: reject any seed with visible keyboard legends, paper text, or logos

## slot: services-asset-panel
- **Prompt ID**: `services-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Resolution ladder**: `1344x768` -> `1664x960` -> runtime `1600x900`
- **Prompt**: Overhead technical asset review scene, dark table, printed layout fragments with unreadable marks only, material samples, interface review tokens, restrained lime marker accent, premium studio lighting, realistic but generic, no people, no readable documents.
- **Negative prompt**: readable paper text, brand names, office stock photo, pens and coffee everywhere, colorful post-its, cheesy teamwork vibe
- **Crop rule**: preserve flat-lay geometry and breathing room around the central review cluster
- **Sanitation rule**: blur or discard any candidate with readable paper copy or third-party symbols

## slot: process-01-audit
- **Prompt ID**: `process-audit-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Resolution ladder**: `1344x768` -> `1664x960` -> runtime `1600x900`
- **Prompt**: Technical audit atmosphere, dark monitor glow, abstract code-review or systems-inspection environment, no readable code, no branding, no specific product UI, precise and credible enterprise-tech mood, subtle depth and shadow.
- **Negative prompt**: readable code, terminal text, VS Code sidebar text, logos, cyberpunk clichés, green hacker nonsense, neon overload
- **Crop rule**: keep monitor light and structural edges, not legible content
- **Sanitation rule**: any readable code or vendor UI means reject or inpaint

## slot: process-02-direction
- **Prompt ID**: `process-direction-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Resolution ladder**: `1344x768` -> `1664x960` -> runtime `1600x900`
- **Prompt**: Creative direction review scene for a premium digital studio, moodboard / layout / art-direction environment, tactile materials and composition cues, no readable design text, no brand signage, no laptop homepage branding, restrained technical elegance.
- **Negative prompt**: Behance-style moodboard text, Pinterest collage chaos, designer cliché desk, readable websites, logos, fashion-magazine excess unrelated to tech/product work
- **Crop rule**: preserve one clear review focal point, avoid cluttered edge fragments
- **Sanitation rule**: any visible brand/site text on screens or prints must be rejected or obscured

## slot: process-03-testing
- **Prompt ID**: `process-testing-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Resolution ladder**: `1344x768` -> `1664x960` -> runtime `1600x900`
- **Prompt**: Product testing / QA environment, devices or interface validation setup with believable but unreadable UI blocks, premium B2B software atmosphere, dark neutral surfaces, restrained blue for data glow, lime used minimally, no real app labels, no logos.
- **Negative prompt**: readable dashboard labels, analytics text, fake SaaS numbers, startup illustration style, oversaturated charts, floating nonsense widgets
- **Crop rule**: keep the composition centered on validation/testing mood, not specific UI copy
- **Sanitation rule**: any readable dashboard metric or app label means reject or blur/inpaint

## slot: process-04-launch
- **Prompt ID**: `process-launch-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Resolution ladder**: `1344x768` -> `1664x960` -> runtime `1600x900`
- **Prompt**: Launch / deployment atmosphere for a digital studio, controlled sense of release and system readiness, refined technical environment, no server-brand logos, no readable screen text, premium calm confidence rather than sci-fi drama.
- **Negative prompt**: readable dashboards, data-center branding, cyberpunk racks, startup confetti vibe, devops meme imagery
- **Crop rule**: preserve strong directional lighting and calm operational mood
- **Sanitation rule**: reject logos, rack labels, or readable status text

## slot: contact-briefing
- **Prompt ID**: `contact-01`
- **Pass-1 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-2 model**: `z-img_fp8-e4m3fn-scaled.safetensors`
- **Pass-1 latent override**: `1216x832`
- **Pass-2 latent override**: `1536x1024`
- **Runtime target**: `1500x1000`
- **Prompt**: Premium briefing/contact atmosphere for a digital studio, restrained environment, subtle collaboration cues without showing identifiable people, elegant workspace or meeting-prep mood, dark neutral surfaces, one lime signal accent, no readable notes or laptop brands.
- **Negative prompt**: smiling business team, handshake, visible faces, readable notebook text, visible Apple logos, generic coworking cliché
- **Crop rule**: preserve a calm briefing mood with enough open space for the section to breathe
- **Sanitation rule**: reject visible brand hardware, readable notes, or identifiable faces

## Seed Policy

- Base family per slot: use one seed family and generate 4 nearby candidates (`seed`, `seed+1`, `seed+2`, `seed+3`)
- Promote exactly one selected seed into pass 2
- Record the promoted seed in `.omo/evidence/local-gen-tablet-refinement/pass1/selection-log.md`

## Notes

- Because the fallback HiDream workflow path is currently blocked on the frozen stack, this prompt manifest is written for the primary Z-Image path only.
- If the run later switches to HiDream after a plan revision or runtime upgrade, preserve the same slot prompts and sanitation rules as the semantic baseline.
