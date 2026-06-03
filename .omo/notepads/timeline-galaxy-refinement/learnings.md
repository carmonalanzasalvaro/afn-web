
## 2026-05-23T20:24:02.971Z — Task 1 baseline
- Active baseline server was an existing dev server at http://localhost:3001/es; port 3000 returned 404 for /es.
- Current hero timeline desktop scroll formula confirmed: section.offsetTop + (section.scrollHeight - innerHeight) * phase; 1440x900 range 2880px, 1280x800 range 2560px.
- Current receiver is lower-half: TIMELINE_START_Y_PERCENT=56, line top is below receiver and line bottom sits near the lower safe margin.

## 2026-05-23T20:37:41.730Z — Task 2 timing normalization
- A single displayed MotionValue (`displayedCinematicProgress`) can drive DOM transforms and Canvas together; this keeps fast-scroll damping visually coherent instead of smoothing Canvas separately.
- First visible response can be achieved without rushing the hero by starting green/contrast wedge movement at raw `0.02` and delaying hero opacity loss until `0.04`.
- Browser QA confirmed Canvas matter is still absent at the accepted green arrival `0.42`, then measurable by `0.47` when `PARTICLE_EMERGENCE_START=0.46`.

## 2026-05-23T21:12:00Z — Task 3 spiral condensation
- Random arm assignment still read as confetti even with deterministic seeding; assigning particles to stable `index % 3` lanes and using per-lane radial rank made the flattened spiral legible at `0.68`.
- Condensation reads more alive when draw-time `spiralAngle` keeps advancing while each particle's radius shrinks through a local staggered ease.

## 2026-05-24T00:00:00Z — Task 4 closeout
- Settled handoff metrics must wait for `displayedCinematicProgress`; immediate raw `0.78` DOM sampling can catch the dot before damping reaches the receiver, while settled deltas are within the `<= 2px` target.

## 2026-05-24T00:16:00+02:00 — Task 5 fallback guardrails
- Static fallback visibility must be measured after scrolling `[data-task7-static-process]` into view; at page top it is rendered but naturally below the fold.
- Canvas leakage checks should target the GreenFieldMorphCanvas container specifically; unrelated HeroModel/proof canvases can exist without violating the cinematic fallback guardrail.

## 2026-05-24T00:58:00+02:00 — Task 5 fresh rerun after top-origin Task 4
- Reopened Task 4 top-origin geometry did not require fallback source changes: the existing `max-xl:block min-[1260px]:hidden motion-reduce:min-[1260px]:block` static process contract still works with receiver `17%`.
- Reduced-motion Canvas checks should report both total hero canvases and visible hero canvases; the guardrail is visible count `0` inside `[data-section="hero-timeline"]`, because hidden Canvas DOM nodes can remain mounted safely.

## 2026-05-23T23:21:43.931Z — Task 6 recursive visual QA
- Dense phase sampling is reliable with production `next start` on port 3007; dev port 3001 produced HMR WebSocket console noise that should not be treated as app runtime failure.
- GreenField canvas alpha sampling confirms the intended sequence: 0.42 remains pure green, 0.48 shows living matter, 0.68 forms the flattened spiral, and 0.78 aligns the dot within 0.406px.
