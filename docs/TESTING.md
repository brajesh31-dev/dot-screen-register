# Testing

Node24 npm test independently verifies every rank × intensity over all sizes (21,504); all six fields × three sizes ×257 integer offsets ×256 pixels (1,184,256 pixel cases, both source and screen assertions), independent aggregate values, edge fields, invalid bounds and transaction isolation. Rank oracle uses coordinate bit decomposition, not the production matrix recurrence; threshold oracle uses an integer cutoff.

Hosted Pages tests actual SVG rect fills and counts, source initial values, rank table entries, draft isolation, Apply/Undo/Reset, slider Home/End, true zero/full, narrow touch, 4 widths (1280/768/390/320) ×2 motion settings, strict document overflow/independently scrollable table, custom404/no browser exceptions. These are intended gates until hosted verification completes. CodeQL uses JS/TS and Actions with full JS extraction opt-in.
