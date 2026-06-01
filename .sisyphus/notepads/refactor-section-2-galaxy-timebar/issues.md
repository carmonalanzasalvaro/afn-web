## Task 4 retry - Reduced-motion hash anchor

- Atlas found that direct reduced-motion navigation to `/es#proceso` at 1280x900 still landed near the old desktop cinematic anchor, leaving the static process panel above the viewport.
- Root cause: the desktop `min-[1260px]:top-[var(--task5-timeline-anchor-top)]` utility won over the reduced-motion desktop top utility in generated CSS.
- Fix: made the reduced-motion desktop anchor top important in `hero-timeline.tsx`, then verified `/es#proceso` lands with the static panel at viewport top and intersecting the viewport.


## Task 6 - QA notes

- No blocking QA failures were found. Static gates passed and browser QA recorded 0 console errors/pageerrors.
- The known `THREE.Clock` deprecation warning still repeats during production route loads; it remains a warning only and did not block Task 6 evidence.
