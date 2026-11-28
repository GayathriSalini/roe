// ROE maze auto-explorer. Paste into the maze tab (javascript_tool). Uses the page's own hook window.maze = {S, cmd}.
// Frontier exploration: walk (server "travel" pathfinding) to the nearest seen floor square that touches unseen squares.
// Squares outside the building are NEVER revealed, so frontier squares we have stood next to that stay unknown are
// marked dead (otherwise it loops along the outer wall).
// Tiles: 0 unknown, 1 floor, 2 wall, 3 door, 4 locked door (key), 5 team door, 6 pad. Avoids 4/5, known traps, debrief room.
// Usage (javascript_tool times out at 45 s, so don't await long runs):
//   mazeExplore(180000);  // start in background
//   mazeStatus()          // poll: seen %, position, running, last moves
//   mazeTasks()           // all known tasks, highest marks first
//   mazeLocks()           // locked doors (need key) and team doors seen so far
//   mazeExplore(60000, {useKeys:true})  // after getting a key: walk through key doors too
window.MZ ??= { busy: false, dead: new Set(), log: [], stop: false };
const MZ = window.MZ;
const sleep = (t) => new Promise((r) => setTimeout(r, t));
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function mazeFrontier({ useKeys = false } = {}) {
  const { S } = window.maze, W = S.W, H = S.H, map = S.map;
  const avoid = [...S.regions.values()].filter((r) => /debrief/i.test(r.name)); // entering closes the observatory
  const banned = (i) => { const x = i % W, y = (i / W) | 0; return avoid.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h); };
  const pass = (i) => (map[i] === 1 || map[i] === 3 || map[i] === 6 || (useKeys && map[i] === 4)) && !banned(i);
  const risky = mazeRisky(), trap = (x, y) => risky.has(`${x},${y}`);
  const start = S.me.y * W + S.me.x, dist = new Int32Array(W * H).fill(-1), q = [start];
  dist[start] = 0;
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % W, y = (i / W) | 0;
    if (i !== start && !MZ.dead.has(i) && N4.some(([dx, dy]) => { const X = x + dx, Y = y + dy; return X >= 0 && Y >= 0 && X < W && Y < H && map[Y * W + X] === 0; }))
      return { x, y, d: dist[i] };
    for (const [dx, dy] of N4) {
      const X = x + dx, Y = y + dy, j = Y * W + X;
      if (X < 0 || Y < 0 || X >= W || Y >= H || dist[j] >= 0 || !pass(j) || trap(X, Y)) continue;
      dist[j] = dist[i] + 1; q.push(j);
    }
  }
  return null;
}
// After standing somewhere, any frontier square within 2 of us whose unknown neighbours are still unknown can never resolve.
function markDead() {
  const { S } = window.maze, W = S.W, H = S.H;
  for (let y = Math.max(0, S.me.y - 2); y <= Math.min(H - 1, S.me.y + 2); y++)
    for (let x = Math.max(0, S.me.x - 2); x <= Math.min(W - 1, S.me.x + 2); x++) {
      const i = y * W + x; if (S.map[i] === 0 || S.map[i] === 2) continue;
      if (N4.some(([dx, dy]) => S.map[(y + dy) * W + (x + dx)] === 0)) MZ.dead.add(i);
    }
}
// Meeting traps (-1 min) are hidden until stepped on. Avoid known traps AND squares that other students' notes warn
// about ("trap one east", "MEETING TRAP here") plus their 4 neighbours (notes often point one square away).
// Risk weights (extra steps a square "costs"): known "!" trap 2000, square with a trap note 300, its 4 neighbours 40.
// Soft costs, not walls: hard-blocking note neighbours closed whole corridors (no route to Help desk B).
function mazeRiskMap() {
  const { S } = window.maze, risk = new Map(), bump = (k, v) => risk.set(k, Math.max(risk.get(k) ?? 0, v));
  for (const o of S.objs.values()) if (o.type === "trap") bump(`${o.x},${o.y}`, 2000);
  for (const [k, l] of S.notes) if (l.some((n) => /trap|meeting|lose|-1 ?min|avoid/i.test(n.text ?? ""))) {
    const [x, y] = k.split(",").map(Number); bump(k, 300); for (const [dx, dy] of N4) bump(`${x + dx},${y + dy}`, 40);
  }
  return risk;
}
function mazeRisky() { return new Set([...mazeRiskMap()].filter(([, v]) => v >= 300).map(([k]) => k)); } // frontier filter
// Own cheapest path (Dijkstra, step cost 1 + risk) over seen floor; null if unreachable.
function mazePath(tx, ty, opts = {}) {
  const { S } = window.maze, W = S.W, H = S.H, risk = mazeRiskMap(), map = S.map;
  const ok = (j) => { const c = map[j]; return c === 1 || c === 3 || c === 6 || (opts.useKeys && c === 4); };
  const start = S.me.y * W + S.me.x, goal = ty * W + tx, dist = new Float64Array(W * H).fill(Infinity), prev = new Int32Array(W * H).fill(-1);
  const heap = [[0, start]], push = (e) => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  dist[start] = 0; prev[start] = start;
  while (heap.length) {
    const [d, i] = pop(); if (d > dist[i]) continue; if (i === goal) break;
    const x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of N4) {
      const X = x + dx, Y = y + dy, j = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || !ok(j)) continue;
      const nd = d + 1 + (j === goal ? 0 : risk.get(`${X},${Y}`) ?? 0);
      if (nd < dist[j]) { dist[j] = nd; prev[j] = i; push([nd, j]); }
    }
  }
  if (prev[goal] < 0) return null;
  const dirs = []; for (let i = goal; i !== start; i = prev[i]) { const p = prev[i], d = i - p; dirs.push(d === 1 ? "e" : d === -1 ? "w" : d === W ? "s" : "n"); }
  return dirs.reverse();
}
// Fast walk: fire our own safe path's steps at the server's pace (stepMs) WITHOUT awaiting each reply (awaiting =
// ~0.4 s/square, pipelined = 0.18 s/square, same as server travel). Verify at the end; re-plan if a step was dropped
// or a hidden trap froze us. Fallback: server travel.
async function mazeWalk(x, y, maxMs = 25000, opts = {}) {
  const { S, cmd } = window.maze, ms = (S.stepMs ?? 180) + 8;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (S.me.x === x && S.me.y === y) return { ok: true };
    const path = mazePath(x, y, opts);
    if (!path) break;
    let err = null;
    for (const d of path) { cmd({ t: "step", d }).catch((e) => { err = e; }); await sleep(ms); if (err) break; }
    await sleep(250);
    if (err && /step_up|sign/i.test(`${err.code} ${err.message}`)) return { error: err.message ?? err.code };
    if (S.me.x === x && S.me.y === y) return { ok: true };
    await sleep(300);
  }
  if (S.me.x === x && S.me.y === y) return { ok: true };
  try { await cmd({ t: "travel", x, y }); } catch (e) { return { error: e.message ?? e.code }; } // fallback: server route
  const t0 = Date.now(); let last = "", still = 0;
  while (Date.now() - t0 < maxMs) {
    await sleep(250);
    const k = `${S.me.x},${S.me.y}`;
    if (S.me.x === x && S.me.y === y) return { ok: true };
    still = k === last ? still + 1 : 0; last = k;
    if (still >= 8) return { stopped: k }; // stopped early (trap, door, revolving door...)
  }
  return { timeout: true };
}
async function mazeExplore(budgetMs = 60000, opts = {}) {
  if (MZ.busy) return "already exploring";
  MZ.busy = true; MZ.stop = false; const t0 = Date.now();
  try {
    while (Date.now() - t0 < budgetMs && !MZ.stop) {
      const f = mazeFrontier(opts);
      if (!f) { MZ.log.push("no frontier left (rest is behind locks/team doors or fully seen)"); break; }
      const r = await mazeWalk(f.x, f.y, 25000, opts);
      MZ.log.push(`${f.x},${f.y}:${r.ok ? "ok" : JSON.stringify(r)}`);
      if (r.error) { MZ.dead.add(f.y * window.maze.S.W + f.x); if (/step|sign/i.test(r.error)) break; }
      markDead(); MZ.dead.add(f.y * window.maze.S.W + f.x);
    }
  } finally { MZ.busy = false; }
  return mazeStatus();
}
function mazeStatus() {
  const { S } = window.maze, unknown = S.map.filter((c) => c === 0).length;
  return { running: MZ.busy, me: `${S.me.x},${S.me.y}`, seenPct: Math.round(100 * (1 - unknown / S.map.length)), tasks: mazeTasks().length, locks: mazeLocks().length, last: MZ.log.slice(-4) };
}
function mazeTasks() {
  const { S } = window.maze;
  return [...S.objs.values()].filter((o) => o.type === "challenge").map((o) => ({ title: o.title, at: `${o.x},${o.y}`, marks: o.marks, status: o.status ?? "" }))
    .sort((a, b) => (b.marks ?? 0) - (a.marks ?? 0));
}
function mazeLocks() {
  const { S } = window.maze, out = [];
  for (let i = 0; i < S.map.length; i++) if (S.map[i] === 4 || S.map[i] === 5) {
    const x = i % S.W, y = (i / S.W) | 0, d = S.doors.get(`${x},${y}`) ?? {};
    out.push({ kind: S.map[i] === 4 ? "key door" : "team door", at: `${x},${y}`, ...d });
  }
  return out;
}
// Walk to a known task by (part of) its name, e.g. mazeGo("help desk b"), avoiding traps; then open it (E / Here tab).
async function mazeGo(name, opts = {}) {
  const { S } = window.maze, q = name.toLowerCase();
  const hits = [...S.objs.values()].filter((o) => (o.title ?? o.label ?? "").toLowerCase().includes(q));
  if (!hits.length) return { error: `no known task matching "${name}"`, known: mazeTasks().map((t) => t.title) };
  const o = hits.sort((a, b) => Math.abs(a.x - S.me.x) + Math.abs(a.y - S.me.y) - Math.abs(b.x - S.me.x) - Math.abs(b.y - S.me.y))[0];
  const r = await mazeWalk(o.x, o.y, 40000, opts);
  return { to: o.title ?? o.label, at: `${o.x},${o.y}`, ...r };
}
Object.assign(window, { mazeGo, mazeRisky, mazePath, mazeFrontier, mazeWalk, mazeExplore, mazeStatus, mazeTasks, mazeLocks });
