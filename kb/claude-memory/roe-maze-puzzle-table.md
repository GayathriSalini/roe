---
name: roe-maze-puzzle-table
description: "How to solve the ROE maze \"Puzzle table\" jigsaw (/maze/jigsaw/) with the saved solver kb/jigsaw_solver.js"
metadata:
  node_type: memory
  type: project
  originSessionId: d47b10c5-f810-48e8-99ae-19d63f958ee8
  modified: 2026-11-28T15:40:22.952Z
---

ROE maze task "Puzzle table" at https://tds-network-games.sanand.workers.dev/maze/jigsaw/. On 2026-11-28: puzzle 1 (3x4, no rotation) solved on 1st check; puzzle 2 (4x4, rotation) solved on 2nd check (1st failed only because of a memo-key bug, now fixed). Solving gives a code the user hands in with the page's "Go back to the maze and hand in the code" button — don't print the code in chat. Each puzzle opens in a NEW tab: call tabs_context_mcp and use the newest "Puzzle table" tab. See [[roe-browser-tab-access]].

**Fast path (tested):** paste the whole of `kb/jigsaw_solver.js` into the tab with javascript_tool, then
1. `await solveJigsaw()` -> {rules, top costs of unique layouts, layout}. Works from tray or a full board.
2. If rotation is on or the top costs are within ~1%: `await drawCandidates(3)`, screenshot, compare with the sketch (sky/mountains on top, houses/road/trees in their rows). Remove overlay by clicking it.
3. `await placeLayout(__jig.cands[k])` -> {ok}; wait ~3 s; `jigStatus()` -> solved?
4. Wrong? try the next candidate or constrain by the sketch (e.g. force the house pieces into the sketch's house row and enumerate the middle rows). Backoff is 1,2,4..32 s, so a few tries are cheap.

**Mechanics (from /games/jigsaw/client/sprint.js):** server holds the solution; board auto-checks 450 ms after the last change once full (each change resets the timer, so a fast placeLayout only triggers one check). Rules line `.js-level`: "N slots", "pieces may be rotated", "N pieces don't belong" (extras), "no straight edges". Slot = row*cols+col; `--cols/--rows` on `.js-board`.

**Piece facts:** images 184x184 = 31px margin + 122px core. ~8px cream outline inside the core edge -> sample colours 9-16px in and blur along the edge (striped fields make pixel matching useless). All interior edges were the same S-wave, so shape only gives flat border vs interior. rot = clockwise quarter turns; oriented side s comes from original side (s-rot). With rotation the whole board fits 4 ways at equal cost: orientation picked by "sky on top" (pink/purple/white, i.e. (R+B)/2-G high).

**Gotchas hit:** memo key `i*64+ka*16+j*4+kb` collided (16 pieces) -> garbage ranking; use a flat array keyed ((i*4+ka)*N+j)*4+kb. Clearing the board with Delete was unreliable; placeLayout swaps via Enter on the target slot instead. javascript_tool output is BLOCKED if it contains the ticket/query strings: return small JSON only; read page JS by curl of public /games/jigsaw/client/*.js.

**Untested:** extra pieces (beam just leaves them unused), "no straight edges" (no border constraint -> expect more ties; lean on drawCandidates + sketch), non-square boards with rotation.

**Why:** user said these questions come again in the ROE on 2026-11-29 and asked me to remember how.
**How to apply:** go straight to the fast path; don't re-derive geometry.
