# Workflow Manifest — Local Image Gen + Tablet Refinement

## Primary Execution Path

- **Engine**: ComfyUI `v0.9.2`
- **Primary checkpoint**: `/home/alvaro/.local/share/afn-local-gen/models/checkpoints/z-image-fp8/z-img_fp8-e4m3fn-scaled.safetensors`
- **Primary text encoder**: `/home/alvaro/.local/share/afn-local-gen/comfyui/models/text_encoders/qwen_3_4b_fp8_mixed.safetensors`
- **Primary VAE**: `/home/alvaro/.local/share/afn-local-gen/comfyui/models/vae/ae.safetensors`
- **Symlinked diffusion-model path for ComfyUI**: `/home/alvaro/.local/share/afn-local-gen/comfyui/models/diffusion_models/z-img_fp8-e4m3fn-scaled.safetensors`

## Derived Workflow Files

### 1. `z-image-pass1-base.json`
- **Path**: `.omo/evidence/local-gen-tablet-refinement/workflows/z-image-pass1-base.json`
- **Use**: direction generation for all 7 slots
- **Latents**: `1344x768`
- **Sampler settings**: `12 steps`, `CFG 3.5`, `Euler`, `denoise 1`
- **Save prefix**: `local-gen-pass1/00000`

### 2. `z-image-pass2-base.json`
- **Path**: `.omo/evidence/local-gen-tablet-refinement/workflows/z-image-pass2-base.json`
- **Use**: final generation for hero/services/process 16:9 families before export crop/downsample
- **Latents**: `1664x960`
- **Sampler settings**: `32 steps`, `CFG 4.5`, `Euler`, `denoise 1`
- **Save prefix**: `local-gen-pass2/00000`

### 3. `z-image-pass2-contact.json`
- **Path**: `.omo/evidence/local-gen-tablet-refinement/workflows/z-image-pass2-contact.json`
- **Use**: final generation for the 3:2 contact slot before export crop/downsample
- **Latents**: `1536x1024`
- **Sampler settings**: `32 steps`, `CFG 4.5`, `Euler`, `denoise 1`
- **Save prefix**: `local-gen-pass2-contact/00000`

## Cleanups Applied To Vendor Template

- Removed custom node `PathchSageAttentionKJ`
- Removed note-only nodes that were irrelevant to execution
- Rewired `UNETLoader` directly into `ModelSamplingAuraFlow`
- Replaced vendor-local path values with the current local artifact names:
  - `z-img_fp8-e4m3fn-scaled.safetensors`
  - `qwen_3_4b_fp8_mixed.safetensors`
  - `ae.safetensors`

## Known Blocker Preserved In Plan

- The frozen HiDream fallback remains blocked for a clean built-in-only execution path on ComfyUI `v0.9.2`.
- Reason: current fallback path would require either newer core support or a custom node path, both excluded by the frozen plan.
- Therefore, the project currently has a **runnable primary workflow path** and a **documented blocked fallback path**.

## Slot Usage Mapping

- `hero-editorial-strip` → pass1-base + pass2-base with hero-specific dimension override at runtime
- `services-asset-panel` → pass1-base + pass2-base
- `process-01-audit` → pass1-base + pass2-base
- `process-02-direction` → pass1-base + pass2-base
- `process-03-testing` → pass1-base + pass2-base
- `process-04-launch` → pass1-base + pass2-base
- `contact-briefing` → pass1-base + pass2-contact

## Notes

- Hero overrides still require operator adjustment of the latent node to `1344x576` in pass 1 and `2016x864` in pass 2, per the frozen plan.
- Contact uses its own pass2 graph to preserve 3:2 framing.
