// ==UserScript==
// @name         TDS ROE Maze Co-Pilot (v6.6)
// @namespace    https://tds-network-games.sanand.workers.dev/
// @version      6.6.0
// @description  In-browser HUD + autonomous agent for the TDS ROE Maze: explores the whole map first, then solves tasks by itself (submits only when confident). Trap-proof navigation, local solver + SHA-256 verifier, AI solver (your own AI Pipe token) with sandboxed JS, intel recorder, team map sharing.
// @match        https://tds-network-games.sanand.workers.dev/maze/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Runs inside YOUR logged-in maze tab and talks to the page's own `window.maze` client, so there is no
// launch link to copy and no second login. It never touches the Google "Confirm it's you" step-up.
//
// Changes vs v6.4 (see userscript/README.md):
//  - AI-generated JS now runs in a sandboxed Web Worker (no DOM, no storage, network stubs, 8 s timeout)
//    instead of in the page, where it could read your maze session token or freeze the tab.
//  - Only runs on /maze/* (no endless polling on the exam page).
//  - Removed dead code (disabled ReAct agent, unused helpers). Fixed the OpenRouter preset not persisting.

(function () {
  'use strict';

  const GLOBAL_KEY = '__ROE_MAZE_COPILOT__';
  if (window[GLOBAL_KEY] && typeof window[GLOBAL_KEY].destroy === 'function') {
    window[GLOBAL_KEY].destroy();
  }

  // Known tile codes from maze.js (plus runtime self-learning for any future codes >= 7)
  const CODE = { UNKNOWN: 0, FLOOR: 1, WALL: 2, DOOR: 3, KEY: 4, COOP: 5, PAD: 6 };
  const DIRS = [
    { dx: 0, dy: -1, arrow: '↑', key: 'W' },
    { dx: 0, dy: 1, arrow: '↓', key: 'S' },
    { dx: -1, dy: 0, arrow: '←', key: 'A' },
    { dx: 1, dy: 0, arrow: '→', key: 'D' },
  ];

  const STANDARD_OBJ_TYPES = new Set(['challenge', 'perk', 'donation', 'dice', 'trap']);
  const STANDARD_WS_TYPES = new Set([
    'batch', 'time', 'ok', 'err', 'init', 'tiles', 'me', 'others', 'pos',
    'here', 'region', 'ledger', 'text', 'chat', 'note', 'offer', 'offer_gone',
    'trade', 'coop', 'radio', 'board', 'bump',
  ]);
  const STANDARD_SPOT_KEYS = new Set([
    'id', 'x', 'y', 'type', 'title', 'label', 'text', 'prompt', 'marks', 'earned',
    'kind', 'status', 'answer_type', 'solves', 'tries_left', 'attempts', 'policy',
    'hints', 'verbs', 'saved_answer', 'claimed', 'offer', 'offer_name', 'cooldown_until',
    'level', 'levels_done', 'levels_max', 'cap', 'cap_left', 'after', 'lab', 'lab_level',
    'lab_done', 'reward', 'reward_name', 'forensics', 'questions', 'laptop', 'rolls',
    'client_check', 'bonusView', 'box', 'taken', 'take_max', 'radio', 'display', 'header',
  ]);

  const TRAP_NOTE_RE = /\b(trap|traps|meeting\s*trap|team\s*meeting|revolving\s*door|revolving\s*trap)\b|⚠\s*(trap|meeting)/i;
  const TRAP_SAFE_RE = /\b(no\s+trap|not\s+a?\s*trap|safe\s+here|clear\s+here)\b/i;

  const AI_PRESETS = {
    'aipipe-auto': {
      label: 'AI Pipe · Auto Failover (Recommended)',
      endpoint: 'https://aipipe.org/openai/v1/chat/completions',
      model: 'gpt-4.1',
    },
    'aipipe-openai': {
      label: 'AI Pipe · OpenAI',
      endpoint: 'https://aipipe.org/openai/v1/chat/completions',
      model: 'gpt-4.1',
    },
    'aipipe-gemini': {
      label: 'AI Pipe · Gemini',
      endpoint: 'https://aipipe.org/geminiv1beta/models/gemini-2.5-flash:generateContent',
      model: 'gemini-2.5-flash',
    },
    'aipipe-openrouter': {
      label: 'AI Pipe · OpenRouter',
      endpoint: 'https://aipipe.org/openrouter/v1/chat/completions',
      model: 'openai/gpt-4.1-mini',
    },
    'openrouter': {
      label: 'OpenRouter (Direct)',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      model: 'openai/gpt-4o-mini',
    },
    'openai': {
      label: 'OpenAI (Direct)',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini',
    },
    'custom': {
      label: 'Custom OpenAI-Compatible',
      endpoint: '',
      model: 'gpt-4o-mini',
    },
  };

  const AI_STORAGE_KEY = 'roe-copilot-ai-v4';
  function loadAIConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(AI_STORAGE_KEY) || '{}');
      // Auto-migrate old default aipipe-openrouter to aipipe-auto so OpenRouter credit errors are avoided automatically
      let preset = saved.preset && AI_PRESETS[saved.preset] ? saved.preset : 'aipipe-auto';
      if (preset === 'aipipe-openrouter' && !saved.userPickedOpenRouter) preset = 'aipipe-auto';
      const usePresetModel = preset === 'aipipe-auto' && saved.preset === 'aipipe-openrouter';
      return {
        preset,
        endpoint: usePresetModel ? AI_PRESETS[preset].endpoint : (saved.endpoint || AI_PRESETS[preset].endpoint),
        apiKey: saved.apiKey || '',
        model: (usePresetModel || saved.model === 'gpt-4.1-nano' || saved.model === 'gpt-4o-mini') ? AI_PRESETS[preset].model : (saved.model || AI_PRESETS[preset].model),
        autoSolveOnStep: saved.autoSolveOnStep ?? false,
        autoSubmitVerified: saved.autoSubmitVerified ?? false,
        userPickedOpenRouter: Boolean(saved.userPickedOpenRouter),
      };
    } catch {
      return {
        preset: 'aipipe-auto',
        endpoint: AI_PRESETS['aipipe-auto'].endpoint,
        apiKey: '',
        model: AI_PRESETS['aipipe-auto'].model,
        autoSolveOnStep: false,
        autoSubmitVerified: false,
        userPickedOpenRouter: false,
      };
    }
  }
  function saveAIConfig(cfg) {
    try { localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(cfg)); } catch (_) {}
  }

  const CP = {
    activePath: [],
    activeTarget: null,
    exploring: false,
    exploreRunId: 0,
    navigating: false,
    navRunId: 0,
    pauseOnSpot: false,          // Default OFF so "Explore All" explores the whole map non-stop
    autoNoteTraps: true,
    showOverlay: true,
    seenAlertSpots: new Set(),
    notedTraps: new Set(),
    confirmedTraps: new Set(),   // Permanently remembers every trap tile encountered
    completedTaskIds: new Set(), // Permanently tracks solved/pending/failed tasks
    learnedWalkableCodes: new Set([CODE.FLOOR, CODE.DOOR, CODE.PAD]),
    sharedMap: null,
    checkpointsAlerted: new Set(),
    ai: loadAIConfig(),
    solvingSpotKey: null,
    lastSolve: null,             // { spotId, title, answer, source, verified, error, ts }
    solveCache: new Map(),       // Caches solved answers per spotKey to prevent duplicate token spend
    autoSolvedKeys: new Set(),   // prevents duplicate auto-solve loops on same spot+level
    intel: {
      rooms: new Map(),
      spots: new Map(),
      unknownWs: [],
      events: [],
    },
    attachedWs: null,
    wsListener: null,
    hudTab: 'agent',             // 'agent' | 'nav' | 'tasks' | 'solve' | 'intel' | 'tools'
    minimized: false,
    rafId: null,
    timerId: null,
    overlayCanvas: null,
    overlayCtx: null,
    hudEl: null,
  };

  // =========================================================================
  // 1. Self-Adapting Helpers, Canon/SHA-256 Verifier & Trap Detection
  // =========================================================================
  const getMaze = () => window.maze;
  const getS = () => window.maze?.S;
  const keyOf = (x, y) => `${x},${y}`;
  const parseKey = (k) => { const [x, y] = k.split(',').map(Number); return { x, y }; };

  async function sha256Hex(text) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  function canonAnswer(v, type, cs) {
    if (type === 'number') {
      const n = Number(String(v).replace(/[,\s₹$]/g, ''));
      return Number.isFinite(n) && String(v).trim() !== '' ? String(Math.round(n * 1e9) / 1e9) : '';
    }
    if (type === 'list') {
      return String(v).split(/[,\n]/).map((s) => s.trim()).filter(Boolean).map((s) => (cs ? s : s.toLowerCase())).join(',');
    }
    const s = String(v).trim().replace(/\s+/g, ' ');
    return cs ? s : s.toLowerCase();
  }

  async function verifyClientCheck(spot, answer) {
    if (!spot || spot.kind !== 'client' || !spot.client_check) return null; // unknown (server-checked)
    const cc = spot.client_check;
    const h = await sha256Hex(cc.salt + canonAnswer(answer, cc.type, cc.case_sensitive));
    return h === cc.sha256;
  }

  function tryDecodeBase64(val) {
    if (typeof val !== 'string' || val.length < 4 || val.length % 4 !== 0) return null;
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(val)) return null;
    try {
      const bin = atob(val);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const str = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      if (/[\x00-\x08\x0E-\x1F]/.test(str)) return null;
      try { return JSON.parse(str); } catch { return str; }
    } catch (_) {
      return null;
    }
  }

  function learnFromCurrentTile(S) {
    if (!S?.me || !S?.map) return;
    const c = S.map[S.me.y * S.W + S.me.x];
    if (c !== undefined && c !== CODE.UNKNOWN && c !== CODE.WALL && c !== CODE.KEY && c !== CODE.COOP) {
      CP.learnedWalkableCodes.add(c);
    }
  }

  function isWalkable(S, x, y) {
    if (!S?.map || x < 0 || y < 0 || x >= S.W || y >= S.H) return false;
    // Never path INTO the debrief room: entering it closes the observatory for good (Explore All walked in on
    // practice-labs and lost the observatory). Once inside, its own squares are walkable so you can reach the lift.
    const dr = regionAt(S, x, y);
    if (dr && /debrief/i.test(dr.name) && !/debrief/i.test(regionAt(S, S.me.x, S.me.y)?.name || '')) return false;
    const c = tileCode(S, x, y);
    if (CP.learnedWalkableCodes.has(c)) return true;
    if (c === CODE.KEY) {
      const door = S.doors?.get(keyOf(x, y));
      const inv = S.inventory || {};
      if (door?.key && inv[`key:${door.key}`] > 0) return true;
      if (door?.name && inv[`key:${door.name}`] > 0) return true;
      return Object.keys(inv).some((k) => k.startsWith('key:') && inv[k] > 0 && door?.name && door.name.toLowerCase().includes(k.slice(4).toLowerCase()));
    }
    return false;
  }

  function regionAt(S, x, y) {
    if (!S?.regions) return null;
    for (const r of S.regions.values()) {
      if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r;
    }
    return null;
  }

  function regionNameAt(S, x, y) {
    return regionAt(S, x, y)?.name || 'Corridor';
  }

  function hasTrapWarningNote(S, x, y) {
    const notes = S?.notes?.get(keyOf(x, y));
    if (!notes || !notes.length) return false;
    return notes.some((n) => {
      const txt = String(n?.text || '');
      return TRAP_NOTE_RE.test(txt) && !TRAP_SAFE_RE.test(txt);
    });
  }

  function isConfirmedTrap(S, x, y) {
    const k = keyOf(x, y);
    if (CP.confirmedTraps.has(k)) return true;
    const o = S?.objs?.get(k);
    if (o && o.type === 'trap') {
      CP.confirmedTraps.add(k);
      return true;
    }
    if (CP.sharedMap?.traps?.some((t) => t.x === x && t.y === y)) return true;
    return false;
  }

  function isTrapHazard(S, x, y) {
    if (isConfirmedTrap(S, x, y)) return true;
    if (hasTrapWarningNote(S, x, y)) return true;
    return false;
  }

  function syncCompletedTasks(S) {
    if (!S) return;
    for (const l of S.ledger || []) {
      if (l?.id && (l.status === 'solved' || l.status === 'pending' || l.status === 'failed')) {
        CP.completedTaskIds.add(l.id);
      }
    }
    for (const o of S.objs?.values() || []) {
      if (o?.type === 'challenge' && (o.status === 'solved' || o.status === 'pending' || o.status === 'failed')) {
        CP.completedTaskIds.add(o.id);
      }
    }
    if (S.here?.type === 'challenge' && (S.here.status === 'solved' || S.here.status === 'pending' || S.here.status === 'failed')) {
      CP.completedTaskIds.add(S.here.id);
    }
  }

  function isTaskFinished(S, obj, led = null) {
    if (!obj) return true;
    if (CP.completedTaskIds.has(obj.id)) return true;
    const ledRow = led || (S?.ledger || []).find((l) => l.id === obj.id);
    const statuses = [obj.status, ledRow?.status, S?.here?.id === obj.id ? S.here.status : null];
    if (statuses.some((st) => st === 'solved' || st === 'pending' || st === 'failed')) {
      CP.completedTaskIds.add(obj.id);
      return true;
    }
    const st = ledRow?.status || obj.status || 'open';
    if (st === 'locked' && !(S?.inventory?.retry > 0)) return true;
    if (obj.cap_left === 0 && !obj.after) return true;
    return false;
  }

  // =========================================================================
  // 2. Instant Tier-1 Local Solver + Agentic JS AI Solver (sandboxed)
  // =========================================================================
  function solveLocallySync(spot) {
    const raw = `${spot.text || ''}\n${spot.prompt || ''}`.trim();
    if (!raw || spot.forensics) return null;
    const hasClientOracle = spot.kind === 'client' && Boolean(spot.client_check);
    // On server-checked (limited-try) tasks, only run deterministic Tier-1 on short unambiguous prompts
    if (!hasClientOracle && raw.length > 260) return null;

    // 1. Direct base64 decode tasks
    const b64Match = raw.match(/base64[^A-Za-z0-9+/]*([A-Za-z0-9+/]{8,}={0,2})/i);
    if (b64Match && /decode|decrypt|what\s+does/i.test(raw)) {
      const dec = tryDecodeBase64(b64Match[1]);
      if (dec !== null) return { answer: typeof dec === 'string' ? dec : JSON.stringify(dec), source: 'local:base64', confidence: 0.96 };
    }

    // 2. Direct hex decode tasks
    const hexMatch = raw.match(/\b(?:hex|hexadecimal)[^0-9a-f]*([0-9a-f]{8,})\b/i);
    if (hexMatch && /decode|ascii|utf-?8|string/i.test(raw) && hexMatch[1].length % 2 === 0) {
      try {
        const bytes = new Uint8Array(hexMatch[1].match(/.{2}/g).map((h) => parseInt(h, 16)));
        const txt = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        if (!/[\x00-\x08\x0E-\x1F]/.test(txt)) return { answer: txt, source: 'local:hex', confidence: 0.96 };
      } catch (_) {}
    }

    // 3. Clean arithmetic expression
    const exprMatch = raw.match(/(?:compute|calculate|evaluate|what\s+is|=)\s*:?\s*([0-9+\-*/().%\s^]{3,80})\??$/im);
    if (exprMatch) {
      const expr = exprMatch[1].replace(/\^/g, '**').trim();
      if (/^[0-9+\-*/().%\s*]+$/.test(expr) && /[+\-*/%]/.test(expr)) {
        try {
          const val = Function(`"use strict"; return (${expr});`)();
          if (typeof val === 'number' && Number.isFinite(val)) {
            return { answer: String(Math.round(val * 1e9) / 1e9), source: 'local:math', confidence: 0.96 };
          }
        } catch (_) {}
      }
    }

    // 4. Simple numeric list aggregations (only when prompt is purely asking for one stat)
    const listMatch = raw.match(/\[([0-9.,\s\-]+)\]/);
    if (listMatch && raw.length <= 220) {
      const nums = listMatch[1].split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
      if (nums.length >= 2) {
        if (/\bsum\b|\btotal\b/i.test(raw) && !/mean|avg|average|median|min|max/i.test(raw)) {
          const v = nums.reduce((a, b) => a + b, 0);
          return { answer: String(Math.round(v * 1e6) / 1e6), source: 'local:sum', confidence: 0.94 };
        }
        if (/\bmean\b|\baverage\b/i.test(raw) && !/sum|total|median|min|max/i.test(raw)) {
          const v = nums.reduce((a, b) => a + b, 0) / nums.length;
          return { answer: String(Math.round(v * 1e6) / 1e6), source: 'local:mean', confidence: 0.94 };
        }
        if (/\bmedian\b/i.test(raw) && !/sum|total|mean|avg|min|max/i.test(raw)) {
          const s = [...nums].sort((a, b) => a - b);
          const m = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
          return { answer: String(Math.round(m * 1e6) / 1e6), source: 'local:median', confidence: 0.94 };
        }
        if (/\bmax(?:imum)?\b/i.test(raw) && !/sum|mean|median|min/i.test(raw)) return { answer: String(Math.max(...nums)), source: 'local:max', confidence: 0.94 };
        if (/\bmin(?:imum)?\b/i.test(raw) && !/sum|mean|median|max/i.test(raw)) return { answer: String(Math.min(...nums)), source: 'local:min', confidence: 0.94 };
      }
    }

    return null;
  }

  // ---- Sandbox: model-written JS runs in a throwaway Web Worker -------------------------------------
  // The worker has no DOM, no sessionStorage/localStorage (so no maze session token or API key), network
  // APIs are stubbed out, it only receives the data you pass in, and it is killed after `timeoutMs`
  // (so `while(true){}` cannot freeze the exam tab). Best-effort isolation, not a hardened jail.
  function sandboxWorkerMain() {
    const blocked = () => { throw new Error('disabled in sandbox'); };
    for (const k of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'Worker', 'SharedWorker', 'indexedDB', 'caches', 'BroadcastChannel']) {
      try { self[k] = blocked; } catch (_) {}
    }
    const AF = Object.getPrototypeOf(async function () {}).constructor;
    self.onmessage = async (e) => {
      try {
        const fn = new AF(...e.data.names, '"use strict";\n' + e.data.code);
        const out = await fn(...e.data.values);
        postMessage({ ok: true, out: out === undefined ? null : out });
      } catch (err) {
        postMessage({ ok: false, error: String((err && err.message) || err) });
      }
    };
  }

  function runSandboxed(codeStr, vars = {}, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      const names = Object.keys(vars);
      let url, worker;
      try {
        // JSON round-trip: only plain data crosses into the sandbox.
        const values = names.map((n) => JSON.parse(JSON.stringify(vars[n] ?? null)));
        url = URL.createObjectURL(new Blob([`(${sandboxWorkerMain.toString()})()`], { type: 'text/javascript' }));
        worker = new Worker(url);
        var payload = { names, values, code: codeStr };
      } catch (e) {
        if (url) URL.revokeObjectURL(url);
        reject(new Error(`Sandbox unavailable: ${e.message || e}`));
        return;
      }
      let timer = null;
      const finish = (fn, v) => {
        clearTimeout(timer);
        try { worker.terminate(); } catch (_) {}
        URL.revokeObjectURL(url);
        fn(v);
      };
      timer = setTimeout(() => finish(reject, new Error(`Sandbox timeout after ${timeoutMs} ms`)), timeoutMs);
      worker.onmessage = (e) => (e.data?.ok ? finish(resolve, e.data.out) : finish(reject, new Error(e.data?.error || 'Sandbox error')));
      worker.onerror = (e) => finish(reject, new Error(`Sandbox unavailable: ${e.message || 'worker failed to start'}`));
      worker.postMessage(payload);
    });
  }

  function normalizeOut(out) {
    if (out === undefined || out === null) return '';
    if (typeof out === 'object') return JSON.stringify(out);
    return String(out).trim();
  }

  function sanitizeAnswerForType(ans, spot) {
    let s = String(ans ?? '').trim();
    if (!s) return '';
    // Strip accidental wrapping markdown backticks or quotes
    if ((s.startsWith('`') && s.endsWith('`')) || (s.startsWith('"') && s.endsWith('"') && !s.slice(1, -1).includes('"'))) {
      s = s.slice(1, -1).trim();
    }
    if (spot?.answer_type === 'number' && !spot?.forensics) {
      const cleaned = s.replace(/[₹$,\s]/g, '').replace(/\.$/, '');
      if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(cleaned)) {
        const n = Number(cleaned);
        if (Number.isFinite(n)) return String(Math.round(n * 1e9) / 1e9);
      }
      // Extract lone number if wrapped in short prose like "The answer is 42."
      const m = s.match(/(-?\d[\d,]*(?:\.\d+)?)/);
      if (m && s.length < 40) {
        const n = Number(m[1].replace(/,/g, ''));
        if (Number.isFinite(n)) return String(Math.round(n * 1e9) / 1e9);
      }
    }
    return s;
  }

  // Zero-token local variant search against client SHA-256 oracle before spending any retry token!
  async function findSha256Variant(spot, rawAns) {
    if (!spot || spot.kind !== 'client' || !spot.client_check || !rawAns) return null;
    const cc = spot.client_check;
    const cands = new Set();
    const base = String(rawAns).trim();
    cands.add(base);
    cands.add(sanitizeAnswerForType(base, spot));
    cands.add(base.replace(/^[`"']|[`"']$/g, '').trim());
    cands.add(base.replace(/\.$/, '').trim());

    if (cc.type === 'number') {
      const n = Number(base.replace(/[₹$,\s%]/g, ''));
      if (Number.isFinite(n)) {
        for (const v of [n, Math.round(n), Math.floor(n), Math.ceil(n), Math.abs(n), n * 100, n / 100]) {
          cands.add(String(v));
          for (const d of [0, 1, 2, 3, 4]) cands.add(v.toFixed(d));
        }
      }
    } else if (cc.type === 'list') {
      cands.add(base.replace(/[\[\]]/g, '').trim());
      cands.add(base.split(/\n+/).map((x) => x.trim()).filter(Boolean).join(', '));
    }

    for (const c of cands) {
      if (!c) continue;
      if (await verifyClientCheck(spot, c)) return c;
    }
    return null;
  }

  function parseAIResponse(txt) {
    const raw = String(txt || '').trim();
    const codeTag = raw.match(/<CODE>([\s\S]*?)<\/CODE>/i);
    const ansTag = raw.match(/<ANSWER>([\s\S]*?)<\/ANSWER>/i);
    const confTag = raw.match(/<CONFIDENCE>([\s\S]*?)<\/CONFIDENCE>/i);
    if (codeTag || ansTag) {
      const code = codeTag ? codeTag[1].replace(/^```(?:js|javascript)?\s*|```$/gi, '').trim() : '';
      const answer = ansTag ? ansTag[1].trim() : '';
      const confidence = confTag ? Number(confTag[1].trim()) : 0.9;
      return { code, answer, confidence: Number.isFinite(confidence) ? confidence : 0.9 };
    }

    const jsBlock = raw.match(/```(?:js|javascript)\s*([\s\S]*?)```/i);
    if (jsBlock) {
      return { code: jsBlock[1].trim(), answer: '', confidence: 0.85 };
    }

    const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : raw;
    const start = candidate.indexOf('{'), end = candidate.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const slice = candidate.slice(start, end + 1);
      try { return JSON.parse(slice); } catch (_) {
        try {
          const fixed = slice.replace(/\\([^"\\\/bfnrtu])/g, '\\\\$1');
          return JSON.parse(fixed);
        } catch (_) {}
      }
    }

    const cleanLine = raw.replace(/^answer\s*:\s*/i, '').trim();
    if (cleanLine) return { code: '', answer: cleanLine, confidence: 0.7 };
    throw new Error('Empty AI response');
  }

  function buildRouteCandidates(cfg, { preferSecondary = false } = {}) {
    if (cfg.preset === 'aipipe-auto') {
      const primaryModel = (cfg.model || 'gpt-4.1').replace(/^openai\//, '');
      const list = [
        { kind: 'openai', label: `aipipe-openai/${primaryModel}`, endpoint: 'https://aipipe.org/openai/v1/chat/completions', model: primaryModel },
        { kind: 'gemini', label: 'aipipe-gemini/gemini-2.5-flash', endpoint: 'https://aipipe.org/geminiv1beta/models/gemini-2.5-flash:generateContent', model: 'gemini-2.5-flash' },
        { kind: 'openai', label: 'aipipe-openai/gpt-4.1-mini', endpoint: 'https://aipipe.org/openai/v1/chat/completions', model: 'gpt-4.1-mini' },
        { kind: 'gemini', label: 'aipipe-gemini/gemini-2.0-flash', endpoint: 'https://aipipe.org/geminiv1beta/models/gemini-2.0-flash:generateContent', model: 'gemini-2.0-flash' },
        { kind: 'openai', label: 'aipipe-openrouter/gpt-4.1-mini', endpoint: 'https://aipipe.org/openrouter/v1/chat/completions', model: 'openai/gpt-4.1-mini' },
      ];
      // Put a distinct model family first when requesting an independent second-opinion verification
      if (preferSecondary && list.length >= 2) return [list[1], list[0], ...list.slice(2)];
      return list;
    }
    if (cfg.preset === 'aipipe-gemini' || /geminiv1beta/i.test(cfg.endpoint)) {
      const m = (cfg.model || 'gemini-2.5-flash').replace(/^google\//, '');
      return [{ kind: 'gemini', label: `aipipe-gemini/${m}`, endpoint: `https://aipipe.org/geminiv1beta/models/${encodeURIComponent(m)}:generateContent`, model: m }];
    }
    return [{ kind: 'openai', label: cfg.model || 'custom', endpoint: cfg.endpoint, model: cfg.model }];
  }

  async function requestLLM(systemPrompt, userPrompt, { maxTokens = null, preferSecondary = false } = {}) {
    const cfg = CP.ai;
    const routes = buildRouteCandidates(cfg, { preferSecondary });
    const errors = [];

    for (const rt of routes) {
      try {
        let res, data, content = '';
        if (rt.kind === 'gemini') {
          res = await fetch(rt.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey.trim()}` },
            body: JSON.stringify({
              systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
              contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
              generationConfig: { temperature: 0, ...(maxTokens ? { maxOutputTokens: maxTokens } : {}) },
            }),
          });
          data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
          content = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        } else {
          res = await fetch(rt.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey.trim()}` },
            body: JSON.stringify({
              model: rt.model,
              temperature: 0,
              ...(maxTokens ? { max_tokens: maxTokens } : {}),
              messages: [
                ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
                { role: 'user', content: userPrompt },
              ],
            }),
          });
          data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
          content = data?.choices?.[0]?.message?.content || '';
        }
        if (!content) throw new Error('Empty response');
        return { content, usedLabel: rt.label };
      } catch (e) {
        errors.push(`${rt.label}: ${e.message || e}`);
      }
    }
    throw new Error(errors.join(' | '));
  }

  function buildSpotPayloadForAI(spot) {
    const extra = {};
    const skip = new Set(['client_check', 'verbs', 'x', 'y', 'id', 'type', 'title', 'level', 'kind', 'answer_type', 'forensics', 'policy', 'text', 'prompt', 'hints', 'status', 'solves', 'marks', 'earned']);
    for (const [k, v] of Object.entries(spot || {})) {
      if (skip.has(k) || v === undefined || v === null) continue;
      extra[k] = v;
    }
    return extra;
  }

  function answersAgree(a, b, spot) {
    const ca = canonAnswer(sanitizeAnswerForType(a, spot), spot?.answer_type || 'text', false);
    const cb = canonAnswer(sanitizeAnswerForType(b, spot), spot?.answer_type || 'text', false);
    if (!ca || !cb) return false;
    if (ca === cb) return true;
    if (spot?.answer_type === 'number') {
      const na = Number(ca), nb = Number(cb);
      if (Number.isFinite(na) && Number.isFinite(nb)) {
        return Math.abs(na - nb) <= Math.max(1e-6, Math.abs(na) * 1e-4);
      }
    }
    return false;
  }

  async function callAgenticAI(spot, retryFeedback = '', { preferSecondary = false, prevCode = '' } = {}) {
    const cfg = CP.ai;
    if (!cfg.apiKey) throw new Error('Set your AI Pipe / OpenRouter / OpenAI API key in the Solve tab first.');

    const intelSnippet = {
      rooms: [...CP.intel.rooms.values()].slice(-30),
      spots: [...CP.intel.spots.values()].slice(-20),
    };
    const extraFields = buildSpotPayloadForAI(spot);

    const systemPrompt = [
      'You are an ultra-accurate solver for the IIT Madras TDS ROE Maze. Tasks have strictly LIMITED TRIES — a wrong answer wastes the task and tokens.',
      'Runtime variables `SPOT` (full task object, including SPOT.text, SPOT.prompt, SPOT.questions, etc.) and `INTEL` (recorded maze rooms/observatories/sensors) are passed directly into your `<CODE>` async JS function. The code runs in an isolated worker: no DOM, no network, no storage — pure computation only.',
      'ALWAYS use `SPOT` and `INTEL` directly in JS instead of manually re-typing long numbers, tables, CSVs, JSONs, or strings from the prompt!',
      'Respond using ONLY these XML tags:',
      '<CODE>',
      '// REQUIRED for ANY math, counting, date/time, CSV/JSON/table parsing, regex, hash, cipher, forensics, or logic task.',
      '// Parse directly from SPOT / INTEL, verify any worked example or edge case, sanity-check answer_type & rounding, and `return <exact_answer>;`.',
      '// For forensics with N questions, return the N answers joined by "\n" in exact order.',
      '</CODE>',
      '<ANSWER>exact final answer matching answer_type (no units/prose/markdown; for forensics, one answer per line)</ANSWER>',
      '<CONFIDENCE>0.95</CONFIDENCE>',
      'Check 0-vs-1 indexing, inclusive vs exclusive bounds, tie-breaking rules, rounding precision, and case sensitivity carefully.',
    ].join('\n');

    const userPrompt = [
      `Title: ${spot.title || ''}${spot.level ? ` (Level ${spot.level})` : ''}`,
      `Kind: ${spot.kind || ''} | Answer Type: ${spot.answer_type || 'text'} | Forensics: ${Boolean(spot.forensics)}${spot.tries_left !== undefined ? ` | Tries Left: ${spot.tries_left}` : ''}`,
      spot.policy ? `Policy: ${spot.policy}` : '',
      `Text:\n${spot.text || ''}`,
      spot.prompt ? `Prompt:\n${spot.prompt}` : '',
      Array.isArray(spot.questions) && spot.questions.length ? `Questions (${spot.questions.length} — output exactly ${spot.questions.length} lines):\n${spot.questions.map((q, i) => `${i + 1}. ${typeof q === 'string' ? q : JSON.stringify(q)}`).join('\n')}` : '',
      spot.hints?.length ? `Hints:\n- ${spot.hints.join('\n- ')}` : '',
      Object.keys(extraFields).length ? `Additional Task Fields (also in SPOT):\n${JSON.stringify(extraFields).slice(0, 3500)}` : '',
      (intelSnippet.rooms.length || intelSnippet.spots.length) ? `Recorded Maze Intel (also in INTEL):\n${JSON.stringify(intelSnippet).slice(0, 3500)}` : '',
      prevCode ? `PREVIOUS CODE (inspect & fix any bug rather than guessing):\n${prevCode.slice(0, 2200)}` : '',
      retryFeedback ? `FEEDBACK TO FIX: ${retryFeedback}` : '',
    ].filter(Boolean).join('\n\n');

    const { content, usedLabel } = await requestLLM(systemPrompt, userPrompt, { preferSecondary });
    const parsed = parseAIResponse(content);

    const rawTextAns = parsed.answer !== undefined && parsed.answer !== null ? sanitizeAnswerForType(parsed.answer, spot) : '';
    let computedAns = '';
    let finalAns = rawTextAns;
    let source = `ai:${usedLabel}`;
    let agreed = null;

    if (parsed.code && typeof parsed.code === 'string' && parsed.code.trim()) {
      try {
        const computed = normalizeOut(await runSandboxed(parsed.code, { SPOT: spot, INTEL: intelSnippet }));
        if (computed !== '') {
          computedAns = sanitizeAnswerForType(computed, spot);
          finalAns = computedAns;
          source = `agentic-js:${usedLabel}`;
          if (rawTextAns) {
            agreed = answersAgree(computedAns, rawTextAns, spot);
          }
        }
      } catch (jsErr) {
        const unavailable = /^Sandbox unavailable/.test(jsErr.message || '');
        if (!unavailable && !retryFeedback) {
          return await callAgenticAI(spot, `Your JS code threw a runtime error: "${jsErr.message}". Fix the bug and return a clean <CODE> block.`, { preferSecondary, prevCode: parsed.code });
        }
        if (!finalAns) throw new Error(`Agentic JS error: ${jsErr.message}`);
      }
    }

    // Forensics line-count validation before returning
    if (spot.forensics && Array.isArray(spot.questions) && spot.questions.length > 1 && finalAns) {
      const lines = finalAns.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (lines.length !== spot.questions.length && !retryFeedback) {
        return await callAgenticAI(
          spot,
          `Forensics requires EXACTLY ${spot.questions.length} non-empty lines (one per question in order), but your output had ${lines.length} lines. Fix and return exactly ${spot.questions.length} lines.`,
          { preferSecondary, prevCode: parsed.code || '' }
        );
      }
    }

    return {
      answer: finalAns,
      altAnswer: (agreed === false && rawTextAns && rawTextAns !== computedAns) ? rawTextAns : null,
      agreed,
      source,
      confidence: Number(parsed.confidence ?? 0.85),
      code: parsed.code || null,
    };
  }

  async function testAIConnection() {
    const cfg = CP.ai;
    if (!cfg.apiKey) return setToast('Paste your personal AI Pipe / API token first.');
    if (!cfg.endpoint) return setToast('Select a provider or enter an endpoint URL.');
    const t0 = Date.now();
    setToast('Testing AI connection...');
    try {
      const { usedLabel } = await requestLLM('', 'Reply with only the number 2.', { maxTokens: 16 });
      const ms = Date.now() - t0;
      setToast(`✓ Connected via ${usedLabel} (${ms}ms) — ready to auto-solve!`);
      return true;
    } catch (e) {
      setToast(`✗ Connection failed: ${e.message || e}`);
      return false;
    }
  }

  function fillAnswerInput(ans) {
    const inp = document.getElementById('answer');
    if (inp) {
      inp.value = ans;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  async function submitSpotAnswer(spot, answer) {
    const maze = getMaze();
    const S = getS();
    if (!maze || !S || !spot?.id) return null;
    const extra = {};
    if (spot.kind === 'client' && spot.client_check) {
      extra.client_ok = await verifyClientCheck(spot, answer);
    }
    const r = await maze.cmd({ t: 'answer', spot: spot.id, answer, ...extra });
    if (r?.spot) {
      const o = S.objs?.get(keyOf(S.me.x, S.me.y));
      if (o && o.id === spot.id) o.status = r.spot.status;
      syncCompletedTasks(S);
    }
    return r;
  }

  function detectLabAPI(win, url) {
    let docText = '', docHtml = '';
    try {
      docText = String(win?.document?.body?.innerText || '');
      docHtml = String(win?.document?.documentElement?.innerHTML || '');
    } catch (_) {}
    const combined = `${docText}\n${docHtml}`;

    // 1. Detect /maze/api/lab/<slug>/task from page text, collapsed <details> HTML, or URL
    const apiMatch = combined.match(/https?:\/\/[^\s"'<>]+\/maze\/api\/lab\/([a-z0-9_-]+)\/task/i);
    const relMatch = combined.match(/\/maze\/api\/lab\/([a-z0-9_-]+)\/task/i);
    const urlSlugMatch = String(url || '').match(/\/lab\/([a-z0-9_-]+)/i);
    const slug = apiMatch?.[1] || relMatch?.[1] || urlSlugMatch?.[1];
    if (!slug) return null;
    const origin = new URL(url, location.origin).origin;
    const base = `${origin}/maze/api/lab/${slug}`;

    // 2. Extract bearer ticket: check ORIGINAL `url` FIRST (lab pages strip #ticket via history.replaceState on load!)
    let ticket = null;
    for (const candidateUrl of [url, win?.location?.href].filter(Boolean)) {
      try {
        const u = new URL(candidateUrl, location.origin);
        const q = new URLSearchParams(u.search);
        const h = new URLSearchParams(u.hash.replace(/^#/, ''));
        ticket = h.get('ticket') || q.get('ticket') || h.get('token') || q.get('token') || null;
        if (!ticket) {
          const mJwt = String(candidateUrl).match(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/);
          if (mJwt) ticket = mJwt[0];
        }
        if (ticket) break;
      } catch (_) {}
    }
    if (!ticket && win?.__CP_NET_SPY__?.bearer) ticket = win.__CP_NET_SPY__.bearer;
    if (!ticket) {
      try {
        for (const st of [win.sessionStorage, win.localStorage]) {
          for (let i = 0; i < st.length; i++) {
            const k = st.key(i), v = st.getItem(k) || '';
            if (/ticket|lab|token/i.test(k) && /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(v)) { ticket = v; break; }
          }
          if (ticket) break;
        }
      } catch (_) {}
    }
    if (!ticket) {
      const jwtMatch = combined.match(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/);
      if (jwtMatch) ticket = jwtMatch[0];
    }
    const checkHint = (combined.match(/\/check\s+([^\n<]+)/i) || [])[1] || '';
    return { slug, base, ticket, checkHint };
  }

  async function runLabAPIAgent(labInfo, spot, maxAttempts = 3) {
    if (!labInfo?.base || !labInfo?.ticket || !CP.ai.apiKey) return null;
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${labInfo.ticket}` };

    setToast(`Lab API (${labInfo.slug}): fetching task & data files...`);
    const taskRes = await fetch(`${labInfo.base}/task`, { method: 'POST', headers, body: '{}' });
    const taskData = await taskRes.json().catch(() => ({}));
    if (!taskRes.ok) throw new Error(taskData?.error || taskData?.message || `Lab /task HTTP ${taskRes.status}`);

    // Build compact preview of files so AI sees exact CSV headers/rows while full FILES object is passed to JS at runtime
    const filesPreview = {};
    if (taskData.files && typeof taskData.files === 'object') {
      for (const [fname, fval] of Object.entries(taskData.files)) {
        const s = typeof fval === 'string' ? fval : JSON.stringify(fval);
        filesPreview[fname] = s.length > 1800 ? s.slice(0, 1800) + `\n... [total ${s.length} chars; full content available in FILES["${fname}"]]` : s;
      }
    }

    let feedback = '';
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      setToast(`Lab API (${labInfo.slug}): solving & verifying (attempt ${attempt}/${maxAttempts})...`);
      const sys = [
        'You are an expert software testing & data-science coding agent solving a TDS ROE Maze Lab API task.',
        'You have full access to runtime variables (TASK, FILES, CHECKS) inside an async JS function that runs in an isolated worker (no DOM, no network, pure computation).',
        'Return ONLY a <CODE>...</CODE> block containing an async JS function body that returns the EXACT JSON object expected by POST /check and POST /submit.',
        'CRITICAL RULES FOR HIGH SCORES:',
        '- For bug-bounty / test-generation tasks (e.g. {tests:[{input,expected}]}): FIRST implement the exact reference specification in JS to compute 100% accurate `expected` values; THEN generate up to `TASK.max_tests` diverse boundary/off-by-one (x-1, x, x+1), eligibility-threshold, zero/negative/empty, and charge-tier-transition test cases targeting EVERY fault category mentioned in rules or previous /check feedback!',
        '- For forecasting / planning / CSV tasks (e.g. {plan:...}): parse FULL `FILES` cleanly and satisfy every constraint in `CHECKS`.',
      ].join('\n');

      const usr = [
        `Lab: ${labInfo.slug} (${spot.title || ''})`,
        labInfo.checkHint ? `Expected /check & /submit body schema hint: ${labInfo.checkHint}` : '',
        `FULL /task RESPONSE (exact object is in JS variable TASK):\n${JSON.stringify(taskData, null, 2).slice(0, 4500)}`,
        `CHECKS:\n${JSON.stringify(taskData.checks ?? [], null, 2).slice(0, 2000)}`,
        `FILES PREVIEW (full data is in JS variable FILES):\n${JSON.stringify(filesPreview, null, 2)}`,
        feedback ? `PREVIOUS /check FAILURE FEEDBACK (fix all issues):\n${feedback}` : '',
      ].filter(Boolean).join('\n\n');

      const { content, usedLabel } = await requestLLM(sys, usr);
      const parsed = parseAIResponse(content);
      if (!parsed.code) {
        feedback = 'You must return a <CODE>...</CODE> block that computes and returns the submission JSON object.';
        continue;
      }

      let payloadObj;
      try {
        payloadObj = await runSandboxed(
          parsed.code,
          { TASK: taskData, FILES: taskData.files ?? {}, CHECKS: taskData.checks ?? [] },
          20000
        );
      } catch (jsErr) {
        feedback = `JS runtime error: ${jsErr.message}`;
        continue;
      }

      // Verify against server /check endpoint before submitting!
      const chkRes = await fetch(`${labInfo.base}/check`, {
        method: 'POST', headers, body: JSON.stringify(payloadObj),
      });
      const chkData = await chkRes.json().catch(() => ({}));
      const rawScore = typeof chkData.score === 'number' ? chkData.score : null;
      const pctScore = rawScore !== null ? (rawScore <= 1 ? rawScore * 100 : rawScore) : null;
      const scoreOk = pctScore !== null ? pctScore >= 80 : true;
      const passed = chkRes.ok && scoreOk && (
        (pctScore !== null && pctScore >= 80) ||
        chkData.ok === true || chkData.pass === true || chkData.passed === true || chkData.valid === true ||
        (Array.isArray(chkData.checks) && chkData.checks.length > 0 && chkData.checks.every((c) => c.ok || c.pass || c.passed))
      );

      if (!passed) {
        feedback = `Server /check response (HTTP ${chkRes.status}): ${JSON.stringify(chkData).slice(0, 1800)}`;
        continue;
      }

      // All checks passed -> Submit!
      setToast(`Lab API (${labInfo.slug}): /check PASSED! Submitting...`);
      const subRes = await fetch(`${labInfo.base}/submit`, {
        method: 'POST', headers, body: JSON.stringify(payloadObj),
      });
      const subData = await subRes.json().catch(() => ({}));
      if (!subRes.ok) throw new Error(subData?.error || subData?.message || `Lab /submit HTTP ${subRes.status}`);
      return {
        submitted: true,
        slug: labInfo.slug,
        source: `lab-api:${usedLabel}`,
        result: subData,
        nextStep: 'Done! Marks sync back to the maze automatically — close the lab tab, check your updated marks, and click Copy Result to save.',
      };
    }
    return {
      submitted: false,
      slug: labInfo.slug,
      error: `Could not pass /check after ${maxAttempts} attempts. Last feedback: ${feedback.slice(0, 220)}`,
      nextStep: 'Switch to the opened lab tab to inspect the remaining check details, or click ⚡ Solve / Open Link to retry.',
    };
  }

  // Passive live network spy installed inside any same-origin external tab:
  // captures real API URLs and Bearer tickets so lab pages can be handed off.
  function attachTabNetworkSpy(win) {
    const net = { calls: [], bearer: null, endpoints: new Set() };
    try {
      // Discover any endpoints already fetched before spy attached
      for (const e of win.performance?.getEntriesByType?.('resource') || []) {
        if (/\/api\//i.test(e.name)) net.endpoints.add(e.name);
      }
      if (win.__CP_NET_SPY__) return win.__CP_NET_SPY__;
      const origFetch = win.fetch?.bind(win);
      if (origFetch) {
        win.fetch = async function (input, init = {}) {
          const url = typeof input === 'string' ? input : (input?.url || '');
          if (/\/api\//i.test(url)) net.endpoints.add(url);
          const hdrs = init?.headers || {};
          const auth = typeof hdrs.get === 'function' ? hdrs.get('Authorization') : (hdrs.Authorization || hdrs.authorization || '');
          if (auth && /Bearer\s+/i.test(auth)) net.bearer = auth.replace(/^Bearer\s+/i, '').trim();
          const res = await origFetch(input, init);
          try {
            const clone = res.clone();
            const text = await clone.text();
            net.calls.push({ url, method: init?.method || 'GET', status: res.status, ok: res.ok, body: text.slice(0, 1200), ts: Date.now() });
            if (net.calls.length > 20) net.calls.shift();
          } catch (_) {}
          return res;
        };
      }
      win.__CP_NET_SPY__ = net;
    } catch (_) {}
    return net;
  }

  // Compact text + control snapshot of an unseen same-origin page (used for the copy-to-clipboard brief)
  function indexAndSnapshotDOM(doc) {
    const controls = [];
    let idx = 1;
    try {
      const nodes = doc.querySelectorAll('input, textarea, select, button, [role="button"], a[href], code, pre');
      for (const el of nodes) {
        if (controls.length >= 50) break;
        const tag = (el.tagName || '').toLowerCase();
        const info = { cid: idx++, tag };
        if (el.id) info.id = el.id;
        if (el.name) info.name = el.name;
        if (el.type) info.type = el.type;
        if (el.placeholder) info.ph = String(el.placeholder).slice(0, 60);
        if (el.value !== undefined && el.value !== '') info.val = String(el.value).slice(0, 120);
        const t = String(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 90);
        if (t && tag !== 'select' && tag !== 'textarea') info.txt = t;
        controls.push(info);
      }
    } catch (_) {}
    const text = String(doc?.body?.innerText || doc?.body?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 4200);
    return { title: doc?.title || '', text, controls };
  }

  // NOTE: this snippet embeds your API key so a *different-origin* tab can call the LLM. Only paste it into
  // the lab tab's console yourself, and clear the key afterwards (Solve tab -> Clear).
  function buildCrossOriginBookmarkSnippet() {
    const routes = buildRouteCandidates(CP.ai);
    const cfg = JSON.stringify({ apiKey: CP.ai.apiKey, routes });
    return `(async()=>{const cfg=${cfg};const txt=(document.body.innerText||'').slice(0,6000);const ctrls=[...document.querySelectorAll('input,textarea,select,button,code,pre')].slice(0,45).map((e,i)=>({cid:i+1,tag:e.tagName,id:e.id,name:e.name,type:e.type,ph:e.placeholder,val:e.value,txt:(e.textContent||'').trim().slice(0,80)}));const sys='You are an autonomous browser solver. Return ONLY <CODE>async JS using (doc) to compute the exact answer, fill inputs (dispatching input/change events), click submit, and return the answer or completion code</CODE><ANSWER>exact answer</ANSWER>';const usr='Title: '+document.title+'\\nText:\\n'+txt+'\\nControls:\\n'+JSON.stringify(ctrls);let out='';for(const rt of cfg.routes){try{const isG=rt.kind==='gemini';const r=await fetch(rt.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.apiKey},body:JSON.stringify(isG?{systemInstruction:{parts:[{text:sys}]},contents:[{role:'user',parts:[{text:usr}]}],generationConfig:{temperature:0}}:{model:rt.model,temperature:0,messages:[{role:'system',content:sys},{role:'user',content:usr}]})});const d=await r.json();if(!r.ok)continue;out=isG?(d.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||''):(d.choices?.[0]?.message?.content||'');if(out)break;}catch(_){}}const cm=out.match(/<CODE>([\\s\\S]*?)<\\/CODE>/i),am=out.match(/<ANSWER>([\\s\\S]*?)<\\/ANSWER>/i);console.log('[Tab Agent] Answer:',am?.[1]?.trim());if(cm){const AF=Object.getPrototypeOf(async function(){}).constructor;const res=await new AF('doc',cm[1])(document);console.log('[Tab Agent] Executed:',res);if(typeof res==='string'&&res.trim())try{await navigator.clipboard.writeText(res.trim());}catch(_){}}})();`;
  }

  async function handleExternalLinkTask(spot, { autoTriggered = false } = {}) {
    const maze = getMaze();
    if (!maze || !spot?.id) return null;
    const win = !autoTriggered ? window.open('about:blank', '_blank') : null;
    try {
      setToast(`Opening external task "${spot.title}"...`);
      const r = await maze.cmd({ t: 'link', spot: spot.id });
      const url = r?.url;
      if (!url) {
        win?.close();
        setToast('Server did not return a link URL.');
        return null;
      }
      if (win) win.location = url;

      let isCrossOrigin = false;
      if (win) {
        for (let i = 0; i < 30; i++) {
          await new Promise((res) => setTimeout(res, 150));
          try {
            const ready = win.location.href !== 'about:blank' && win.document?.readyState === 'complete';
            const bodyLen = String(win.document?.body?.innerText || '').trim().length;
            if (ready && bodyLen > 40) break;
          } catch {
            isCrossOrigin = true;
            break;
          }
        }
      }

      if (win && !isCrossOrigin) {
        await new Promise((res) => setTimeout(res, 350));

        // 1. Attach network spy & detect Lab JSON API (/maze/api/lab/<slug>/{task,check,submit})
        attachTabNetworkSpy(win);
        const labInfo = detectLabAPI(win, url);
        if (labInfo && !labInfo.ticket) {
          // Try clicking the page's "Copy my ticket" button (some labs keep ticket in JS closure)
          try {
            const btns = [...win.document.querySelectorAll('button')];
            const copyTickBtn = btns.find((b) => /copy\s+(?:my\s+)?ticket/i.test(b.textContent || ''));
            if (copyTickBtn) {
              copyTickBtn.click();
              await new Promise((res) => setTimeout(res, 150));
              const clip = (await navigator.clipboard.readText()).trim();
              if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(clip)) labInfo.ticket = clip;
            }
          } catch (_) {}
        }
        if (labInfo?.base && labInfo?.ticket) {
          const curlCmd = `curl -s -X POST ${labInfo.base}/task -H "Authorization: Bearer ${labInfo.ticket}" -H "Content-Type: application/json" -d '{}'`;
          try { await navigator.clipboard.writeText(curlCmd); } catch (_) {}
          const nextStep = `Lab curl command copied (0 tokens spent)! Paste directly into your open 'python roe_lab_agent.py' terminal and press Enter.`;
          CP.lastSolve = {
            spotId: spot.id, title: spot.title,
            answer: `Lab API ready -> /lab/${labInfo.slug} (curl copied!)`,
            source: 'lab-handoff:0-tokens', verified: null, externalUrl: url,
            nextStep, error: null, ts: new Date().toLocaleTimeString(),
          };
          setToast(`✓ ${nextStep}`);
          if (CP.hudTab === 'solve') renderHUD();
          return CP.lastSolve;
        }

        // Honest fallback: copy full live brief (never fake success!)
        try {
          const snap = indexAndSnapshotDOM(win.document);
          const apiLine = labInfo?.base ? `Lab API: ${labInfo.base}/{task,check,submit}${labInfo.ticket ? `\nTicket: ${labInfo.ticket}` : ''}` : '';
          const brief = [`Solve this TDS ROE Maze task ("${spot.title}"):`, `URL: ${url}`, apiLine, '---', snap.text].filter(Boolean).join('\n');
          await navigator.clipboard.writeText(brief);
        } catch (_) {}

        const nextStep = spot.lab
          ? 'Could not auto-submit — switch to the opened tab (full brief copied) and submit there; marks sync automatically.'
          : 'Could not get a code automatically — solve in the opened tab (full brief copied), copy the code, then click "Hand In" here.';
        CP.lastSolve = {
          spotId: spot.id, title: spot.title,
          answer: 'Needs manual finish in opened tab (brief copied)',
          source: 'manual-fallback', verified: null, externalUrl: url,
          nextStep, error: null, ts: new Date().toLocaleTimeString(),
        };
        setToast(nextStep);
        if (CP.hudTab === 'solve') renderHUD();
        return CP.lastSolve;
      }

      // Cross-origin tab
      const nextStep = spot.lab
        ? 'Switch to the opened tab to solve & submit (marks sync back automatically).'
        : 'Switch to the opened tab → solve (or paste Tab Agent in F12 Console) → copy the code → return here & click "Hand In".';
      CP.lastSolve = {
        spotId: spot.id, title: spot.title,
        answer: 'Cross-origin tab opened (0 tokens spent)',
        source: 'cross-origin-tab', verified: null, externalUrl: url,
        nextStep, error: null, ts: new Date().toLocaleTimeString(),
      };
      try { await navigator.clipboard.writeText(buildCrossOriginBookmarkSnippet()); } catch (_) {}
      setToast(nextStep);
      if (CP.hudTab === 'solve') renderHUD();
      return CP.lastSolve;
    } catch (e) {
      win?.close();
      setToast(`External link error: ${e.message || e}`);
      return null;
    }
  }

  async function handInClipboardToken() {
    const maze = getMaze(), S = getS();
    const spot = S?.here;
    if (!maze || !spot?.id) return setToast('Step onto the external ? task first.');
    let token = document.getElementById('token')?.value?.trim() || '';
    if (!token) {
      try { token = (await navigator.clipboard.readText()).trim(); } catch (_) {}
    }
    if (!token) return setToast('Copy the completion code from the external tab first.');
    try {
      const r = await maze.cmd({ t: 'token', spot: spot.id, token });
      if (r?.spot) {
        S.here = r.spot;
        const o = S.objs?.get(keyOf(S.me.x, S.me.y));
        if (o) o.status = r.spot.status;
        syncCompletedTasks(S);
      }
      setToast(r?.message || 'Code handed in!');
      renderHUD();
    } catch (e) {
      setToast(`Hand-in error: ${e.message || e}`);
    }
  }

  async function solveActiveTask({ autoTriggered = false, forceFresh = false } = {}) {
    const S = getS();
    let spot = S?.here;
    if (!spot || spot.type !== 'challenge') {
      if (!autoTriggered) setToast('Step onto a ? task (or press E) first.');
      return null;
    }
    const verbs = spot.verbs || [];

    // 1. Free initial die roll: roll automatically to reveal the task prompt, then continue solving!
    if (verbs.includes('roll') && !spot.rolls && !verbs.includes('answer')) {
      try {
        setToast(`Rolling die on "${spot.title}"...`);
        const r = await getMaze().cmd({ t: 'roll', spot: spot.id });
        if (r?.spot) {
          S.here = spot.bonusView ? { ...r.spot, bonusView: true } : r.spot;
          spot = S.here;
          setToast(`Rolled a ${r.die}! Solving revealed task...`);
        }
      } catch (e) {
        setToast(`Roll error: ${e.message || e}`);
        return null;
      }
    }

    const updatedVerbs = spot.verbs || [];

    // 2. External / Exam / Lab link tasks
    if (updatedVerbs.includes('link') && !updatedVerbs.includes('answer')) {
      if (autoTriggered) return null;
      return await handleExternalLinkTask(spot, { autoTriggered: false });
    }

    if (!updatedVerbs.includes('answer')) {
      if (!autoTriggered) setToast('No direct answer/link/roll action available on this task right now.');
      return null;
    }
    if (isTaskFinished(S, spot)) return null;

    const spotKey = `${spot.id}:L${spot.level || 0}:${spot.attempts || 0}`;
    if (!forceFresh && CP.solveCache.has(spotKey)) {
      const cached = CP.solveCache.get(spotKey);
      fillAnswerInput(cached.answer);
      CP.lastSolve = cached;
      setToast(`Loaded cached answer (0 tokens): ${cached.answer} — click Check (or ↻ to re-solve).`);
      if (CP.hudTab === 'solve') renderHUD();
      return cached;
    }
    if (autoTriggered && CP.autoSolvedKeys.has(spotKey)) return null;
    if (CP.solvingSpotKey === spotKey) return null;
    CP.solvingSpotKey = spotKey;
    if (autoTriggered) CP.autoSolvedKeys.add(spotKey);

    try {
      // Tier 1: Instant local deterministic solver (0ms, 0 tokens)
      let result = solveLocallySync(spot);
      let verified = result ? await verifyClientCheck(spot, result.answer) : null;
      if (verified === false) {
        const hit = await findSha256Variant(spot, result.answer);
        if (hit) { result.answer = hit; verified = true; }
        else result = null;
      }

      // Tier 2: High-Precision Agentic JS AI Solver
      if (!result && CP.ai.apiKey) {
        setToast(`Solving "${spot.title}" with Agentic JS AI...`);
        result = await callAgenticAI(spot);
        verified = await verifyClientCheck(spot, result.answer);

        if (verified === false) {
          // 0-token local SHA-256 format/rounding check first!
          const hit = await findSha256Variant(spot, result.answer);
          if (hit) {
            result.answer = hit;
            result.source += '+sha-fmt';
            verified = true;
          } else {
            // Up to 2 stateful self-corrections using exact SHA-256 oracle (0 server tries spent!)
            for (let retry = 1; retry <= 2 && verified === false; retry++) {
              setToast(`SHA-256 mismatch — self-correcting (${retry}/2)...`);
              result = await callAgenticAI(
                spot,
                `Your previous answer "${result.answer}" FAILED exact SHA-256 verification. Re-read every rule, edge case, indexing, and rounding requirement in SPOT, fix the bug in your JS code, and compute the exact answer.`,
                { preferSecondary: retry === 2, prevCode: result.code || '' }
              );
              verified = await verifyClientCheck(spot, result.answer);
              if (verified === false) {
                const hit2 = await findSha256Variant(spot, result.answer);
                if (hit2) { result.answer = hit2; result.source += '+sha-fmt'; verified = true; }
              }
            }
          }
        } else if (verified === null && result.agreed === false && result.altAnswer) {
          // Server-checked limited-try task where JS code and AI text disagreed -> run 1 independent tie-breaker!
          setToast(`Cross-checking "${spot.title}" (Code=${result.answer} vs AI=${result.altAnswer})...`);
          try {
            const tie = await callAgenticAI(
              spot,
              `An earlier run produced TWO conflicting candidates: Code gave "${result.answer}" while reasoning gave "${result.altAnswer}". Determine carefully which (if either) is right by writing clean verified JS directly over SPOT & INTEL.`,
              { preferSecondary: true, prevCode: result.code || '' }
            );
            if (tie?.answer) {
              const matchesPrimary = answersAgree(tie.answer, result.answer, spot);
              const matchesAlt = answersAgree(tie.answer, result.altAnswer, spot);
              result = {
                ...tie,
                agreed: matchesPrimary || matchesAlt || tie.agreed,
                source: `${tie.source} (2-model check)`,
              };
            }
          } catch (_) {}
        }
      }

      if (!result || !result.answer) {
        const msg = CP.ai.apiKey ? 'Could not solve automatically — click Copy Task.' : 'Add your AI Pipe token in the Solve tab for instant auto-solving.';
        CP.lastSolve = { spotId: spot.id, title: spot.title, answer: null, source: null, verified: null, error: msg, ts: new Date().toLocaleTimeString() };
        if (!autoTriggered) setToast(msg);
        if (CP.hudTab === 'solve') renderHUD();
        return null;
      }

      fillAnswerInput(result.answer);
      const nextStep = verified === true
        ? 'SHA-256 verified 100% — safe to click Check!'
        : verified === false
          ? 'WARNING: Failed SHA-256 check! Do NOT submit — click ↻ Re-solve or Copy Task.'
          : result.agreed === true
            ? 'JS Code & AI reasoning agree — review briefly and click Check.'
            : result.agreed === false
              ? `Caution: Code/AI differed (alt: ${result.altAnswer || 'n/a'}) — double-check before clicking Check!`
              : 'Review answer and click Check.';

      CP.lastSolve = {
        spotId: spot.id, title: spot.title, answer: result.answer,
        source: result.source, verified, agreed: result.agreed,
        confidence: result.confidence, nextStep,
        error: null, ts: new Date().toLocaleTimeString(),
      };
      if (verified !== false) CP.solveCache.set(spotKey, CP.lastSolve);

      const canAutoSubmit = CP.ai.autoSubmitVerified && verified === true;
      if (canAutoSubmit) {
        const sub = await submitSpotAnswer(spot, result.answer);
        setToast(`Auto-submitted "${result.answer}" (SHA-256 ✓): ${sub?.message || sub?.result || 'done'}`);
      } else {
        const badge = verified === true ? 'SHA-256 VERIFIED ✓' : verified === false ? 'SHA-256 MISMATCH ✗ — DO NOT SUBMIT' : result.agreed === true ? 'CODE+AI AGREE ✓' : result.source;
        setToast(`Filled: ${result.answer} [${badge}]`);
      }
      if (CP.hudTab === 'solve') renderHUD();
      return CP.lastSolve;
    } catch (e) {
      CP.lastSolve = { spotId: spot.id, title: spot.title, answer: null, source: null, verified: null, error: e.message || String(e), ts: new Date().toLocaleTimeString() };
      setToast(`Solve error: ${e.message || e}`);
      if (CP.hudTab === 'solve') renderHUD();
      return null;
    } finally {
      if (CP.solvingSpotKey === spotKey) CP.solvingSpotKey = null;
    }
  }

  // =========================================================================
  // 3. Universal Self-Adapting Forensics, Spot & WS Recorder
  // =========================================================================
  function recordWsMessage(m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'batch' && Array.isArray(m.m)) {
      m.m.forEach(recordWsMessage);
      return;
    }

    if (m.t === 'region' && m.region?.name) {
      const name = m.region.name;
      const standardKeys = new Set(['t', 'region', 'chat', 'text', 'sign']);
      const hiddenFields = {};
      for (const [k, v] of Object.entries(m)) {
        if (!standardKeys.has(k) && v !== undefined && v !== null) hiddenFields[k] = v;
      }
      const prev = CP.intel.rooms.get(name) || { room: name, sign: null, hiddenFields: {}, inspectText: null };
      const merged = {
        room: name,
        sign: m.sign ?? prev.sign,
        hiddenFields: { ...prev.hiddenFields, ...hiddenFields },
        inspectText: prev.inspectText,
        seenAt: new Date().toLocaleTimeString(),
      };
      CP.intel.rooms.set(name, merged);
      if (m.sign || Object.keys(hiddenFields).length) {
        CP.intel.events.push({ kind: 'room', room: name, sign: m.sign || null, hidden: hiddenFields, at: merged.seenAt });
        if (CP.intel.events.length > 200) CP.intel.events.shift();
      }
      return;
    }

    if (m.t === 'here' && m.spot) {
      captureSpotForensics(m.spot);
      if (m.spot.type === 'challenge' && CP.ai.autoSolveOnStep && !CP.exploring) {
        setTimeout(() => solveActiveTask({ autoTriggered: true }), 120);
      }
      return;
    }

    if (m.t && !STANDARD_WS_TYPES.has(m.t)) {
      CP.intel.unknownWs.push({ t: m.t, payload: m, at: new Date().toLocaleTimeString() });
      if (CP.intel.unknownWs.length > 50) CP.intel.unknownWs.shift();
      if (CP.hudTab === 'intel') renderHUD();
    }
  }

  async function captureSpotForensics(spot) {
    if (!spot?.id) return;
    const S = getS();
    const decodedFields = {};
    for (const [k, v] of Object.entries(spot)) {
      if (STANDARD_SPOT_KEYS.has(k) || v === undefined || v === null) continue;
      const dec = tryDecodeBase64(v);
      decodedFields[k] = dec !== null ? dec : v;
    }
    const isSpecial = spot.type === 'observe' || !STANDARD_OBJ_TYPES.has(spot.type) || Object.keys(decodedFields).length > 0 || spot.header;
    if (!isSpecial) return;

    const prev = CP.intel.spots.get(spot.id) || {
      id: spot.id, type: spot.type || 'unknown', title: spot.title || spot.label || spot.id,
      display: spot.display || null, decodedFields: {}, headers: null,
    };
    const rec = {
      ...prev,
      display: spot.display ?? prev.display,
      decodedFields: { ...prev.decodedFields, ...decodedFields },
      seenAt: new Date().toLocaleTimeString(),
    };
    CP.intel.spots.set(spot.id, rec);

    if (spot.header && !rec.headers && S?.world?.id && S?.token && typeof fetch === 'function') {
      try {
        const res = await fetch(`/maze/api/w/${encodeURIComponent(S.world.id)}/console`, {
          headers: { Authorization: `Bearer ${S.token}` },
        });
        const hdrs = {};
        res.headers.forEach((val, key) => {
          if (/^(x-|observatory|maze|sensor|reading|code|token|secret)/i.test(key)) hdrs[key] = val;
        });
        rec.headers = hdrs;
        CP.intel.spots.set(spot.id, rec);
      } catch (_) {}
    }
    if (CP.hudTab === 'intel') renderHUD();
  }

  function ensureWsObserver() {
    const S = getS();
    if (!S?.ws || S.ws === CP.attachedWs) return;
    if (CP.attachedWs && CP.wsListener) {
      try { CP.attachedWs.removeEventListener('message', CP.wsListener); } catch (_) {}
    }
    CP.wsListener = (e) => {
      if (typeof e.data === 'string' && e.data.startsWith('{')) {
        try { recordWsMessage(JSON.parse(e.data)); } catch (_) {}
      }
    };
    try {
      S.ws.addEventListener('message', CP.wsListener);
      CP.attachedWs = S.ws;
    } catch (_) {}
  }

  // =========================================================================
  // 4. Automatic Trap Warning Note + Dynamic Danger-Room Learning
  // =========================================================================
  async function checkAndAutoNoteTrap(S) {
    if (!S?.me) return false;
    const { x, y } = S.me;
    const k = keyOf(x, y);
    const obj = S.objs?.get(k);
    if (!obj || obj.type !== 'trap') return false;

    CP.confirmedTraps.add(k);

    if (!CP.autoNoteTraps) return false;
    if (CP.notedTraps.has(k) || hasTrapWarningNote(S, x, y)) {
      CP.notedTraps.add(k);
      return false;
    }
    CP.notedTraps.add(k);
    const trapTxt = String(S.trapNote?.text || '');
    const noteMsg = /meeting/i.test(trapTxt)
      ? '⚠ MEETING TRAP here (-1 min)! Avoid this square.'
      : /revolving/i.test(trapTxt)
        ? '⚠ REVOLVING DOOR trap here! Avoid this square.'
        : '⚠ TRAP here! Avoid this square.';
    try {
      await getMaze().cmd({ t: 'note', text: noteMsg });
      setToast(`Auto-noted trap at (${x},${y}) for other players!`);
      return true;
    } catch (_) {
      CP.notedTraps.delete(k);
      return false;
    }
  }

  function trapFreezeLeftMs(S) {
    if (!S?.trapNote?.until) return 0;
    return Math.max(0, S.trapNote.until - (Date.now() + (S.offset || 0)));
  }

  // =========================================================================
  // 5. Trap-Proof Dijkstra Pathfinding & Resilient Auto-Rerouting
  // =========================================================================
  function runDijkstra(S, start, { strictAvoidTraps = true } = {}) {
    const startKey = keyOf(start.x, start.y);
    const dist = new Map([[startKey, 0]]);
    const prev = new Map();
    const heap = [[0, startKey]];

    while (heap.length > 0) {
      let minIdx = 0;
      for (let i = 1; i < heap.length; i++) {
        if (heap[i][0] < heap[minIdx][0]) minIdx = i;
      }
      const [d, cur] = heap.splice(minIdx, 1)[0];
      if (d > (dist.get(cur) ?? Infinity)) continue;

      const { x, y } = parseKey(cur);
      for (const dir of DIRS) {
        const nx = x + dir.dx, ny = y + dir.dy;
        if (!isWalkable(S, nx, ny)) continue;
        // Known "!" traps are hard-blocked; squares that only have a warning NOTE are soft (cost 40). Hard-blocking
        // noted squares cut whole corridors in the practice maze -> "Could not reach ... safely" for reachable tasks.
        const hardTrap = isConfirmedTrap(S, nx, ny);
        const notedTrap = !hardTrap && hasTrapWarningNote(S, nx, ny);
        if (strictAvoidTraps && hardTrap) continue;

        const nk = keyOf(nx, ny);
        const stepCost = hardTrap ? 500 : notedTrap ? 40 : 1;
        const nd = d + stepCost;
        if (nd < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nd);
          prev.set(nk, cur);
          heap.push([nd, nk]);
        }
      }
    }
    return { dist, prev };
  }

  function buildPath(prev, startKey, targetKey) {
    if (startKey === targetKey) return [parseKey(startKey)];
    if (!prev.has(targetKey)) return null;
    const path = [];
    let cur = targetKey;
    while (cur && cur !== startKey) {
      path.push(parseKey(cur));
      cur = prev.get(cur);
    }
    path.push(parseKey(startKey));
    path.reverse();
    return path;
  }

  function pathCorners(path) {
    if (!path || path.length <= 2) return path || [];
    const pts = [path[0]];
    for (let i = 1; i < path.length - 1; i++) {
      const dx1 = path[i].x - path[i - 1].x, dy1 = path[i].y - path[i - 1].y;
      const dx2 = path[i + 1].x - path[i].x, dy2 = path[i + 1].y - path[i].y;
      if (dx1 !== dx2 || dy1 !== dy2) pts.push(path[i]);
    }
    pts.push(path[path.length - 1]);
    return pts;
  }

  function anyHazardNearPath(S, path) {
    if (!path || path.length < 2) return false;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of path) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    minX = Math.max(0, minX - 2); maxX = Math.min(S.W - 1, maxX + 2);
    minY = Math.max(0, minY - 2); maxY = Math.min(S.H - 1, maxY + 2);
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (isTrapHazard(S, x, y)) return true;
      }
    }
    return false;
  }

  function isRunCancelled(runKind, runId) {
    if (runId === null) return false;
    if (runKind === 'explore') return CP.exploreRunId !== runId;
    if (runKind === 'nav') return CP.navRunId !== runId;
    return false;
  }

  function stopNavigation(msg) {
    if (!CP.navigating) return;
    CP.navigating = false;
    CP.navRunId++;
    try { getMaze()?.cmd({ t: 'stop' }).catch(() => {}); } catch (_) {}
    if (msg) setToast(msg);
  }

  async function waitUntilStopped(S, runKind, runId, targetWp, remainingPath = [], { timeoutMs = 15000, earlyCorner = false } = {}) {
    const start = Date.now();
    const graceEnd = start + Math.min(140, Math.max(60, Math.floor((S.stepMs || 180) * 0.65)));
    while (Date.now() < graceEnd) {
      if (isRunCancelled(runKind, runId)) return 'cancelled';
      if (S.moving) break;
      if (targetWp && S.me.x === targetWp.x && S.me.y === targetWp.y) return 'arrived';
      if (trapFreezeLeftMs(S) > 0) { await checkAndAutoNoteTrap(S); return 'trapped'; }
      await new Promise((r) => setTimeout(r, 20));
    }

    while (Date.now() - start < timeoutMs) {
      if (isRunCancelled(runKind, runId)) return 'cancelled';
      if (remainingPath.length > 1) {
        const aheadHazard = remainingPath.some((p) => (p.x !== S.me.x || p.y !== S.me.y) && isConfirmedTrap(S, p.x, p.y));
        if (aheadHazard) {
          try { await getMaze().cmd({ t: 'stop' }); } catch (_) {}
          return 'reroute';
        }
      }
      if (isConfirmedTrap(S, S.me.x, S.me.y) || trapFreezeLeftMs(S) > 0) {
        await checkAndAutoNoteTrap(S);
        return 'trapped';
      }
      // Seamless arrival detection: don't wait for an extra tick once coordinates hit the waypoint
      if (targetWp && S.me.x === targetWp.x && S.me.y === targetWp.y) return 'arrived';
      if (earlyCorner && targetWp && (Math.abs(S.me.x - targetWp.x) + Math.abs(S.me.y - targetWp.y) === 0)) return 'arrived';
      if (!S.moving) {
        if (!targetWp || (S.me.x === targetWp.x && S.me.y === targetWp.y)) return 'arrived';
        return 'reroute';
      }
      await new Promise((r) => setTimeout(r, 30));
    }
    return 'timeout';
  }

  async function travelAlongPath(path, label = '', runId = null, { runKind = 'explore' } = {}) {
    const maze = getMaze();
    const S = getS();
    if (!maze || !S || !path || path.length < 2) return 'arrived';

    const goal = path[path.length - 1];
    CP.activePath = path;
    CP.activeTarget = { x: goal.x, y: goal.y, label };

    const useStraightSegments = anyHazardNearPath(S, path);

    if (!useStraightSegments) {
      S.travelTo = [goal.x, goal.y];
      await maze.cmd({ t: 'travel', x: goal.x, y: goal.y });
      if (runId !== null) {
        return await waitUntilStopped(S, runKind, runId, goal, path, {
          timeoutMs: Math.max(5000, path.length * (S.stepMs || 180) + 4000),
        });
      }
      return 'started';
    }

    const waypoints = pathCorners(path).slice(1);
    for (const wp of waypoints) {
      if (isRunCancelled(runKind, runId)) return 'cancelled';
      S.travelTo = [wp.x, wp.y];
      await maze.cmd({ t: 'travel', x: wp.x, y: wp.y });
      const st = await waitUntilStopped(S, runKind, runId, wp, path, { timeoutMs: 12000 });
      if (st !== 'arrived') return st;
    }
    return 'arrived';
  }

  async function navigateToGoal(goalX, goalY, label = '') {
    const S = getS();
    if (!S?.me || !S?.map) return false;
    stopExploring();
    stopNavigation();

    CP.navigating = true;
    const runId = ++CP.navRunId;
    const goalKey = keyOf(goalX, goalY);
    const niceLabel = label || `(${goalX},${goalY})`;

    try {
      for (let attempt = 0; attempt < 25; attempt++) {
        if (CP.navRunId !== runId) return false;
        if (S.me.x === goalX && S.me.y === goalY) {
          CP.activePath = [];
          setToast(`Arrived at ${niceLabel}!`);
          if (CP.ai.autoSolveOnStep && S.here?.type === 'challenge') {
            setTimeout(() => solveActiveTask({ autoTriggered: true }), 150);
          }
          return true;
        }

        await checkAndAutoNoteTrap(S);
        const freezeMs = trapFreezeLeftMs(S);
        if (freezeMs > 0) {
          setToast(`Trap noted! Waiting ${Math.ceil(freezeMs / 1000)}s then auto-resuming -> ${niceLabel}...`);
          await new Promise((r) => setTimeout(r, Math.min(900, freezeMs + 250)));
          continue;
        }

        const startKey = keyOf(S.me.x, S.me.y);
        const { dist, prev } = runDijkstra(S, S.me, { strictAvoidTraps: true });
        if (!dist.has(goalKey)) {
          setToast(`⚠ Blocked by trap — cannot reach ${niceLabel} safely (auto trap-proof).`);
          return false;
        }
        const path = buildPath(prev, startKey, goalKey);
        if (!path || path.length < 2) {
          setToast(`Cannot find safe path to ${niceLabel}.`);
          return false;
        }

        if (attempt === 0) setToast(`Walking ${path.length - 1} steps -> ${niceLabel}`);
        else setToast(`Rerouting (${path.length - 1} steps) -> ${niceLabel}...`);

        try {
          const st = await travelAlongPath(path, niceLabel, runId, { runKind: 'nav' });
          if (st === 'cancelled') return false;
          if (st === 'arrived' && S.me.x === goalX && S.me.y === goalY) {
            CP.activePath = [];
            setToast(`Arrived at ${niceLabel}!`);
            if (CP.ai.autoSolveOnStep && S.here?.type === 'challenge') {
              setTimeout(() => solveActiveTask({ autoTriggered: true }), 150);
            }
            return true;
          }
        } catch (err) {
          if (trapFreezeLeftMs(S) > 0 || /wait|trap|freeze|busy|move|cool|second/i.test(String(err?.message || ''))) {
            await checkAndAutoNoteTrap(S);
            await new Promise((r) => setTimeout(r, 700));
            continue;
          }
          setToast(err?.message || String(err));
          return false;
        }
      }
      setToast(`Paused navigation to ${niceLabel} after too many detours.`);
      return false;
    } finally {
      if (CP.navRunId === runId) CP.navigating = false;
    }
  }

  function getSpecialSpots(S) {
    if (!S?.objs) return [];
    const list = [];
    for (const o of S.objs.values()) {
      if (!STANDARD_OBJ_TYPES.has(o.type)) {
        list.push({ id: o.id, type: o.type, x: o.x, y: o.y, room: regionNameAt(S, o.x, o.y) });
      }
    }
    return list;
  }

  function findNearestReachableTileTo(S, dist, prev, startKey, tx, ty) {
    let bestKey = null, bestScore = Infinity;
    for (const [k, d] of dist.entries()) {
      const { x, y } = parseKey(k);
      const manhattan = Math.abs(x - tx) + Math.abs(y - ty);
      const score = manhattan * 10 + d * 0.1;
      if (score < bestScore) { bestScore = score; bestKey = k; }
    }
    if (!bestKey) return null;
    const p = buildPath(prev, startKey, bestKey);
    return { coord: parseKey(bestKey), path: p, steps: p ? p.length - 1 : 0 };
  }

  function getReachableTasks(S) {
    if (!S?.me || !S?.map) return [];
    syncCompletedTasks(S);
    let { dist, prev } = runDijkstra(S, S.me, { strictAvoidTraps: true });
    let fallback = null;
    const startKey = keyOf(S.me.x, S.me.y);
    const ledgerById = new Map((S.ledger || []).map((l) => [l.id, l]));
    const nowServer = Date.now() + (S.offset || 0);
    const list = [];

    for (const o of S.objs.values()) {
      if (o.type !== 'challenge') continue;
      const led = ledgerById.get(o.id);
      if (isTaskFinished(S, o, led)) continue;
      const k = keyOf(o.x, o.y);
      let useDist = dist, usePrev = prev;
      let walled = false;
      let near = null;
      if (!useDist.has(k)) {
        if (!fallback) fallback = runDijkstra(S, S.me, { strictAvoidTraps: false });
        if (fallback.dist.has(k)) {
          useDist = fallback.dist; usePrev = fallback.prev;
        } else {
          walled = true;
          near = findNearestReachableTileTo(S, dist, prev, startKey, o.x, o.y);
        }
      }
      const d = walled ? 9999 : useDist.get(k);
      const solves = o.solves ?? 0;
      const marks = led?.max ?? null;
      const path = walled ? (near?.path || null) : buildPath(usePrev, startKey, k);
      const steps = walled ? (near?.steps ?? 999) : (path ? path.length - 1 : d);
      const onCooldown = Boolean(o.cooldown_until && o.cooldown_until > nowServer);
      const easeBonus = Math.min(18, solves * 1.5);
      const markBonus = marks ? marks * 3 : 0;
      const rewardBonus = o.reward ? 6 : 0;
      const cooldownPenalty = onCooldown ? 120 : 0;
      const priority = d - easeBonus - markBonus - rewardBonus + cooldownPenalty;
      list.push({
        id: o.id, x: o.x, y: o.y, steps, cost: d,
        sec: Math.round((steps * (S.stepMs || 180)) / 100) / 10,
        solves, marks, level: led?.level || o.level || null,
        title: led?.title || `Task (${o.x},${o.y})`,
        room: regionNameAt(S, o.x, o.y),
        walled,
        nearCoord: near?.coord || null,
        onCooldown,
        status: led?.status || o.status || 'open',
        priority, path,
      });
    }
    list.sort((a, b) => a.priority - b.priority);
    return list;
  }

  function findBestTarget(S, mode) {
    if (!S?.me || !S?.map) return null;
    const { dist, prev } = runDijkstra(S, S.me, { strictAvoidTraps: true });
    const startKey = keyOf(S.me.x, S.me.y);

    if (mode === 'task') {
      const tasks = getReachableTasks(S).filter((t) => !t.walled && t.path);
      if (!tasks.length) return null;
      return { x: tasks[0].x, y: tasks[0].y, path: tasks[0].path, label: tasks[0].title, steps: tasks[0].steps };
    }

    if (mode === 'gift') {
      const cands = [];
      for (const o of S.objs.values()) {
        if ((o.type !== 'perk' || o.claimed) && o.type !== 'donation') continue;
        const k = keyOf(o.x, o.y);
        if (dist.has(k)) {
          const lbl = o.type === 'donation' ? `Donation ♥ (${o.x},${o.y})` : `Gift $ (${o.x},${o.y})`;
          cands.push({ x: o.x, y: o.y, cost: dist.get(k) + (o.type === 'donation' ? 3 : 0), k, label: lbl });
        }
      }
      cands.sort((a, b) => a.cost - b.cost);
      if (!cands.length) return null;
      const b = cands[0];
      const path = buildPath(prev, startKey, b.k);
      return { x: b.x, y: b.y, path, label: b.label, steps: path.length - 1 };
    }

    if (mode === 'frontier') {
      const cands = [];
      for (let y = 0; y < S.H; y++) {
        for (let x = 0; x < S.W; x++) {
          const k = keyOf(x, y);
          if (k === startKey || !dist.has(k) || isTrapHazard(S, x, y)) continue;
          let unseen = 0;
          for (const d of DIRS) {
            const nx = x + d.dx, ny = y + d.dy;
            if (nx >= 0 && ny >= 0 && nx < S.W && ny < S.H && tileCode(S, nx, ny) === CODE.UNKNOWN) unseen++;
          }
          if (unseen > 0) {
            const dCost = dist.get(k);
            const inRoomPenalty = regionAt(S, x, y) ? 0.6 : 0;
            cands.push({ x, y, k, score: dCost + inRoomPenalty - unseen * 0.4, cost: dCost, unseen });
          }
        }
      }
      cands.sort((a, b) => a.score - b.score);
      if (!cands.length) return null;
      const b = cands[0];
      const path = buildPath(prev, startKey, b.k);
      return { x: b.x, y: b.y, path, label: `Frontier (${b.x},${b.y})`, steps: path.length - 1 };
    }

    if (mode === 'social') {
      const cands = [];
      for (const r of S.regions.values()) {
        if (!r.market) continue;
        for (let y = r.y; y < r.y + r.h; y++) {
          for (let x = r.x; x < r.x + r.w; x++) {
            const k = keyOf(x, y);
            if (dist.has(k)) cands.push({ x, y, k, cost: dist.get(k), label: r.name });
          }
        }
      }
      for (let y = 0; y < S.H; y++) {
        for (let x = 0; x < S.W; x++) {
          if (S.map[y * S.W + x] === CODE.PAD) {
            const k = keyOf(x, y);
            if (dist.has(k)) cands.push({ x, y, k, cost: dist.get(k), label: `Team Pad (${x},${y})` });
          }
        }
      }
      cands.sort((a, b) => a.cost - b.cost);
      if (!cands.length) return null;
      const b = cands[0];
      const path = buildPath(prev, startKey, b.k);
      return { x: b.x, y: b.y, path, label: b.label, steps: path.length - 1 };
    }
    return null;
  }

  // =========================================================================
  // 6. Non-Stop Trap-Proof "Explore All"
  // =========================================================================
  function stopExploring(msg) {
    if (!CP.exploring) return;
    CP.exploring = false;
    CP.exploreRunId++;
    try { getMaze()?.cmd({ t: 'stop' }).catch(() => {}); } catch (_) {}
    if (msg) setToast(msg);
    renderHUD();
  }

  // ── New-tab task collector ────────────────────────────────────────────────
  // Tasks whose map object has kind 'x' open in a new tab (labs like Food stall, Puzzle table, ...). The server only
  // hands out the link while you stand on the task ("not_here" otherwise) and browsers block window.open without a click,
  // so while exploring we detour onto each nearby 'x' task, ask for its link, and list it in the Nav tab as a plain
  // <a target=_blank> you click later. Links carry your personal ticket (labs: ~2 h): never paste them anywhere.
  const LINKS = { got: new Map(), failed: new Set() }; // id -> { title, url, lab, at }
  function nextExternalTask(S, maxSteps = 60) {
    const cands = [...S.objs.values()].filter((o) => o.type === 'challenge' && o.kind === 'x' && !LINKS.got.has(o.id) && !LINKS.failed.has(o.id) && !isTaskFinished(S, o));
    if (!cands.length) return null;
    const { dist, prev } = runDijkstra(S, S.me, { strictAvoidTraps: true });
    const startKey = keyOf(S.me.x, S.me.y);
    let best = null;
    for (const o of cands) { const d = dist.get(keyOf(o.x, o.y)); if (d !== undefined && d <= maxSteps && (!best || d < best.d)) best = { o, d }; }
    if (!best) return null;
    return { o: best.o, path: buildPath(prev, startKey, keyOf(best.o.x, best.o.y)) };
  }
  async function collectExternalLink(S, ext, runId) {
    const { o, path } = ext;
    if (path && path.length > 1) {
      const st = await travelAlongPath(path, o.title, runId, { runKind: 'explore' });
      if (st !== 'arrived') return st;
    }
    await sleep(500);
    if (S.me.x !== o.x || S.me.y !== o.y) return 'reroute';
    const here = S.here;
    if (!here?.verbs?.includes('link')) { LINKS.failed.add(o.id); return 'arrived'; }
    try {
      const r = await getMaze().cmd({ t: 'link', spot: here.id || o.id });
      LINKS.got.set(o.id, { title: here.title || o.title, url: new URL(r.url, location.origin).href, lab: here.lab || null, at: new Date().toLocaleTimeString() });
      setToast(`Collected new-tab task "${here.title || o.title}" — Nav tab → Open when you are ready.`);
      if (CP.hudTab === 'nav') renderHUD();
    } catch (e) { LINKS.failed.add(o.id); setToast(`Could not get link for "${o.title}": ${e.message || e}`); }
    return 'arrived';
  }

  async function startExploring() {
    const S = getS();
    if (!S?.me || !S?.map) return setToast('Enter a maze first.');
    stopNavigation();
    CP.exploring = true;
    const runId = ++CP.exploreRunId;
    for (const o of S.objs.values()) CP.seenAlertSpots.add(o.id);
    setToast('Exploring all trap-free paths non-stop (Esc or WASD to stop)...');
    renderHUD();

    try {
      while (CP.exploring && CP.exploreRunId === runId) {
        syncCompletedTasks(S);
        learnFromCurrentTile(S);
        await checkAndAutoNoteTrap(S);
        const freezeMs = trapFreezeLeftMs(S);
        if (freezeMs > 0) {
          setToast(`Trap noted! Waiting ${Math.ceil(freezeMs / 1000)}s then resuming Explore All...`);
          await new Promise((r) => setTimeout(r, Math.min(900, freezeMs + 250)));
          continue;
        }

        if (CP.pauseOnSpot) {
          for (const o of S.objs.values()) {
            if (!CP.seenAlertSpots.has(o.id) && ((o.type === 'challenge' && !isTaskFinished(S, o)) || (o.type === 'perk' && !o.claimed))) {
              CP.seenAlertSpots.add(o.id);
              stopExploring(`Found new ${o.type === 'challenge' ? '? Task' : '$ Gift'} at (${o.x},${o.y})!`);
              return;
            }
          }
        }

        const ext = nextExternalTask(S);
        if (ext) {
          try { await collectExternalLink(S, ext, runId); }
          catch (err) { LINKS.failed.add(ext.o.id); }
          continue;
        }

        const target = findBestTarget(S, 'frontier');
        if (!target) {
          stopExploring('All reachable trap-free paths explored!');
          return 'done';
        }

        const hopPath = target.path.length > 13 ? target.path.slice(0, 13) : target.path;

        try {
          const st = await travelAlongPath(hopPath, target.label, runId, { runKind: 'explore' });
          if (st === 'trapped') {
            await checkAndAutoNoteTrap(S);
            continue;
          }
        } catch (err) {
          if (trapFreezeLeftMs(S) > 0 || /wait|trap|freeze|busy|move|cool|second/i.test(String(err?.message || ''))) {
            await checkAndAutoNoteTrap(S);
            setToast(`Waiting briefly (${err?.message || 'cooldown'}) then continuing Explore All...`);
            await new Promise((r) => setTimeout(r, 850));
            continue;
          }
          throw err;
        }
        await new Promise((r) => setTimeout(r, 15));
      }
    } catch (e) {
      stopExploring(`Explorer paused: ${e.message || e}`);
    }
  }

  // =========================================================================
  // 7. Copiers & Team Map Share
  // =========================================================================
  async function copyActiveTask() {
    const S = getS();
    const h = S?.here;
    if (!h || h.type !== 'challenge') {
      return setToast('Step onto a ? task (or press E) first.');
    }
    const lines = [
      h.forensics
        ? 'Solve this TDS ROE Maze Forensics task accurately. Output ONLY one answer per line in exact order.'
        : 'Solve this TDS ROE Maze task accurately. Put the EXACT final answer on line 1 (matching the required format), then a brief 2-line check.',
      `Title: ${h.title}${h.level ? ` (Level ${h.level})` : ''}`,
      `Marks: ${h.marks} | Answer Type: ${h.answer_type || 'text'} | Kind: ${h.kind}`,
      h.policy ? `Policy: ${h.policy}` : '',
      '---',
      h.text || '',
      h.prompt ? `\nPrompt:\n${h.prompt}` : '',
      h.hints?.length ? `\nHints:\n- ${h.hints.join('\n- ')}` : '',
    ].filter(Boolean).join('\n');
    await navigator.clipboard.writeText(lines);
    setToast(`Copied "${h.title}" to clipboard!`);
  }

  async function copyAllIntel() {
    const S = getS();
    const payload = {
      rooms: [...CP.intel.rooms.values()],
      spots: [...CP.intel.spots.values()],
      specialSpotsOnMap: getSpecialSpots(S),
      unknownWsMessages: CP.intel.unknownWs,
      recentEvents: CP.intel.events.slice(-40),
    };
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setToast(`Copied Intel (${payload.rooms.length} rooms, ${payload.spots.length} spots) to clipboard!`);
  }

  async function copySignedResult() {
    const maze = getMaze();
    if (!maze) return;
    try {
      setToast('Fetching signed result...');
      const r = await maze.cmd({ t: 'receipt' });
      await navigator.clipboard.writeText(r.receipt);
      setToast(`Copied signed result (${r.claims?.total ?? 0} marks) — paste in exam & Save!`);
    } catch (e) {
      setToast(`Result error: ${e.message || e}`);
    }
  }

  async function exportTeamMap() {
    const S = getS();
    if (!S?.map) return setToast('No map loaded yet.');
    const walls = [], walkable = [];
    for (let y = 0; y < S.H; y++) {
      for (let x = 0; x < S.W; x++) {
        const c = S.map[y * S.W + x];
        if (c === CODE.WALL) walls.push(`${x},${y}`);
        else if (c !== CODE.UNKNOWN) walkable.push(`${x},${y}`);
      }
    }
    const ledgerById = new Map((S.ledger || []).map((l) => [l.id, l]));
    const traps = [...S.objs.values()].filter((o) => o.type === 'trap').map((o) => ({ x: o.x, y: o.y, id: o.id }));
    for (const [k] of S.notes || []) {
      const { x, y } = parseKey(k);
      if (hasTrapWarningNote(S, x, y) && !traps.some((t) => t.x === x && t.y === y)) {
        traps.push({ x, y, id: `noted-${k}` });
      }
    }
    const payload = {
      version: 4,
      world: S.world?.id || 'unknown',
      w: S.W, h: S.H,
      exportedAt: new Date().toISOString(),
      player: S.me ? { x: S.me.x, y: S.me.y } : null,
      walls, walkable,
      tasks: [...S.objs.values()].filter((o) => o.type === 'challenge').map((o) => ({
        x: o.x, y: o.y, id: o.id, solves: o.solves ?? 0,
        title: ledgerById.get(o.id)?.title || '',
        marks: ledgerById.get(o.id)?.max ?? null,
      })),
      gifts: [...S.objs.values()].filter((o) => o.type === 'perk' || o.type === 'donation').map((o) => ({ x: o.x, y: o.y, id: o.id, type: o.type })),
      special: getSpecialSpots(S),
      dice: [...S.objs.values()].filter((o) => o.type === 'dice').map((o) => ({ x: o.x, y: o.y, id: o.id })),
      traps,
      doors: [...S.doors.values()],
      regions: [...S.regions.values()],
    };
    await navigator.clipboard.writeText(JSON.stringify(payload));
    setToast(`Exported map (${payload.tasks.length} tasks, ${payload.traps.length} traps) to clipboard!`);
  }

  function importTeamMap() {
    const raw = window.prompt('Paste teammate Map JSON to overlay on your map:');
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      if (!CP.sharedMap) {
        CP.sharedMap = { tasks: [], gifts: [], traps: [], walls: new Set() };
      }
      const addUnique = (arr, items) => {
        const seen = new Set(arr.map((i) => `${i.x},${i.y}`));
        for (const it of items || []) {
          const k = `${it.x},${it.y}`;
          if (!seen.has(k)) { seen.add(k); arr.push(it); }
        }
      };
      addUnique(CP.sharedMap.tasks, data.tasks);
      addUnique(CP.sharedMap.gifts, data.gifts);
      addUnique(CP.sharedMap.traps, data.traps);
      for (const w of data.walls || []) CP.sharedMap.walls.add(w);
      setToast(`Merged team map: ${CP.sharedMap.tasks.length} tasks, ${CP.sharedMap.traps.length} traps overlaid!`);
      renderHUD();
    } catch (e) {
      setToast(`Invalid JSON: ${e.message}`);
    }
  }

  // =========================================================================
  // 7b. Autonomous Agent: explore the whole map first, then keep solving tasks by itself
  // =========================================================================
  // Phase 1 "explore": Explore All until no unexplored trap-free frontier is left (no solving yet).
  // Phase 2 "solve": repeat { pick best reachable task -> walk there -> solve -> submit only if confident }.
  // Never automates the Google "Confirm it's you" step-up (pauses and tells you). Anything it is not confident
  // about goes to the "Needs you" list with the answer pre-filled, instead of burning a limited try.
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  CP.agent = {
    running: false, paused: false, runId: 0, phase: 'idle', startedAt: 0, idle: 0,
    aggressive: false,            // also submit single-source (unverified) answers
    log: [],
    skipped: new Set(),           // tasks you took ("Mine") — agent never touches them
    needsYou: new Map(),          // id -> { title, why, at }
    holdUntil: new Map(),         // id -> timestamp: temporary back-off
    reopened: new Set(),          // ids re-opened for a next level (do not re-add from peers' "done")
    current: null,                // task id the agent is working on (broadcast as its claim)
    submitted: 0, solved: 0,
  };

  const isStepUp = (e) => e?.code === 'step_up_required' || /step.?up|confirm it/i.test(String(e?.message || ''));
  const agentActive = (runId) => CP.agent.running && CP.agent.runId === runId;
  const timeLeftMs = (S) => (S?.clock ? Math.max(0, S.clock.ends_at - (Date.now() + (S.offset || 0))) : Infinity);

  function agentLog(msg) {
    const a = CP.agent;
    a.log.push(`${new Date().toLocaleTimeString()}  ${msg}`);
    if (a.log.length > 120) a.log.shift();
    setToast(`🤖 ${msg}`);
    updateAgentLive();
  }

  function updateAgentLive() {
    const st = document.getElementById('cp-ag-status'), lg = document.getElementById('cp-ag-log');
    if (!st || !lg) return;
    const a = CP.agent, S = getS();
    const found = S?.objs ? [...S.objs.values()].filter((o) => o.type === 'challenge').length : 0;
    const finished = S?.objs ? [...S.objs.values()].filter((o) => o.type === 'challenge' && CP.completedTaskIds.has(o.id)).length : 0;
    const mins = a.running ? Math.floor((Date.now() - a.startedAt) / 60000) : 0;
    st.innerHTML = a.running
      ? `<b style="color:${a.paused ? '#fbbf24' : '#4ade80'}">${a.paused ? '⏸ PAUSED' : '● WORKING'}</b> · phase: <b>${a.phase}</b> · ${mins}m<br>Tasks found <b>${found}</b> · done <b>${finished}</b> · submitted by agent <b>${a.submitted}</b> · needs you <b>${[...a.needsYou.keys()].filter((id) => !CP.completedTaskIds.has(id)).length}</b>`
      : `Idle. Tasks found <b>${found}</b> · done <b>${finished}</b>`;
    lg.innerHTML = a.log.slice(-14).reverse().map((l) => `<div>${esc(l)}</div>`).join('') || 'No activity yet.';
  }

  function pauseAgent(msg) {
    const a = CP.agent;
    if (!a.running || a.paused) return;
    a.paused = true;
    stopExploring();
    stopNavigation();
    agentLog(msg || 'Paused.');
    renderHUD();
  }

  function resumeAgent() {
    const a = CP.agent;
    if (!a.running || !a.paused) return;
    a.paused = false;
    agentLog('Resumed.');
    renderHUD();
  }

  function stopAgent(msg) {
    const a = CP.agent;
    if (!a.running) return;
    a.running = false; a.paused = false; a.phase = 'idle';
    a.runId++;
    stopExploring();
    stopNavigation();
    agentLog(msg || 'Agent stopped.');
    renderHUD();
  }

  async function agentWaitFor(cond, timeoutMs) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try { if (cond()) return true; } catch (_) {}
      await sleep(120);
    }
    return false;
  }

  // Tasks already marked done whose next level may have appeared at the same spot.
  function pickRevisit(S) {
    const ag = CP.agent, now = Date.now();
    const { dist } = runDijkstra(S, S.me, { strictAvoidTraps: true });
    const ledgerById = new Map((S.ledger || []).map((l) => [l.id, l]));
    const cands = [];
    for (const o of S.objs.values()) {
      if (o.type !== 'challenge' || !CP.completedTaskIds.has(o.id)) continue;
      if (ag.skipped.has(o.id) || ag.needsYou.has(o.id) || claimedByPeer(o.id) || (ag.holdUntil.get(o.id) || 0) > now) continue;
      if (o.cap_left === 0 && !o.after) continue;
      const k = keyOf(o.x, o.y);
      if (!dist.has(k)) continue;
      cands.push({ id: o.id, x: o.x, y: o.y, title: ledgerById.get(o.id)?.title || `Task (${o.x},${o.y})`, cost: dist.get(k) });
    }
    cands.sort((p, q) => p.cost - q.cost);
    return cands[0] || null;
  }

  async function agentSolveHere(spot, target) {
    const ag = CP.agent;
    const title = spot.title || target.title;
    const hold = (ms = 60000) => ag.holdUntil.set(spot.id, Date.now() + ms);
    const needs = (why) => {
      // x/y + any pre-computed answer travel to the manual tab (hand-off, see 7c)
      const answer = CP.lastSolve?.spotId === spot.id ? (CP.lastSolve.answer || '') : '';
      ag.needsYou.set(spot.id, { title, why, at: new Date().toLocaleTimeString(), x: spot.x ?? target.x, y: spot.y ?? target.y, answer });
      agentLog(`Needs you: "${title}" — ${why}`);
    };

    const savedAuto = CP.ai.autoSubmitVerified;
    CP.ai.autoSubmitVerified = false;           // the agent alone decides when to submit
    let ls = null;
    try { ls = await solveActiveTask({ autoTriggered: false, forceFresh: false }); }
    catch (e) {
      if (isStepUp(e)) { pauseAgent('The maze wants "Confirm it\'s you". Do the Google sign-in in the maze tab yourself, then click Resume.'); return; }
      ls = null;
    } finally { CP.ai.autoSubmitVerified = savedAuto; }

    if (!ls) {
      const verbs = getS()?.here?.verbs || [];
      if (!verbs.includes('answer')) { hold(); agentLog(`"${title}" has nothing to answer right now — will retry later.`); return; }
      return needs(CP.lastSolve?.error || 'could not solve automatically');
    }
    if (/lab|cross-origin|manual/.test(ls.source || '')) return needs('external/lab task — open and finish it yourself');
    if (ls.error || !ls.answer) return needs(ls.error || 'no answer produced');

    const sure = ls.verified === true
      || (ls.verified === null && (ls.confidence ?? 0) >= 0.9 && (ls.agreed === true || /^local:/.test(ls.source || '')))
      || (ag.aggressive && ls.verified !== false);
    if (!sure) {
      const why = ls.verified === false ? 'failed the SHA-256 check'
        : ls.agreed === false ? 'code and AI disagree'
          : 'only one unverified source';
      return needs(`answer "${ls.answer}" is filled in but ${why} — check it and click Check yourself`);
    }

    try {
      const r = await submitSpotAnswer(spot, ls.answer);
      ag.submitted++;
      if (r?.spot?.status === 'solved') ag.solved++;
      agentLog(`Submitted "${title}": ${ls.answer} → ${r?.message || r?.result || r?.spot?.status || 'sent'}`);
      await sleep(600);
      syncCompletedTasks(getS());
    } catch (e) {
      if (isStepUp(e)) { pauseAgent('The maze wants "Confirm it\'s you" before submitting. Do the Google sign-in yourself, then click Resume.'); return; }
      hold();
      agentLog(`Submit error on "${title}": ${e?.message || e?.code || e}`);
    }
  }

  async function startAgent() {
    const ag = CP.agent;
    const S0 = getS();
    if (!S0?.me || !S0?.map) return setToast('Enter a maze first.');
    if (ag.running) return;
    ag.running = true; ag.paused = false; ag.phase = 'explore'; ag.startedAt = Date.now(); ag.idle = 0;
    const runId = ++ag.runId;
    renderHUD();
    agentLog('Phase 1: exploring the whole map before solving anything...');

    try {
      while (agentActive(runId)) {
        while (agentActive(runId) && ag.paused) await sleep(400);
        if (!agentActive(runId)) break;

        if (ag.phase === 'explore') {
          const r = await startExploring();
          if (!agentActive(runId)) break;
          if (ag.paused) continue;                         // paused mid-explore: re-enter after Resume
          const S1 = getS();
          const n = S1?.objs ? [...S1.objs.values()].filter((o) => o.type === 'challenge').length : 0;
          agentLog(r === 'done' ? `Map explored: ${n} tasks found. Phase 2: solving.` : `Exploring ended early: ${n} tasks found. Phase 2: solving.`);
          ag.phase = 'solve';
          continue;
        }

        const S = getS();
        ag.current = null;
        if (!S?.me) { await sleep(1000); continue; }
        if (timeLeftMs(S) <= 0) { agentLog('Time is up. Click Copy Result and paste it into the exam page.'); break; }
        syncCompletedTasks(S);
        const now = Date.now();
        const fresh = getReachableTasks(S).filter((t) => !t.walled && !t.onCooldown
          && !ag.skipped.has(t.id) && !ag.needsYou.has(t.id) && !claimedByPeer(t.id) && (ag.holdUntil.get(t.id) || 0) <= now);
        let target = fresh[0] || null;
        let revisit = false;
        if (!target) { target = pickRevisit(S); revisit = Boolean(target); }

        if (!target) {
          ag.idle++;
          if (ag.idle % 6 === 1) agentLog(`Nothing open right now (${ag.needsYou.size} need you). Waiting for new levels / cooldowns...`);
          if (ag.idle >= 12) { ag.idle = 0; ag.phase = 'explore'; agentLog('Quiet for a while: re-scanning the map for anything new.'); }
          await sleep(5000);
          continue;
        }
        ag.idle = 0;
        ag.current = target.id;

        agentLog(`${revisit ? 'Revisiting (next level?)' : 'Heading to'} "${target.title}"${target.steps ? ` (${target.steps} steps)` : ''}...`);
        const ok = await navigateToGoal(target.x, target.y, target.title);
        if (!agentActive(runId)) break;
        if (ag.paused) continue;
        if (!ok) { ag.holdUntil.set(target.id, Date.now() + 60000); agentLog(`Could not reach "${target.title}" safely — backing off 60s.`); continue; }

        await agentWaitFor(() => getS()?.here?.id === target.id, 4000);
        const spot = getS()?.here;
        if (!spot || spot.id !== target.id) { ag.holdUntil.set(target.id, Date.now() + 60000); continue; }
        if (revisit) {
          if (['solved', 'pending', 'failed'].includes(spot.status)) { ag.holdUntil.set(target.id, Date.now() + 90000); continue; }
          CP.completedTaskIds.delete(spot.id);
          ag.reopened.add(spot.id);
        }
        agentLog(`Solving "${spot.title || target.title}"${spot.level ? ` (level ${spot.level})` : ''}...`);
        await agentSolveHere(spot, target);
      }
    } catch (e) {
      agentLog(`Agent error: ${e?.message || e?.code || e}`);
    } finally {
      if (agentActive(runId)) { ag.running = false; ag.phase = 'idle'; renderHUD(); }
    }
  }

  // =========================================================================
  // 7c. Cross-tab sync (BroadcastChannel, same browser): shared outline, shared "done", tasks claimed by the other tab
  // =========================================================================
  // Every co-pilot tab broadcasts: its role (agent/manual), position, marks, the task it is standing on / working on
  // (a "claim"), finished task ids, trap tiles, and the map tiles it has seen. Other tabs merge that in:
  //  - tiles seen by the other tab count as known here (pathing + Explore All + drawn on the overlay)
  //  - tasks finished in the other tab are finished here too
  //  - a task the other tab is on is claimed, so the agent skips it automatically
  // handoff: "Needs you" tasks from the agent tab, shown (and optionally auto-opened) in the manual tab
  const SYNC = { id: Math.random().toString(36).slice(2, 8), ch: null, peers: new Map(), tiles: new Map(), sent: new Map(), helloSent: false, last: 0, handoff: new Map(), autoOpen: true, lastKey: 0, opening: false };

  function tileCode(S, x, y) {
    const i = y * S.W + x;
    const c = S.map[i];
    if (c !== CODE.UNKNOWN) return c;
    return SYNC.tiles.get(i) ?? CODE.UNKNOWN;
  }

  const syncWorld = () => getS()?.world?.id || null;

  function syncMerge(msg) {
    if (!msg || msg.from === SYNC.id) return;
    if (msg.hello) { SYNC.sent.clear(); return; }          // a new tab joined: resend everything we know
    if (msg.world !== syncWorld()) return;
    SYNC.peers.set(msg.from, { role: msg.role, pos: msg.pos, claim: msg.claim, total: msg.total, ts: Date.now() });
    for (const id of msg.done || []) if (!CP.agent.reopened.has(id)) CP.completedTaskIds.add(id);
    for (const k of msg.traps || []) CP.confirmedTraps.add(k);
    for (const [i, c] of msg.tiles || []) SYNC.tiles.set(i, c);
    if (msg.role === 'agent' && !CP.agent.running) {
      const live = new Set();
      for (const n of msg.needs || []) {
        live.add(n.id);
        if (CP.completedTaskIds.has(n.id) || SYNC.handoff.has(n.id)) continue;
        SYNC.handoff.set(n.id, n);
        setToast(`Agent tab needs you: "${n.title}" (${n.x},${n.y}) — see 🤖 tab`);
        if (CP.hudTab === 'agent') renderHUD();
      }
      for (const id of [...SYNC.handoff.keys()]) if (!live.has(id) || CP.completedTaskIds.has(id)) SYNC.handoff.delete(id);
    }
  }

  // Manual tab: walk to a handed-off task and pre-fill the agent's answer (you still click Check yourself).
  async function openHandoff(n) {
    if (!n || SYNC.opening) return;
    SYNC.opening = true;
    try {
      const ok = await navigateToGoal(n.x, n.y, n.title);
      if (ok && n.answer) { await sleep(500); fillAnswerInput(n.answer); setToast(`At "${n.title}". Agent's answer filled in: ${n.answer} — check it, then click Check.`); }
      else if (ok) setToast(`At "${n.title}". The agent had no answer: ${n.why}`);
    } finally { SYNC.opening = false; }
  }

  // Auto-open: only in a tab without the agent, when you are idle (no key for 15 s, not walking, not on an open task).
  function maybeAutoOpenHandoff() {
    const S = getS();
    if (!SYNC.autoOpen || CP.agent.running || SYNC.opening || CP.navigating || CP.exploring || !S?.me) return;
    if (Date.now() - SYNC.lastKey < 15000) return;
    if (S.here?.type === 'challenge' && !isTaskFinished(S, S.here)) return;
    const open = [...SYNC.handoff.values()].filter((n) => !CP.completedTaskIds.has(n.id));
    if (!open.length) return;
    open.sort((a, b) => (Math.abs(a.x - S.me.x) + Math.abs(a.y - S.me.y)) - (Math.abs(b.x - S.me.x) + Math.abs(b.y - S.me.y)));
    openHandoff(open[0]);
  }

  function syncInit() {
    try {
      SYNC.ch = new BroadcastChannel('roe-copilot-v1');
      SYNC.ch.onmessage = (e) => { try { syncMerge(e.data); } catch (_) {} };
    } catch (_) { SYNC.ch = null; }
  }

  function syncSend() {
    const S = getS();
    if (!SYNC.ch || !S?.me || !S?.map || !syncWorld()) return;
    if (!SYNC.helloSent) { SYNC.ch.postMessage({ hello: true, from: SYNC.id }); SYNC.helloSent = true; }
    const tiles = [];
    for (let i = 0; i < S.map.length; i++) {
      const c = S.map[i];
      if (c !== CODE.UNKNOWN && SYNC.sent.get(i) !== c) { tiles.push([i, c]); SYNC.sent.set(i, c); }
    }
    const here = S.here;
    SYNC.ch.postMessage({
      from: SYNC.id, world: syncWorld(),
      role: CP.agent.running ? 'agent' : 'manual',
      pos: { x: S.me.x, y: S.me.y }, total: S.total ?? 0,
      claim: CP.agent.running ? (CP.agent.current || null) : (here?.type === 'challenge' ? here.id : null),
      done: [...CP.completedTaskIds], traps: [...CP.confirmedTraps], tiles,
      needs: CP.agent.running ? [...CP.agent.needsYou].filter(([id]) => !CP.completedTaskIds.has(id)).map(([id, n]) => ({ id, ...n })) : [],
    });
  }

  function livePeers() {
    const now = Date.now();
    for (const [id, p] of SYNC.peers) if (now - p.ts > 8000) SYNC.peers.delete(id);
    return [...SYNC.peers.values()];
  }

  function claimedByPeer(taskId) {
    const now = Date.now();
    for (const p of SYNC.peers.values()) if (p.claim === taskId && now - p.ts < 15000) return true;
    return false;
  }

  function syncPeerLine() {
    const ps = livePeers();
    if (!ps.length) return '';
    return ps.map((p) => `<br><span style="color:#fb923c">Other tab: ${p.role}${p.pos ? ` @(${p.pos.x},${p.pos.y})` : ''} · marks ${p.total ?? '?'}${p.claim ? ' · on a task' : ''}</span>`).join('');
  }

  // =========================================================================
  // 8. Live Canvas Overlay (Pixel-Synced via window.maze.tileToClient)
  // =========================================================================
  function mountOverlay() {
    const mapCanvas = document.getElementById('map');
    if (!mapCanvas) return;
    const parent = mapCanvas.parentElement;
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';

    const ov = document.createElement('canvas');
    ov.id = 'roe-copilot-overlay';
    Object.assign(ov.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '5',
    });
    parent.appendChild(ov);
    CP.overlayCanvas = ov;
    CP.overlayCtx = ov.getContext('2d');

    const loop = () => {
      drawOverlay();
      CP.rafId = requestAnimationFrame(loop);
    };
    CP.rafId = requestAnimationFrame(loop);
  }

  function drawOverlay() {
    const ov = CP.overlayCanvas, ctx = CP.overlayCtx;
    const mapCanvas = document.getElementById('map');
    const S = getS(), maze = getMaze();
    if (!ov || !ctx || !mapCanvas || !S?.map || !S?.me || document.getElementById('game')?.hidden) return;

    const r = mapCanvas.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    const tw = Math.round(r.width * dpr), th = Math.round(r.height * dpr);
    if (ov.width !== tw || ov.height !== th) { ov.width = tw; ov.height = th; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, r.width, r.height);
    if (!CP.showOverlay) return;

    let origin;
    try { origin = maze.tileToClient(0, 0); } catch { return; }
    const ox = origin.x - r.left, oy = origin.y - r.top, z = S.zoom;
    const toXY = (x, y) => [ox + x * z, oy + y * z];

    // Outline seen by the OTHER tab but not by this one yet (shared map).
    for (const [i, c] of SYNC.tiles) {
      if (S.map[i] !== CODE.UNKNOWN) continue;
      const [cx, cy] = toXY(i % S.W, Math.floor(i / S.W));
      if (cx < -z || cy < -z || cx > r.width + z || cy > r.height + z) continue;
      ctx.fillStyle = c === CODE.WALL ? 'rgba(30, 41, 59, 0.6)' : c === CODE.FLOOR ? 'rgba(100, 116, 139, 0.28)' : 'rgba(161, 98, 7, 0.4)';
      ctx.fillRect(cx - z / 2, cy - z / 2, z, z);
    }

    // Where the other tab's ball is.
    for (const p of livePeers()) {
      if (!p.pos) continue;
      const [cx, cy] = toXY(p.pos.x, p.pos.y);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, z * 0.62, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fb923c';
      ctx.font = `700 ${Math.max(9, z * 0.45)}px monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.role === 'agent' ? 'A' : 'M', cx, cy - z * 0.8);
    }

    if (CP.sharedMap) {
      for (const t of CP.sharedMap.tasks) {
        if (S.objs.has(keyOf(t.x, t.y))) continue;
        const [cx, cy] = toXY(t.x, t.y);
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, z * 0.42, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(250, 204, 21, 0.9)';
        ctx.font = `700 ${Math.max(9, z * 0.5)}px monospace`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('?', cx, cy);
      }
      for (const tr of CP.sharedMap.traps) {
        const [cx, cy] = toXY(tr.x, tr.y);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.95)';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - z * 0.45, cy - z * 0.45, z * 0.9, z * 0.9);
      }
    }

    if (S.notes) {
      for (const [k] of S.notes) {
        const { x, y } = parseKey(k);
        if (isConfirmedTrap(S, x, y) || !hasTrapWarningNote(S, x, y)) continue;
        const [cx, cy] = toXY(x, y);
        if (cx < -z || cy < -z || cx > r.width + z || cy > r.height + z) continue;
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.95)';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, z * 0.52, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    for (const o of S.objs.values()) {
      const [cx, cy] = toXY(o.x, o.y);
      if (cx < -z || cy < -z || cx > r.width + z || cy > r.height + z) continue;
      if (o.type === 'challenge' && CP.completedTaskIds.has(o.id)) {   // done in either tab
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.95)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, z * 0.5, 0, Math.PI * 2); ctx.stroke();
      }
      if (o.type === 'trap') {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.95)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, z * 0.58, 0, Math.PI * 2); ctx.stroke();
      } else if (!STANDARD_OBJ_TYPES.has(o.type)) {
        ctx.strokeStyle = 'rgba(217, 70, 239, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, z * 0.54, 0, Math.PI * 2); ctx.stroke();
      } else if (o.type === 'challenge' && !isTaskFinished(S, o) && o.solves > 0 && z >= 16) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(cx + z * 0.12, cy - z * 0.62, Math.max(16, z * 0.75), 11);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 9px monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`✓${o.solves}`, cx + z * 0.5, cy - z * 0.62 + 5.5);
      }
    }

    if (CP.activePath.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = Math.max(2, z * 0.14);
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      CP.activePath.forEach((p, idx) => {
        const [cx, cy] = toXY(p.x, p.y);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      const last = CP.activePath[CP.activePath.length - 1];
      const [gx, gy] = toXY(last.x, last.y);
      ctx.setLineDash([]);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(gx, gy, z * 0.52, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // =========================================================================
  // 9. Compact Draggable HUD (Nav | Tasks | Solve | Intel | Tools)
  // =========================================================================
  function setToast(msg) {
    const el = document.getElementById('cp-toast');
    if (el) el.textContent = msg;
  }

  function mountHUD() {
    const hud = document.createElement('div');
    hud.id = 'roe-copilot-hud';
    Object.assign(hud.style, {
      position: 'fixed', left: '12px', bottom: '12px', width: '365px',
      zIndex: '99999', background: 'rgba(15, 23, 42, 0.94)', color: '#e2e8f0',
      border: '1px solid #334155', borderRadius: '10px',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '12px',
      boxShadow: '0 10px 28px rgba(0,0,0,0.48)', overflow: 'hidden',
    });

    hud.innerHTML = `
      <div id="cp-head" style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#1e293b;cursor:move;user-select:none;border-bottom:1px solid #334155;">
        <span style="font-weight:700;color:#38bdf8;">⚡ ROE Co-Pilot v6.6</span>
        <span id="cp-clock" style="color:#fbbf24;font-weight:700;">--:--</span>
        <button id="cp-min" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:15px;line-height:1;">−</button>
      </div>
      <div id="cp-body" style="padding:8px 10px;display:flex;flex-direction:column;gap:8px;">
        <div id="cp-stats" style="font-size:11px;color:#cbd5e1;line-height:1.4;"></div>
        <div id="cp-perk-bar" style="display:none;background:#1e293b;border:1px solid #475569;border-radius:6px;padding:6px;font-size:11px;"></div>
        <div style="display:flex;gap:3px;">
          <button data-cptab="agent" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">🤖</button>
          <button data-cptab="nav" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">Nav</button>
          <button data-cptab="tasks" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">Tasks</button>
          <button data-cptab="solve" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">Solve</button>
          <button data-cptab="intel" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">Intel</button>
          <button data-cptab="tools" style="flex:1;padding:5px 3px;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:11px;">Tools</button>
        </div>
        <div id="cp-content"></div>
        <div id="cp-toast" style="font-size:11px;color:#fde047;min-height:14px;word-break:break-word;"></div>
      </div>
    `;
    document.body.appendChild(hud);
    CP.hudEl = hud;

    hud.querySelectorAll('[data-cptab]').forEach((b) => {
      b.onclick = () => { CP.hudTab = b.dataset.cptab; renderHUD(); };
    });

    document.getElementById('cp-min').onclick = () => {
      CP.minimized = !CP.minimized;
      document.getElementById('cp-body').style.display = CP.minimized ? 'none' : 'flex';
      document.getElementById('cp-min').textContent = CP.minimized ? '+' : '−';
    };

    const head = document.getElementById('cp-head');
    let drag = false, ox = 0, oy = 0;
    head.onmousedown = (e) => {
      if (e.target.tagName === 'BUTTON') return;
      drag = true; const r = hud.getBoundingClientRect(); ox = e.clientX - r.left; oy = e.clientY - r.top;
    };
    window.addEventListener('mousemove', (e) => {
      if (!drag) return;
      hud.style.left = `${Math.max(0, e.clientX - ox)}px`;
      hud.style.top = `${Math.max(0, e.clientY - oy)}px`;
      hud.style.bottom = 'auto';
    });
    window.addEventListener('mouseup', () => { drag = false; });

    window.addEventListener('keydown', (e) => {
      SYNC.lastKey = Date.now(); // you are active: hand-off auto-open waits 15 s
      if (e.altKey && e.key.toLowerCase() === 'm') {
        hud.style.display = hud.style.display === 'none' ? 'block' : 'none';
      } else if ((CP.exploring || CP.navigating) && !e.target.closest('input, textarea, select') && ['Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        stopExploring('Manual override — Explore All stopped.');
        stopNavigation('Manual override — navigation stopped.');
      }
    });

    // Moving by hand in THIS tab pauses the agent (the character is one per account, so you and the agent
    // must not walk at the same time).
    CP.agentKeyHandler = (e) => {
      if (!CP.agent.running || CP.agent.paused) return;
      if (e.target?.closest?.('input, textarea, select')) return;
      if (['Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        pauseAgent('You moved by hand, so the agent paused. Click Resume when you are done.');
      }
    };
    window.addEventListener('keydown', CP.agentKeyHandler);

    CP.timerId = setInterval(tick, 1000);
    renderHUD();
  }

  function tick() {
    ensureWsObserver();
    const S = getS();
    if (S) syncCompletedTasks(S);
    if (S?.me) {
      learnFromCurrentTile(S);
      checkAndAutoNoteTrap(S);
    }
    if (S?.here) captureSpotForensics(S.here);

    const clk = document.getElementById('cp-clock');
    if (S?.clock && clk) {
      const leftMs = Math.max(0, S.clock.ends_at - (Date.now() + (S.offset || 0)));
      const mins = Math.floor(leftMs / 60000), secs = Math.floor((leftMs % 60000) / 1000);
      clk.textContent = leftMs ? `${mins}:${String(secs).padStart(2, '0')}` : 'TIME UP';
      clk.style.color = leftMs < 5 * 60000 ? '#f87171' : '#fbbf24';
      const minsCeil = Math.ceil(leftMs / 60000);
      for (const m of [30, 15, 5, 2]) {
        if (minsCeil === m && !CP.checkpointsAlerted.has(m)) {
          CP.checkpointsAlerted.add(m);
          setToast(`CHECKPOINT (${m}m left): Click "Copy Result" -> paste in exam & Save!`);
        }
      }
    }
    if (!CP.minimized) renderStatsAndPerks();
    updateAgentLive();
    if (Date.now() - SYNC.last > 2000) { SYNC.last = Date.now(); syncSend(); maybeAutoOpenHandoff(); }
  }

  function renderStatsAndPerks() {
    const S = getS();
    const statsEl = document.getElementById('cp-stats');
    const perkBar = document.getElementById('cp-perk-bar');
    if (!statsEl) return;
    if (!S?.me || !S?.map) {
      statsEl.textContent = 'Waiting for maze entry...';
      if (perkBar) perkBar.style.display = 'none';
      return;
    }
    const openTasks = [...S.objs.values()].filter((o) => o.type === 'challenge' && !isTaskFinished(S, o)).length;
    const openGifts = [...S.objs.values()].filter((o) => (o.type === 'perk' && !o.claimed) || o.type === 'donation').length;
    const traps = [...S.objs.values()].filter((o) => o.type === 'trap').length;
    const intelCount = CP.intel.rooms.size + CP.intel.spots.size + CP.intel.unknownWs.length;
    statsEl.innerHTML = `Pos: <b>(${S.me.x},${S.me.y})</b> · Marks: <b style="color:#4ade80">${S.total ?? 0}</b> · Intel: <b>${intelCount}</b><br>Open ?: <b>${openTasks}</b> · Gifts $/♥: <b>${openGifts}</b> · Traps !: <b style="color:#f87171">${traps}</b>${CP.agent?.running ? `<br><b style="color:#38bdf8">🤖 AGENT ${CP.agent.paused ? 'PAUSED' : 'RUNNING'} · ${CP.agent.phase}</b>` : ''}${syncPeerLine()}`;

    if (perkBar) {
      const inv = S.inventory || {};
      const actions = [];
      const PASSIVE_AT_TASK = new Set(['hint', 'swap', 'retry', 'teleport']);
      for (const [k, n] of Object.entries(inv)) {
        if (!n) continue;
        if (k.startsWith('minutes:') || k.startsWith('freeze:')) actions.push({ perk: k, label: `Use +${k.split(':')[1]}m` });
        else if (k === 'bonus') actions.push({ perk: k, label: 'Open Bonus Task' });
        else if (k.startsWith('key:')) actions.push({ perk: k, label: `Where: ${k.slice(4)}` });
        else if (k === 'skip' && S.trapNote && Date.now() - S.trapNote.at < 25000) actions.push({ perk: k, label: 'Skip Trap Wait!' });
        else if (!PASSIVE_AT_TASK.has(k) && k !== 'skip' && k !== 'reveal' && k !== 'compass') {
          actions.push({ perk: k, label: `Use: ${k}` });
        }
      }
      if (actions.length) {
        perkBar.style.display = 'flex';
        perkBar.style.flexWrap = 'wrap';
        perkBar.style.gap = '4px';
        perkBar.innerHTML = actions.map((a) => `<button data-quickperk="${a.perk}" style="padding:3px 6px;background:#7c3aed;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:11px;font-weight:700;">${a.label}</button>`).join('');
        perkBar.querySelectorAll('[data-quickperk]').forEach((b) => {
          b.onclick = async () => {
            try {
              const r = await getMaze().cmd({ t: 'use', perk: b.dataset.quickperk });
              if (r.door && r.at) S.travelTo = r.at;
              setToast(r.text || `Used ${b.dataset.quickperk}!`);
              renderHUD();
            } catch (e) { setToast(e.message || String(e)); }
          };
        });
      } else {
        perkBar.style.display = 'none';
      }
    }
  }

  function renderHUD() {
    if (!CP.hudEl) return;
    renderStatsAndPerks();
    CP.hudEl.querySelectorAll('[data-cptab]').forEach((b) => {
      const active = b.dataset.cptab === CP.hudTab;
      b.style.background = active ? '#0284c7' : '#334155';
      b.style.color = active ? '#fff' : '#cbd5e1';
    });

    const box = document.getElementById('cp-content');
    const S = getS();
    if (!box) return;

    if (CP.hudTab === 'nav') {
      box.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button id="cp-explore" style="padding:6px;background:${CP.exploring ? '#dc2626' : '#0d9488'};color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">${CP.exploring ? '■ Stop Explore' : '▶ Explore All'}</button>
          <button id="cp-go-task" style="padding:6px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">→ Best ? Task</button>
          <button id="cp-go-gift" style="padding:6px;background:#7c3aed;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">→ Gift $ / ♥</button>
          <button id="cp-go-social" style="padding:6px;background:#475569;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">→ Cafe / Door</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;font-size:11px;color:#94a3b8;">
          <label style="cursor:pointer;"><input type="checkbox" id="cp-autonote-cb" ${CP.autoNoteTraps ? 'checked' : ''}> Auto-note traps</label>
          <label style="cursor:pointer;"><input type="checkbox" id="cp-pause-cb" ${CP.pauseOnSpot ? 'checked' : ''}> Pause on new ?/$</label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-top:6px;">
          <button id="cp-solve-now" style="padding:6px 4px;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">⚡ Solve Now</button>
          <button id="cp-copy-task" style="padding:6px 4px;background:#334155;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Copy Task</button>
          <button id="cp-copy-res" style="padding:6px 4px;background:#d97706;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Copy Result</button>
        </div>
        <div style="margin-top:6px;font-size:10px;color:#fb923c;"><b>New-tab tasks collected (${LINKS.got.size}):</b> <span style="color:#94a3b8;">click Open, solve there${[...LINKS.got.values()].some((l) => !l.lab) ? '; non-lab tasks give a code to hand in at the task' : ''}</span></div>
        ${[...LINKS.got.values()].map((l) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;margin:2px 0;"><span><b>${esc(l.title)}</b>${l.lab ? ` · lab ${esc(l.lab)}` : ' · hand in code'} · ${l.at}</span><a href="${esc(l.url)}" target="_blank" rel="noopener" style="padding:1px 8px;background:#ea580c;color:#fff;border-radius:4px;text-decoration:none;font-weight:700;">Open</a></div>`).join('')}
      `;

      const goMode = async (mode) => {
        stopExploring();
        const t = findBestTarget(getS(), mode);
        if (!t) return setToast(`No reachable ${mode} found yet.`);
        await navigateToGoal(t.x, t.y, t.label);
      };
      document.getElementById('cp-go-task').onclick = () => goMode('task');
      document.getElementById('cp-go-gift').onclick = () => goMode('gift');
      document.getElementById('cp-go-social').onclick = () => goMode('social');
      document.getElementById('cp-explore').onclick = () => (CP.exploring ? stopExploring('Stopped.') : startExploring());
      document.getElementById('cp-pause-cb').onchange = (e) => { CP.pauseOnSpot = e.target.checked; };
      document.getElementById('cp-autonote-cb').onchange = (e) => { CP.autoNoteTraps = e.target.checked; };
      document.getElementById('cp-solve-now').onclick = () => solveActiveTask({ autoTriggered: false });
      document.getElementById('cp-copy-task').onclick = copyActiveTask;
      document.getElementById('cp-copy-res').onclick = copySignedResult;
    } else if (CP.hudTab === 'agent') {
      const ag = CP.agent;
      const queue = S?.me ? getReachableTasks(S).filter((t) => !t.walled).slice(0, 6) : [];
      const needs = [...ag.needsYou.entries()].filter(([id]) => !CP.completedTaskIds.has(id));
      const mine = [...ag.skipped];
      const btn = (id, bg, label) => `<button id="${id}" style="flex:1;padding:7px 4px;background:${bg};color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">${label}</button>`;
      box.innerHTML = `
        <div style="display:flex;gap:5px;">
          ${!ag.running ? btn('cp-ag-start', '#16a34a', '🤖 Start Agent (explore, then solve)')
            : (ag.paused ? btn('cp-ag-resume', '#0284c7', '▶ Resume') : btn('cp-ag-pause', '#d97706', '⏸ Pause'))}
          ${ag.running ? btn('cp-ag-stop', '#dc2626', '■ Stop') : ''}
        </div>
        <label style="display:block;margin-top:5px;font-size:10px;color:#94a3b8;cursor:pointer;"><input type="checkbox" id="cp-ag-aggr" ${ag.aggressive ? 'checked' : ''}> Also submit single-source answers (may burn limited tries)</label>
        <div id="cp-ag-status" style="margin-top:6px;font-size:11px;background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:6px;"></div>
        ${queue.length ? `<div style="margin-top:6px;font-size:10px;color:#94a3b8;">Up next (tap <b>Mine</b> for tasks you will do yourself in another tab):</div>
          ${queue.map((t, i) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;margin:2px 0;"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:250px;">${esc(t.title)}${t.level ? ` L${t.level}` : ''} · ${t.steps}st</span><button data-ag-mine="${i}" style="padding:1px 6px;background:#475569;color:#e2e8f0;border:none;border-radius:4px;cursor:pointer;font-size:10px;">Mine</button></div>`).join('')}` : ''}
        ${mine.length ? `<div style="margin-top:4px;font-size:10px;color:#94a3b8;">Yours (agent skips): ${mine.map((id, i) => `<button data-ag-undo="${i}" style="padding:1px 5px;background:#334155;color:#e2e8f0;border:none;border-radius:4px;cursor:pointer;font-size:10px;">${esc(id.slice(0, 14))} ✕</button>`).join(' ')}</div>` : ''}
        ${needs.length ? `<div style="margin-top:6px;font-size:10px;color:#fbbf24;"><b>Needs you (${needs.length}):</b></div>
          ${needs.slice(0, 6).map(([id, n], i) => `<div style="font-size:10px;margin:2px 0;color:#e2e8f0;"><b>${esc(n.title)}</b> — ${esc(n.why)} <button data-ag-retry="${i}" style="padding:1px 5px;background:#334155;color:#e2e8f0;border:none;border-radius:4px;cursor:pointer;font-size:10px;">retry</button></div>`).join('')}` : ''}
        ${!ag.running ? (() => {
          const hand = [...SYNC.handoff.values()].filter((n) => !CP.completedTaskIds.has(n.id));
          return `<div style="margin-top:6px;font-size:10px;color:#fb923c;"><b>From the agent tab (${hand.length}):</b>
            <label style="float:right;color:#94a3b8;cursor:pointer;"><input type="checkbox" id="cp-ho-auto" ${SYNC.autoOpen ? 'checked' : ''}> Auto-open when idle</label></div>
            ${hand.length ? hand.slice(0, 8).map((n, i) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;margin:2px 0;color:#e2e8f0;"><span style="max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(n.why)}"><b>${esc(n.title)}</b> (${n.x},${n.y})${n.answer ? ` · ans: ${esc(String(n.answer).slice(0, 24))}` : ''}</span><button data-ho-go="${i}" style="padding:1px 6px;background:#ea580c;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:10px;">Go</button></div>`).join('')
              : '<div style="font-size:10px;color:#94a3b8;">Nothing handed over yet. Run the agent in your other maze tab.</div>'}`;
        })() : ''}
        <div id="cp-ag-log" style="margin-top:6px;max-height:110px;overflow-y:auto;font-size:10px;line-height:1.4;color:#cbd5e1;background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:6px;"></div>
      `;
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
      { const hand = [...SYNC.handoff.values()].filter((n) => !CP.completedTaskIds.has(n.id));
        box.querySelectorAll('[data-ho-go]').forEach((b) => { b.onclick = () => openHandoff(hand[Number(b.dataset.hoGo)]); });
        const cb = document.getElementById('cp-ho-auto'); if (cb) cb.onchange = (e) => { SYNC.autoOpen = e.target.checked; }; }
      on('cp-ag-start', startAgent);
      on('cp-ag-pause', () => pauseAgent('Paused by you.'));
      on('cp-ag-resume', resumeAgent);
      on('cp-ag-stop', () => stopAgent('Stopped by you.'));
      document.getElementById('cp-ag-aggr').onchange = (e) => { ag.aggressive = e.target.checked; };
      box.querySelectorAll('[data-ag-mine]').forEach((b) => { b.onclick = () => { ag.skipped.add(queue[Number(b.dataset.agMine)].id); renderHUD(); }; });
      box.querySelectorAll('[data-ag-undo]').forEach((b) => { b.onclick = () => { ag.skipped.delete(mine[Number(b.dataset.agUndo)]); renderHUD(); }; });
      box.querySelectorAll('[data-ag-retry]').forEach((b) => { b.onclick = () => { ag.needsYou.delete(needs[Number(b.dataset.agRetry)][0]); renderHUD(); }; });
      updateAgentLive();
    } else if (CP.hudTab === 'tasks') {
      const tasks = getReachableTasks(S);
      const hasTp = (S?.inventory?.teleport || 0) > 0;
      if (!tasks.length) {
        box.innerHTML = '<div style="color:#94a3b8;padding:6px;">No open tasks discovered yet. Click ▶ Explore All to scan the map.</div>';
      } else {
        box.innerHTML = `<div style="max-height:210px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;">
          ${tasks.slice(0, 15).map((t, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:5px 7px;border-radius:6px;border:1px solid #1e293b;">
              <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;">
                <b style="color:#e2e8f0;">${t.title}${t.level ? ` L${t.level}` : ''}</b><br>
                <span style="font-size:10px;color:#94a3b8;">${t.walled ? '🔒 Enclosed' : `${t.steps}st (${t.sec}s)`} · ✓${t.solves}${t.marks ? ` · ${t.marks}m` : ''}${t.onCooldown ? ' · ⏳' : ''} · ${t.room}</span>
              </div>
              <div style="display:flex;gap:4px;">
                <button data-tgo="${i}" style="padding:3px 7px;background:${t.walled ? '#475569' : '#0284c7'};color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:700;">${t.walled ? 'Near' : 'Go'}</button>
                ${hasTp ? `<button data-ttp="${i}" style="padding:3px 6px;background:#7c3aed;color:#fff;border:none;border-radius:4px;cursor:pointer;" title="Teleport here">⚡</button>` : ''}
              </div>
            </div>`).join('')}
        </div>`;
        box.querySelectorAll('[data-tgo]').forEach((b) => {
          b.onclick = async () => {
            stopExploring();
            const t = tasks[Number(b.dataset.tgo)];
            if (t.walled && t.nearCoord) {
              await navigateToGoal(t.nearCoord.x, t.nearCoord.y, `Near ${t.title} (check door/key or Teleport ⚡)`);
            } else {
              await navigateToGoal(t.x, t.y, t.title);
            }
          };
        });
        box.querySelectorAll('[data-ttp]').forEach((b) => {
          b.onclick = async () => {
            stopExploring();
            const t = tasks[Number(b.dataset.ttp)];
            try { await getMaze().cmd({ t: 'use', perk: 'teleport', x: t.x, y: t.y }); setToast(`Teleported to ${t.title}!`); renderHUD(); }
            catch (e) { setToast(e.message || String(e)); }
          };
        });
      }
    } else if (CP.hudTab === 'solve') {
      const ls = CP.lastSolve;
      const presetOpts = Object.entries(AI_PRESETS).map(([k, v]) => `<option value="${k}" ${CP.ai.preset === k ? 'selected' : ''}>${v.label}</option>`).join('');
      const isCustom = CP.ai.preset === 'custom';
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:5px;font-size:11px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#94a3b8;">Provider</span>
            <a href="https://aipipe.org/login" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;font-size:10px;">Get AI Pipe Token ↗</a>
          </div>
          <select id="cp-ai-preset" style="width:100%;padding:4px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-size:11px;">${presetOpts}</select>
          <input id="cp-ai-ep" value="${CP.ai.endpoint}" placeholder="https://.../v1/chat/completions" style="display:${isCustom ? 'block' : 'none'};width:100%;box-sizing:border-box;padding:4px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-size:11px;">
          <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:5px;">
            <label style="color:#94a3b8;">Your Personal Token
              <input id="cp-ai-key" type="password" value="${CP.ai.apiKey}" placeholder="Paste AI Pipe / API key" style="width:100%;box-sizing:border-box;margin-top:2px;padding:4px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-size:11px;">
            </label>
            <label style="color:#94a3b8;">Model
              <input id="cp-ai-model" value="${CP.ai.model}" style="width:100%;box-sizing:border-box;margin-top:2px;padding:4px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-size:11px;">
            </label>
          </div>
          <div style="display:flex;justify-content:space-between;color:#94a3b8;">
            <label style="cursor:pointer;"><input type="checkbox" id="cp-ai-auto" ${CP.ai.autoSolveOnStep ? 'checked' : ''}> Auto-solve on step</label>
            <label style="cursor:pointer;"><input type="checkbox" id="cp-ai-sub" ${CP.ai.autoSubmitVerified ? 'checked' : ''}> Auto-submit verified</label>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
            <button id="cp-ai-save" style="padding:5px 3px;background:#334155;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Save</button>
            <button id="cp-ai-test" style="padding:5px 3px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Test Key</button>
            <button id="cp-ai-clear" style="padding:5px 3px;background:#475569;color:#fca5a5;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Clear</button>
          </div>
          <div style="display:grid;grid-template-columns:1.35fr 0.45fr 0.95fr;gap:4px;">
            <button id="cp-ai-run" style="padding:6px 4px;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">⚡ Solve / Link</button>
            <button id="cp-ai-rerun" style="padding:6px 3px;background:#475569;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;font-weight:700;" title="Force fresh AI solve (bypass cache)">↻</button>
            <button id="cp-handin-btn" style="padding:6px 4px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Hand In</button>
          </div>
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:6px;font-size:10px;color:#cbd5e1;min-height:36px;">
            ${ls ? (ls.error ? `<span style="color:#f87171">${ls.error}</span>` : `<b>${ls.title}</b> (${ls.ts})<br>Answer: <b style="color:#4ade80">${ls.answer}</b><br>Mode: ${ls.source}${ls.verified === true ? ' · <b style="color:#4ade80">VERIFIED ✓</b>' : ls.verified === false ? ' · <b style="color:#f87171">MISMATCH ✗</b>' : ''}${ls.nextStep ? `<br><span style="color:#38bdf8">Next: ${ls.nextStep}</span>` : ''}`) : 'Stored locally in your browser only (never shared). Works with each student’s own AI Pipe token; Tier 1 math/base64/hex works even without a token.'}
          </div>
        </div>
      `;

      const syncFromInputs = () => {
        const preset = document.getElementById('cp-ai-preset').value;
        CP.ai = {
          preset,
          endpoint: preset === 'custom' ? document.getElementById('cp-ai-ep').value.trim() : AI_PRESETS[preset].endpoint,
          apiKey: document.getElementById('cp-ai-key').value.trim(),
          model: document.getElementById('cp-ai-model').value.trim(),
          autoSolveOnStep: document.getElementById('cp-ai-auto').checked,
          autoSubmitVerified: document.getElementById('cp-ai-sub').checked,
          userPickedOpenRouter: preset === 'aipipe-openrouter' ? true : Boolean(CP.ai.userPickedOpenRouter),
        };
        saveAIConfig(CP.ai);
      };

      document.getElementById('cp-ai-preset').onchange = (e) => {
        const k = e.target.value;
        CP.ai.preset = k;
        CP.ai.userPickedOpenRouter = (k === 'aipipe-openrouter');
        if (k !== 'custom') {
          CP.ai.endpoint = AI_PRESETS[k].endpoint;
          CP.ai.model = AI_PRESETS[k].model;
        }
        saveAIConfig(CP.ai);
        renderHUD();
      };
      document.getElementById('cp-ai-save').onclick = () => { syncFromInputs(); setToast('Saved personal token locally in your browser.'); };
      document.getElementById('cp-ai-test').onclick = () => { syncFromInputs(); testAIConnection(); };
      document.getElementById('cp-ai-clear').onclick = () => {
        CP.ai.apiKey = '';
        saveAIConfig(CP.ai);
        setToast('Cleared personal token from browser storage.');
        renderHUD();
      };
      document.getElementById('cp-ai-run').onclick = () => { syncFromInputs(); solveActiveTask({ autoTriggered: false, forceFresh: false }); };
      document.getElementById('cp-ai-rerun').onclick = () => { syncFromInputs(); solveActiveTask({ autoTriggered: false, forceFresh: true }); };
      document.getElementById('cp-handin-btn').onclick = handInClipboardToken;
    } else if (CP.hudTab === 'intel') {
      const rooms = [...CP.intel.rooms.values()];
      const spots = [...CP.intel.spots.values()];
      const special = getSpecialSpots(S);
      box.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
          <button id="cp-copy-intel" style="padding:5px;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Copy All Intel</button>
          <button id="cp-inspect-room" style="padding:5px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Inspect Room</button>
        </div>
        <div style="max-height:185px;overflow-y:auto;font-size:10px;background:#0f172a;padding:6px;border-radius:6px;border:1px solid #1e293b;line-height:1.45;">
          ${special.length ? `<b style="color:#e879f9;">Special / New Spots (${special.length}):</b><br>` + special.map((sp, i) => `<div style="display:flex;justify-content:space-between;align-items:center;margin:2px 0;"><span>• <b>${sp.type}</b> (${sp.x},${sp.y}) · ${sp.room}</span><button data-sgo="${i}" style="padding:1px 6px;background:#9333ea;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:10px;">Go</button></div>`).join('') + '<br>' : ''}
          ${spots.length ? `<b style="color:#38bdf8;">Decoded Spot Intel (${spots.length}):</b><br>` + spots.map((o) => `• <b>${o.title}</b> [${o.type}]: disp=${o.display ?? '-'} | extra=${JSON.stringify(o.decodedFields)}${o.headers ? ` | hdrs=${JSON.stringify(o.headers)}` : ''}`).join('<br>') + '<br><br>' : ''}
          ${CP.intel.unknownWs.length ? `<b style="color:#f472b6;">New WS Events (${CP.intel.unknownWs.length}):</b><br>` + CP.intel.unknownWs.slice(-5).map((u) => `• <b>${u.t}</b>: ${JSON.stringify(u.payload).slice(0, 120)}`).join('<br>') + '<br><br>' : ''}
          ${rooms.length ? `<b style="color:#fbbf24;">Room Forensics (${rooms.length}):</b><br>` + rooms.slice(-12).map((r) => `• <b>${r.room}</b>${r.sign ? ` — ${r.sign}` : ''}${Object.keys(r.hiddenFields).length ? ` <span style="color:#a7f3d0">${JSON.stringify(r.hiddenFields)}</span>` : ''}${r.inspectText ? ` | Look: ${r.inspectText}` : ''}`).join('<br>') : '<span style="color:#94a3b8;">Auto-logs room signs, hidden WS sensors, decoded base64 clues & new spot/event types (also fed automatically to the Solve tab!).</span>'}
        </div>
      `;
      document.getElementById('cp-copy-intel').onclick = copyAllIntel;
      document.getElementById('cp-inspect-room').onclick = async () => {
        try {
          const r = await getMaze().cmd({ t: 'inspect' });
          const prev = CP.intel.rooms.get(r.room) || { room: r.room, sign: null, hiddenFields: {}, inspectText: null };
          prev.inspectText = r.text;
          CP.intel.rooms.set(r.room, prev);
          setToast(`Recorded inspect for ${r.room}.`);
          renderHUD();
        } catch (e) { setToast(e.message || String(e)); }
      };
      box.querySelectorAll('[data-sgo]').forEach((b) => {
        b.onclick = async () => {
          const sp = special[Number(b.dataset.sgo)];
          await navigateToGoal(sp.x, sp.y, `${sp.type} (${sp.x},${sp.y})`);
        };
      });
    } else if (CP.hudTab === 'tools') {
      box.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button id="cp-export" style="padding:6px;background:#334155;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Export Map JSON</button>
          <button id="cp-import" style="padding:6px;background:#334155;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Import Team Map</button>
          <button id="cp-toggle-ov" style="padding:6px;background:#334155;color:#e2e8f0;border:none;border-radius:6px;cursor:pointer;">Overlay: ${CP.showOverlay ? 'ON' : 'OFF'}</button>
          <button id="cp-tab-agent" style="padding:6px;background:#7c3aed;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Copy Tab Agent</button>
        </div>
        <div style="font-size:10px;color:#94a3b8;margin-top:6px;line-height:1.4;">
          • Toggle HUD: <b>Alt+M</b> · Stop walk: <b>Esc</b><br>
          • <b>Solve</b> tab runs 0ms local math/decoding + in-page Agentic JS AI solver (sandboxed worker) with SHA-256 verification.<br>
          • <b>Copy Tab Agent</b> puts your API key in the clipboard snippet — paste it only into a lab tab you opened yourself.
        </div>
      `;
      document.getElementById('cp-export').onclick = exportTeamMap;
      document.getElementById('cp-import').onclick = importTeamMap;
      document.getElementById('cp-toggle-ov').onclick = () => { CP.showOverlay = !CP.showOverlay; renderHUD(); };
      document.getElementById('cp-tab-agent').onclick = async () => { await navigator.clipboard.writeText(buildCrossOriginBookmarkSnippet()); setToast('Copied 1-paste External Tab Agent to clipboard!'); };
    }
  }

  function destroy() {
    stopAgent('Co-Pilot unloaded.');
    try { SYNC.ch?.close(); } catch (_) {}
    if (CP.agentKeyHandler) window.removeEventListener('keydown', CP.agentKeyHandler);
    stopExploring();
    stopNavigation();
    if (CP.attachedWs && CP.wsListener) {
      try { CP.attachedWs.removeEventListener('message', CP.wsListener); } catch (_) {}
    }
    if (CP.rafId) cancelAnimationFrame(CP.rafId);
    if (CP.timerId) clearInterval(CP.timerId);
    CP.overlayCanvas?.remove();
    CP.hudEl?.remove();
  }

  let bootTries = 0;
  function boot() {
    if (!window.maze || !document.getElementById('map')) {
      if (++bootTries > 480) return; // give up after ~2 minutes instead of polling forever
      return setTimeout(boot, 250);
    }
    ensureWsObserver();
    mountOverlay();
    mountHUD();
    syncInit();
    window[GLOBAL_KEY] = {
      CP,
      solveLocallySync,
      solveActiveTask,
      runSandboxed,
      handleExternalLinkTask,
      detectLabAPI,
      runLabAPIAgent,
      handInClipboardToken,
      buildCrossOriginBookmarkSnippet,
      testAIConnection,
      verifyClientCheck,
      getReachableTasks: () => getReachableTasks(getS()),
      getSpecialSpots: () => getSpecialSpots(getS()),
      findBestTarget: (mode) => findBestTarget(getS(), mode),
      checkAndAutoNoteTrap: () => checkAndAutoNoteTrap(getS()),
      recordWsMessage,
      captureSpotForensics,
      travelAlongPath,
      navigateToGoal,
      stopNavigation,
      startExploring,
      stopExploring,
      startAgent,
      pauseAgent,
      resumeAgent,
      stopAgent,
      copyActiveTask,
      copyAllIntel,
      copySignedResult,
      exportTeamMap,
      importTeamMap,
      destroy,
    };
  }

  boot();
})();
