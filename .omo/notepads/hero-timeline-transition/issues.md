- Baseline inconsistency: the plan expects `#proceso`, `#preview`, `#equipo`, and `#contact` checks, but the current hero nav still points “proyectos” to `#prueba`; this is valid today but must be reconciled during the reorder task.
- Transient Playwright artifacts were generated under `.playwright-mcp/`; they should not be kept as deliverables or left in git status after evidence capture.
- Task 3 intentionally stops at a sane static fallback for mobile and reduced-motion users; Task 4 should refine that path and visually QA breakpoint-specific spacing/alignment against the new pinned desktop timeline.
- Task 4 regression: hydration mismatch appeared because the client could resolve reduced-motion before/at hydration and swap away from the server-rendered cinematic branch. Fixed by deferring reduced-motion branching until after mount so hydration always starts from identical markup.
- Task 5 visual QA: the desktop `0.60` handoff is still not a clean single-dot landing; screenshot evidence shows extra green shapes lingering on white during the dot state.
- Task 5 visual QA: mobile `375x800` keeps readable content, but the process section feels vertically fragmented with oversized gaps, so the fallback rhythm is still weaker than tablet/desktop.
- Task 5 fix note: the remaining desktop ambiguity is now mostly a soft halo around the single landing dot rather than multiple competing green circles; if future QA wants an even flatter handoff, the next refinement target is dot glow intensity rather than layout/state timing.
- Final validation blocker: `bun run lint` fails on `src/components/sections/process.tsx:319` because `setSectionProgress(0)` is called synchronously inside an effect, triggering the `react-hooks/set-state-in-effect` rule.
- Final validation cleanup note: browser verification recreated `.playwright-mcp/`, but the directory was removed before handoff; repo-root `afn-hero-*.png` and `afn-laptop-*.png` files were confirmed as tracked assets rather than disposable temp QA output.
- Resolved blocker note: the effect no longer mutates progress for reduced-motion users; the render path now derives `visualSectionProgress = reduceMotion ? 0 : sectionProgress`, which preserves deterministic reduced-motion behavior without violating the hook rule.

- Baseline Task 1 console state at `2026-05-23T13:22:16.713261+00:00` has `0` errors and `4` warnings: motion container positioning, `THREE.Clock` deprecation, and duplicated unused preload warning; not fixed in this evidence-only task.
- Phase label mismatch remains: `42-green-shift-start` maps to current `GREEN_FULLSCREEN_START = 0.42`, so the captured frame is the fullscreen arrival/completed right-shift rather than the beginning of green movement.
- Task 2 visual review note: phase 60 still reads as a large centered green circle because the preserved post-hold green source clip is intentionally shrinking there; particles are generated Canvas matter, but future tasks should avoid mistaking that existing source morph for a newly added centered asset.
- Task 2 status note: unrelated dirty files (`opencode.json`, `bun.lock`, `template/opencode.json`, prior `.sisyphus` files) remain in git status and were not edited for this task.
- Task 3 visual note: phase `68` intentionally remains field-like but still has the accepted central green source remnant from Task 2; if later polish wants a flatter pre-condensation galaxy, reduce the source remnant after preserving the no-canvas phases `42/52`.
- Task 3 repair resolved the verification blocker: phase `68` no longer has a dominant solid source remnant after the `0.64-0.68` source fade, and production recaptures removed the dev `Rendering`/Next indicator overlay from phase `78`.

- Task 4 draft QA caught a real overlap: right-side cards 1 and 3 overlapped at final reveal before tightening card chrome and moving tops to `41% / 56% / 70.75%`. Always check card-card overlap, not only card-axis overlap.
- Task 4 tooling note: standalone Node Playwright could not launch because the local browser binary was missing; MCP browser captures still worked and wrote the final screenshot set.

- Task 5 tooling note: starting a duplicate dev server failed because an existing project server was already running on `http://localhost:3001`; use the existing port for evidence and remove `.playwright-mcp/` after captures.

- 2026-05-23T15:48:37.671Z cleanup retry: removed accidental drift from `template/opencode.json`, `workspace/afn/opencode.json`, and `workspace/afn/bun.lock` with path-specific restore before accepting Task 5; preserved `workspace/afn/src/components/sections/hero-timeline.tsx` and task evidence files.

- User QA overlap blocker resolved: late-phase dev-run intersections appeared even after screenshot PASS. Accepted fix is DOM-gated with `0px²` card/intro, card/card, card/axis, and card/receiver overlap across required cinematic viewports.

- Final blocker pass (2026-05-23T17:31:23.611922+00:00): hero-timeline reduced-motion fallback is static and Canvas-free after the local MotionConfig override, but fresh isolated dev contexts still log a reduced-motion hydration mismatch from ServicesSection/ProofSection/CTASection. Those unrelated section edits were left untouched per task scope; evidence is in `.sisyphus/evidence/hero-timeline-transition/final-blocker-fixes/SUMMARY.md`.

- Final section hydration blocker resolved (2026-05-23T17:40:08Z): ServicesSection, ProofSection, and CTASection now use a hydration-safe reduced-motion snapshot that returns the normal-motion branch for server/first-client render, then switches reduced-motion users to zero-duration visible states after hydration. Fresh isolated reduced-motion contexts for `/es` and `/en` logged 0 hydration messages, and the Proof marquee stayed pinned at `transform: none`.
