// ROE maze task harvester, driven by the orchestrator (Claude) through javascript_tool. Needs the co-pilot panel loaded
// (uses window.__ROE_MAZE_COPILOT__.navigateToGoal / findBestTarget) and the page hook window.maze = {S, cmd}.
//   harvestStart(ms)  explore + step onto EVERY task / the observatory console, snapshot details (background)
//   harvestDrain()    new task snapshots since the last drain (JSON-safe; links are kept in the page, never returned)
//   harvestStatus()   progress
//   harvestSubmit(id, answer)  walk to the task and submit (client tasks: verified against the SHA-256 check first)
// Never enters the debrief room until the observatory console has been captured; never touches step-up / team doors.
(() => {
  const H = (window.__H ??= { db: {}, queue: [], links: {}, obs: null, running: false, stop: false, log: [] });
  const C = () => window.__ROE_MAZE_COPILOT__, M = () => window.maze, S = () => window.maze.S;
  const sleep = (t) => new Promise((r) => setTimeout(r, t));
  const regionAt = (x, y) => [...S().regions.values()].find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  const inDebrief = (x, y) => /debrief/i.test(regionAt(x, y)?.name || "");
  const key = (sp) => `${sp.id}:L${sp.level ?? 0}`;
  const decode = (b) => { try { return JSON.parse(decodeURIComponent(escape(atob(b)))); } catch { return null; } };

  // Always-visible box: a new-tab task shows up here the moment its link is collected (click Open = real click, so the
  // browser allows the new tab). Links carry the personal ticket: they live only in this box, never in chat/logs.
  function renderLinks() {
    let box = document.getElementById("__hlinks");
    if (!box) {
      box = document.createElement("div"); box.id = "__hlinks";
      Object.assign(box.style, { position: "fixed", top: "60px", left: "12px", zIndex: 100000, background: "#1e293b", color: "#fff", padding: "8px", borderRadius: "8px", font: "12px monospace", display: "flex", flexDirection: "column", gap: "5px", maxHeight: "45vh", overflowY: "auto" });
      document.body.append(box);
    }
    const ids = Object.keys(H.links);
    box.innerHTML = `<b>New-tab tasks (${ids.length})</b>`;
    for (const id of ids) {
      const r = Object.values(H.db).find((x) => x.id === id);
      const a = document.createElement("a");
      a.href = H.links[id]; a.target = "_blank"; a.rel = "noopener"; a.id = `__hl_${id}`;
      a.textContent = `${H.opened?.has(id) ? "✓ " : ""}Open: ${r?.title || id} (${r?.marks ?? "?"}m${r?.lab ? ", lab" : ", code"})`;
      a.onclick = () => { (H.opened ??= new Set()).add(id); setTimeout(renderLinks, 50); };
      Object.assign(a.style, { background: H.opened?.has(id) ? "#475569" : "#ea580c", color: "#fff", padding: "4px 8px", borderRadius: "4px", textDecoration: "none", flex: "1" });
      // Go: walk to the task (hand in a code, see the next level, re-open). Pauses the auto-submitter while walking.
      const go = document.createElement("button");
      go.textContent = "Go"; go.title = "Walk to this task";
      Object.assign(go.style, { background: "#0284c7", color: "#fff", border: "none", borderRadius: "4px", padding: "4px 10px", cursor: "pointer", fontWeight: "700" });
      go.onclick = async () => {
        if (!r?.at) return;
        go.textContent = "…"; H.inspecting = true;
        try { const ok = await C().navigateToGoal(r.at[0], r.at[1], r.title); go.textContent = ok ? "✓" : "✗"; }
        finally { H.inspecting = false; setTimeout(() => { go.textContent = "Go"; }, 2500); }
      };
      const row = document.createElement("div");
      Object.assign(row.style, { display: "flex", gap: "5px", alignItems: "stretch" });
      row.append(a, go); box.append(row);
    }
  }
  window.harvestRenderLinks = renderLinks;

  // The header "N marks" only updates through the page's own answer form; our direct cmd answers bypass it, so it showed
  // 0 while the server had 66. Refresh it from the signed receipt (server truth) every 30 s.
  clearInterval(H._marks);
  const updMarks = async () => { try { const r = await M().cmd({ t: "receipt" }); if (r?.claims?.total !== undefined) { S().total = r.claims.total; const el = document.querySelector("#marks"); if (el) el.textContent = `${r.claims.total} marks`; } } catch (_) {} };
  updMarks(); H._marks = setInterval(updMarks, 30000);

  // Forensics desk asks about what you saw ("room entered just before X", "the whiteboard in Lab 3 said ...", counts of
  // rooms). The page log (#log) has those lines but only keeps the last ~80, so keep every new line with its number.
  // #log numbers lines with a CSS counter (not in the text) and trims to ~80 lines: seed once, then observe additions.
  if (!H.events) {
    H.events = [...document.querySelectorAll("#log li")].map((li, i) => ({ n: i + 1, at: null, text: li.textContent.trim() }));
    H._logObs = new MutationObserver((ms) => { for (const m of ms) for (const nd of m.addedNodes) if (nd.nodeName === "LI")
      H.events.push({ n: H.events.length + 1, at: new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }), text: nd.textContent.trim() }); });
    const logEl = document.querySelector("#log"); if (logEl) H._logObs.observe(logEl, { childList: true, subtree: true });
  }
  // Lines a forensics agent needs: room entries in order, signs/screens/whiteboards, announcements.
  window.harvestForensics = () => H.events.filter((e) => /You enter|says|screen|whiteboard|sign|Announcement|lost and found|code/i.test(e.text)).map((e) => `${e.at} ${e.text}`);

  async function snap(o) {
    const sp = S().here;
    if (!sp || (sp.id !== o.id && sp.title !== o.title)) return false;
    if (sp.type === "observe") { // everything for the debrief room arrives in this one message
      const obs = { display: sp.display ?? null, crew: sp.skin ? decode(sp.skin) : null, calibration: sp.trace ? decode(sp.trace) : null, stream: sp.stream ? decode(sp.stream) : null, headers: {} };
      if (Array.isArray(obs.stream)) obs.peak = Math.max(...obs.stream.map(Number));
      try {
        const r = await fetch(`/maze/api/w/${encodeURIComponent(S().world.id)}/console`, { headers: { Authorization: `Bearer ${S().token}` } });
        r.headers.forEach((v, k) => { if (!/^(content-|date|cf-|server|alt-svc|nel|report-to|vary|access-control|cache-control|priority)/i.test(k)) obs.headers[k] = v; });
        obs.headerStatus = r.status;
      } catch (e) { obs.headerError = String(e); }
      H.obs = obs; H.db["observatory"] = { id: "observatory", type: "observe", obs }; H.queue.push(H.db["observatory"]);
      return true;
    }
    const k = key(sp);
    if (H.db[k]) return true;
    const rec = { ...sp, at: [o.x, o.y], seen: Date.now() };
    if (sp.verbs?.includes("link")) {
      try { const r = await M().cmd({ t: "link", spot: sp.id }); H.links[sp.id] = new URL(r.url, location.origin).href; rec.link = "collected"; H.db[key(sp)] = rec; renderLinks(); }
      catch (e) { rec.link = `error: ${e.message || e.code}`; }
    }
    H.db[k] = rec; H.queue.push(rec);
    return true;
  }

  function nextTarget() {
    const s = S(), done = new Set(Object.values(H.db).map((r) => r.id));
    const obsDone = !!H.obs;
    const c = [...s.objs.values()].filter((o) => (o.type === "challenge" || o.type === "observe") && !done.has(o.id) && !(o.type === "observe" && obsDone)
      && (!inDebrief(o.x, o.y) || obsDone) && !(H.skip ?? new Set()).has(o.id));
    c.sort((a, b) => (a.type === "observe" ? -1 : 0) - (b.type === "observe" ? -1 : 0) || (Math.abs(a.x - s.me.x) + Math.abs(a.y - s.me.y)) - (Math.abs(b.x - s.me.x) + Math.abs(b.y - s.me.y)));
    return c[0] || null;
  }

  window.harvestStart = async function (budgetMs = 600000) {
    if (H.running) return "already running";
    H.running = true; H.stop = false; H.skip ??= new Set(); const t0 = Date.now();
    try {
      while (!H.stop && Date.now() - t0 < budgetMs) {
        const o = nextTarget();
        if (o) {
          const ok = await C().navigateToGoal(o.x, o.y, o.title || o.label);
          await sleep(600);
          if (!ok || !(await snap(o))) { H.skip.add(o.id); H.log.push(`skip ${o.title || o.label}`); }
          continue;
        }
        const f = C().findBestTarget("frontier");
        if (!f || inDebrief(f.x, f.y)) { H.log.push("explored everything reachable"); H.explored = true; break; }
        const ok = await C().navigateToGoal(f.x, f.y, "frontier");
        if (!ok) {
          H.log.push(`frontier fail ${f.x},${f.y}`); await sleep(500);
          const k = `${f.x},${f.y}`; (H.fails ??= {})[k] = (H.fails[k] || 0) + 1;
          if (H.fails[k] >= 3) { H.log.push(`stuck on frontier ${k}: stopping (rest is behind locks/traps)`); H.explored = true; break; }
        }
      }
    } catch (e) { H.log.push(`error ${e.message || e}`); }
    finally { H.running = false; }
  };
  window.harvestStop = () => { H.stop = true; C().stopNavigation?.(); };
  window.harvestDrain = () => {
    const out = H.queue.splice(0).map((r) => { const { client_check, ...rest } = r; return { ...rest, client_check: client_check ? { ...client_check } : undefined }; });
    return out;
  };
  window.harvestStatus = () => {
    const s = S(), u = s.map.filter((c) => c === 0).length;
    return { running: H.running, me: `${s.me.x},${s.me.y}`, seenPct: Math.round(100 * (1 - u / s.map.length)), tasks: Object.keys(H.db).length, links: Object.keys(H.links).length, obs: !!H.obs, queued: H.queue.length, last: H.log.slice(-3) };
  };
  // canon + sha256 exactly like maze.js, so client tasks are verified before spending a try
  const canon = (v, type, cs) => { if (type === "number") { const n = Number(String(v).replace(/[,\s₹$]/g, "")); return Number.isFinite(n) && String(v).trim() !== "" ? String(Math.round(n * 1e9) / 1e9) : ""; }
    if (type === "list") return String(v).split(/[,\n]/).map((s) => s.trim()).filter(Boolean).map((s) => (cs ? s : s.toLowerCase())).join(",");
    const s = String(v).trim().replace(/\s+/g, " "); return cs ? s : s.toLowerCase(); };
  const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, "0")).join("");
  // ALWAYS the newest level's record: verifying against the L1 hash rejected a correct L2 answer in testing
  const latest = (id) => Object.values(H.db).filter((x) => x.id === id).sort((a, b) => (b.level ?? 0) - (a.level ?? 0))[0];
  window.harvestLatest = latest;
  window.harvestVerify = async (id, answer) => {
    const r = latest(id); const cc = r?.client_check;
    if (!cc) return null; return (await sha(cc.salt + canon(answer, cc.type, cc.case_sensitive))) === cc.sha256;
  };
  // Orchestrator drops verified answers here; the page submits them by itself once exploring is done (one character, so
  // walking + submitting stays in this single loop). answer is keyed to the level it was computed for.
  window.harvestAnswer = (id, level, answer) => { (H.ans ??= {})[`${id}:L${level}`] = { id, level, answer, state: "queued" }; return Object.keys(H.ans).length; };
  window.harvestAutoSubmit = async function () {
    if (H.autoRunning) return "already running"; H.autoRunning = true;
    try {
      while (!H.stopAuto) {
        if (H.running) { await sleep(1000); continue; }                 // explore first, as the user wants
        const q = Object.values(H.ans ?? {}).filter((a) => a.state === "queued" && latest(a.id)?.level === a.level);
        if (!q.length) { await sleep(1500); continue; }
        const s = S(); q.sort((a, b) => { const ra = latest(a.id).at, rb = latest(b.id).at; return (Math.abs(ra[0] - s.me.x) + Math.abs(ra[1] - s.me.y)) - (Math.abs(rb[0] - s.me.x) + Math.abs(rb[1] - s.me.y)); });
        const a = q[0]; a.state = "submitting";
        const res = await window.harvestSubmit(a.id, a.answer);
        a.state = res.result === "solved" ? "solved" : res.error ? `error: ${res.error}` : (res.result || "sent"); a.res = res;
        if (res.cooldown_until) (H.revisit ??= {})[a.id] = res.cooldown_until;  // next level: orchestrator re-snapshots after this time
      }
    } finally { H.autoRunning = false; }
  };
  window.harvestRevisitDue = () => Object.entries(H.revisit ?? {}).filter(([, t]) => t <= Date.now() + (S().offset ?? 0)).map(([id]) => id);
  window.harvestSubmit = async function (id, answer) {
    const r = latest(id);
    if (!r) return { error: "unknown task" };
    const v = await window.harvestVerify(id, answer);
    if (v === false) return { error: "answer fails the SHA-256 check, not submitted" };
    if (!(await C().navigateToGoal(r.at[0], r.at[1], r.title))) return { error: "could not reach task" };
    await sleep(500);
    const sp = S().here;
    const extra = sp?.kind === "client" && sp.client_check ? { client_ok: v === true } : {};
    try { const res = await M().cmd({ t: "answer", spot: id, answer, ...extra }); return { result: res.result, message: res.message, status: res.spot?.status, cooldown_until: res.spot?.cooldown_until ?? null, level: res.spot?.level ?? null }; }
    catch (e) { return { error: e.message || e.code }; }
  };
})();
