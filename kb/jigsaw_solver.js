// Jigsaw solver for the ROE maze "Puzzle table" (/maze/jigsaw/). Paste the whole file into the puzzle tab with
// javascript_tool, then:
//   const r = await solveJigsaw();           // dry run: {rules, cost, top (unique layouts' costs), layout}
//   await drawCandidates(3);                 // optional: overlay top boards + sketch, screenshot, judge by eye
//   await placeLayout(window.__jig.cands[0]); // place (swap-based; works from tray or a full board), then read status
//   jigStatus()                               // {status, solved}
// Solved puzzle 1 (3x4, no rotation, 1st check) and puzzle 2 (4x4, rotation, 2nd check) on 2026-11-28.
//
// Piece images (tray .tray-piece[data-id] img, webp data URLs): 184x184 = 31px margin + 122px core + 31px margin.
// Each piece has a ~8px cream outline inside its core edge, so colours are sampled 9-16px in, then blurred along the edge
// (fields are striped; pixel-exact matching is useless). Interior edges were all the same S-wave, so shape only
// tells flat (border) vs not. With rotation the whole board can be turned 4 ways at the same cost: pick the orientation
// whose top row is most sky-like (pink/purple/white) and compare with the rough sketch (.js-preview img).
async function solveJigsaw({ beam = 30000, D0 = 9, D1 = 16, BL = 12, keep = 6 } = {}) {
  const board = document.querySelector(".js-board");
  const cols = +board.style.getPropertyValue("--cols"), rows = +board.style.getPropertyValue("--rows"), S = rows * cols;
  const rules = document.querySelector(".js-level").textContent;
  const canRotate = /rotated/.test(rules), flatBorders = !/no straight edges/.test(rules);
  // pieces from the tray AND the board (so it also works after a wrong check left the board full)
  const btns = [...document.querySelectorAll(".tray-piece, .slot[data-id]")];
  const P = await Promise.all(btns.map(async (b) => {
    const i = new Image(); i.src = b.classList.contains("slot") ? b.nextElementSibling.src : b.querySelector("img").src; await i.decode();
    const c = document.createElement("canvas"); c.width = i.naturalWidth; c.height = i.naturalHeight;
    const g = c.getContext("2d"); g.drawImage(i, 0, 0);
    return { id: b.dataset.id, w: c.width, d: g.getImageData(0, 0, c.width, c.height).data };
  }));
  const N = P.length, W = P[0].w;
  const px = (p, x, y) => { const k = (y * p.w + x) * 4; return [p.d[k], p.d[k + 1], p.d[k + 2], p.d[k + 3]]; };
  const op = (p, x, y) => px(p, x, y)[3] > 128;
  const m = Math.min(...P.map((p) => { for (let x = 0; x < W; x++) { let n = 0; for (let y = 0; y < W; y++) if (op(p, x, y)) n++; if (n > W * 0.4) return x; } return W; }));
  const C = W - 2 * m;
  // side 0=top 1=right 2=bottom 3=left; clockwise parameter t along each side
  const at = (s, t, D) => [[m + t, m + D], [m + C - 1 - D, m + t], [m + C - 1 - t, m + C - 1 - D], [m + D, m + C - 1 - t]][s];
  const shapeOf = (p, s) => { let o = 0; for (let t = Math.floor(C * .1); t < C * .9; t++) { const [x, y] = at(s, t, -13); if (op(p, x, y)) o++; } return o > 4 ? 1 : 0; };
  const edgeOf = (p, s) => {
    const raw = [];
    for (let t = 0; t < C; t++) { const a = [0, 0, 0]; let n = 0; for (let D = D0; D <= D1; D++) { const [x, y] = at(s, t, D); const q = px(p, x, y); if (q[3] > 200) { a[0] += q[0]; a[1] += q[1]; a[2] += q[2]; n++; } } raw.push(n ? [a[0] / n, a[1] / n, a[2] / n, 1] : [0, 0, 0, 0]); }
    const v = [];
    for (let t = 0; t < C; t++) { const a = [0, 0, 0]; let n = 0; for (let u = Math.max(0, t - BL); u <= Math.min(C - 1, t + BL); u++) if (raw[u][3]) { a[0] += raw[u][0]; a[1] += raw[u][1]; a[2] += raw[u][2]; n++; } v.push(n ? [a[0] / n, a[1] / n, a[2] / n, 1] : [0, 0, 0, 0]); }
    return v;
  };
  for (const p of P) { p.shape = [0, 1, 2, 3].map((s) => shapeOf(p, s)); p.edge = [0, 1, 2, 3].map((s) => edgeOf(p, s)); }
  const side = (r, s) => (s - r + 4) % 4; // oriented side s after r clockwise quarter turns comes from original side s-r
  const tab = new Float64Array(N * 4 * N * 4).fill(NaN); // NB: earlier memo key i*64+ka*16+j*4+kb COLLIDED -> wrong answers
  const pc = (i, ka, j, kb) => {
    const key = ((i * 4 + ka) * N + j) * 4 + kb; let v = tab[key]; if (!Number.isNaN(v)) return v;
    const a = P[i], b = P[j];
    if (!a.shape[ka] || !b.shape[kb]) v = Infinity;
    else { const ea = a.edge[ka], eb = b.edge[kb]; let s = 0, n = 0; for (let t = 0; t < C; t++) { const x = ea[t], y = eb[C - 1 - t]; if (x[3] && y[3]) { s += (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2; n++; } } v = n ? s / n : 1e5; }
    tab[key] = v; return v;
  };
  const cost = (i, ri, si, j, rj, sj) => pc(i, side(ri, si), j, side(rj, sj));
  const fits = (i, r, slot) => { if (!flatBorders) return true; const rr = Math.floor(slot / cols), cc = slot % cols; const want = [rr === 0, cc === cols - 1, rr === rows - 1, cc === 0]; return want.every((w, s) => (P[i].shape[side(r, s)] === 0) === w); };
  const rots = canRotate ? [0, 1, 2, 3] : [0];
  let states = [{ c: 0, used: new Set(), L: [] }];
  for (let slot = 0; slot < S; slot++) {
    const nx = [], rr = Math.floor(slot / cols), cc = slot % cols;
    for (const st of states) for (let i = 0; i < N; i++) {
      if (st.used.has(i)) continue; // extra pieces: simply never used
      for (const r of rots) {
        if (!fits(i, r, slot)) continue;
        let c = st.c;
        if (cc > 0) { const [j, rj] = st.L[slot - 1]; c += cost(j, rj, 1, i, r, 3); }
        if (rr > 0) { const [j, rj] = st.L[slot - cols]; c += cost(j, rj, 2, i, r, 0); }
        if (!isFinite(c)) continue;
        nx.push({ c, used: new Set([...st.used, i]), L: [...st.L, [i, r]] });
      }
    }
    nx.sort((a, b) => a.c - b.c); states = nx.slice(0, beam);
    if (!states.length) return { error: `no consistent layout at slot ${slot}`, m, C, rows, cols, shapes: P.map((p) => p.shape.join("")) };
  }
  // dedupe whole-board rotations (square boards with rotation) and choose the orientation with sky on top
  const rotBoard = (L) => { if (rows !== cols) return L; const n = rows, out = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const [i, ri] = L[(n - 1 - c) * n + r]; out.push([i, (ri + 1) % 4]); } return out; };
  const flip = (L) => { if (rows === cols) return rotBoard(rotBoard(L)); const out = []; for (let s = 0; s < S; s++) { const [i, r] = L[S - 1 - s]; out.push([i, (r + 2) % 4]); } return out; };
  const variants = (L) => canRotate ? (rows === cols ? [L, rotBoard(L), flip(L), rotBoard(flip(L))] : [L, flip(L)]) : [L];
  const canon = (L) => variants(L).map((x) => x.map((y) => y.join(":")).join(" ")).sort()[0];
  const sky = (i) => { const p = P[i]; let s = 0, n = 0; for (let y = m + 14; y < m + C - 14; y += 3) for (let x = m + 14; x < m + C - 14; x += 3) { const q = px(p, x, y); if (q[3] > 200) { s += (q[0] + q[2]) / 2 - q[1]; n++; } } return n ? s / n : 0; };
  const skyScore = (L) => { let s = 0; for (let c = 0; c < cols; c++) s += sky(L[c][0]) - sky(L[S - cols + c][0]); return s; };
  const orient = (L) => variants(L).sort((a, b) => skyScore(b) - skyScore(a))[0];
  const seen = new Set(), uniq = [];
  for (const st of states) { const k = canon(st.L); if (!seen.has(k)) { seen.add(k); uniq.push(st); } if (uniq.length >= keep) break; }
  const cands = uniq.map((st) => orient(st.L).map(([i, r]) => ({ id: P[i].id, i, rot: r })));
  window.__jig = { P, m, C, rows, cols, cands, costs: uniq.map((u) => Math.round(u.c)) };
  return { rules, rows, cols, m, C, canRotate, flatBorders, top: window.__jig.costs, layout: cands[0].map((x) => `${x.i}:${x.rot}`).join(" ") };
}

// Overlay the top-k candidate boards (and the sketch) for a visual check; click the overlay or call again to remove.
async function drawCandidates(k = 3, size = 90) {
  document.querySelector("#__ov")?.remove();
  const { cands, m, C, rows, cols } = window.__jig;
  const imgs = Object.fromEntries(await Promise.all([...document.querySelectorAll(".tray-piece, .slot[data-id]")].map(async (el) => {
    const src = el.classList.contains("slot") ? el.nextElementSibling.src : el.querySelector("img").src;
    const i = new Image(); i.src = src; await i.decode(); return [el.dataset.id, i];
  })));
  const ov = document.createElement("div"); ov.id = "__ov";
  Object.assign(ov.style, { position: "fixed", inset: "0", background: "#111", zIndex: 99999, display: "flex", flexWrap: "wrap", gap: "8px", padding: "8px", alignContent: "flex-start" });
  ov.onclick = () => ov.remove();
  cands.slice(0, k).forEach((L) => {
    const cv = document.createElement("canvas"); cv.width = size * cols; cv.height = size * rows; const g = cv.getContext("2d");
    L.forEach(({ id, rot }, slot) => { const rr = Math.floor(slot / cols), cc = slot % cols; g.save(); g.translate(cc * size + size / 2, rr * size + size / 2); g.rotate(rot * Math.PI / 2); g.drawImage(imgs[id], m, m, C, C, -size / 2, -size / 2, size, size); g.restore(); });
    ov.append(cv);
  });
  const sk = document.querySelector(".js-preview img"); if (sk?.src) { const s = new Image(); s.src = sk.src; s.style.width = `${size * cols}px`; ov.append(s); }
  document.body.append(ov);
}

// Place a layout via the page's own UI. Select a piece (tray or board) with pointerdown/up, press Enter on the target slot
// (moves; swaps if occupied), then fix rotation with dblclick. Every change resets the 450ms auto-check timer, so only the
// final board is checked when the whole thing runs without pauses.
async function placeLayout(L) {
  const sleep = (t) => new Promise((r) => setTimeout(r, t));
  const elOf = (id) => document.querySelector(`.tray-piece[data-id="${id}"]`) || document.querySelector(`.slot[data-id="${id}"]`);
  const imgOf = (id) => document.querySelector(`.tray-piece[data-id="${id}"] img`) || document.querySelector(`.slot[data-id="${id}"]`)?.nextElementSibling;
  const rotOf = (id) => { const mm = /rotate\((-?\d+)deg\)/.exec(imgOf(id)?.style.transform || ""); return mm ? ((+mm[1] / 90) % 4 + 4) % 4 : 0; };
  const esc = async () => { if (document.querySelector('.slot.selected, .tray-piece[aria-pressed="true"]')) { window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await sleep(15); } };
  const sel = (el) => { el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 7, clientX: 1, clientY: 1 })); window.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 7, clientX: 1, clientY: 1 })); };
  for (let slot = 0; slot < L.length; slot++) {
    const { id } = L[slot];
    if (document.querySelector(`.slot[data-slot="${slot}"]`).dataset.id === id) continue;
    await esc(); sel(elOf(id)); await sleep(15);
    document.querySelector(`.slot[data-slot="${slot}"]`).dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); await sleep(15);
    await esc();
  }
  for (const { id, rot } of L) { let k = 0; while (rotOf(id) !== rot && k++ < 4) { document.querySelector(`.slot[data-id="${id}"]`).dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); await sleep(15); } }
  const ok = L.every(({ id, rot }, s) => document.querySelector(`.slot[data-slot="${s}"]`).dataset.id === id && rotOf(id) === rot);
  return { ok };
}

function jigStatus() {
  return { status: document.querySelector(".js-status")?.textContent, wait: document.querySelector(".js-wait")?.textContent, solved: !!document.querySelector(".maze-done") };
}
Object.assign(window, { solveJigsaw, drawCandidates, placeLayout, jigStatus });
