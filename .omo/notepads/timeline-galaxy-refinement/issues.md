
## 2026-05-23T20:24:02.971Z — Task 1 baseline
- Baseline first scroll is inert through early samples: hero opacity stays 1 and timeline/dot opacity stay 0 at 0.02/0.04/0.08.
- Baseline green dwell 0.42->0.52 has no visible Canvas matter because Canvas draw returns until morphStart/GREEN_HOLD_END=0.52.
- A fast wheel burst can jump raw progress beyond 1 and land with timeline opacity 1, skipping the intermediate galaxy/handoff story.

## 2026-05-23T20:37:41.730Z — Task 2 timing normalization
- Initial fast-scroll damping (`0.032` max forward step) reached the final timeline too quickly; lowering max forward step to `0.014` preserved visible intermediate states while still catching up within a bounded window.
- Home/End native scroll emits multiple updates, so a one-event snap flag was insufficient; a short `900ms` snap window fixed direct navigation without snapping wheel/PageDown.

## 2026-05-23T21:12:00Z — Task 3 spiral condensation
- First Task 3 visual pass kept the final dot coherent but made the formed galaxy too diffuse; tightening arm spread and reducing turns fixed the read without changing particle count.
- `bun run build` still reports the existing Next.js multiple-lockfile workspace-root warning; build completes successfully.

## 2026-05-24T00:16:00+02:00 — Task 5 fallback guardrails
- Playwright MCP created `.playwright-mcp/` snapshots/logs during browser probing; cleanup removed the directory and final guardrail check confirmed it absent.
- Vitest and smoke commands still exit 0 with no matching test files, matching inherited acceptable no-test-file behavior.

## 2026-05-24T00:58:00+02:00 — Task 5 fresh rerun after top-origin Task 4
- Playwright MCP again created `.playwright-mcp/` during browser probing; cleanup removed it and final checks confirmed it absent.
- The static asset scan flags the existing brand logo SVG in `hero-timeline.tsx`; this is an allowed pre-existing logo reference, not a new galaxy asset addition.

## 2026-05-23T23:21:43.931Z — Task 6 recursive visual QA
- No HIGH/CRITICAL visual/runtime issues found. Non-blocking warnings were Three.js deprecation/GPU/readback messages during QA.
- `/en` route still contains Spanish hero/CTA copy while process/nav text is English; documented as MEDIUM and not fixed because Task 6 forbids copy changes.
