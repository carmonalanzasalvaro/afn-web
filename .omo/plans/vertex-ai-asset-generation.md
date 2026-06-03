# AFN Vertex AI Asset Generation

## TL;DR
> **Summary**: Replace the current landing placeholders with a controlled mix of Vertex AI-generated stills, free/licensable stock-derived edits, existing real assets, and a new SaaS/tablet showcase section that makes AFN read as web + dashboards/SaaS, using a GCP service-account Vertex workflow with provenance tracking and zero secret persistence in the repo.
> **Deliverables**:
> - Vertex-ready auth and environment discovery workflow
> - Asset-slot classification matrix for every current image/placeholder
> - Prompt + stock + provenance manifest workflow
> - Final optimized runtime assets under `public/generated/landing-assets/`
> - New tablet-scroll SaaS showcase integrated into the landing
> - Updated section references and evidence/approval trail
> **Effort**: Large
> **Parallel**: NO
> **Critical Path**: GCP discovery/auth -> asset inventory/provenance rules -> generate/source/edit assets -> optimize/integrate -> QA/legal review

## Context
### Original Request
Use Vertex AI to create the landing assets professionally, only where generation makes sense, while deciding which assets should remain real photography. Also search stock libraries when useful, download usable/licensable material, and edit it if needed. If a license does not allow use or editing, use that material as inspiration only and generate a clean replacement. In addition, make it explicit in the landing that AFN also builds dashboards and SaaS, and integrate the provided tablet/scroll component to showcase a presumptive dashboard.

### Interview Summary
- Vertex AI must be planned as a real Google Cloud workflow, not a throwaway API-key-only setup.
- Use Kimi-compatible execution wherever possible.
- Asset generation may include product/scene imagery, but proof assets must not become fake documentary evidence.
- Prefer free/licensable or Vertex-covered sources.
- Final licensing/provenance approval is manual by AFN.
- Realistic scenes are allowed, but identifiable staff/client/brand/documentary truth must be rights-clear or treated as fictional/generic.
- The landing must clearly communicate SaaS/dashboard capability, not only web/branding work.
- The provided tablet scroll component must be integrated as a real narrative section, using the repo's UI conventions.

### Metis Review (gaps addressed)
- Added mandatory GCP discovery task because project/region are currently unknown.
- Added strict provenance manifest requirements per asset.
- Added evaluation pass for existing `public/images/photography/` before any generation.
- Added legal guardrails for stock licenses, people likeness, and reference-only usage.
- Added secret-handling guardrails and explicit rejection of persisting service-account material in repo files.

## Work Objectives
### Core Objective
Produce a decision-complete execution plan to replace AFN landing placeholders with professional, legally usable assets generated or curated through Vertex AI and approved sources, and to integrate a tablet-scroll SaaS showcase that makes AFN's dashboard/product capability explicit without fabricating proof-of-work or committing secrets.

### Deliverables
- `public/generated/landing-assets/*` finalized runtime assets
- `src/components/ui/container-scroll-animation.tsx` integrated in repo conventions
- `src/components/sections/saas-dashboard-showcase.tsx` added as landing section
- `.omo/evidence/vertex-ai-assets/asset-manifest.json` provenance manifest
- `.omo/evidence/vertex-ai-assets/prompt-manifest.md` final prompts/model choices
- `.omo/evidence/vertex-ai-assets/license-log.md` source/license decisions
- Updated section references in landing components
- Faux dashboard UI composition for the tablet scene
- Optimized WebP/AVIF or PNG/JPEG outputs sized for web use

### Definition of Done (verifiable conditions with commands)
- `pnpm run build` exits `0`
- `pnpm run lint` exits `0` or only pre-existing warnings unrelated to changed asset workflow files
- `test -f .omo/evidence/vertex-ai-assets/asset-manifest.json` exits `0`
- `test -f .omo/evidence/vertex-ai-assets/license-log.md` exits `0`
- `test -f .omo/evidence/vertex-ai-assets/prompt-manifest.md` exits `0`
- `git ls-files -z src public config scripts package.json pnpm-lock.yaml bun.lock | xargs -0 grep -nE 'BEGIN PRIVATE KEY|PRIVATE KEY|GOOGLE_APPLICATION_CREDENTIALS=.*/afn-web|VERTEX_API_KEY='` returns no matches
- Every non-proof placeholder currently in `hero.tsx`, `capabilities.tsx`, `process.tsx`, and `contact.tsx` is replaced by a real runtime asset path under `/generated/landing-assets/`
- The landing includes a dedicated SaaS/tablet section after `HeroSection`, and the section renders a coded faux dashboard inside the tablet container
- `src/components/sections/work.tsx` still points to real proof screenshots and is not replaced by AI imagery

### Must Have
- Real GCP/Vertex workflow using ADC/service account, with credentials stored outside repo
- Asset-by-asset classification before any generation
- Reuse of existing real photography where acceptable before creating new imagery
- Free/licensable or Vertex-covered sources only
- Provenance, license, and approval record for every asset
- Clear SaaS/dashboard storytelling through a dedicated section, not only through project-card copy
- No fake documentary proof, fake clients, fake staff, or fake project screenshots

### Must NOT Have
- No secrets, tokens, or service-account JSON committed to repo
- No API-key-based Vertex production workflow
- No generated replacements for `work.tsx` proof screenshots
- No unlicensed stock downloads used directly
- No face replacement on identifiable real people unless rights and editing permissions are explicitly clear
- No hallucinated logos, fake client/proof dashboards, certifications, or client evidence in final assets
- No flat decorative stock image standing in for the SaaS showcase; the tablet section must read as product UI

## Verification Strategy
> ZERO HUMAN INTERVENTION for technical verification; manual AFN approval is allowed only for legal/provenance acceptance.
- Test decision: tests-after + build/lint/filesystem/Playwright verification
- QA policy: every task includes implementation + validation together
- Evidence root: `.omo/evidence/vertex-ai-assets/`

## Execution Strategy
### Parallel Execution Waves
Wave 1: GCP discovery -> asset manifest
Wave 2: existing-photo evaluation -> prompt system -> provenance scaffold
Wave 3: generation/sourcing -> optimization -> integration -> QA -> handoff

### Dependency Matrix (full, all tasks)
- T1 blocks T2-T10
- T2 blocks T3-T10
- T3 blocks T4, T6-T10
- T4 blocks T6-T10
- T5 blocks T6-T10
- T6 blocks T7-T10
- T7 blocks T8-T10
- T8 blocks T9-T10
- T9 blocks T10

### Agent Dispatch Summary (wave → task count → categories)
- Wave 1 → 2 serialized tasks → quick, writing
- Wave 2 → 3 serialized tasks → quick, writing, visual-engineering
- Wave 3 → 5 mostly serialized tasks + final verification → visual-engineering, unspecified-high, oracle

## UI Integration Policy (frozen)
- The repo already supports TypeScript, Tailwind CSS, and a shadcn-style structure under `src/components/ui/`; no framework setup task is needed.
- The correct component target is `src/components/ui/`, not `/components/ui/`, because this project resolves `@/components/*` from the `src` root.
- Global style adjustments, if needed, belong in `src/app/globals.css`.
- Install `framer-motion` and keep the user-provided `container-scroll-animation.tsx` API/behavior intact instead of porting it to another animation stack.
- The SaaS showcase must be inserted **immediately after `HeroSection` and before the asset-credibility/body sections**, so AFN reads as web + SaaS early in the landing.

## Provided Component Integration Spec (frozen)
- Source of truth: the user-provided snippet containing `container-scroll-animation.tsx` and `demo.tsx`.
- Final file placement:
  - `src/components/ui/container-scroll-animation.tsx` - copy the container component there
  - `src/components/ui/saas-dashboard-shell.tsx` - create the faux dashboard child UI rendered inside the tablet
  - `src/components/sections/saas-dashboard-showcase.tsx` - section wrapper that imports `ContainerScroll` and `SaasDashboardShell`
- Dependency path: install `framer-motion` explicitly; do not substitute `motion/react` for this component in this task.
- The faux dashboard must be coded from React/Tailwind cards, charts, tables, filters, KPI chips, and activity blocks, not from a flat screenshot.

## Asset Classification Matrix (frozen)

| Slot | Current location | Final class | Final output path | Output spec | Decision |
|---|---|---|---|---|---|
| Hero editorial strip | `src/components/sections/hero.tsx` | `vertex-generated` | `public/generated/landing-assets/afn-hero-strip-v1.webp` | 2100x900, WebP, 21:9 crop-safe | Generic editorial desk/worktable still, no identifiable people, no readable branded objects. |
| Services asset panel | `src/components/sections/capabilities.tsx` | `vertex-generated` | `public/generated/landing-assets/afn-services-asset-review-v1.webp` | 1600x900, WebP, 16:9 | Non-documentary product/assets-review scene; stock may inspire only if direct use/edit is not clearly licensed. |
| Process 01 audit scene | `src/components/sections/process.tsx` | `stock-edited` | `public/generated/landing-assets/afn-process-audit-v1.webp` | 1600x900, WebP, 16:9 | Generic technical audit-on-screen scene, no real client data/logos/screenshots. |
| Process 02 direction/review scene | `src/components/sections/process.tsx` | `vertex-generated` | `public/generated/landing-assets/afn-process-direction-v1.webp` | 1600x900, WebP, 16:9 | Direction-review tabletop scene, realistic but generic, no documentary claim. |
| Process 03 interface/content testing scene | `src/components/sections/process.tsx` | `vertex-generated` | `public/generated/landing-assets/afn-process-testing-v1.webp` | 1600x900, WebP, 16:9 | Generic QA/content-testing scene; avoid readable fake UI claims. |
| Process 04 launch/follow-up scene | `src/components/sections/process.tsx` | `stock-edited` | `public/generated/landing-assets/afn-process-launch-v1.webp` | 1600x900, WebP, 16:9 | Generic deployment/follow-up atmosphere; no fake customer dashboards. |
| Contact support scene | `src/components/sections/contact.tsx` | `stock-edited` | `public/generated/landing-assets/afn-contact-briefing-v1.webp` | 1500x1000, WebP, 3:2 | Realistic but generic briefing/call scene; no implication that depicted people are actual AFN staff or clients. |
| Work screenshots | `src/components/sections/work.tsx` | `existing-real` | keep current `/images/screenshots/*` paths | unchanged | Preserve current real screenshots unchanged. No AI replacements. |
| Logos / 3D model / fonts | `public/images/logos`, `public/generated/brand` | `existing-real` / existing-generated brand assets | unchanged | unchanged | Preserve unchanged unless broken. |

## SaaS Showcase Matrix (frozen)

| Slot | Current location | Final class | Final output path | Output spec | Decision |
|---|---|---|---|---|---|
| SaaS tablet showcase | new section after hero | `react-composed-ui` with optional generated decorative micro-assets | `src/components/sections/saas-dashboard-showcase.tsx` | coded UI; tablet frame section | Build a faux dashboard as React UI inside the container scroll component. It must read as product software, not as a stock photo. Any optional generated decorative chart textures or mini-illustrations are secondary assets and do not change the showcase's primary class. |

## Source Policy (frozen)
- **Tier 1**: Existing real assets already in repo (`public/images/screenshots`, logos, generated brand assets)
- **Tier 2**: Vertex AI generation/editing (`Imagen 4 Ultra`, `Gemini 3 Pro Image`, `Gemini 3.1 Flash Image`, `Imagen Upscale Preview`)
- **Tier 3**: Free/licensable stock with clear commercial and editing rights
- **Tier 4**: Reference-only external visuals used only to inspire a fresh generated asset when direct usage/editing is not clearly licensed

## SaaS Showcase Policy (frozen)
- The dashboard shown in the tablet is a **faux product UI**, not a fake client dashboard and not a reused screenshot.
- It must communicate AFN capability in SaaS/product design through layout, modules, charts, tables, KPIs, filters, and activity surfaces.
- It must avoid real client names, logos, invoices, metrics, or data that could be read as a factual claim.
- It may visually borrow from internal SaaS/dashboard language already present in `work.tsx`, but it must remain clearly illustrative.
- If the provided snippet is adopted verbatim, its file must live at `src/components/ui/container-scroll-animation.tsx` and the demo wrapper must become a real section under `src/components/sections/saas-dashboard-showcase.tsx`.

## Model Policy (frozen)
- Final premium stills: `Imagen 4 Ultra`
- Iterative concepting / art direction / text-sensitive edits: `Gemini 3 Pro Image`
- Fast variant generation: `Gemini 3.1 Flash Image`
- Final upscale: `Imagen 4 Upscale Preview`
- Do not use more than one generation model per final slot unless the manifest explains why.

## TODOs

- [~] 1. Discover and validate active GCP / Vertex environment

  **What to do**: On the execution machine, recover the active GCP project, authenticated identity, and Vertex region before touching assets. Confirm whether ADC already resolves to a usable service account or whether a service-account JSON must be mounted outside repo. If project, region, Vertex API enablement, or usable service-account ADC are missing, STOP and fix that before any asset work continues.
  **Must NOT do**: Do not write credentials into repo files, shell scripts in repo, `.env`, `.omo`, or screenshots.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: environment discovery and prerequisite verification
  - Skills: []
  - Omitted: [`frontend-design`] - not relevant

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2-10 | Blocked By: none

  **References**:
  - `package.json` - package manager is pnpm
  - `scripts/setup.sh` - legacy env references to supersede
  - `.gitignore` - confirms secret file exclusions

  **Acceptance Criteria**:
  - [ ] `gcloud config get-value project` returns a non-empty project ID
  - [ ] `gcloud config get-value ai/region || gcloud config get-value compute/region` returns a non-empty region OR `.omo/evidence/vertex-ai-assets/env-discovery.md` records the exact exported `VERTEX_LOCATION` that will be used
  - [ ] ADC check confirms a usable service-account or workload identity principal for Vertex calls
  - [ ] `gcloud services list --enabled --filter=vertexai.googleapis.com` confirms Vertex API enabled for the chosen project
  - [ ] `.omo/evidence/vertex-ai-assets/env-discovery.md` records project ID, region, auth mode, principal type, and whether a service-account file path is needed

  **QA Scenarios**:
  ```
  Scenario: active project discovery
    Tool: Bash
    Steps: gcloud config get-value project > .omo/evidence/vertex-ai-assets/gcloud-project.txt
    Expected: file contains non-empty project id
    Evidence: .omo/evidence/vertex-ai-assets/task-1-project.txt

  Scenario: secret leakage prevention
    Tool: Bash
    Steps: git ls-files -z src public config scripts package.json pnpm-lock.yaml bun.lock | xargs -0 grep -nE 'BEGIN PRIVATE KEY|PRIVATE KEY|service_account.*private_key|VERTEX_API_KEY='
    Expected: no repo-tracked implementation file contains raw secret material
    Evidence: .omo/evidence/vertex-ai-assets/task-1-secret-scan.txt
  ```

  **Commit**: NO | Message: `chore(vertex): verify gcp environment` | Files: `.omo/evidence/vertex-ai-assets/*`

- [x] 2. Build the authoritative asset inventory and classification manifest

  **What to do**: Create a machine-readable manifest covering every raster/image slot and its frozen class from the Asset Classification Matrix above. Include the exact target output dimensions, crop intent, and destination file names already frozen under `public/generated/landing-assets/`. Record the SaaS showcase separately in a UI integration note, not as a raster asset slot.
  **Must NOT do**: Do not leave any slot unclassified.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: exact inventory and decision recording
  - Skills: []
  - Omitted: [`ui-components`] - not needed

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 3-10 | Blocked By: 1

  **References**:
  - `src/components/sections/hero.tsx`
  - `src/components/sections/capabilities.tsx`
  - `src/components/sections/process.tsx`
  - `src/components/sections/contact.tsx`
  - `src/components/sections/work.tsx`
  - `public/images/photography/*`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/vertex-ai-assets/asset-manifest.json` exists with one entry per slot
  - [ ] Every entry contains `slot_id`, `source_type`, `component_path`, `target_output_path`, `target_width`, `target_height`, `aspect_ratio`, `technical_status`, `afn_review_required`

  **QA Scenarios**:
  ```
  Scenario: manifest completeness
    Tool: Bash
    Steps: jq 'length' .omo/evidence/vertex-ai-assets/asset-manifest.json
    Expected: at least 7 slot entries (hero, services, process01-04, contact)
    Evidence: .omo/evidence/vertex-ai-assets/task-2-manifest-count.txt

  Scenario: no proof-slot mutation
    Tool: Bash
    Steps: grep -n "/images/screenshots/" src/components/sections/work.tsx
    Expected: work section still references real screenshots only
    Evidence: .omo/evidence/vertex-ai-assets/task-2-proof-check.txt
  ```

  **Commit**: NO | Message: `docs(vertex): record asset inventory` | Files: `.omo/evidence/vertex-ai-assets/asset-manifest.json`

- [x] 3. Evaluate existing photography assets before generating replacements

  **What to do**: Inspect `public/images/photography/*` only to determine whether any file is suitable as reference material or future documentary-upgrade material. Mark each file as `reference-only`, `future-doc-upgrade`, or `reject`; do not use these files to change the frozen launch-scope classes above.
  **Must NOT do**: Do not reopen slot-class decisions based on this review.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: inventory triage
  - Skills: []
  - Omitted: [`frontend-design`] - secondary

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 4, 6-10 | Blocked By: 2

  **References**:
  - `public/images/photography/IMG_7930.jpeg`
  - `public/images/photography/FullSizeRender*.jpeg`
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/vertex-ai-assets/photo-evaluation.md` exists with one row per existing photo file
  - [ ] Every file is tagged `reference-only`, `future-doc-upgrade`, or `reject` with reason

  **QA Scenarios**:
  ```
  Scenario: photo inventory coverage
    Tool: Bash
    Steps: ls public/images/photography | wc -l && grep -c "reference-only\|future-doc-upgrade\|reject" .omo/evidence/vertex-ai-assets/photo-evaluation.md
    Expected: evaluation rows cover every current photography file
    Evidence: .omo/evidence/vertex-ai-assets/task-3-photo-coverage.txt
  ```

  **Commit**: NO | Message: `docs(vertex): evaluate existing photography` | Files: `.omo/evidence/vertex-ai-assets/photo-evaluation.md`

- [x] 4. Define prompt system, style guardrails, and source rules per slot

  **What to do**: Create the final prompt pack and negative-prompt rules for each AI-generated slot, including exact model choice, realism target, camera/composition intent, prohibited content, and whether stock may be used as reference only.
  **Must NOT do**: Do not allow fake logos, readable fake dashboards, identifiable clients, or documentary claims.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: art-direction quality and model selection
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not relevant

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 5-10 | Blocked By: 2, 3

  **References**:
  - `DESIGN.md`
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`
  - `.omo/evidence/vertex-ai-assets/photo-evaluation.md`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/vertex-ai-assets/prompt-manifest.md` exists
  - [ ] Every slot marked `vertex-generated` has a final prompt, negative prompt, model name, output size, and fallback rule

  **QA Scenarios**:
  ```
  Scenario: prompt coverage
    Tool: Bash
    Steps: grep -c "^## slot:" .omo/evidence/vertex-ai-assets/prompt-manifest.md
    Expected: one section per generated slot
    Evidence: .omo/evidence/vertex-ai-assets/task-4-prompt-coverage.txt
  ```

  **Commit**: NO | Message: `docs(vertex): define prompt pack` | Files: `.omo/evidence/vertex-ai-assets/prompt-manifest.md`

- [x] 5. Create the legal/provenance and stock selection log

  **What to do**: Record, per asset, whether it comes from existing-real, stock-edited, reference-only, or Vertex generation. For stock-origin assets, include source URL, license page, edit permission status, and decision. For generated assets, record model and prompt reference. `technical_status` lives only in `asset-manifest.json`; `afn_review_status` lives only in `license-log.md` and is business/legal review metadata, not technical readiness.
  **Must NOT do**: Do not mark unclear licensing as approved.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: provenance accuracy
  - Skills: []
  - Omitted: [`frontend-design`] - not required

  **Parallelization**: Can Parallel: NO | Wave 2 | Blocks: 6-10 | Blocked By: 4

  **References**:
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`
  - `.omo/evidence/vertex-ai-assets/prompt-manifest.md`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/vertex-ai-assets/license-log.md` exists
  - [ ] Every final asset entry has `commercial_use`, `editing_allowed`, `afn_review_status`, and `risk_notes`
  - [ ] `afn_review_status` values are limited to `pending_afn_review`, `approved_afn`, or `rejected_afn`

  **QA Scenarios**:
  ```
  Scenario: provenance completeness
    Tool: Bash
    Steps: grep -c "afn_review_status\|commercial_use\|editing_allowed" .omo/evidence/vertex-ai-assets/license-log.md
    Expected: every final asset has provenance fields recorded
    Evidence: .omo/evidence/vertex-ai-assets/task-5-provenance.txt
  ```

  **Commit**: NO | Message: `docs(vertex): record provenance and licensing` | Files: `.omo/evidence/vertex-ai-assets/license-log.md`

- [~] 6. Generate/source/edit the approved asset set

  **What to do**: For each raster launch-scope slot, follow the manifest class strictly: source licensable stock if required by the frozen matrix or generate with the assigned Vertex model. Edit, crop, and upscale as needed. Save final approved outputs under `public/generated/landing-assets/` with deterministic filenames.
  **Must NOT do**: Do not overwrite existing proof screenshots. Do not use any unapproved stock directly. Do not save raw secret-bearing logs.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: production asset creation
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not needed

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 7-10 | Blocked By: 3, 4, 5

  **References**:
  - `public/generated/brand/*`
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`
  - `.omo/evidence/vertex-ai-assets/prompt-manifest.md`
  - `.omo/evidence/vertex-ai-assets/license-log.md`

  **Acceptance Criteria**:
  - [ ] Every raster launch-scope slot has a corresponding final file under `public/generated/landing-assets/`
  - [ ] File names follow `afn-<slot>-v1.<ext>` convention
  - [ ] Final outputs stay within web-appropriate dimensions and compression targets

  **QA Scenarios**:
  ```
  Scenario: output existence
    Tool: Bash
    Steps: ls public/generated/landing-assets
    Expected: contains finalized outputs for hero, services, process01-04, and contact as applicable
    Evidence: .omo/evidence/vertex-ai-assets/task-6-output-list.txt

  Scenario: secret-free outputs
    Tool: Bash
    Steps: find public/generated .omo/evidence/vertex-ai-assets -type f \( ! -name '*.png' ! -name '*.jpg' ! -name '*.jpeg' ! -name '*.webp' ! -name '*.avif' \) -print0 | xargs -0 grep -nE 'BEGIN PRIVATE KEY|PRIVATE KEY|Authorization: Bearer|x-goog-api-key|VERTEX_API_KEY='
    Expected: no secret-bearing material in generated outputs/evidence files
    Evidence: .omo/evidence/vertex-ai-assets/task-6-secret-scan.txt
  ```

  **Commit**: NO | Message: `feat(vertex): create landing asset set` | Files: `public/generated/landing-assets/*`

- [x] 7. Optimize and format-convert final assets for web delivery

  **What to do**: Convert approved raster outputs to the smallest acceptable runtime format (prefer WebP/AVIF when safe). Preserve transparency where required. Generate any responsive variants needed by the final component usage.
  **Must NOT do**: Do not degrade readability or introduce compression artifacts that damage the editorial look.

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: deterministic asset optimization
  - Skills: []
  - Omitted: [`frontend-design`] - secondary

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 8-10 | Blocked By: 6

  **References**:
  - `public/generated/landing-assets/*`

  **Acceptance Criteria**:
  - [ ] Each runtime file is <= the planned size budget for its slot
  - [ ] Width/height and format are recorded in manifest or evidence

  **QA Scenarios**:
  ```
  Scenario: format and size audit
    Tool: Bash
    Steps: file public/generated/landing-assets/* && ls -lh public/generated/landing-assets/*
    Expected: formats and sizes match optimization policy
    Evidence: .omo/evidence/vertex-ai-assets/task-7-format-audit.txt
  ```

  **Commit**: NO | Message: `chore(vertex): optimize landing assets` | Files: `public/generated/landing-assets/*`

- [x] 8. Integrate final assets and the SaaS tablet showcase into the landing

  **What to do**: Replace placeholder text/rendering in `hero.tsx`, `capabilities.tsx`, `process.tsx`, and `contact.tsx` with real runtime asset references from `public/generated/landing-assets/`. Preserve `work.tsx` proof screenshots unchanged. Install `framer-motion`, copy the user-provided snippet into `src/components/ui/container-scroll-animation.tsx`, create `src/components/ui/saas-dashboard-shell.tsx` as the coded faux dashboard child, create `src/components/sections/saas-dashboard-showcase.tsx` as the wrapper section, and insert that section immediately after `HeroSection` in `src/app/[locale]/page.tsx`.
  **Must NOT do**: Do not alter section copy, layout intent, or proof screenshot references outside asset substitution needs. Do not place the imported snippet outside `src/components/ui/`. Do not use a flat stock photo as the SaaS showcase body.

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: component integration
  - Skills: [`frontend-design`, `ui-components`]
  - Omitted: []

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 9-10 | Blocked By: 7

  **References**:
  - `src/components/sections/hero.tsx`
  - `src/components/sections/capabilities.tsx`
  - `src/components/sections/process.tsx`
  - `src/components/sections/contact.tsx`
  - `src/components/sections/work.tsx`
  - `src/components/ui/`
  - `src/app/globals.css`
  - `src/app/[locale]/page.tsx`

  **Acceptance Criteria**:
  - [ ] No `foto de:` placeholder remains in rendered output for slots marked final
  - [ ] `work.tsx` still references `/images/screenshots/...`
  - [ ] Component imports and paths build successfully
  - [ ] `src/components/ui/container-scroll-animation.tsx` exists
  - [ ] `src/components/ui/saas-dashboard-shell.tsx` exists and renders a faux dashboard UI inside the tablet container
  - [ ] `src/components/sections/saas-dashboard-showcase.tsx` exists and wraps `ContainerScroll` with the dashboard shell
  - [ ] `src/app/[locale]/page.tsx` includes the SaaS showcase immediately after `HeroSection`

  **QA Scenarios**:
  ```
  Scenario: placeholder removal
    Tool: Bash
    Steps: grep -R "foto de:" src/components/sections
    Expected: no placeholder text remains for any launch-scope slot; all final slots are `selected_internal`
    Evidence: .omo/evidence/vertex-ai-assets/task-8-placeholder-scan.txt

  Scenario: proof preservation
    Tool: Bash
    Steps: grep -n "/images/screenshots/" src/components/sections/work.tsx
    Expected: work section proof screenshots remain unchanged
    Evidence: .omo/evidence/vertex-ai-assets/task-8-proof-preservation.txt

  Scenario: SaaS showcase integration
    Tool: Bash
    Steps: test -f src/components/ui/container-scroll-animation.tsx && test -f src/components/ui/saas-dashboard-shell.tsx && test -f src/components/sections/saas-dashboard-showcase.tsx && pnpm ls framer-motion && python - <<'PY'
from pathlib import Path
text = Path('src/app/[locale]/page.tsx').read_text()
hero = text.find('<HeroSection')
saas = max(text.find('<SaaSDashboardShowcase'), text.find('<SaasDashboardShowcase'))
criterio = text.find('<CriterioSection')
print(hero, saas, criterio)
assert hero != -1 and saas != -1 and criterio != -1 and hero < saas < criterio
PY
    Expected: tablet component, dashboard shell, framer-motion dependency, and showcase section all exist and page assembly places the showcase immediately after hero and before criterio
    Evidence: .omo/evidence/vertex-ai-assets/task-8-saas-showcase.txt
  ```

  **Commit**: NO | Message: `feat(landing): integrate final generated assets and saas showcase` | Files: `src/components/sections/*.tsx`, `src/components/ui/container-scroll-animation.tsx`, `src/components/ui/saas-dashboard-shell.tsx`, `src/app/[locale]/page.tsx`, `public/generated/landing-assets/*`

- [x] 9. Run landing QA, visual capture, and provenance validation

  **What to do**: Build, lint, and capture desktop/mobile screenshots of the final landing. Validate that every runtime asset path resolves, no placeholders remain where finalized, and manifest/license logs match the integrated files exactly.
  **Must NOT do**: Do not close the task with unresolved manifest mismatches.

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: disciplined QA and reconciliation
  - Skills: [`frontend-design`]
  - Omitted: [`ui-components`] - not needed

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: 10 | Blocked By: 8

  **References**:
  - `package.json`
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`
  - `.omo/evidence/vertex-ai-assets/license-log.md`
  - `.omo/evidence/vertex-ai-assets/prompt-manifest.md`

  **Acceptance Criteria**:
  - [ ] `pnpm run build` exits `0`
  - [ ] `pnpm run lint` exits `0` or only pre-existing unrelated warnings
  - [ ] Final screenshots saved to `.omo/evidence/vertex-ai-assets/final-desktop.png` and `final-mobile.png`
  - [ ] Each integrated asset path appears in the manifest and license log
  - [ ] Final desktop screenshot visibly includes the SaaS/tablet section in the page flow

  **QA Scenarios**:
  ```
  Scenario: technical validation
    Tool: Bash
    Steps: pnpm run lint && pnpm run build
    Expected: exit code 0 or only pre-agreed unrelated warnings
    Evidence: .omo/evidence/vertex-ai-assets/task-9-build-lint.txt

  Scenario: manifest-to-runtime reconciliation
    Tool: Bash
    Steps: jq -r '.[].target_output_path' .omo/evidence/vertex-ai-assets/asset-manifest.json | while read p; do test -f "${p#public/}" -o -f "$p" || echo "MISSING:$p"; done
    Expected: no missing files reported
    Evidence: .omo/evidence/vertex-ai-assets/task-9-reconcile.txt
  ```

  **Commit**: NO | Message: `chore(vertex): verify final landing assets` | Files: `.omo/evidence/vertex-ai-assets/*`

- [x] 10. Final legal/approval handoff and documentary-upgrade note

  **What to do**: Freeze the final manifest with `technical_status = selected_internal` for every launch-scope asset. Produce a short handoff note that tells AFN which assets are ready for legal/provenance review and which scenes would still benefit from future documentary photography as an optional upgrade, not as an unresolved launch blocker.
  **Must NOT do**: Do not silently treat unresolved rights questions as approved.

  **Recommended Agent Profile**:
  - Category: `writing` - Reason: final handoff precision
  - Skills: []
  - Omitted: [`frontend-design`] - not needed

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: Final verification wave | Blocked By: 9

  **References**:
  - `.omo/evidence/vertex-ai-assets/asset-manifest.json`
  - `.omo/evidence/vertex-ai-assets/license-log.md`
  - `.omo/evidence/vertex-ai-assets/photo-evaluation.md`

  **Acceptance Criteria**:
  - [ ] `.omo/evidence/vertex-ai-assets/handoff.md` exists
  - [ ] Every final asset has `selected_internal` status recorded in the manifest
  - [ ] `.omo/evidence/vertex-ai-assets/handoff.md` records AFN review requirement per asset separately from technical status
  - [ ] Any unresolved documentary/photo-truth need is explicitly listed

  **QA Scenarios**:
  ```
  Scenario: approval status completeness
    Tool: Bash
    Steps: jq -r '.[].technical_status' .omo/evidence/vertex-ai-assets/asset-manifest.json | sort -u
    Expected: only `selected_internal` statuses are present for launch-scope entries
    Evidence: .omo/evidence/vertex-ai-assets/task-10-approval-status.txt
  ```

  **Commit**: NO | Message: `docs(vertex): finalize asset handoff` | Files: `.omo/evidence/vertex-ai-assets/handoff.md`

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
- [x] F1. Plan Compliance Audit — oracle
- [x] F2. Code Quality Review — unspecified-high
- [x] F3. Real Manual QA — unspecified-high (+ playwright if UI)
- [x] F4. Scope Fidelity Check — oracle

## Commit Strategy
- No commits during generation or sourcing experimentation.
- One final implementation commit after T10 only.
- Recommended message: `feat(landing): add curated vertex-generated asset set`

## Success Criteria
- Every current placeholder slot is classified and handled according to the frozen matrix.
- Final runtime raster assets exist under `public/generated/landing-assets/` for every launch-scope raster slot, every raster manifest entry has `technical_status = selected_internal`, and the SaaS showcase is integrated as a React UI section after `HeroSection`.
- Work proof screenshots remain real and unchanged.
- No repo-tracked secret material exists.
- Provenance and approval are recorded per asset.
- The landing builds successfully with final asset references.
