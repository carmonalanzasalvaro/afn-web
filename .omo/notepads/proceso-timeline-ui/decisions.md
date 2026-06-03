2026-05-26 Task 1: rewrote only PROCESS_COPY in src/components/sections/hero-timeline.tsx, keeping the five fixed phases and tightening the Spanish process language around client outcomes like selling, ordering operations, and saving time.
2026-05-26 Task 3: replaced the desktop five-card phase stack with one active card in the right-side zone. The card remains fully opaque for hierarchy; the old phase reveal opacity now only modulates the internal accent glow so the active detail stays prominent.
2026-05-26 Task 4: converted the tablet/mobile fallback from five stacked phase articles to wrapping phase-title chips plus a single token-styled active detail card. Kept two-column wrapping on narrow phones and flexible wrapping on tablet to avoid horizontal overflow while preserving readable labels.

- Scope-fidelity decision: revert only unrelated hero eyebrow/supporting copy/paragraph/CTA text in hero-timeline.tsx; preserve all Proceso AFN mechanics and copy from Tasks 1-5 unchanged.

- 2026-05-26: Rebuilt Section 2 inside `hero-timeline.tsx` as a dark AFN process dossier/control-room scene instead of the centered timebar plus simple active card. The condensed dot now lands on an asymmetric lime receiver/spine at 31% x / 28% y, phase marker tops moved to 28/42/55/68/81%, and the static fallback mirrors the black/lime dossier direction while preserving five real button controls.

- 2026-05-26: Fixed the Section 2 visual crowding in `hero-timeline.tsx` by separating desktop copy, spine, phase controls, and the active dossier panel into clearer zones. The headline is smaller and narrower, body copy sits lower with more negative space, controls move beside the spine, the receiver/spine are lighter, short-height desktop gets tighter media rules, and mobile inactive chips now use stronger contrast while keeping the dark AFN control-room direction.

- 2026-05-26: Follow-up crowding finish kept the Section 2 dossier system but aligned the desktop controls to the requested closer-left-of-spine lane, retained the reduced 8.6ch intro headline, preserved the 64px receiver and thin spine, and kept mobile inactive chips on high-contrast light surfaces.

- 2026-05-26T12:40:41Z: Fixed the remaining 1440x900 Step 01/headline crowding by moving the cinematic receiver/spine lane from 31% to 38%, deriving control placement from control width plus a small gap, tying the active connector to the same timeline constant, and slightly reducing the desktop intro headline scale while preserving the dark AFN dossier direction and five-control contract.

- 2026-05-26T12:55:00Z: Follow-up geometry check showed 38% still left a 1440x900 headline/control bounding-box overlap, so the same coherent receiver/spine/control lane was moved to 44%. The connector and condensed particle target follow the shared timeline constant, keeping five controls and the active right dossier card intact.
