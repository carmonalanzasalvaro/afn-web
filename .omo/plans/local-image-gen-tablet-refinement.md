# AFN Local Image Generation + Tablet Refinement

## TL;DR
> **Summary**: Rebuild the SaaS tablet section so it reads as a premium iPad-like device with a professional coded dashboard UI, and regenerate all seven runtime raster assets from zero using a local RTX 4090 workflow that stays VRAM-safe and reproducible.
> **Deliverables**:
> - Local ComfyUI generation runtime installed outside the repo
> - Pinned model/weights manifest and VRAM-safe runbook for RTX 4090
> - Rebuilt tablet hardware frame and professional dashboard shell
> - Seven regenerated runtime raster assets under `public/generated/landing-assets/`
> - Updated provenance, prompts, workflow, and QA evidence under `.omo/evidence/local-gen-tablet-refinement/`
> **Effort**: XL
> **Parallel**: YES - 3 waves
> **Critical Path**: inventory -> local runtime install -> model/workflow freeze -> tablet/dashboard rebuild -> generation pass 1 -> generation pass 2 -> optimize/integrate -> QA/handoff

## Context
### Original Request
Make the dashboard tablet feel more like a premium iPad, make the dashboard inside feel more professional and less generated, and throw away the current runtime images because they do not fit. Use the local machine instead of cloud generation, install whatever is needed, and keep the RTX 4090 productive without crashing VRAM.

### Interview Summary
- Tablet direction is frozen to **iPad-like premium**, but without Apple branding, Apple UI chrome, or copied trade dress details.
- The dashboard interior must look **professional and coded**, not like a generated screenshot.
- All runtime raster images must be regenerated **from zero**.
- Generation must run locally on the user machine: **RTX 4090 24GB VRAM**, ~30GB RAM, ~811GB free disk.
- Generation strategy is frozen to **two-pass quality**: a fast direction pass, then a final production pass.
- The repo already contains the SaaS/tablet implementation and the runtime asset wiring to reuse.

### Metis Review (gaps addressed)
- Runtime raster scope is frozen to **7 slots only**; screenshots and brand assets remain excluded.
- No global installs or model weights inside the app repo; the generation runtime lives outside the repo.
- Dashboard text, labels, and metrics must stay coded in React/SVG/CSS, not generated into images.
- VRAM-safe execution is frozen: batch size 1, FP8 where available, tiled decode, no training, no parallel runs.
- A measurable visual acceptance rubric is added for the premium tablet and the professional dashboard.

## Work Objectives
### Core Objective
Ship a decision-complete plan to replace the current AFN runtime images with locally generated production assets and upgrade the SaaS showcase so the tablet feels premium and the dashboard reads like a real product UI.

### Deliverables
- Local runtime root at `/home/alvaro/.local/share/afn-local-gen/`
- Python 3.12 virtualenv for ComfyUI at `/home/alvaro/.local/share/afn-local-gen/venv`
- ComfyUI runtime at `/home/alvaro/.local/share/afn-local-gen/comfyui`
- Pinned workflow/prompt/model evidence under `.omo/evidence/local-gen-tablet-refinement/`
- 7 regenerated final raster files in `public/generated/landing-assets/`
- Updated `src/components/ui/container-scroll-animation.tsx`
- Updated `src/components/ui/saas-dashboard-shell.tsx`
- Updated `src/components/sections/saas-dashboard-showcase.tsx`
- Updated runtime asset references in `hero.tsx`, `capabilities.tsx`, `process.tsx`, and `contact.tsx`

### Definition of Done (verifiable conditions with commands)
- `bun run build` exits `0`
- `bun run lint` exits `0` or only pre-existing warnings unrelated to changed files
- `bun run test` exits `0`
- `bun run test:smoke` exits `0`
- `test -f .omo/evidence/local-gen-tablet-refinement/model-manifest.md` exits `0`
- `test -f .omo/evidence/local-gen-tablet-refinement/prompt-manifest.md` exits `0`
- `test -f .omo/evidence/local-gen-tablet-refinement/workflow-manifest.md` exits `0`
- `test -f .omo/evidence/local-gen-tablet-refinement/handoff.md` exits `0`
- `grep -R "foto de:" src/components/sections` returns no matches
- `grep -n "/images/screenshots/" src/components/sections/work.tsx` still returns the real proof references
- All 7 runtime slots below point to refreshed files in `public/generated/landing-assets/`
- The SaaS showcase remains directly after `HeroSection` and is visibly present in desktop/tablet/mobile screenshots

### Must Have
- Local generation stack uses **ComfyUI core only** as the execution runtime; no Forge in the execution path
- Runtime raster scope is frozen to exactly these 7 slots:
  1. `hero-editorial-strip` → `2100x900`
  2. `services-asset-panel` → `1600x900`
  3. `process-01-audit` → `1600x900`
  4. `process-02-direction` → `1600x900`
  5. `process-03-testing` → `1600x900`
  6. `process-04-launch` → `1600x900`
  7. `contact-briefing` → `1500x1000`
- Dashboard labels, metrics, charts, and table copy stay coded in React/SVG/CSS
- Tablet hardware uses a premium 4:3 landscape silhouette with thin uniform bezel, centered landscape camera dot, layered glass reflection, stronger shadow depth, and no phone-notch look
- All generated raster assets avoid readable third-party text, readable dashboards, brand marks, and fake-client evidence
- Provenance, prompts, seeds, workflow files, and output review notes are recorded for every final raster slot

### Must NOT Have
- No Apple logos, “iPad” text, or copied Apple UI/OS chrome
- No generated replacements for `src/components/sections/work.tsx` screenshots
- No model weights, caches, or huge runtime installs committed to the app repo
- No Qwen Image or Flux.2 Dev as default execution models on this machine
- No training, LoRA finetuning, batch generation >1, or parallel generation sessions
- No generated readable UI text in raster assets
- No broad redesign of unrelated sections beyond minimal wiring needed for the SaaS showcase and regenerated rasters

## Verification Strategy
> ZERO HUMAN INTERVENTION for technical verification; AFN review is allowed only for final aesthetic/provenance sign-off.
- Test decision: tests-after using build/lint/vitest/Playwright/filesystem validation
- QA policy: every task includes implementation + validation together
- Evidence root: `.omo/evidence/local-gen-tablet-refinement/`
- Performance budget defaults:
  - Hero raster ≤ 550KB
  - Each 16:9 support raster ≤ 350KB
  - Contact raster ≤ 320KB
  - Total runtime raster payload across the 7 slots ≤ 2.6MB

## Execution Strategy
### Parallel Execution Waves
Wave 1: baseline inventory + local runtime installation + model/runtime manifest freeze

Wave 2: workflow setup + tablet hardware redesign + dashboard shell rebuild

Wave 3: generation pass 1 + generation pass 2 + optimization/integration + QA/handoff

### Dependency Matrix (full, all tasks)
- T1 blocks T4-T10
- T2 blocks T5-T10
- T3 blocks T4-T10
- T4 blocks T7-T10
- T5 blocks T8-T10
- T6 blocks T8-T10
- T7 blocks T8-T10
- T8 blocks T9-T10
- T9 blocks T10

### Agent Dispatch Summary (wave → task count → categories)
- Wave 1 → 3 tasks → writing, quick, unspecified-high
- Wave 2 → 3 tasks → visual-engineering, quick, writing
- Wave 3 → 4 tasks + final verification → visual-engineering, unspecified-high, writing, oracle

## Frozen Technical Decisions

### Local Runtime Stack
- Runtime root: `/home/alvaro/.local/share/afn-local-gen/`
- Python environment: `python3.12 -m venv /home/alvaro/.local/share/afn-local-gen/venv`
- Runtime engine: **ComfyUI core only** under `/home/alvaro/.local/share/afn-local-gen/comfyui`
- ComfyUI version is frozen to tag `v0.9.2`
- Model storage root: `/home/alvaro/.local/share/afn-local-gen/models/`
- Workflow storage root: `.omo/evidence/local-gen-tablet-refinement/workflows/`
- Do not install Forge. Do not make SwarmUI part of the execution-critical path.

### Model Ladder
- **Primary model for both passes**: `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-e4m3fn-scaled.safetensors`
- **Primary workflow template**: `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-workflow.json`
- **Fallback model only if the primary checkpoint fails to load or produces repeated unusable outputs on 3 consecutive slots**: `https://huggingface.co/Comfy-Org/HiDream-O1-Image/resolve/main/checkpoints/hidream_o1_image_dev_fp8_scaled.safetensors`
- Excluded from the execution path: Z-Image Turbo split-file path, Flux.1 Dev, Qwen Image, Flux.2 Dev

### Upscale and Workflow Compatibility
- Built-in ComfyUI nodes only in the execution-critical path: `CheckpointLoaderSimple`, `CLIPTextEncode`, `EmptyLatentImage`, `KSampler`, `VAEDecodeTiled`, `LatentUpscaleBy`, `ImageScale`, `SaveImage`
- No custom nodes in the default execution path
- Primary graph is frozen to the downloaded `z-img_fp8-workflow.json`, reduced to the built-in node set above if the template contains any extra non-built-in wiring
- Fallback graph is frozen to the same built-in node set above with `CheckpointLoaderSimple` pointed at `hidream_o1_image_dev_fp8_scaled.safetensors`
- Latent upscale route is frozen to built-in `LatentUpscaleBy` at `1.5x`
- Final raster resize/downsample is frozen to built-in `ImageScale` using Lanczos-equivalent high-quality scaling before export
- If the primary Z-Image workflow cannot run with the built-in node set above, switch the entire run to the HiDream fallback rather than introducing a custom-node dependency

### VRAM-Safe Operating Mode
- Batch size: `1`
- Precision: FP8 where supported
- No parallel generations
- No LoRA training or finetuning
- Use tiled VAE decode for final renders and upscale stages
- Pass-1 parameters are frozen to: `12 steps`, `CFG 3.5`, `Euler`, single seed family per slot with 4 candidate seeds
- Pass-2 parameters are frozen to: `32 steps`, `CFG 4.5`, `Euler`, selected seed only, img2img/inpaint allowed only for cleanup
- Generation resolution ladder:
  - Hero pass 1: `1344x576` → pass 2: `2016x864` → final crop/downsample to `2100x900`
  - 16:9 slots pass 1: `1344x768` → pass 2: `1664x960` → final crop/downsample to `1600x900`
  - Contact pass 1: `1216x832` → pass 2: `1536x1024` → final crop/downsample to `1500x1000`
- If VRAM pressure appears: close browser/dev server, reduce preview usage, and keep only one workflow queue item active

### Premium Tablet Acceptance Rubric
- 4:3 landscape silhouette
- Thin, uniform bezel all around
- Centered landscape camera dot; no notch, no phone island, no webcam bar
- Stronger layered glass reflection and aluminum-like edge highlight
- Shadow depth sufficient to separate device from background at first glance
- No Apple logos, no Apple wallpapers, no imitation iPadOS status bar

### Professional Dashboard Acceptance Rubric
- All labels/metrics coded in React/SVG/CSS
- 12-column grid logic with consistent spacing rhythm
- Base palette: slate/graphite
- Accent palette: restrained lime signal + restrained data blue
- One primary KPI row, one analytics row, one operational table, one activity/status feed
- Zero AI-looking chart nonsense, zero fake readable customer names, zero lorem-ish labels

## TODOs

- [x] 1. Freeze the exact runtime raster inventory and baseline evidence

  **What to do**: Confirm and document the exact 7-slot runtime raster scope from the existing asset manifest, plus the excluded assets that must remain untouched (`work.tsx` screenshots, `public/generated/brand/*`, logo assets). Capture baseline desktop/tablet/mobile screenshots and record current file references before regeneration begins.
  **Must NOT do**: Do not expand scope to proof screenshots, brand assets, favicon/OG work, or unrelated redesign tasks.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: exact scope freeze and evidence structure
  - Skills: []
  - Omitted: [`frontend-design`] - not needed

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: 4-10 | Blocked By: none

  **References**:
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json` - current slot inventory baseline
  - `src/components/sections/hero.tsx` - current hero asset reference
  - `src/components/sections/capabilities.tsx` - current services asset reference
  - `src/components/sections/process.tsx` - current 4-step process asset references
  - `src/components/sections/contact.tsx` - current contact asset reference
  - `src/components/sections/work.tsx` - proof screenshots to preserve unchanged

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/local-gen-tablet-refinement/runtime-inventory.md` exists
  - [ ] The document lists exactly 7 runtime raster slots with final target dimensions
  - [ ] The document explicitly lists excluded assets that must remain untouched
  - [ ] Baseline desktop/tablet/mobile screenshots exist under `.omo/evidence/local-gen-tablet-refinement/baseline-*.png`

  **QA Scenarios**:
  ```
  Scenario: inventory completeness
    Tool: Bash
    Steps: python3 - <<'PY'
from pathlib import Path
text = Path('.omo/evidence/local-gen-tablet-refinement/runtime-inventory.md').read_text()
required = ['hero-editorial-strip','services-asset-panel','process-01-audit','process-02-direction','process-03-testing','process-04-launch','contact-briefing']
print(all(r in text for r in required))
PY
    Expected: prints True
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-1-inventory.txt

  Scenario: proof exclusion
    Tool: Bash
    Steps: grep -n "/images/screenshots/" src/components/sections/work.tsx
    Expected: real proof screenshot references remain visible
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-1-proof-check.txt
  ```

  **Commit**: NO | Message: `docs(local-gen): freeze runtime asset inventory` | Files: `.omo/evidence/local-gen-tablet-refinement/*`

- [x] 2. Install and validate the local ComfyUI runtime outside the repo

  **What to do**: Install ComfyUI core into `/home/alvaro/.local/share/afn-local-gen/comfyui` using a Python 3.12 virtualenv at `/home/alvaro/.local/share/afn-local-gen/venv`. Use the frozen tag `v0.9.2`. Record the exact install command, runtime location, pinned tag, and a smoke-boot command. Keep all runtime data outside the repo.
  **Must NOT do**: Do not install Forge. Do not place the runtime under the repo. Do not stage model weights in git-tracked paths.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: deterministic local setup
  - Skills: []
  - Omitted: [`frontend-design`] - not relevant

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: 5-10 | Blocked By: none

  **References**:
  - `package.json` - existing app runtime commands
  - `.omo/evidence/vertex-ai-assets/env-discovery.md` - prior cloud blocker context to supersede

  **Acceptance Criteria**:
  - [ ] `/home/alvaro/.local/share/afn-local-gen/comfyui` exists
  - [ ] `/home/alvaro/.local/share/afn-local-gen/venv` exists
  - [ ] `.omo/evidence/local-gen-tablet-refinement/runtime-install.md` records install commands, runtime path, and smoke-start command
  - [ ] A smoke start of ComfyUI completes without crash on the 4090

  **QA Scenarios**:
  ```
  Scenario: runtime paths exist
    Tool: Bash
    Steps: test -d /home/alvaro/.local/share/afn-local-gen/comfyui && test -d /home/alvaro/.local/share/afn-local-gen/venv
    Expected: exit code 0
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-2-paths.txt

  Scenario: comfy smoke boot
    Tool: Bash
    Steps: source /home/alvaro/.local/share/afn-local-gen/venv/bin/activate && python /home/alvaro/.local/share/afn-local-gen/comfyui/main.py --disable-auto-launch --listen 127.0.0.1 --port 8199 > .omo/evidence/local-gen-tablet-refinement/task-2-comfy-boot.txt 2>&1 & PID=$!; sleep 25; kill $PID
    Expected: log contains successful startup text and no immediate CUDA/OOM crash
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-2-comfy-boot.txt
  ```

  **Commit**: NO | Message: `chore(local-gen): install comfy runtime` | Files: `.omo/evidence/local-gen-tablet-refinement/runtime-install.md`

- [x] 3. Download and pin the exact model/upscaler set for the 4090 workflow

  **What to do**: Download only the frozen primary/fallback artifacts and record the exact source URL, file name, expected location, SHA256 if available, and intended use. Freeze these exact artifacts:
  - `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-e4m3fn-scaled.safetensors`
  - `https://huggingface.co/drbaph/Z-Image-fp8/resolve/main/z-img_fp8-workflow.json`
  - `https://huggingface.co/Comfy-Org/HiDream-O1-Image/resolve/main/checkpoints/hidream_o1_image_dev_fp8_scaled.safetensors`
  Place both checkpoint files in `/home/alvaro/.local/share/afn-local-gen/models/checkpoints/`. Do not add any external upscale model artifact; use the built-in `LatentUpscaleBy` + built-in `ImageScale` path frozen above. Exclude Z-Image Turbo split-file, Flux.1 Dev, Qwen, and Flux.2 from the installed execution path.
  **Must NOT do**: Do not download broad model packs “just in case”. Do not install Qwen or Flux.2 as default assets on this machine.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: large local runtime prep with hardware constraints
  - Skills: []
  - Omitted: [`frontend-design`] - not needed

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: 6-10 | Blocked By: none

  **References**:
  - `.omo/plans/local-image-gen-tablet-refinement.md` - frozen hardware, model, and VRAM strategy notes
  - `.omo/evidence/local-gen-tablet-refinement/runtime-install.md` - runtime root

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/local-gen-tablet-refinement/model-manifest.md` exists
  - [ ] The manifest includes the three exact artifact URLs above, target local file paths, purpose, and an explicit `Excluded Execution Path` section
  - [ ] The manifest records the built-in upscale path: `LatentUpscaleBy 1.5x` + `ImageScale Lanczos`

  **QA Scenarios**:
  ```
  Scenario: model manifest completeness
    Tool: Bash
    Steps: grep -E "z-img_fp8-e4m3fn-scaled.safetensors|z-img_fp8-workflow.json|hidream_o1_image_dev_fp8_scaled.safetensors" .omo/evidence/local-gen-tablet-refinement/model-manifest.md
    Expected: all three frozen primary/fallback artifacts are present in the manifest
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-3-models.txt

  Scenario: excluded execution path documented but not installed
    Tool: Bash
    Steps: grep -q "^## Excluded Execution Path" .omo/evidence/local-gen-tablet-refinement/model-manifest.md && ! grep -E "^Installed Default: .*Z-Image Turbo|^Installed Default: .*Flux\.1 Dev|^Installed Default: .*Qwen|^Installed Default: .*Flux\.2" .omo/evidence/local-gen-tablet-refinement/model-manifest.md
    Expected: an exclusion section exists, but no installed default line names excluded models
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-3-exclusions.txt
  ```

  **Commit**: NO | Message: `docs(local-gen): pin model set` | Files: `.omo/evidence/local-gen-tablet-refinement/model-manifest.md`

- [x] 4. Build the prompt, seed, and workflow manifest for the 7-slot image set

  **What to do**: Create one workflow manifest and one prompt manifest covering all 7 raster slots. Each slot must have: prompt ID, negative prompt, pass-1 model, pass-2 model, resolution ladder, seed policy, crop rule, and sanitation rule for readable text/branding. Save the actual ComfyUI workflow JSONs in `.omo/evidence/local-gen-tablet-refinement/workflows/`.
  **Must NOT do**: Do not leave any slot without a seed policy or a sanitation rule.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: exact workflow reproducibility
  - Skills: []
  - Omitted: [`ui-components`] - not relevant

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 7-10 | Blocked By: 1, 3

  **References**:
  - `.omo/evidence/vertex-ai-assets/prompt-manifest.md` - previous cloud-era baseline to supersede
  - `.omo/evidence/local-gen-tablet-refinement/runtime-inventory.md` - slot inventory
  - `.omo/evidence/local-gen-tablet-refinement/model-manifest.md` - pinned model ladder

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/local-gen-tablet-refinement/prompt-manifest.md` exists
  - [ ] `.omo/evidence/local-gen-tablet-refinement/workflow-manifest.md` exists
  - [ ] `.omo/evidence/local-gen-tablet-refinement/workflows/` contains the referenced JSON workflows
  - [ ] Every slot includes prompt, negative prompt, seed policy, pass-1 model, pass-2 model, and sanitation rule

  **QA Scenarios**:
  ```
  Scenario: prompt coverage
    Tool: Bash
    Steps: grep -c "^## slot:" .omo/evidence/local-gen-tablet-refinement/prompt-manifest.md
    Expected: exactly 7 slot sections
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-4-prompt-coverage.txt

  Scenario: workflow file coverage
    Tool: Bash
    Steps: ls .omo/evidence/local-gen-tablet-refinement/workflows/*.json | wc -l
    Expected: at least 2 workflows (pass-1 and pass-2 families) with documented reuse
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-4-workflow-count.txt
  ```

  **Commit**: NO | Message: `docs(local-gen): define workflows and prompts` | Files: `.omo/evidence/local-gen-tablet-refinement/*`

- [x] 5. Rebuild the tablet hardware container to a premium iPad-like frame

  **What to do**: Redesign `src/components/ui/container-scroll-animation.tsx` so the device reads as a premium landscape tablet: thinner uniform bezel, centered landscape camera dot, stronger glass/reflection behavior, better edge lighting, and materially deeper shadow. Preserve the current scroll-driven interaction concept, but remove the current phone-notch look.
  **Must NOT do**: Do not introduce Apple logos, fake iPadOS chrome, or unrelated section rewrites.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: premium device rendering in code
  - Skills: [`frontend-design`]
  - Omitted: []

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 9-10 | Blocked By: 2

  **References**:
  - `src/components/ui/container-scroll-animation.tsx` - current device frame baseline
  - `src/components/sections/saas-dashboard-showcase.tsx` - section wrapper consuming the frame
  - `src/app/[locale]/page.tsx` - current page order

  **Acceptance Criteria**:
  - [ ] Tablet silhouette remains landscape 4:3
  - [ ] Camera detail becomes a centered landscape dot, not a notch or bar
  - [ ] Device frame visibly gains depth, reflection, and premium hardware cues in screenshots
  - [ ] Existing section placement after hero remains unchanged

  **QA Scenarios**:
  ```
  Scenario: page order preserved
    Tool: Bash
    Steps: python3 - <<'PY'
from pathlib import Path
text = Path('src/app/[locale]/page.tsx').read_text()
hero = text.find('<HeroSection')
saas = text.find('<SaasDashboardShowcase')
criterio = text.find('<CriterioSection')
print(hero, saas, criterio)
assert hero != -1 and saas != -1 and criterio != -1 and hero < saas < criterio
PY
    Expected: assertion passes
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-5-order.txt

  Scenario: premium tablet capture
    Tool: Playwright
    Steps: capture `[data-section="saas-showcase"]` on desktop width 1440
    Expected: device reads as a premium tablet with centered camera dot and no notch
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-5-tablet-frame.png
  ```

  **Commit**: NO | Message: `feat(saas): refine premium tablet frame` | Files: `src/components/ui/container-scroll-animation.tsx`

- [x] 6. Rebuild the dashboard shell so it reads as a professional product UI

  **What to do**: Redesign `src/components/ui/saas-dashboard-shell.tsx` into a more credible product dashboard: professional spacing system, stronger hierarchy, more refined color distribution, and richer operational modules. Keep all dashboard copy coded in React/SVG/CSS. Add a restrained blue data accent alongside the lime signal accent.
  **Must NOT do**: Do not generate the dashboard as an image. Do not introduce fake client names or implausible metrics. Do not make it look like a Dribbble concept with nonsense charts.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: high-end dashboard UI polish
  - Skills: [`frontend-design`, `ui-components`]
  - Omitted: []

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 9-10 | Blocked By: 2

  **References**:
  - `src/components/ui/saas-dashboard-shell.tsx` - current dashboard baseline
  - `src/components/sections/saas-dashboard-showcase.tsx` - surrounding copy and section framing
  - `src/components/sections/work.tsx` - existing product proof language to stay adjacent to

  **Acceptance Criteria**:
  - [ ] Dashboard still renders fully from code, not from raster screenshots
  - [ ] Layout includes one KPI row, one analytics row, one operations table, and one activity/status feed
  - [ ] Palette uses slate/graphite base plus lime + restrained data blue accents
  - [ ] Typography, spacing, and chart treatment look materially more professional in screenshots

  **QA Scenarios**:
  ```
  Scenario: dashboard remains coded UI
    Tool: Bash
    Steps: grep -n "AFN Console\|Requests\|Deployments\|Auto-scaling" src/components/ui/saas-dashboard-shell.tsx
    Expected: core dashboard labels still exist in code
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-6-coded-dashboard.txt

  Scenario: dashboard screenshot review
    Tool: Playwright
    Steps: capture `[data-section="saas-showcase"]` and zoom to the tablet body
    Expected: dashboard looks like product UI, not a generated mockup
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-6-dashboard.png
  ```

  **Commit**: NO | Message: `feat(saas): rebuild professional dashboard shell` | Files: `src/components/ui/saas-dashboard-shell.tsx`, `src/components/sections/saas-dashboard-showcase.tsx`

- [x] 7. Run pass-1 direction generation for all 7 raster slots

  **What to do**: Use the frozen primary model `z-img_fp8-e4m3fn-scaled.safetensors` to generate direction candidates for all 7 slots at the frozen pass-1 resolutions and pass-1 parameters. Produce 4 candidates per slot, batch size 1, and save contact sheets plus selected seed notes under `.omo/evidence/local-gen-tablet-refinement/pass1/`.
  **Must NOT do**: Do not skip contact sheets. Do not approve any pass-1 candidate containing readable text, readable UI, or brand marks.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: controlled creative iteration
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not relevant

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 8-10 | Blocked By: 3, 4

  **References**:
  - `.omo/evidence/local-gen-tablet-refinement/prompt-manifest.md`
  - `.omo/evidence/local-gen-tablet-refinement/workflow-manifest.md`
  - `.omo/evidence/local-gen-tablet-refinement/model-manifest.md`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/local-gen-tablet-refinement/pass1/` contains 4 candidates per slot or a documented rejected/redo set
  - [ ] `.omo/evidence/local-gen-tablet-refinement/pass1/selection-log.md` records the selected seed per slot
  - [ ] No approved pass-1 candidate contains readable third-party text or logos

  **QA Scenarios**:
  ```
  Scenario: pass-1 coverage
    Tool: Bash
    Steps: find .omo/evidence/local-gen-tablet-refinement/pass1 -type f | wc -l
    Expected: enough files to represent 7 slots x 4 candidates plus logs
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-7-pass1-count.txt

  Scenario: selection log coverage
    Tool: Bash
    Steps: grep -c "^## slot:" .omo/evidence/local-gen-tablet-refinement/pass1/selection-log.md
    Expected: exactly 7 selected-slot entries
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-7-selection-log.txt
  ```

  **Commit**: NO | Message: `chore(local-gen): capture pass1 candidates` | Files: `.omo/evidence/local-gen-tablet-refinement/pass1/*`

- [x] 8. Run pass-2 finals, sanitize, and export the 7 runtime raster assets

  **What to do**: Generate final images using the frozen pass-2 model policy, inpaint/sanitize any residual text or branding, and export final cropped assets into `public/generated/landing-assets/` using the existing filenames. Use `hidream_o1_image_dev_fp8_scaled.safetensors` only when the primary Z-Image single-file checkpoint fails to load or produces repeated unusable outputs on 3 consecutive slots.
  **Must NOT do**: Do not keep any final file with readable third-party text, obvious AI UI garbage, fake dashboards, or inconsistent color language.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: final production rendering and cleanup
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not needed

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 9-10 | Blocked By: 5, 6, 7

  **References**:
  - `public/generated/landing-assets/*` - existing target paths to overwrite
  - `.omo/evidence/local-gen-tablet-refinement/pass1/selection-log.md`
  - `.omo/evidence/local-gen-tablet-refinement/prompt-manifest.md`

  **Acceptance Criteria**:
  - [ ] All 7 final files exist at the runtime target paths
  - [ ] Final files match the target dimensions from the frozen inventory
  - [ ] Final files contain no readable third-party text or brand marks
  - [ ] `.omo/evidence/local-gen-tablet-refinement/final-generation-log.md` records the final model + seed per slot

  **QA Scenarios**:
  ```
  Scenario: output existence
    Tool: Bash
    Steps: ls public/generated/landing-assets/afn-*.webp
    Expected: all 7 runtime raster outputs are present
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-8-output-list.txt

  Scenario: dimension audit
    Tool: Bash
    Steps: python3 - <<'PY'
from PIL import Image
targets = {
 'public/generated/landing-assets/afn-hero-strip-v1.webp': (2100,900),
 'public/generated/landing-assets/afn-services-asset-review-v1.webp': (1600,900),
 'public/generated/landing-assets/afn-process-audit-v1.webp': (1600,900),
 'public/generated/landing-assets/afn-process-direction-v1.webp': (1600,900),
 'public/generated/landing-assets/afn-process-testing-v1.webp': (1600,900),
 'public/generated/landing-assets/afn-process-launch-v1.webp': (1600,900),
 'public/generated/landing-assets/afn-contact-briefing-v1.webp': (1500,1000),
}
for path, size in targets.items():
    print(path, Image.open(path).size == size)
PY
    Expected: every line ends in True
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-8-dimensions.txt
  ```

  **Commit**: NO | Message: `feat(local-gen): render final runtime assets` | Files: `public/generated/landing-assets/*`, `.omo/evidence/local-gen-tablet-refinement/*`

- [x] 9. Optimize, integrate, and wire the regenerated assets into the landing

  **What to do**: Optimize the 7 final files to the frozen payload budget, then verify and adjust the runtime references in `hero.tsx`, `capabilities.tsx`, `process.tsx`, and `contact.tsx`. Keep `work.tsx` proof screenshots untouched. Ensure the tablet/dashboard refinements remain visually coherent with the new image language.
  **Must NOT do**: Do not reintroduce placeholders, old fallback assets, or new rasterized UI text.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: final asset integration and runtime polish
  - Skills: [`frontend-design`]
  - Omitted: []

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 10 | Blocked By: 8

  **References**:
  - `src/components/sections/hero.tsx`
  - `src/components/sections/capabilities.tsx`
  - `src/components/sections/process.tsx`
  - `src/components/sections/contact.tsx`
  - `src/components/sections/work.tsx`

  **Acceptance Criteria**:
  - [ ] No `foto de:` placeholders remain
  - [ ] `work.tsx` still references `/images/screenshots/...`
  - [ ] All 7 regenerated runtime assets are referenced from the correct components
  - [ ] Runtime payload stays within the frozen budget

  **QA Scenarios**:
  ```
  Scenario: placeholder removal
    Tool: Bash
    Steps: grep -R "foto de:" src/components/sections || true
    Expected: no matches
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-9-placeholder-scan.txt

  Scenario: work proof preservation
    Tool: Bash
    Steps: grep -n "/images/screenshots/" src/components/sections/work.tsx
    Expected: real screenshot references remain
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-9-proof-preservation.txt

  Scenario: payload audit
    Tool: Bash
    Steps: ls -lh public/generated/landing-assets/*
    Expected: files fit the defined budget ceilings
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-9-payload.txt
  ```

  **Commit**: NO | Message: `feat(landing): wire regenerated runtime assets` | Files: `src/components/sections/*.tsx`, `public/generated/landing-assets/*`

- [x] 10. Run full QA, provenance freeze, and final handoff

  **What to do**: Run build/lint/tests, capture Playwright screenshots at desktop 1440, tablet 1024, and mobile 390, verify no old generated files are referenced, freeze provenance docs, and write the final handoff. Include the local runtime reuse instructions for future regenerations.
  **Must NOT do**: Do not close the task with failed tests, missing screenshots, or incomplete provenance records.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: disciplined QA and delivery reconciliation
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not required

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Final verification wave | Blocked By: 9

  **References**:
  - `package.json` - build/lint/test scripts
  - `.omo/evidence/local-gen-tablet-refinement/model-manifest.md`
  - `.omo/evidence/local-gen-tablet-refinement/prompt-manifest.md`
  - `.omo/evidence/local-gen-tablet-refinement/workflow-manifest.md`

  **Acceptance Criteria**:
  - [ ] `bun run build` exits `0`
  - [ ] `bun run lint` exits `0` or only pre-existing warnings unrelated to changed files
  - [ ] `bun run test` exits `0`
  - [ ] `bun run test:smoke` exits `0`
  - [ ] Screenshots exist at `.omo/evidence/local-gen-tablet-refinement/final-desktop.png`, `final-tablet.png`, and `final-mobile.png`
  - [ ] `.omo/evidence/local-gen-tablet-refinement/handoff.md` exists and records local rerun instructions

  **QA Scenarios**:
  ```
  Scenario: technical gate
    Tool: Bash
    Steps: bun run lint && bun run test && bun run test:smoke && bun run build
    Expected: exit code 0 or only pre-agreed unrelated warnings on lint
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-10-tech-gate.txt

  Scenario: SaaS showcase visibility
    Tool: Playwright
    Steps: open `/es`, capture full-page screenshots at 1440, 1024, 390 and one focused `[data-section="saas-showcase"]` crop
    Expected: SaaS section is visibly present after hero and the dashboard/tablet read as premium/product-quality
    Evidence: .omo/evidence/local-gen-tablet-refinement/task-10-saas-visibility.png
  ```

  **Commit**: NO | Message: `docs(local-gen): finalize qa and handoff` | Files: `.omo/evidence/local-gen-tablet-refinement/*`

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit `okay` before completing.
> Do NOT auto-proceed after verification. Wait for the user's explicit approval before marking work complete.
- [x] F1. Plan Compliance Audit — oracle
- [x] F2. Code Quality Review — unspecified-high
- [x] F3. Real Manual QA — unspecified-high (+ playwright if UI)
- [x] F4. Scope Fidelity Check — oracle

## Commit Strategy
- No commits during runtime install or model download experimentation.
- One final implementation commit after T10 only.
- Recommended message: `feat(landing): regenerate local runtime assets and refine saas tablet`

## Success Criteria
- The 7 runtime raster slots are regenerated from zero using the local 4090 workflow and saved at their existing runtime target paths.
- The tablet frame looks materially more premium and iPad-like without copying Apple branding.
- The SaaS dashboard remains coded UI and reads as a professional product surface rather than a generated mockup.
- The local generation runtime is documented, reproducible, and kept outside the repo.
- Build, lint, tests, and Playwright screenshot checks all pass.
