// ROE Maze browser client. Same command API as agents (/maze/api/w/<world>/act), over a WebSocket.
// State lives on the server; this file renders the known map with fog of war and sends commands.

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const EXAM = location.hostname === "localhost" || location.hostname === "127.0.0.1" ? (localStorage.getItem("maze-exam-origin") || "https://exam.sanand.workers.dev") : "https://exam.sanand.workers.dev";
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const CODE = { UNKNOWN: 0, FLOOR: 1, WALL: 2, DOOR: 3, KEY: 4, COOP: 5, PAD: 6 };
const GLYPH = { challenge: "?", perk: "$", dice: "%", trap: "!", observe: "◉", jukebox: "♪", exit: "⇧", donation: "♥" };
const SPOT_ICON = { whiteboard: "▤", "server-rack": "▥", "filing-cabinet": "▦", vending: "◫", terminal: "▣", bookshelf: "▧", desk: "▭", kiosk: "◈", printer: "▨", locker: "▩" };
// Item names and help: keep in sync with perkName/perkHelp in src/maze/rules.ts.
const PERK_NAME = (p) => { const [k, a] = p.split(":"); return ({ minutes: `Extra time (${a} min)`, freeze: `Clock pause (${a} min)`, skip: "Skip the wait", hint: "Hint", reveal: "Floor plan", compass: "Compass", key: `Key: ${a}`, teleport: "Teleport", bonus: "Bonus task", swap: "Re-roll", retry: "Retry" })[k] ?? p; };
const PERK_HELP = (p) => { const [k, a] = p.split(":"); return ({ minutes: `Adds ${a} minutes to your time.`, freeze: `Adds ${a} minutes to your time.`, skip: "Ends a wait after a wrong answer or a meeting trap.", hint: "Shows the next hint for a task. Use it at the task.", reveal: "Shows the nearest room with a task on your map.", compass: "Tells you the direction to the nearest unsolved task.", key: `Opens the locked door "${a}" (an amber ⚿ square on the map). Walk into that door. Select Where to find it.`, teleport: "Moves you at once to a floor square you have seen.", bonus: "Gives you an extra task. You can answer it from anywhere.", swap: "Lets you roll the die again at a task with a die.", retry: "Opens a locked task again, or gives more tries. Use it at the task." })[k] ?? ""; };
const STATUS = { open: "Not solved", solved: "Solved", pending: "Marked later", failed: "No tries left", locked: "Locked" };
const KIND = { client: "Checked on your computer", server: "Checked by the maze", external: "On another website", exam: "In the exam website" };

// ---------- URL state (bookmarkable: #world=…&tab=…&z=…) ----------
const hash = () => new URLSearchParams(location.hash.slice(1));
function setHash(patch) {
  const h = hash();
  for (const [k, v] of Object.entries(patch)) v === null || v === undefined ? h.delete(k) : h.set(k, String(v));
  history.replaceState(null, "", `#${h}`);
}

// ---------- theme ----------
const savedTheme = localStorage.getItem("maze-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
$("#theme-btn").onclick = () => {
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  const cur = document.documentElement.dataset.theme ?? (dark ? "dark" : "light");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("maze-theme", next);
  palette = null;
  draw();
};
$("#help-btn").onclick = () => $("#help-dialog").showModal();

// ---------- auth ----------
const S = {
  token: sessionStorage.getItem("maze-session"), launch: sessionStorage.getItem("maze-launch"), question: sessionStorage.getItem("maze-question"),
  worlds: [], world: null, ws: null, pending: new Map(), attempt: 0, offset: 0,
  map: null, W: 0, H: 0, objs: new Map(), doors: new Map(), notes: new Map(), regions: new Map(), others: new Map(),
  me: null, clock: null, here: null, ledger: [], total: 0, inventory: {}, chat: null, offers: new Map(), board: null, region: null,
  zoom: Number(hash().get("z")) || (innerWidth < 820 ? 16 : 20), heat: false, vis: new Set(), tab: hash().get("tab") || "here", stepUpUntil: 0,
};

async function api(path, init = {}) {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", ...(S.token ? { Authorization: `Bearer ${S.token}` } : {}), ...(init.headers ?? {}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message ?? `Request failed (${res.status})`), { code: data.error });
  return data;
}

function show(id) { for (const s of ["signin", "worlds", "game"]) $(`#${s}`).hidden = s !== id; }

async function start() {
  const h = hash();
  const launch = h.get("launch_token");
  if (launch) {
    h.delete("launch_token");
    history.replaceState(null, "", `#${h}`);
    try {
      const r = await api("/maze/api/auth", { method: "POST", body: JSON.stringify({ launch_token: launch }) });
      Object.assign(S, { token: r.token, launch, question: r.question });
      sessionStorage.setItem("maze-session", r.token); sessionStorage.setItem("maze-launch", launch); sessionStorage.setItem("maze-question", r.question);
    } catch (e) { return signin(e.message); }
  }
  if (!S.token) return signin("");
  try { S.worlds = (await api(`/maze/api/worlds?question=${encodeURIComponent(S.question ?? "")}`)).worlds; }
  catch (e) { return signin(e.message); }
  const want = hash().get("world");
  const w = S.worlds.find((x) => x.id === want);
  if (w) return enter(w);
  listWorlds();
}

function signin(message) {
  show("signin");
  $("#signin-error").textContent = message;
  if (LOCAL) {
    $("#practice-form").hidden = false;
    $("#practice-form").onsubmit = async (ev) => {
      ev.preventDefault();
      try {
        const r = await api("/maze/api/practice-auth", { method: "POST", body: JSON.stringify({ email: $("#practice-email").value, question: $("#practice-question").value }) });
        Object.assign(S, { token: r.token, launch: r.launch_token, question: r.question });
        sessionStorage.setItem("maze-session", r.token); sessionStorage.setItem("maze-launch", r.launch_token); sessionStorage.setItem("maze-question", r.question);
        start();
      } catch (e) { $("#signin-error").textContent = e.message; }
    };
  }
}

const when = (iso) => new Date(iso).toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
function listWorlds() {
  show("worlds");
  const ul = $("#world-list");
  ul.innerHTML = S.worlds.length ? "" : "<li>No worlds for your link.</li>";
  for (const w of S.worlds) {
    const li = document.createElement("li");
    li.className = w.state;
    li.innerHTML = `<div><b>${esc(w.title)}</b><small>${when(w.opens)} – ${when(w.closes)} · ${w.state}${w.practice ? " · practice" : ""}</small></div>`;
    const b = document.createElement("button");
    b.className = `btn ${w.state === "open" ? "go" : ""}`;
    b.textContent = w.state === "open" ? "Enter" : w.state === "upcoming" ? "Not open yet" : "Closed";
    b.disabled = w.state === "upcoming";
    b.onclick = () => enter(w);
    li.append(b);
    ul.append(li);
  }
}

// ---------- connection ----------
function enter(w) {
  S.world = w;
  setHash({ world: w.id });
  $("#world-title").textContent = w.title;
  show("game");
  connect();
}

function connect() {
  const url = `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/maze/api/w/${encodeURIComponent(S.world.id)}/ws`;
  const ws = new WebSocket(url, ["tds-maze", S.token]);
  S.ws = ws;
  ws.onopen = () => { S.attempt = 0; ws.send(JSON.stringify({ t: "time", c: Date.now() })); };
  ws.onmessage = (e) => { if (e.data !== "pong") handle(JSON.parse(e.data)); };
  ws.onclose = (e) => {
    if (S.ws !== ws) return;
    S.ws = null;
    for (const p of S.pending.values()) p.reject({ code: "offline", message: "The connection was lost. We are trying again…" });
    S.pending.clear();
    if (e.code === 4001) return toast("This maze was reset. Reload the page.", "bad");
    if (S.attempt > 6 && !S.me) { toast("You could not enter this maze. It may not be open for you.", "bad"); return listWorlds(); }
    const delay = Math.min(10_000, 500 * 2 ** S.attempt++) * (0.7 + Math.random() * 0.6);
    toast(`Reconnecting in ${Math.ceil(delay / 1000)} s…`, "bad");
    setTimeout(connect, delay);
  };
}
setInterval(() => S.ws?.readyState === 1 && S.ws.send("ping"), 20_000);

let seq = 0;
/** Send a command; resolves with its result, rejects with {code, message}. Step-up errors open "Confirm it's you" and retry once. */
function cmd(c, retried = false) {
  return new Promise((resolve, reject) => {
    if (S.ws?.readyState !== 1) return reject({ code: "offline", message: "You are not connected yet. Wait a moment." });
    const id = `c${Date.now().toString(36)}${(seq++).toString(36)}`;
    S.pending.set(id, { resolve, reject });
    S.ws.send(JSON.stringify({ ...c, id }));
  }).catch(async (e) => {
    if (e.code === "step_up_required" && !retried && await stepUp()) return cmd(c, true);
    throw e;
  });
}

async function stepUp() {
  // 1) a still-fresh launch token from the exam link; 2) local practice; 3) the exam's step-up popup.
  if (S.launch) { try { await cmd({ t: "stepup", token: S.launch }, true); S.launch = null; return true; } catch { S.launch = null; } }
  if (LOCAL) { try { const r = await api("/maze/api/practice-stepup", { method: "POST", body: "{}" }); await cmd({ t: "stepup", token: r.launch_token }, true); return true; } catch { /* fall through */ } }
  const popup = open(`${EXAM}/step-up.html?q=${encodeURIComponent(S.question)}&origin=${encodeURIComponent(location.origin)}`, "maze-step-up", "width=480,height=640");
  if (!popup) { toast("Allow pop-up windows for this page, then try again. We need one to ask you to sign in.", "bad"); return false; }
  toast("Sign in with Google in the pop-up window…");
  const token = await new Promise((resolve) => {
    const onMsg = (ev) => {
      if (ev.origin !== new URL(EXAM).origin || !ev.data?.launch_token) return;
      removeEventListener("message", onMsg); resolve(ev.data.launch_token);
    };
    addEventListener("message", onMsg);
    setTimeout(() => { removeEventListener("message", onMsg); resolve(null); }, 300_000);
  });
  if (!token) return false;
  try { await cmd({ t: "stepup", token }, true); toast("Thank you. You signed in.", "good"); return true; } catch (e) { toast(e.message, "bad"); return false; }
}

function handle(m) {
  if (m.t === "batch") return m.m.forEach(handle);
  if (m.t === "time") { S.offset = m.s - (m.c + (Date.now() - m.c) / 2); return; }
  if ((m.t === "ok" || m.t === "err") && m.id && S.pending.has(m.id)) {
    const p = S.pending.get(m.id); S.pending.delete(m.id);
    return m.t === "ok" ? p.resolve(m.r) : p.reject({ code: m.code, message: m.message });
  }
  switch (m.t) {
    case "init": return init(m);
    case "tiles": tiles(m); break;
    case "me": {
      Object.assign(S.me, { x: m.x, y: m.y }); S.moving = m.moving;
      if (!m.moving) S.travelTo = null;
      const door = nearDoor();
      if (!S.region?.market) S.chat = door ? (S.chat?.channel === `d:${door.id}` ? S.chat : { channel: `d:${door.id}`, history: [] }) : null;
      if (S.tab === "here") renderHere();
      if (S.tab === "talk" || door) renderTalk();
      break;
    }
    case "others": case "pos": {
      const before = [...S.others.keys()].sort().join();
      if (m.t === "others") S.others = new Map(m.list.map(([h, x, y]) => [h, [x, y]]));
      else for (const u of m.u) u.length === 3 ? S.others.set(u[0], [u[1], u[2]]) : S.others.delete(u[0]);
      // Refresh trade partners, but never while someone is filling in the offer form.
      if (S.tab === "talk" && S.region?.market && before !== [...S.others.keys()].sort().join() && !document.activeElement?.closest("#offer-form")) renderTalk();
      break;
    }
    case "here": S.here = m.spot; if (S.tab !== "here") tab("here"); renderHere(); break;
    case "region":
      S.region = m.region; S.chat = m.chat ? { channel: `r${m.region.id}`, history: m.chat } : null;
      // Forensics: the room's sign is shown; its sensor reading arrives with the message but is not shown.
      S.sign = m.sign ? { room: m.region.name, text: m.sign } : null; S.lookAround = null;
      log(m.text); if (m.sign) log(m.sign);
      renderTalk(); if (S.tab === "here" && !S.here) renderHere();
      break;
    case "ledger": S.ledger = m.ledger; S.total = m.total; renderTasks(); $("#marks").textContent = `${S.total} marks`; break;
    case "text":
      log(m.text, m.tone); toast(m.text, m.tone, m.trap ? 9000 : 3200);
      if (m.clock) S.clock = m.clock;
      if (m.trap) { S.trapNote = { text: m.text, until: m.until ?? 0, at: Date.now() }; tab("here"); renderHere(); }
      break;
    case "chat": if (S.chat && S.chat.channel === m.msg.channel) { S.chat.history.push(m.msg); renderTalk(); if (S.tab !== "talk") $("#talk-dot").hidden = false; } else { S.chat = { channel: m.msg.channel, history: [m.msg] }; renderTalk(); } break;
    case "note": S.notes.set(`${m.note.x},${m.note.y}`, [...(S.notes.get(`${m.note.x},${m.note.y}`) ?? []), m.note]); break;
    case "offer": S.offers.set(m.offer.id, m.offer); renderTalk(); log(`${m.offer.from} offers you a trade.`, "good"); toast(`${m.offer.from} offers you a trade. Open the Talk panel to see it.`, "good"); break;
    case "offer_gone": S.offers.delete(m.id); renderTalk(); break;
    case "trade": S.inventory = m.inventory; log(m.text, "good"); renderBag(); break;
    case "coop": S.coop = { ...m, at: Date.now() }; if (!m.open) log(`Team door: ${m.ready} of ${m.needed} squares are ready.`); if (S.tab === "here") renderHere(); break;
    case "radio": radioUpdate(m); break;
    case "board": S.board = m.board; if (m.clock) S.clock = m.clock; renderBoard(); break;
    case "bump": break;
    case "recruit": recruitNotice(m); break;
    case "gj": groupUpdate(m); break;
    case "gj_chat": groupChat(m); break;
    case "gj_note": log(m.text); groupNote(m.text); break;
    case "gj_end": groupEnd(m); break;
    case "achievement": celebrate(m); break;
    case "secret": S.inventory = m.inventory; renderBag(); log(`Prepare for the final ROE: ${m.text}`, "good"); celebrate({ title: "A secret about tomorrow", text: m.text, icon: "🔮" }); break;
    case "map_event": mapEvent(m); break;
  }
  draw();
}

function init(m) {
  S.W = m.world.w; S.H = m.world.h; S.sight = m.world.sight; S.stepMs = m.world.step_ms; S.limits = m.world.limits;
  S.map = Uint8Array.from(m.map, (c) => c.charCodeAt(0) - 48);
  S.objs = new Map(m.objs.map((o) => [`${o.x},${o.y}`, o]));
  S.doors = new Map(m.doors.map((d) => [`${d.x},${d.y}`, d]));
  S.notes = new Map();
  for (const n of m.notes) S.notes.set(`${n.x},${n.y}`, [...(S.notes.get(`${n.x},${n.y}`) ?? []), n]);
  S.regions = new Map(m.regions.map((r) => [r.id, r]));
  S.others = new Map(m.others.map(([h, x, y]) => [h, [x, y]]));
  S.worldForensics = !!m.world.forensics;
  Object.assign(S, { me: m.me, clock: m.clock, here: m.here, ledger: m.ledger, total: m.total, inventory: m.me.inventory, chat: m.chat, board: m.board, region: m.region, voted: new Set(m.voted ?? []) });
  if (m.radio) radioUpdate(m.radio);
  if (m.group) groupUpdate(m.group); else groupClose();
  if (m.map_events) S.mapEvents = m.map_events;
  S.offers = new Map(m.offers.map((o) => [o.id, o]));
  $("#clock").hidden = $("#marks").hidden = $("#receipt-btn").hidden = false;
  if (!S.welcomed) {
    S.welcomed = true;
    log(`Your name in the maze is ${m.me.handle}. ${m.region ? `You are in the ${m.region.name}.` : ""} Walk around to find tasks (?). Select ? at the top for help.`, "good");
    if (m.world.forensics) log("Things you see as you explore may be useful later. Keep notes, or build tools to record them.", "good");
  }
  if (S.launch) cmd({ t: "stepup", token: S.launch }, true).then(() => { S.launch = null; }, () => { S.launch = null; });
  const h = hash();
  if (h.get("child") && h.get("spot")) { const token = h.get("child"), spot = h.get("spot"); setHash({ child: null, spot: null }); handIn(spot, token); }
  tab(S.tab); renderAll(); resize();
}

function tiles(m) {
  for (let i = 0; i < m.tiles.length; i += 2) S.map[m.tiles[i]] = m.tiles[i + 1];
  for (const o of m.objs) S.objs.set(`${o.x},${o.y}`, o);
  for (const d of m.doors) S.doors.set(`${d.x},${d.y}`, d);
  for (const n of m.notes) { const k = `${n.x},${n.y}`; const l = S.notes.get(k) ?? []; if (!l.some((x) => x.id === n.id)) l.push(n); S.notes.set(k, l); }
  for (const r of m.regions) S.regions.set(r.id, r);
}

// ---------- field of view (same rule as the server: Bresenham, either direction) ----------
const clear = (x0, y0, x1, y1) => {
  let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy, x = x0, y = y0;
  for (;;) {
    if (x === x1 && y === y1) return true;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x += sx; }
    if (e2 <= dx) { err += dx; y += sy; }
    if (x === x1 && y === y1) return true;
    const c = S.map[y * S.W + x];
    if (c !== CODE.FLOOR && c !== CODE.DOOR && c !== CODE.PAD) return false;
  }
};
function computeVis() {
  const vis = new Set(), { x, y } = S.me, r = S.sight;
  for (let j = Math.max(0, y - r); j <= Math.min(S.H - 1, y + r); j++)
    for (let i = Math.max(0, x - r); i <= Math.min(S.W - 1, x + r); i++)
      if ((i - x) ** 2 + (j - y) ** 2 <= r * r + r && (clear(x, y, i, j) || clear(i, j, x, y))) vis.add(j * S.W + i);
  S.vis = vis;
}

// ---------- drawing ----------
const canvas = $("#map"), ctx = canvas.getContext("2d");
let cam = null;
function resize() {
  const r = canvas.getBoundingClientRect(), dpr = devicePixelRatio || 1;
  canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}
addEventListener("resize", resize);
// Canvas cannot resolve light-dark(); resolve each token through a probe element (refreshed on theme changes).
const probe = Object.assign(document.createElement("i"), { hidden: true });
document.body.append(probe);
let palette = null;
const css = (v) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { palette = null; draw(); });
const hueFor = (h) => { let n = 0; for (const c of h) n = (n * 31 + c.charCodeAt(0)) % 360; return n; };

function draw() {
  if (!S.map || !S.me) return;
  computeVis();
  const z = S.zoom, w = canvas.clientWidth, h = canvas.clientHeight;
  // Smoothly follow the player.
  const target = { x: S.me.x * z - w / 2 + z / 2, y: S.me.y * z - h / 2 + z / 2 };
  cam = target;
  const col = palette ??= { floor: css("--floor"), wall: css("--wall"), fog: css("--fog"), amber: css("--amber"), green: css("--green"), red: css("--red"), ink: css("--ink"), blue: css("--blue"), line: css("--line") };
  ctx.fillStyle = col.fog; ctx.fillRect(0, 0, w, h);
  const x0 = Math.max(0, Math.floor(cam.x / z)), y0 = Math.max(0, Math.floor(cam.y / z));
  const x1 = Math.min(S.W - 1, Math.ceil((cam.x + w) / z)), y1 = Math.min(S.H - 1, Math.ceil((cam.y + h) / z));
  const heatMax = S.heat && S.board ? Math.max(1, ...Object.values(S.board.heat)) : 1;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * S.W + x, c = S.map[i];
    if (!c) continue;
    const px = x * z - cam.x, py = y * z - cam.y, seen = S.vis.has(i);
    ctx.globalAlpha = seen ? 1 : 0.34;
    ctx.fillStyle = c === CODE.WALL ? col.wall : col.floor;
    ctx.fillRect(px, py, z + 0.5, z + 0.5);
    if (c === CODE.DOOR) { ctx.fillStyle = col.green; ctx.fillRect(px + z * 0.3, py + z * 0.3, z * 0.4, z * 0.4); }
    if (c === CODE.KEY || c === CODE.COOP) { ctx.fillStyle = c === CODE.KEY ? col.amber : col.red; ctx.fillRect(px + 2, py + 2, z - 4, z - 4); ctx.fillStyle = col.floor; ctx.font = `700 ${z * 0.6}px JetBrains Mono`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(c === CODE.KEY ? "⚿" : "⇆", px + z / 2, py + z / 2 + 1); }
    if (c === CODE.PAD) { const ready = S.coop && Date.now() - S.coop.at < 60_000 && S.coop.pads?.some(([a, b, r]) => r && a === x && b === y); ctx.strokeStyle = ready ? col.green : col.red; ctx.lineWidth = ready ? 3 : 2; ctx.strokeRect(px + 3, py + 3, z - 6, z - 6); }
    ctx.globalAlpha = 1;
  }
  if (S.heat && S.board) for (const r of S.regions.values()) {
    const n = S.board.heat[r.id] ?? 0;
    if (!n) continue;
    ctx.fillStyle = col.red; ctx.globalAlpha = 0.12 + 0.45 * (n / heatMax);
    ctx.fillRect(r.x * z - cam.x, r.y * z - cam.y, r.w * z, r.h * z);
    ctx.globalAlpha = 1; ctx.fillStyle = col.ink; ctx.font = `600 ${Math.max(11, z * 0.6)}px JetBrains Mono`; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(`${n}`, r.x * z - cam.x + 3, r.y * z - cam.y + 2);
  }
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const o of S.objs.values()) {
    if (o.x < x0 || o.x > x1 || o.y < y0 || o.y > y1) continue;
    const px = o.x * z - cam.x + z / 2, py = o.y * z - cam.y + z / 2;
    const done = o.status === "solved" || o.claimed;
    ctx.fillStyle = o.type === "trap" ? col.red : done ? col.green : ["observe", "jukebox", "exit", "donation"].includes(o.type) ? col.blue : col.amber;
    ctx.beginPath(); ctx.arc(px, py, z * 0.45, 0, 7); ctx.fill();
    ctx.fillStyle = "#101826"; ctx.font = `800 ${z * 0.62}px JetBrains Mono`;
    ctx.fillText(done ? "✓" : GLYPH[o.type], px, py + 1);
  }
  for (const [k] of S.notes) { const [x, y] = k.split(",").map(Number); ctx.fillStyle = col.blue; ctx.fillRect(x * z - cam.x + z - 6, y * z - cam.y + 1, 5, 5); }
  for (const [h, [x, y]] of S.others) {
    ctx.fillStyle = `hsl(${hueFor(h)} 70% 55%)`;
    ctx.beginPath(); ctx.arc(x * z - cam.x + z / 2, y * z - cam.y + z / 2, z * 0.33, 0, 7); ctx.fill();
  }
  if (S.travelTo) { ctx.strokeStyle = col.green; ctx.setLineDash([3, 3]); ctx.strokeRect(S.travelTo[0] * z - cam.x + 1, S.travelTo[1] * z - cam.y + 1, z - 2, z - 2); ctx.setLineDash([]); }
  const mx = S.me.x * z - cam.x + z / 2, my = S.me.y * z - cam.y + z / 2;
  ctx.fillStyle = col.amber; ctx.beginPath(); ctx.arc(mx, my, z * 0.42, 0, 7); ctx.fill();
  ctx.strokeStyle = col.ink; ctx.lineWidth = 2; ctx.stroke();
  const r = S.region;
  $("#where").textContent = `${r ? r.name : "Corridor"} · ${S.me.x},${S.me.y}${S.others.size ? ` · ${S.others.size} nearby` : ""}`;
}

// ---------- input ----------
const KEYS = { ArrowUp: "n", ArrowDown: "s", ArrowLeft: "w", ArrowRight: "e", w: "n", s: "s", a: "w", d: "e", W: "n", S: "s", A: "w", D: "e" };
let lastStep = 0;
function step(d) {
  const now = Date.now();
  if (now - lastStep < (S.stepMs ?? 180) * 0.9) return;
  lastStep = now; S.travelTo = null;
  cmd({ t: "step", d }).catch((e) => toast(e.message, "bad"));
}
addEventListener("keydown", (e) => {
  if ($("#game").hidden || e.target.closest("input, textarea, select") || document.querySelector("dialog[open]")) return;
  if (KEYS[e.key]) { e.preventDefault(); return step(KEYS[e.key]); }
  if (e.key >= "1" && e.key <= "5") return tab(["here", "tasks", "bag", "talk", "board"][Number(e.key) - 1]);
  const k = e.key.toLowerCase();
  if (k === "e") cmd({ t: "examine" }).then((r) => { S.here = r.spot; tab("here"); renderHere(); }, (er) => toast(er.message, "bad"));
  else if (k === "n") { tab("here"); setTimeout(() => $("#note-text")?.focus()); e.preventDefault(); }
  else if (k === "t") { tab("talk"); setTimeout(() => $("#chat-text")?.focus()); e.preventDefault(); }
  else if (k === "r") receipt();
  else if (k === "h") toggleHeat();
  else if (e.key === "+" || e.key === "=") zoom(2);
  else if (e.key === "-") zoom(-2);
  else if (e.key === "Escape") cmd({ t: "stop" }).catch(() => {});
  else if (e.key === "?") $("#help-dialog").showModal();
});
for (const b of document.querySelectorAll(".dpad button")) {
  let timer = null;
  const go = () => step(b.dataset.d);
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); go(); timer = setInterval(go, S.stepMs ?? 180); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => clearInterval(timer));
}
canvas.addEventListener("click", (e) => {
  if (!S.me || !cam) return;
  const r = canvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - r.left + cam.x) / S.zoom), y = Math.floor((e.clientY - r.top + cam.y) / S.zoom);
  if (x < 0 || y < 0 || x >= S.W || y >= S.H || !S.map[y * S.W + x]) return toast("You have not seen that place yet. You can walk only to places you have seen.");
  S.travelTo = [x, y];
  cmd({ t: "travel", x, y }).then((r2) => log(`Walking ${r2.steps} steps (${Math.round(r2.steps * S.stepMs / 100) / 10} s).`), (er) => { S.travelTo = null; toast(er.message, "bad"); });
  draw();
});
function zoom(d) { S.zoom = Math.max(8, Math.min(40, S.zoom + d)); setHash({ z: S.zoom }); draw(); }
$("#zoom-in").onclick = () => zoom(2);
$("#zoom-out").onclick = () => zoom(-2);
function toggleHeat() { S.heat = !S.heat; $("#heat-btn").setAttribute("aria-pressed", String(S.heat)); draw(); }
$("#heat-btn").onclick = toggleHeat;

// ---------- tabs and panels ----------
function tab(name) {
  S.tab = name;
  setHash({ tab: name });
  const run = () => {
    for (const b of document.querySelectorAll('[role="tab"]')) b.setAttribute("aria-selected", String(b.dataset.tab === name));
    for (const p of document.querySelectorAll(".tabpanel")) p.hidden = p.id !== `tab-${name}`;
    if (name === "talk") $("#talk-dot").hidden = true;
  };
  if (S.me) ({ here: renderHere, tasks: renderTasks, bag: renderBag, talk: renderTalk, board: renderBoard })[name]?.();
  document.startViewTransition ? document.startViewTransition(run) : run();
}
for (const b of document.querySelectorAll('[role="tab"]')) b.onclick = () => tab(b.dataset.tab);

const logEl = $("#log");
function log(text, tone) {
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text; if (tone) li.className = tone;
  logEl.append(li);
  while (logEl.children.length > 80) logEl.firstChild.remove();
  logEl.scrollTop = logEl.scrollHeight;
}
let toastTimer;
function toast(text, tone = "", ms = 3200) {
  const t = $("#toast");
  t.textContent = text; t.className = `toast show ${tone}`;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.className = "toast"), ms);
}
/** A trap you just walked into: what happened, and (for a meeting) when you can move again. Shown for 30 s. */
function trapBox() {
  const n = S.trapNote;
  if (!n || Date.now() - n.at > 30_000) return "";
  const left = Math.ceil((n.until - (Date.now() + S.offset)) / 1000);
  return `<div class="prompt trap" role="status">${esc(n.text)}<br><b id="trap-count">${left > 0 ? `You can move again in ${left} seconds.` : "You can move again now."}</b></div>`;
}

function nearDoor() {
  if (!S.me) return null;
  for (const d of S.doors.values()) if (d.kind === "coop" && (d.x - S.me.x) ** 2 + (d.y - S.me.y) ** 2 <= 20) return d;
  return null;
}
const onPad = () => S.me && S.map?.[S.me.y * S.W + S.me.x] === CODE.PAD;
function coopStatus() {
  const c = S.coop, d = nearDoor();
  if (!c || !d || c.door !== d.id || Date.now() - c.at > 60_000) return "";
  return `<p class="muted">${c.pads.map(([, , r]) => (r ? "🟩" : "🟥")).join(" ")} ${c.ready} of ${c.needed} squares are ready.</p>`;
}
const pushButton = () => (onPad() ? `<div class="prompt"><b>${esc(nearDoor()?.name ?? "Team door")}</b><br>This door opens when ${nearDoor()?.n ?? 2} people stand on its ${nearDoor()?.n ?? 2} red squares and each selects Ready. You stay ready while you stand on your square. You do not need to select it at the same time.${coopStatus()}<div class="row"><button class="btn exit" id="push-btn">Ready</button></div></div>` : "");
function wirePush() {
  const b = $("#push-btn");
  if (b) b.onclick = () => cmd({ t: "press" }).then((r) => { log(r.open ? "The team door is open. Walk through it." : `You are ready. ${r.ready} of ${r.needed} squares are ready. Stay on your square.`, r.open ? "good" : undefined); if (!r.open) toast(`You are ready. ${r.ready} of ${r.needed} squares are ready. Stay on your square until the door opens.`); }, (e) => toast(e.message, "bad"));
}

function renderAll() { renderHere(); renderTasks(); renderBag(); renderTalk(); renderBoard(); }

function noteForm() {
  const notes = S.me ? S.notes.get(`${S.me.x},${S.me.y}`) ?? [] : [];
  return `<h3>Notes on this square</h3>${notes.length ? `<ul class="list">${notes.slice(-5).map((n) => `<li><span>${esc(n.text)}<br><small class="muted">${esc(n.handle)}${n.helpful ? ` · ${n.helpful} found it helpful` : ""}</small></span>${n.handle !== S.me?.handle ? `<button class="btn chip" data-helpful="${n.id}" ${S.voted?.has(n.id) ? "disabled" : ""} title="Tell others this note helped you">${S.voted?.has(n.id) ? "Thanks" : "Helpful"}</button>` : ""}</li>`).join("")}</ul>` : '<p class="muted">No notes here. Notes come from other students and can be wrong.</p>'}
    <form id="note-form" class="row"><input id="note-text" maxlength="${S.limits?.note_chars ?? 140}" placeholder="Write a note for other students" aria-label="Note"><button class="btn">Leave note</button></form>`;
}

function renderHere() {
  const el = $("#tab-here");
  const s = S.here && S.me && S.objs.get(`${S.me.x},${S.me.y}`)?.id === S.here.id ? S.here : S.here?.bonusView ? S.here : null;
  const trap = trapBox();
  if (S.group && S.group.state !== "done") {
    el.innerHTML = `<h2>Group jigsaw</h2><p>You are in a group game with ${S.group.members.filter((x) => !x.me).map((x) => esc(x.handle)).join(" and ")}. The board is on the left. When it ends, you can move again.</p>`;
    return;
  }
  if (!s) {
    const sign = S.sign && S.sign.room === S.region?.name ? `<p class="prompt room-sign">${esc(S.sign.text)}</p>` : "";
    const look = S.worldForensics && S.region ? `<div class="row"><button class="btn chip" id="look-btn">Look around the room</button></div>${S.lookAround ? `<p class="muted">${esc(S.lookAround)}</p>` : ""}` : "";
    el.innerHTML = `<h2>${esc(S.region?.name ?? "Corridor")}</h2>${sign}${look}${pushButton()}<p class="muted">Walk onto a sign to use it: ? is a task, $ is a gift, % is a dice table. To walk, use the arrow keys or select a place on the map.</p>${noteForm()}`;
  } else if (s.type === "perk") {
    el.innerHTML = `<div class="spot-head"><h2>${esc(s.label)}</h2>${s.claimed ? '<span class="badge solved">Taken</span>' : ""}</div><p>${esc(s.text)}</p>
      <p class="prompt">Your gift here is: <b>${esc(s.offer_name)}</b>. ${esc(PERK_HELP(s.offer))} Each student gets a gift of about the same value. You can take it now or come back later.</p>
      ${s.claimed ? "" : '<button class="btn go" id="take-btn">Take the gift</button> <small class="muted">We may ask you to sign in with Google again.</small>'}${noteForm()}`;
  } else if (s.type === "dormant") {
    el.innerHTML = `<h2>${esc(s.label)}</h2><p class="muted">${esc(s.text)}</p>${noteForm()}`;
  } else if (s.group) {
    const g = s.group;
    el.innerHTML = `<div class="spot-head"><h2>${esc(s.title)}</h2><span class="badge">${g.played ? `${s.family_marks} marks so far` : "Group game"}</span></div>
      <p>${esc(s.text)}</p>
      <div class="prompt"><b>Before you join:</b> it takes about 5 minutes (10 seconds to get ready, then 4 minutes). Your maze clock keeps running. You cannot walk away during the game, but you can always select Leave the group. Your next round can earn up to <b>${s.marks} marks</b>.</div>
      <p class="level">${g.waiting} of ${g.need} people are waiting at group tables now.${g.queued ? " <b>You are waiting.</b> Stay on this table. Others can join from any group table." : ""}</p>
      <div class="row">${s.verbs.includes("group_join") ? '<button class="btn go" id="gj-join">Join a group</button>' : '<button class="btn" id="gj-leave">Leave the group</button>'}</div>${noteForm()}`;
  } else if (s.type === "observe") {
    el.innerHTML = observeView(s) + noteForm();
  } else if (s.type === "jukebox") {
    const rq = s.radio ?? S.radio;
    el.innerHTML = `<h2>${esc(s.label)}</h2><p>${esc(s.text)}</p>${radioSummary(rq)}
      <h3>Pick a song</h3><ul class="list songs">${(rq?.songs ?? []).map((x) => `<li><span>${esc(x.title)} <small class="muted">${Math.floor(x.secs / 60)}:${String(x.secs % 60).padStart(2, "0")}</small></span><button class="btn chip" data-song="${esc(x.id)}">Pick</button></li>`).join("")}</ul>`;
  } else if (s.type === "donation") {
    const box = Object.entries(s.box ?? {}), mine = Object.entries(S.inventory);
    el.innerHTML = `<h2>${esc(s.label)}</h2><p>${esc(s.text)} You have taken ${s.taken} of ${s.take_max}.</p>
      <h3>In the box</h3>${box.length ? `<ul class="list">${box.map(([p, n]) => `<li><span><b>${esc(PERK_NAME(p))}</b> ×${n}<br><small class="muted">${esc(PERK_HELP(p))}</small></span><button class="btn chip" data-claim="${esc(p)}">Take</button></li>`).join("")}</ul>` : '<p class="muted">The box is empty.</p>'}
      <h3>Leave an item for others</h3>${mine.length ? `<ul class="list">${mine.map(([p, n]) => `<li><span>${esc(PERK_NAME(p))} ×${n}</span><button class="btn chip" data-donate="${esc(p)}">Leave it</button></li>`).join("")}</ul>` : '<p class="muted">Your bag is empty.</p>'}${noteForm()}`;
  } else if (s.type === "dice") {
    const perks = Object.entries(S.inventory);
    el.innerHTML = `<h2>${esc(s.label)}</h2><p>${esc(s.text)}</p>${perks.length ? `<div class="row"><select id="gamble-perk" aria-label="Item to bet">${perks.map(([p, n]) => `<option value="${esc(p)}">${esc(PERK_NAME(p))} ×${n}</option>`).join("")}</select><button class="btn" id="gamble-btn">Bet and roll</button></div>` : '<p class="muted">You have no items to bet. Gifts give you items.</p>'}${noteForm()}`;
  } else {
    const st = s.status;
    const verbs = s.verbs ?? [];
    el.innerHTML = `<div class="spot-head"><h2>${esc(s.title)}</h2><span class="badge ${s.levels_done ? "solved" : st}">${s.levels_done ? `${s.earned} marks so far` : `${STATUS[st]}${st === "solved" ? `: ${s.earned} marks` : ""}`}</span></div>
      <p>${esc(s.text)}</p>
      ${s.level && !s.lab ? `<p class="level"><b>Level ${s.level}</b> · ${s.levels_done} ${s.levels_done === 1 ? "level" : "levels"} solved here${s.levels_max ? ` (of ${s.levels_max})` : " · this task never runs out: each level has new, harder numbers"}</p>` : ""}
      ${s.reward && !s.levels_done && st !== "solved" ? `<p class="prompt">Solve this and you also get an item: <b>${esc(s.reward_name)}</b>.</p>` : ""}
      ${s.lab ? `<p class="level"><b>Level ${s.lab_level}</b>${s.lab_done ? ` · ${s.lab_done} done` : ""} · every ${esc(s.title)} in the maze continues this same game</p>` : ""}
      ${s.mastery !== undefined ? `<p class="muted">Mastery for ${esc(s.title)}: ${s.mastery} marks (you have ${s.family_marks}). Earn normal marks until you master a challenge. After that, every additional mark requires roughly twice as much work. Try another challenge to earn marks faster.${s.remote ? " You opened this task from your task list." : ""}</p>` : ""}
      ${s.cap !== undefined ? `<p class="muted">${s.after ? `This kind of task pays full marks up to ${s.cap} in total (${s.cap_left} left). After that, each level pays ${Math.round(s.after * 100)}%. A new kind of task pays more.` : `Each level pays a little less. This kind of task gives at most ${s.cap} marks in total (${s.cap_left} left). A new kind of task pays more than another level.`}</p>` : ""}
      <div class="facts"><span>${s.mastery !== undefined ? "Up to " : ""}${s.marks} marks${s.level ? " for this level" : ""}</span><span>${KIND[s.kind]}</span><span title="Students who solved this task">${s.solves} ${s.solves === 1 ? "student" : "students"} solved it</span>${s.tries_left !== null && s.tries_left !== undefined ? `<span>${s.tries_left} ${s.tries_left === 1 ? "try" : "tries"} left</span>` : ""}</div><p class="muted">${esc(s.policy)}</p><div></div>
      ${s.laptop && matchMedia("(max-width: 820px)").matches ? '<p class="error">Use a laptop for this task.</p>' : ""}
      ${s.prompt ? `<div class="prompt" id="prompt">${esc(s.prompt)}</div>${s.prompt.length > 240 ? '<div class="row"><button class="btn chip" id="copy-prompt">Copy the task</button></div>' : ""}` : ""}
      ${s.hints?.length ? `<h3>Hints</h3><ul>${s.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      <div class="row">
        ${verbs.includes("roll") ? `<button class="btn exit" id="roll-btn">${s.rolls ? "Roll again (uses a Re-roll item)" : "Roll the die"}</button>` : ""}
        ${verbs.includes("hint") ? '<button class="btn" id="hint-btn">Use a Hint item</button>' : ""}
        ${verbs.includes("retry") ? '<button class="btn" id="retry-btn">Use a Retry item</button>' : ""}
      </div>
      ${verbs.includes("answer") && s.forensics ? `<form id="answer-form" class="stack"><textarea id="answer" rows="${(s.questions?.length ?? 3) + 1}" autocomplete="off" placeholder="One answer per line, in order" aria-label="Answers"></textarea><div class="row"><button class="btn go">Submit (one try for this level)</button></div></form>`
        : verbs.includes("answer") ? `<form id="answer-form" class="row"><input id="answer" autocomplete="off" placeholder="${s.answer_type === "number" ? "A number" : "Your answer"}" aria-label="Answer" value="${esc(s.saved_answer ?? "")}"><button class="btn go">${s.saved_answer !== undefined ? "Save" : "Check"}</button></form>` : ""}
      ${verbs.includes("link") ? `<div class="row"><button class="btn exit" id="link-btn">Open the task</button></div>
        ${s.lab ? "" : `<form id="token-form" class="row"><input id="token" autocomplete="off" placeholder="Paste the code you get there" aria-label="Code"><button class="btn go">Hand in the code</button></form>`}` : ""}
      ${s.cooldown_until ? `<p class="muted">${s.levels_done ? "The next level opens" : "You can try again"} at ${new Date(s.cooldown_until).toLocaleTimeString()}.</p>` : ""}${s.bonusView ? "" : noteForm()}`;
  }
  if (trap) el.insertAdjacentHTML("afterbegin", trap);
  wireHere(s);
  wirePush();
}

async function sha256Hex(text) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function canon(v, type, cs) {
  if (type === "number") { const n = Number(String(v).replace(/[,\s₹$]/g, "")); return Number.isFinite(n) && String(v).trim() !== "" ? String(Math.round(n * 1e9) / 1e9) : ""; }
  if (type === "list") return String(v).split(/[,\n]/).map((s) => s.trim()).filter(Boolean).map((s) => (cs ? s : s.toLowerCase())).join(",");
  const s = String(v).trim().replace(/\s+/g, " ");
  return cs ? s : s.toLowerCase();
}

const el$ = (sel) => document.querySelectorAll(`#tab-here ${sel}`);

// ---------- observatory: readings on screen, in hidden markup, in the console and in an HTTP header ----------
const decode = (b) => JSON.parse(decodeURIComponent(escape(atob(b))));
function observeView(s) {
  return `<div class="spot-head"><h2>${esc(s.title)}</h2><span class="badge">Observatory</span></div><p>${esc(s.text)}</p>
    <div class="prompt console-screen" id="console-screen"><b>${esc(s.display)}</b>${s.stream ? `<br>Live reading: <b id="console-live">…</b> <small class="muted" id="console-n"></small>` : ""}</div>
    <div id="console-panel" class="console-panel"></div>
    <p class="muted">Tip: the next room asks about these readings. Some are not on the screen. Developer tools (F12) can show the page, the console and the network.</p>`;
}
function startObserve(s) {
  clearInterval(S.obsTimer);
  const panel = $("#console-panel");
  if (s.skin && panel) {
    const text = decode(s.skin);
    // The same value, three ways, none of them visible: an attribute, a hidden element and an HTML comment.
    panel.dataset.crew = text;
    panel.innerHTML = `<span hidden class="maintenance">${esc(text)}</span>`;
    panel.append(document.createComment(` maintenance: ${text} `));
  }
  if (s.trace && S.obsLogged !== s.id) { S.obsLogged = s.id; console.info("[observatory]", decode(s.trace)); }
  if (s.header && S.obsFetched !== s.id) {
    S.obsFetched = s.id;
    fetch(`/maze/api/w/${encodeURIComponent(S.world.id)}/console`, { headers: { Authorization: `Bearer ${S.token}` } }).catch(() => {});
  }
  if (s.stream) {
    const xs = decode(s.stream);
    if (S.obsStart?.id !== s.id) S.obsStart = { id: s.id, at: Date.now() };
    const show = () => {
      const live = $("#console-live");
      if (!live || S.here?.id !== s.id) return clearInterval(S.obsTimer);
      const i = Math.floor((Date.now() - S.obsStart.at) / 1000) % xs.length;
      live.textContent = String(xs[i]); $("#console-n").textContent = `(${i + 1} of ${xs.length})`;
    };
    show(); S.obsTimer = setInterval(show, 1000);
  }
}

// ---------- radio: one song for the whole maze, in sync for everyone ----------
const radioEl = $("#radio-btn");
let yt = null, ytReady = null;
function radioSummary(r) {
  if (!r?.playing) return "";
  const q = r.queue ?? [];
  return `<p class="prompt">Now playing: <b>${esc(r.playing.title)}</b>${r.playing.by ? ` (picked by ${esc(r.playing.by)})` : ""}${q.length ? `<br>Next: ${q.map((x) => `${esc(x.title)} (${esc(x.by)})`).join(", ")}` : ""}</p>`;
}
function radioUpdate(r) {
  S.radio = { ...(S.radio ?? {}), ...r };
  if (!S.radio.songs) S.radio.songs = r.songs;
  radioEl.hidden = false;
  radioEl.textContent = `${S.radioOn ? "♪ On" : "♪ Radio"}`;
  radioEl.title = `Radio: ${S.radio.playing?.title ?? ""}. Select to ${S.radioOn ? "turn it off" : "listen"}. Pick songs at the jukebox in the Radio Room.`;
  clearTimeout(S.radioTimer);
  const p = S.radio.playing;
  if (p) S.radioTimer = setTimeout(() => cmd({ t: "radio" }).then(radioUpdate, () => {}), Math.max(1000, p.start + p.secs * 1000 - (Date.now() + S.offset) + 500));
  if (S.radioOn) play();
  if (S.here?.type === "jukebox") renderHere();
}
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = resolve;
    document.head.append(Object.assign(document.createElement("script"), { src: "https://www.youtube.com/iframe_api" }));
  });
  return ytReady;
}
async function play() {
  const p = S.radio?.playing;
  if (!p) return;
  await loadYT();
  const at = Math.max(0, ((Date.now() + S.offset) - p.start) / 1000);
  if (!yt) {
    yt = await new Promise((resolve) => { const pl = new YT.Player("radio-player", { height: "1", width: "1", videoId: p.song, playerVars: { autoplay: 1, start: Math.floor(at), controls: 0 }, events: { onReady: () => resolve(pl) } }); });
    yt.playVideo();
  } else if (yt.getVideoData?.().video_id !== p.song) yt.loadVideoById({ videoId: p.song, startSeconds: at });
  else if (Math.abs(yt.getCurrentTime() - at) > 4) yt.seekTo(at, true);
}
radioEl.onclick = () => {
  S.radioOn = !S.radioOn;
  if (S.radioOn) { play(); toast(`Radio on: ${S.radio?.playing?.title ?? ""}. Everyone hears the same song. Pick songs at the jukebox (♪) in the Radio Room.`, "good"); }
  else yt?.pauseVideo();
  radioUpdate({});
};

const spotCmd = (s) => (s.bonusView ? { spot: s.id } : { spot: s.id });
function wireHere(s) {
  for (const b of document.querySelectorAll("[data-helpful]")) b.onclick = async () => {
    try {
      const r = await cmd({ t: "helpful", note: Number(b.dataset.helpful) });
      S.voted.add(r.note.id);
      const list = S.notes.get(`${r.note.x},${r.note.y}`) ?? []; const n = list.find((x) => x.id === r.note.id); if (n) n.helpful = r.note.helpful;
      toast("Thank you. The writer sees that it helped.", "good"); renderHere();
    } catch (e) { toast(e.message, "bad"); }
  };
  const lb = $("#look-btn");
  if (lb) lb.onclick = async () => { try { const r = await cmd({ t: "inspect" }); S.lookAround = r.text; log(`${r.room}: ${r.text}`); renderHere(); } catch (e) { toast(e.message, "bad"); } };
  const nf = $("#note-form");
  if (nf) nf.onsubmit = async (e) => {
    e.preventDefault();
    try { await cmd({ t: "note", text: $("#note-text").value }); $("#note-text").value = ""; log("You left a note.", "good"); renderHere(); } catch (er) { toast(er.message, "bad"); }
  };
  if (!s) return;
  if (s.type === "observe") startObserve(s);
  $("#copy-prompt")?.addEventListener("click", async () => { await navigator.clipboard.writeText(s.prompt); toast("Copied the task.", "good"); });
  for (const b of el$("[data-song]")) b.onclick = async () => { try { const r = await cmd({ t: "pick", song: b.dataset.song }); radioUpdate(r.radio); const t = `You picked ${r.picked}. It starts in about ${Math.ceil(r.starts_in_s / 60)} min. Select Radio at the top to listen.`; log(t, "good"); toast(t, "good"); } catch (e) { toast(e.message, "bad"); } };
  for (const b of el$("[data-claim]")) b.onclick = async () => { try { const r = await cmd({ t: "claim", perk: b.dataset.claim }); S.inventory = r.inventory; S.here = r.spot; log(r.text, "good"); renderHere(); renderBag(); } catch (e) { toast(e.message, "bad"); } };
  for (const b of el$("[data-donate]")) b.onclick = async () => { try { const r = await cmd({ t: "donate", perk: b.dataset.donate }); S.inventory = r.inventory; S.here = r.spot; log(r.text, "good"); toast(r.text, "good"); renderHere(); renderBag(); } catch (e) { toast(e.message, "bad"); } };
  $("#gj-join")?.addEventListener("click", async () => { try { const r = await cmd({ t: "group_join", spot: s.id }); S.here = { ...s, group: r.group, verbs: ["group_leave"] }; toast(r.group.waiting >= r.group.need ? "Your group is starting…" : `You are waiting for a group (${r.group.waiting} of ${r.group.need}). Stay on this table.`, "good"); renderHere(); } catch (e) { toast(e.message, "bad"); } });
  $("#gj-leave")?.addEventListener("click", async () => { try { await cmd({ t: "group_leave" }); S.here = { ...s, verbs: ["group_join"], group: { ...s.group, queued: false } }; renderHere(); } catch (e) { toast(e.message, "bad"); } });
  const after = (r) => { if (r.spot) { S.here = s.bonusView ? { ...r.spot, bonusView: true } : r.spot; patchLedger(r.spot); } renderHere(); renderTasks(); };
  $("#take-btn")?.addEventListener("click", async () => {
    try { const r = await cmd({ t: "take", spot: s.id }); S.inventory = r.inventory; S.here = { ...s, claimed: true }; const o = S.objs.get(`${S.me.x},${S.me.y}`); if (o) o.claimed = true; log(`You took: ${r.name}.`, "good"); renderHere(); renderBag(); draw(); } catch (e) { toast(e.message, "bad"); }
  });
  $("#gamble-btn")?.addEventListener("click", async () => {
    try { const r = await cmd({ t: "gamble", spot: s.id, perk: $("#gamble-perk").value }); S.inventory = r.inventory; log(r.text, r.win ? "good" : "bad"); toast(r.text, r.win ? "good" : "bad"); renderHere(); renderBag(); } catch (e) { toast(e.message, "bad"); }
  });
  $("#roll-btn")?.addEventListener("click", async () => {
    try { const r = await cmd({ t: "roll", ...spotCmd(s) }); log(`You rolled a ${r.die}.`, "good"); if (s.rolls) S.inventory.swap = (S.inventory.swap ?? 1) - 1; after(r); renderBag(); } catch (e) { toast(e.message, "bad"); }
  });
  $("#hint-btn")?.addEventListener("click", async () => { try { const r = await cmd({ t: "hint", ...spotCmd(s) }); S.inventory.hint = (S.inventory.hint ?? 1) - 1; if (!S.inventory.hint) delete S.inventory.hint; log(`Hint: ${r.hint}`, "good"); after(r); renderBag(); } catch (e) { toast(e.message, "bad"); } });
  $("#retry-btn")?.addEventListener("click", async () => { try { const r = await cmd({ t: "use", perk: "retry", ...spotCmd(s) }); S.inventory = r.inventory; after(r); renderBag(); } catch (e) { toast(e.message, "bad"); } });
  const af = $("#answer-form");
  if (af) af.onsubmit = async (e) => {
    e.preventDefault();
    const answer = $("#answer").value;
    const extra = {};
    if (s.kind === "client" && s.client_check) extra.client_ok = (await sha256Hex(s.client_check.salt + canon(answer, s.client_check.type, s.client_check.case_sensitive))) === s.client_check.sha256;
    try {
      const r = await cmd({ t: "answer", ...spotCmd(s), answer, ...extra });
      log(r.message, r.result === "solved" ? "good" : r.result === "pending" ? undefined : "bad");
      toast(r.message, r.result === "solved" ? "good" : r.result === "pending" ? "" : "bad");
      if (r.clock) S.clock = r.clock;
      if (r.inventory) { S.inventory = r.inventory; renderBag(); }
      const o = S.objs.get(`${S.me.x},${S.me.y}`); if (o && r.spot) o.status = r.spot.status;
      after(r); draw();
    } catch (er) { toast(er.message, "bad"); }
  };
  $("#link-btn")?.addEventListener("click", async () => {
    const win = open("about:blank", "_blank");
    try { const r = await cmd({ t: "link", ...spotCmd(s) }); if (win) win.location = r.url; else location.assign(r.url); log(s.lab ? "The task opened in a new tab. When you submit there, your marks come back here by themselves." : "The task opened in a new tab. Solve it there, then paste the code here.", "good"); }
    catch (e) { win?.close(); toast(e.message, "bad"); }
  });
  const tf = $("#token-form");
  if (tf) tf.onsubmit = (e) => { e.preventDefault(); handIn(s.id, $("#token").value.trim()); };
}

async function handIn(spot, token) {
  try {
    const r = await cmd({ t: "token", spot, token });
    log(r.message, "good"); toast(r.message, "good");
    if (r.inventory) { S.inventory = r.inventory; renderBag(); }
    const o = [...S.objs.values()].find((x) => x.id === spot); if (o && r.spot) o.status = r.spot.status;
    if (r.spot) { S.here = r.spot; patchLedger(r.spot); }
    renderHere(); renderTasks(); draw();
  } catch (e) { toast(e.message, "bad"); log(e.message, "bad"); }
}

function patchLedger(v) {
  if (!v?.id || v.type !== "challenge") return;
  const row = S.ledger.find((x) => x.id === v.id);
  const next = { id: v.id, title: v.title, kind: v.kind, status: v.status, marks: v.earned, max: v.marks, attempts: v.attempts, at: row?.at ?? (S.me ? [S.me.x, S.me.y] : null), bonus: row?.bonus, level: v.lab ? v.lab_level : v.level, done: v.lab ? v.lab_done : v.levels_done,
    ...(v.mastery !== undefined ? { family: v.challenge, mastery: v.mastery, family_marks: v.family_marks, next: v.marks, remote: row?.remote ?? !v.group, lab: v.lab } : {}) };
  // Every copy of a kind of task shares its family marks.
  if (v.mastery !== undefined) for (const r of S.ledger) if (r.family === v.challenge) Object.assign(r, { family_marks: v.family_marks, next: v.marks });
  if (row) Object.assign(row, next); else S.ledger.push(next);
  S.total = Math.round(S.ledger.reduce((t, x) => t + (x.status === "solved" || x.done ? x.marks : 0), 0) * 100) / 100;
}

function renderTasks() {
  const el = $("#tab-tasks");
  if (S.ledger.some((t) => t.mastery !== undefined)) return renderTasksV4(el);
  const rows = [...S.ledger].sort((a, b) => (a.status === "solved") - (b.status === "solved"));
  el.innerHTML = `<h2>Your tasks</h2><p class="muted">You have ${S.total} marks. These are the tasks you have visited.</p>
    ${rows.length ? `<ul class="list">${rows.map((t) => `<li><span><b>${esc(t.title)}</b><br><small class="muted">${t.bonus ? "Bonus task: answer it from anywhere" : t.at ? `At square ${t.at[0]},${t.at[1]}` : ""} · ${KIND[t.kind] ?? ""}${t.done ? ` · ${t.done} ${t.done === 1 ? "level" : "levels"} solved, level ${t.level} next` : ""}</small></span><span>${t.bonus && t.status === "open" ? `<button class="btn chip" data-bonus="${esc(t.id)}">Open</button> ` : t.at && (t.status !== "solved" || t.done) ? `<button class="btn chip" data-go="${t.at}">Go</button> ` : ""}<span class="badge ${t.done ? "solved" : t.status}">${t.done ? `${t.marks} marks` : t.status === "solved" ? `${t.marks} of ${t.max} marks` : STATUS[t.status]}</span></span></li>`).join("")}</ul>` : '<p class="muted">None yet. Walk around to find tasks (?).</p>'}`;
  for (const b of el.querySelectorAll("[data-go]")) b.onclick = () => { const [x, y] = b.dataset.go.split(",").map(Number); S.travelTo = [x, y]; cmd({ t: "travel", x, y }).catch((e) => toast(e.message, "bad")); };
  for (const b of el.querySelectorAll("[data-bonus]")) b.onclick = async () => { try { const r = await cmd({ t: "task", spot: b.dataset.bonus }); S.here = { ...r.spot, bonusView: true }; tab("here"); renderHere(); } catch (e) { toast(e.message, "bad"); } };
  $("#marks").textContent = `${S.total} marks`;
}

function renderBag() {
  const el = $("#tab-bag");
  const secrets = Object.keys(S.inventory).filter((p) => p.startsWith("secret:")).sort();
  const items = Object.entries(S.inventory).filter(([p]) => !p.startsWith("secret:"));
  el.innerHTML = `<h2>Bag</h2><p class="muted">Items you got from gifts and trades.</p>
    ${items.length ? `<ul class="list">${items.map(([p, n]) => `<li><span><b>${esc(PERK_NAME(p))}</b> ×${n}<br><small class="muted">${esc(PERK_HELP(p))}</small></span><span>${/^(minutes|freeze|skip|compass|reveal|bonus|teleport)/.test(p) ? `<button class="btn chip" data-use="${esc(p)}">Use</button>` : p.startsWith("key:") ? `<button class="btn chip" data-use="${esc(p)}">Where?</button>` : ""}${S.others.size ? ` <button class="btn chip" data-give="${esc(p)}" title="Give this item to a student you can see">Give</button>` : ""}</span></li>`).join("")}</ul>` : secrets.length ? "" : '<p class="muted">Your bag is empty. Walk onto a gift ($) to get an item.</p>'}
    ${items.length ? `<p class="muted">Done with an item? Give it to a student near you, or leave it in a donation box (♥) in a cafeteria or common room.</p>` : ""}
    ${secrets.length ? `<h3>🔮 Prepare for the final ROE</h3><p class="muted">Hints about what might appear in tomorrow's ROE. They do not help with today's tasks. ${secrets.length} of 5 found.</p><ol class="secrets">${secrets.map((p) => `<li>${esc(ROE_SECRETS[Number(p.split(":")[1]) - 1] ?? "")}</li>`).join("")}</ol>` : ""}
    <form id="give-form" class="row" hidden><select id="give-to" aria-label="Give to">${[...S.others.keys()].map((h) => `<option>${esc(h)}</option>`).join("")}</select><button class="btn go">Give</button><button class="btn" type="button" id="give-cancel">Cancel</button></form>`;
  for (const b of el.querySelectorAll("[data-give]")) b.onclick = () => {
    const f = $("#give-form"); f.hidden = false; f.dataset.perk = b.dataset.give; $("#give-to").focus();
    f.onsubmit = async (e) => { e.preventDefault(); try { const r = await cmd({ t: "give", to: $("#give-to").value, perk: f.dataset.perk }); S.inventory = r.inventory; log(r.text, "good"); toast(r.text, "good"); renderBag(); } catch (er) { toast(er.message, "bad"); } };
    $("#give-cancel").onclick = () => { f.hidden = true; };
  };
  for (const b of el.querySelectorAll("[data-use]")) b.onclick = async () => {
    const perk = b.dataset.use, c = { t: "use", perk };
    if (perk === "teleport") { toast("Select a floor square on the map that you have seen. You move there at once."); S.teleporting = true; return; }
    try {
      const r = await cmd(c);
      S.inventory = r.inventory; if (r.clock) S.clock = r.clock;
      log(r.text ?? `You used: ${PERK_NAME(perk)}.`, "good"); if (r.text) toast(r.text, "good", 8000);
      if (r.door && r.at) { S.travelTo = r.at; draw(); }
      if (r.bonus) { S.here = { ...r.spot, bonusView: true }; patchLedger(r.spot); S.ledger.at(-1).bonus = true; tab("here"); renderHere(); renderTasks(); }
      renderBag(); draw();
    } catch (e) { toast(e.message, "bad"); }
  };
}
canvas.addEventListener("click", async (e) => {
  if (!S.teleporting) return;
  e.stopImmediatePropagation();
  S.teleporting = false;
  const r = canvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - r.left + cam.x) / S.zoom), y = Math.floor((e.clientY - r.top + cam.y) / S.zoom);
  try { const res = await cmd({ t: "use", perk: "teleport", x, y }); S.inventory = res.inventory; renderBag(); } catch (er) { toast(er.message, "bad"); }
}, true);

function renderTalk() {
  const el = $("#tab-talk");
  const ch = S.chat;
  const market = S.region?.market;
  const people = [...S.others.keys()];
  const typing = document.activeElement?.id === "chat-text" ? $("#chat-text").value : null;
  el.innerHTML = `<h2>Talk ${ch ? `· ${esc(S.region?.market ? S.region.name : "next to the team door")}` : ""}</h2>
    ${ch ? `<ol class="chat" id="chat-list">${ch.history.map((m) => `<li><b>${esc(m.handle)}</b> ${esc(m.text)}</li>`).join("") || '<li class="muted">No messages yet.</li>'}</ol>
      <form id="chat-form" class="row"><input id="chat-text" maxlength="${S.limits?.chat_chars ?? 280}" placeholder="Write a message" aria-label="Message"><button class="btn go">Send</button></form>` : '<p class="muted">Chat works in cafeterias, common rooms and next to heavy doors.</p>'}
    <h3>Trades</h3>
    ${[...S.offers.values()].map((o) => `<div class="prompt">${o.from === S.me?.handle ? `You offer ${esc(o.to)}` : `${esc(o.from)} offers you`} <b>${esc(Object.entries(o.give).map(([p, n]) => `${PERK_NAME(p)} ×${n}`).join(", ") || "nothing")}</b> for <b>${esc(Object.entries(o.want).map(([p, n]) => `${PERK_NAME(p)} ×${n}`).join(", ") || "nothing")}</b>
      <div class="row">${o.to === S.me?.handle ? `<button class="btn go" data-accept="${o.id}">Accept</button><button class="btn" data-decline="${o.id}">Decline</button>` : `<button class="btn" data-decline="${o.id}">Cancel</button>`}</div></div>`).join("")}
    ${market ? `<form id="offer-form"><label>Trade with <select id="offer-to">${people.map((h) => `<option>${esc(h)}</option>`).join("")}</select></label>
      <label>You give <select id="offer-give"><option value="">nothing</option>${Object.keys(S.inventory).map((p) => `<option value="${esc(p)}">${esc(PERK_NAME(p))}</option>`).join("")}</select></label>
      <label>You want <input id="offer-want" placeholder="e.g. hint, key:archive, minutes:3"></label><button class="btn exit" ${people.length ? "" : "disabled"}>Offer trade</button></form>` : '<p class="muted">You can trade items only in a cafeteria or a common room, with a person in the same room.</p>'}`;
  const list = $("#chat-list"); if (list) list.scrollTop = list.scrollHeight;
  if (typing !== null && $("#chat-text")) { $("#chat-text").value = typing; $("#chat-text").focus(); }
  const cf = $("#chat-form");
  if (cf) cf.onsubmit = async (e) => { e.preventDefault(); try { await cmd({ t: "chat", text: $("#chat-text").value }); $("#chat-text").value = ""; $("#chat-text").focus(); } catch (er) { toast(er.message, "bad"); } };
  const of = $("#offer-form");
  if (of) of.onsubmit = async (e) => {
    e.preventDefault();
    const give = $("#offer-give").value ? { [$("#offer-give").value]: 1 } : {};
    const want = Object.fromEntries($("#offer-want").value.split(",").map((s) => s.trim()).filter(Boolean).map((p) => [p, 1]));
    try { const r = await cmd({ t: "offer", to: $("#offer-to").value, give, want }); S.offers.set(r.offer.id, r.offer); log("You sent the offer. It lasts 3 minutes.", "good"); renderTalk(); } catch (er) { toast(er.message, "bad"); }
  };
  for (const b of el.querySelectorAll("[data-accept]")) b.onclick = async () => { try { const r = await cmd({ t: "accept", offer: b.dataset.accept }); S.inventory = r.inventory; S.offers.delete(b.dataset.accept); log("The trade is done. Look in your Bag.", "good"); renderTalk(); renderBag(); } catch (e) { toast(e.message, "bad"); } };
  for (const b of el.querySelectorAll("[data-decline]")) b.onclick = async () => { try { await cmd({ t: "decline", offer: b.dataset.decline }); S.offers.delete(b.dataset.decline); renderTalk(); } catch (e) { toast(e.message, "bad"); } };
  if (onPad()) { el.insertAdjacentHTML("afterbegin", pushButton()); wirePush(); }
}

function renderBoard() {
  const el = $("#tab-board");
  const b = S.board;
  if (!b) { el.innerHTML = "<p class='muted'>Loading…</p>"; return; }
  const max = Math.max(1, ...b.top.map((r) => r.marks));
  el.innerHTML = `<h2>Leaderboard</h2><p class="muted">${b.online} online · ${b.players} entered · you are #${b.rank || "–"}. Ranked by marks, then tiles explored.</p>
    <table class="table"><thead><tr><th>#</th><th>Who</th><th>Marks</th><th title="Squares seen">Seen</th></tr></thead><tbody>
    ${b.top.map((r, i) => `<tr${r.handle === S.me?.handle ? ' style="font-weight:700"' : ""}><td>${i + 1}</td><td>${esc(r.handle)}</td><td class="bar-cell"><span style="width:${(100 * r.marks) / max}%"></span>${r.marks}</td><td>${r.explored}</td></tr>`).join("")}</tbody></table>
    ${b.helpers?.length ? `<h3>Most helpful notes</h3><p class="muted">Students whose notes others marked as helpful.</p><ul class="list">${b.helpers.map((x) => `<li><span>${esc(x.handle)}</span><b>${x.helpful}</b></li>`).join("")}</ul>` : ""}
    <h3>Crowds by room</h3><p class="muted">Press <kbd>H</kbd> or Crowd to tint rooms on your map.</p>
    <ul class="list">${Object.entries(b.heat).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([id, n]) => `<li><span>${esc(S.regions.get(Number(id))?.name ?? "A room you have not seen")}</span><b>${n}</b></li>`).join("")}</ul>`;
  // Solve counts on known spots.
  for (const o of S.objs.values()) if (b.solves[o.id] !== undefined) o.solves = b.solves[o.id];
}

// ---------- clock and receipt ----------
setInterval(() => {
  if (!S.clock) return;
  const left = Math.max(0, S.clock.ends_at - (Date.now() + S.offset));
  const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
  const c = $("#clock");
  c.textContent = left ? `${m}:${String(s).padStart(2, "0")}` : "Time up";
  c.classList.toggle("low", left < 5 * 60_000);
  const tc = $("#trap-count");
  if (tc && S.trapNote) { const l = Math.ceil((S.trapNote.until - (Date.now() + S.offset)) / 1000); tc.textContent = l > 0 ? `You can move again in ${l} seconds.` : "You can move again now."; }
  // At the end, get the final result automatically. The exam can also fetch it for you (Get my result there).
  if (!left && !S.finalShown) { S.finalShown = true; toast("Your time is over. Here is your final result. The exam page can also fetch it for you.", "bad", 8000); setTimeout(receipt, 1500); }
}, 500);

async function receipt() {
  const d = $("#receipt-dialog");
  if (!d.open) d.showModal();
  $("#receipt-status").textContent = "Signing…";
  try {
    const r = await cmd({ t: "receipt" });
    $("#receipt-text").value = r.receipt;
    const c = r.claims;
    $("#receipt-status").innerHTML = `${c.final ? "<b>This is your final result.</b>" : "<b>This result is not final.</b> Your time is still running."} You have ${c.total} marks${c.practice ? " (practice: this does not count)" : ""}. In the exam, the maze question has a <b>Get my result from the maze</b> button that fills it in for you. Or copy this result and paste it there. Then select Check and Save.`;
    $("#receipt-table").innerHTML = `<tr><th>Task</th><th>Kind</th><th>Status</th><th>Marks</th><th>Tries</th></tr>${c.c.map((row) => [row, ...row]).map(([row, id, k, st, mk, a]) => `<tr><td>${esc(id)}</td><td>${{ c: "browser", s: "maze", x: "external", e: "exam" }[k]}</td><td>${st}${row[6] ? ` (${row[6]} levels)` : ""}</td><td>${mk}</td><td>${a}</td></tr>`).join("")}`;
  } catch (e) { $("#receipt-status").textContent = e.message; }
  loadReport();
}
$("#receipt-btn").onclick = receipt;
$("#receipt-refresh").onclick = receipt;
async function getReplay() { if (S.replayAt && Date.now() - S.replayAt.at < 15_000) return S.replayAt.r; const r = (await cmd({ t: "replay" })).replay; S.replayAt = { at: Date.now(), r }; return r; }
function saveFile(name, text, type) { const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
$("#replay-dl").onclick = async () => { try { const r = await getReplay(); saveFile(`maze-replay-${r.world.id}-${r.player.handle}.json`, JSON.stringify(r), "application/json"); toast(`Saved. Open it in the Maze Player: ${location.origin}/maze/player/`, "good", 8000); } catch (e) { toast(e.message, "bad"); } };
$("#report-dl").onclick = async () => {
  try {
    const r = await getReplay();
    const css = "body{font:15px/1.5 system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border-bottom:1px solid #ccc;padding:4px 6px;text-align:left}.muted{color:#666}.prompt{background:#fff6e0;padding:8px;border-radius:6px}";
    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Maze report: ${esc(r.player.handle)}</title><style>${css}</style></head><body><h1>ROE Maze report: ${esc(r.player.handle)}</h1><p class="muted">${esc(r.world.title)}. To watch this journey, open <a href="${location.origin}/maze/player/">${location.origin}/maze/player/</a> and drop this file onto it.</p>${$("#report").innerHTML}<script type="application/json" id="replay-data">${JSON.stringify(r).replace(/</g, "\\u003c")}<\/script></body></html>`;
    saveFile(`maze-report-${r.world.id}-${r.player.handle}.html`, html, "text/html");
    toast("Saved your report. It contains your replay but no email, answers or chats.", "good", 6000);
  } catch (e) { toast(e.message, "bad"); }
};
$("#receipt-copy").onclick = async () => { await navigator.clipboard.writeText($("#receipt-text").value); toast("Copied. Now paste it in the exam.", "good"); };


// ---------- v4: group jigsaw, recruit notices, celebrations, shared map events, task list, report ----------
const ROE_SECRETS = ["Could Shah Rukh Khan join you for a quick selfie video?", "How well can you compose, given instruments?", "How's your singing? Practice... just in case.", "Can you play chess? Really well?", "How fast do you speak sign language?"];
const nowS = () => Date.now() + (S.offset ?? 0);
function notice(html, ms = 12000) {
  const box = $("#notices");
  const el = document.createElement("div");
  el.className = "notice";
  el.innerHTML = `${html}<button class="btn icon close" aria-label="Dismiss">×</button>`;
  el.querySelector(".close").onclick = () => el.remove();
  box.prepend(el);
  while (box.children.length > 3) box.lastChild.remove();
  setTimeout(() => el.remove(), ms);
  return el;
}
function nearestKnown(pred) {
  let best = null, bd = Infinity;
  for (const o of S.objs.values()) if (pred(o)) { const d = Math.abs(o.x - S.me.x) + Math.abs(o.y - S.me.y); if (d < bd) { bd = d; best = o; } }
  return best;
}
function goTo(o) { if (!o) return toast("You have not found one yet. Explore to find it (look for ? signs).", "bad"); S.travelTo = [o.x, o.y]; cmd({ t: "travel", x: o.x, y: o.y }).then((r) => log(`Walking ${r.steps} steps to ${o.title ?? "it"}.`), (e) => toast(e.message, "bad")); }
function recruitNotice(m) {
  if (S.group) return;
  const el = notice(`<b>${esc(m.game)}:</b> ${m.ready} of ${m.need} ready. ${m.minutes} minutes. Up to ${m.marks} marks. <button class="btn chip" data-where>Show me where</button>`, 15000);
  el.querySelector("[data-where]").onclick = () => { goTo(nearestKnown((o) => o.title === "Group jigsaw")); el.remove(); };
}
function mapEvent(m) {
  (S.mapEvents ??= { rev: 0, events: [] }).rev = m.rev;
  S.mapEvents.events.push({ at: Date.now(), text: m.text, kind: m.kind });
  log(`📢 ${m.text}`, "good");
  const el = notice(`📢 ${esc(m.text)}${m.known && m.at ? ' <button class="btn chip" data-where>Show me where</button>' : ""}`, 12000);
  el.querySelector("[data-where]")?.addEventListener("click", () => { goTo({ x: m.at[0], y: m.at[1], title: "it" }); el.remove(); });
}
function celebrate(m) {
  const el = notice(`<span class="ach-icon">${m.icon ?? "🏅"}</span> <b>${esc(m.title)}</b><br><small>${esc(m.text)}</small>`, 7000);
  el.classList.add("ach");
  log(`${m.icon ?? "🏅"} ${m.title}: ${m.text}`, "good");
}

// Group jigsaw overlay. The server owns the board; we send moves and redraw from its state.
function groupClose() { const was = !!S.group; S.group = null; const o = $("#group"); if (o) o.hidden = true; clearInterval(S.groupTimer); if (was) { if (S.here?.group) S.here = { ...S.here, verbs: ["group_join"], group: { ...S.here.group, queued: false } }; renderHere(); } }
function groupUpdate(m) {
  const first = !S.group || S.group.room !== m.room;
  const imgs = first ? new Map() : S.group.imgs;
  for (const p of m.pieces) if (p.src) imgs.set(p.id, p.src);
  S.group = { ...(first ? {} : S.group), ...m, imgs, chat: m.chat ?? S.group?.chat ?? [], sel: first ? null : S.group.sel };
  if (m.state === "done") return;
  $("#group").hidden = false;
  if (first) { $("#notices").innerHTML = ""; log("Your group jigsaw is starting. Your pieces have a green outline.", "good"); renderHere(); clearInterval(S.groupTimer); S.groupTimer = setInterval(groupClock, 250); }
  renderGroup();
}
function groupClock() {
  const g = S.group, el = $("#gj-clock");
  if (!g || !el) return;
  const t = nowS();
  el.textContent = g.state === "loading" ? "Setting up…" : t < g.starts_at ? `Starts in ${Math.ceil((g.starts_at - t) / 1000)} s` : `${Math.max(0, Math.ceil((g.ends_at - t) / 1000))} s left`;
}
function renderGroup() {
  const g = S.group, el = $("#group");
  if (!g) return;
  const W = Math.min(innerWidth - 380, 760), scale = g.cols ? Math.min(1, (W - 20) / (g.cols * g.cell)) : 1, c = g.cell * scale, m = g.margin * scale, b = g.box * scale;
  const img = (p, x, y) => `<img src="${g.imgs.get(p.id)}" alt="" data-piece="${p.id}" class="gj-piece${p.mine ? " mine" : ""}${g.sel === p.id ? " sel" : ""}" style="width:${b}px;height:${b}px;left:${x}px;top:${y}px;transform:rotate(${p.turn * 90}deg)" title="${p.mine ? "Your piece" : `${esc(p.owner)}'s piece`}">`;
  const onBoard = g.pieces.filter((p) => p.at >= 0), tray = g.pieces.filter((p) => p.at < 0);
  el.innerHTML = `<div class="gj-head"><b>Group jigsaw</b> · level ${g.level} · <span id="gj-clock"></span> · ${g.members.map((x) => `${esc(x.handle)}${x.me ? " (you)" : ""}${x.left ? " (left)" : ""}`).join(", ")}
      <button class="btn chip" id="gj-quit" title="Leave the group. You earn nothing for this round.">Leave the group</button></div>
    <p class="muted">Select one of your pieces (green outline), then select a square on the board. ${g.rotate ? "Press R or Turn to turn the selected piece. " : ""}Use the chat to ask others to move their pieces. Marks: 75% for the whole puzzle, 25% for your own pieces.</p>
    <div class="gj-main">
      <div><div class="gj-board" id="gj-board" style="width:${g.cols * c}px;height:${g.rows * c}px;--c:${c}px">${onBoard.map((p) => img(p, (p.at % g.cols) * c - m, Math.floor(p.at / g.cols) * c - m)).join("")}</div>
        <div class="row">${g.rotate ? '<button class="btn" id="gj-turn">Turn ↻ (R)</button>' : ""}<button class="btn" id="gj-tray">Back to the tray</button>${g.preview ? '<button class="btn chip" id="gj-prev">Sketch</button>' : ""}</div>
        <div class="gj-tray" id="gj-traybox">${tray.map((p) => `<span class="gj-slot" style="width:${c}px;height:${c}px;margin:${m}px">${img(p, -m, -m)}</span>`).join("") || '<span class="muted">All pieces are on the board.</span>'}</div></div>
      <div class="gj-side"><h3>Group chat</h3><ol class="chat" id="gj-chat">${g.chat.map((x) => `<li><b>${esc(x.handle)}</b> ${esc(x.text)}</li>`).join("")}</ol>
        <form id="gj-chat-form" class="row"><input id="gj-text" maxlength="280" placeholder="Message your group" aria-label="Group message"><button class="btn go">Send</button></form>
        ${g.preview ? `<img id="gj-sketch" src="${g.preview}" alt="A rough sketch of the picture" hidden style="max-width:100%">` : ""}</div></div>`;
  groupClock();
  const list = $("#gj-chat"); if (list) list.scrollTop = list.scrollHeight;
  const move = (body) => cmd({ t: "gj_move", ...body }).catch((e) => toast(e.message, "bad"));
  for (const i of el.querySelectorAll("#gj-traybox [data-piece]")) i.onclick = () => { const p = g.pieces.find((x) => x.id === i.dataset.piece); if (!p?.mine) return toast(`That piece belongs to ${p?.owner}. Ask them in the chat.`); g.sel = p.id; renderGroup(); };
  $("#gj-board").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), slot = Math.floor((e.clientY - r.top) / c) * g.cols + Math.floor((e.clientX - r.left) / c);
    const here = g.pieces.find((x) => x.at === slot);
    if (!g.sel) { if (here?.mine) { g.sel = here.id; renderGroup(); } else if (here) toast(`That piece belongs to ${here.owner}. Ask them in the chat.`); return; }
    if (here?.id === g.sel) { g.sel = null; renderGroup(); return; }
    const id = g.sel; g.sel = null; move({ piece: id, slot });
  };
  $("#gj-tray").onclick = () => { if (g.sel) { const id = g.sel; g.sel = null; move({ piece: id, slot: -1 }); } };
  const turn = () => { const p = g.pieces.find((x) => x.id === g.sel); if (p) move({ piece: p.id, turn: (p.turn + 1) % 4 }); };
  $("#gj-turn")?.addEventListener("click", turn);
  el.onkeydown = (e) => { if (e.key.toLowerCase() === "r" && e.target.id !== "gj-text") turn(); };
  $("#gj-prev")?.addEventListener("click", () => { const sk = $("#gj-sketch"); sk.hidden = !sk.hidden; });
  $("#gj-quit").onclick = async () => { if (!confirmLeave()) return; try { await cmd({ t: "group_leave" }); groupClose(); toast("You left the group.", "bad"); } catch (er) { toast(er.message, "bad"); } };
  $("#gj-chat-form").onsubmit = async (e) => { e.preventDefault(); const t = $("#gj-text").value; if (!t.trim()) return; try { await cmd({ t: "gj_chat", text: t }); $("#gj-text").value = ""; } catch (er) { toast(er.message, "bad"); } };
}
function confirmLeave() { const b = $("#gj-quit"); if (b.dataset.sure) return true; b.dataset.sure = "1"; b.textContent = "Select again to leave"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Leave the group"; } }, 3000); return false; }
function groupChat(m) { if (!S.group) return; S.group.chat.push(m); const list = $("#gj-chat"); if (list) { list.insertAdjacentHTML("beforeend", `<li><b>${esc(m.handle)}</b> ${esc(m.text)}</li>`); list.scrollTop = list.scrollHeight; } }
function groupNote(text) { toast(text); }
function groupEnd(m) {
  groupClose();
  log(m.text, m.void ? "bad" : "good"); toast(m.text, m.void ? "bad" : "good", 9000);
  if (!m.void) celebrate({ title: m.complete ? "Puzzle complete" : "Group game over", text: m.text, icon: "🧩" });
}

// Discovered tasks: one row per kind of task, with what the next submission can earn; reopen from anywhere.
function renderTasksV4(el) {
  const fam = new Map();
  for (const t of S.ledger) {
    const k = t.family ?? t.id, f = fam.get(k) ?? { ...t, spots: [] };
    f.spots.push(t);
    if (t.family_marks !== undefined) Object.assign(f, { family_marks: t.family_marks, mastery: t.mastery, next: t.next });
    if ((t.level ?? 0) > (f.level ?? 0)) f.level = t.level;
    fam.set(k, f);
  }
  const rows = [...fam.values()].sort((a, b) => (b.next ?? 0) - (a.next ?? 0));
  el.innerHTML = `<h2>Your tasks</h2><p class="muted">You have ${S.total} marks. Each kind of task pays normal marks until its mastery; after that, every extra mark needs about twice as much work. Open a task you have visited from here.</p>
    ${rows.length ? `<ul class="list">${rows.map((f) => { const sp = f.spots.find((x) => x.remote) ?? f.spots[0]; const st = f.family_marks >= f.mastery ? "mastered" : f.done || f.family_marks ? "in progress" : STATUS[f.status] ?? f.status;
      return `<li><span><b>${esc(f.title)}</b><br><small class="muted">${f.level ? `Level ${f.level} · ` : ""}${f.family_marks ?? f.marks} of ${f.mastery ?? f.max} mastery marks · ${st}${f.next !== undefined ? ` · next: up to ${f.next}` : ""}</small></span>
        <span>${sp.remote ? `<button class="btn chip" data-open="${esc(sp.id)}">Open</button> ` : ""}${sp.at ? `<button class="btn chip" data-go="${sp.at}">Go</button>` : ""}</span></li>`; }).join("")}</ul>` : '<p class="muted">None yet. Walk around to find tasks (?).</p>'}
    ${S.mapEvents?.events?.length ? `<h3>Maze news</h3><ul class="list">${S.mapEvents.events.slice(-6).reverse().map((e) => `<li><span>${esc(e.text)}</span></li>`).join("")}</ul>` : ""}`;
  for (const b of el.querySelectorAll("[data-go]")) b.onclick = () => { const [x, y] = b.dataset.go.split(",").map(Number); S.travelTo = [x, y]; cmd({ t: "travel", x, y }).catch((e) => toast(e.message, "bad")); };
  for (const b of el.querySelectorAll("[data-open]")) b.onclick = async () => { try { const r = await cmd({ t: "task", spot: b.dataset.open }); S.here = { ...r.spot, bonusView: true }; tab("here"); renderHere(); } catch (e) { toast(e.message, "bad"); } };
  $("#marks").textContent = `${S.total} marks`;
}

// The report: what you did, how it compares, what to try next.
async function loadReport() {
  const box = $("#report");
  if (!box) return;
  try {
    const { report: r } = await cmd({ t: "report" });
    const o = r.overview;
    const bench = (b) => b.few ? `<td colspan="4" class="muted">Too few students (${b.n}) to compare</td>` : `<td>${b.p10}</td><td>${b.p50}</td><td>${b.p90}</td><td>${b.max}</td>`;
    box.innerHTML = `<h3>Your report${r.provisional ? " <small class='muted'>(provisional: others are still playing)</small>" : ""}</h3>
      <p>${o.total} marks · rank ${o.rank || "–"} · marks in ${o.families_scored} kinds of task (tried ${o.families_tried}) · ${o.rooms} rooms · ${o.explored_share}% of the map seen · about ${o.walking_minutes} min walking · ${o.gifts} gifts · ${o.minutes_used} min played${o.bonus_minutes ? ` (+${o.bonus_minutes} min extra)` : ""}</p>
      ${o.achievements.length ? `<p>🏅 ${o.achievements.length} achievements</p>` : ""}
      <table class="table"><thead><tr><th>Compared with ${r.cohort} students</th><th>You</th><th>P10</th><th>P50</th><th>P90</th><th>Max</th></tr></thead><tbody>${r.benchmarks.map((b) => `<tr><td>${esc(b.label)}</td><td><b>${b.mine}</b></td>${bench(b)}</tr>`).join("")}</tbody></table>
      <h4>By kind of task</h4><table class="table"><thead><tr><th>Task</th><th>Your marks</th><th>Mastery</th><th>Levels</th><th>Work past mastery</th><th>Students who tried: P50 / P90 / Max</th></tr></thead><tbody>${r.families.map((f) => `<tr><td>${esc(f.title)}</td><td><b>${f.marks}</b></td><td>${f.mastery}</td><td>${f.levels}</td><td>${f.foregone ? `${f.foregone} marks of work not paid` : ""}</td><td>${f.cohort.p50 !== undefined ? `${f.cohort.p50} / ${f.cohort.p90} / ${f.cohort.max} (${f.cohort.attempted} tried)` : `${f.cohort.attempted} tried`}</td></tr>`).join("")}</tbody></table>
      ${r.good.length ? `<h4>What you did well</h4><ul>${r.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
      ${r.improve.length ? `<h4>What you could improve (most useful first)</h4><ol>${r.improve.map((x) => `<li><b>${esc(x.title)}.</b> ${esc(x.happened)} ${esc(x.why)} <i>Try: ${esc(x.try)}</i></li>`).join("")}</ol>` : ""}
      <h4>Try this next time</h4><p class="prompt">${esc(r.next)}</p>
      ${o.secrets.length ? `<h4>🔮 Prepare for the final ROE</h4><ul>${o.secrets.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <p class="muted">Reflect: what decision worked well for you today? What would you try differently next time?</p>`;
  } catch (e) { box.innerHTML = `<p class="muted">${esc(e.message)}</p>`; }
}

new ResizeObserver(resize).observe(canvas);
// The same public command API agents use; exposed for browser checks and power users.
window.maze = { S, cmd, tileToClient: (x, y) => { const r = canvas.getBoundingClientRect(); return { x: r.left + x * S.zoom - cam.x + S.zoom / 2, y: r.top + y * S.zoom - cam.y + S.zoom / 2 }; } };
start();
