# T1: GCP / Gemini Environment Discovery

## Date: 2026-06-03

## Findings
- `gcloud` was not available initially; installed locally under `$HOME/.local/google-cloud-sdk`.
- No active gcloud account, no ADC, and no service-account JSON were present on the machine.
- User authorized API-key fallback for image generation cost via cloud budget.
- Real API-key probe against `https://generativelanguage.googleapis.com/v1/models/gemini-3.1-flash-image:generateContent` returned `403 SERVICE_DISABLED`.
- Project identified from the API error metadata: `823696171613`.
- Blocking service: `generativelanguage.googleapis.com` is disabled for that project.

## Raw blocker
Gemini image generation cannot run until `generativelanguage.googleapis.com` is enabled for project `823696171613`, or equivalent Vertex/ADC auth is configured.

## Exact unblock path
1. Enable `generativelanguage.googleapis.com` for project `823696171613`.
2. Wait for propagation.
3. Re-run the same `gemini-3.1-flash-image` generation requests.
4. Replace fallback stock assets for the slots that remain designated `vertex-generated` in the original plan.

## Current runtime decision
To avoid blocking the landing delivery, stock-edited fallback assets were shipped for the four originally Vertex-targeted raster slots.
