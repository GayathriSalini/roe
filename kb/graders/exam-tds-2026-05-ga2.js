var ge=Object.defineProperty;var R=(t,o)=>()=>(t&&(o=t(t=0)),o);var T=(t,o)=>{for(var r in o)ge(t,r,{get:o[r],enumerable:!0})};var Y={};T(Y,{default:()=>be});import{html as ye}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import we from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function ve(t,o=""){let r="abcdefghijklmnopqrstuvwxyz0123456789",e=we(`q-fastapi-metrics-cors-server#${(t||"").trim().toLowerCase()}#${o}`);return{allowedOrigin:`https://dash-${(s=>Array.from({length:s},()=>r[Math.floor(e()*r.length)]).join(""))(6)}.example.com`}}async function be({user:t,weight:o=1.5,version:r=""}){let e="q-fastapi-metrics-cors-server",n="Deploy a CORS-Aware Metrics API",{allowedOrigin:s}=ve(t.email,r),l=ye`
    <div class="mb-3">
      <p>
        Build and deploy a <strong>FastAPI</strong> service that computes descriptive statistics and
        enforces a strict per-origin CORS policy. The grader probes your live service with a fresh
        batch of random integers on every check, so you must compute results rather than return
        hard-coded values.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">Your assigned values</div>
        <div>
          <span style="color:#94a3b8">Allowed CORS origin</span><br/>
          <code style="color:#6ee7b7;font-size:0.95rem">${s}</code>
        </div>
      </div>

      <p><strong>Endpoint: <code>GET /stats?values=1,2,3,…</code></strong></p>
      <ul>
        <li>Parse the comma-separated integers from the <code>values</code> query parameter.</li>
        <li>
          Return JSON: <code>{"email": "&lt;your-email&gt;", "count": N, "sum": S, "min": M, "max": X,
          "mean": F}</code> — mean must be within ±0.01 of the true value.
        </li>
        <li>Include <code>email</code> exactly as your logged-in address.</li>
      </ul>

      <p><strong>CORS policy</strong></p>
      <ul>
        <li>
          Only your <em>assigned</em> allowed origin (shown above) must receive the
          <code>Access-Control-Allow-Origin</code> header — no wildcards (<code>*</code>).
        </li>
        <li>
          Preflight <code>OPTIONS /stats</code> from the allowed origin must succeed (return ACAO
          header); preflights from any other origin must be rejected (no ACAO header).
        </li>
      </ul>

      <p><strong>Required middleware headers</strong> — every response must carry:</p>
      <ul>
        <li><code>X-Request-ID</code>: a unique identifier for this request (e.g. a UUID).</li>
        <li>
          <code>X-Process-Time</code>: the handler duration in seconds as a non-negative decimal number
          (e.g. <code>0.001234</code>).
        </li>
      </ul>

      <p><strong>What the grader checks</strong></p>
      <ol>
        <li>Preflight from the allowed origin — expects ACAO header.</li>
        <li>Preflight from a random evil origin — must receive no ACAO header.</li>
        <li>
          <code>GET /stats?values=…</code> with a fresh random batch — checks all five stat fields plus
          <code>email</code>, <code>X-Request-ID</code>, and <code>X-Process-Time</code>.
        </li>
      </ol>

      <p>
        Deploy to any public host (Vercel, Render, Fly.io, Cloudflare Workers, HF Spaces, etc.) and
        paste your base URL below.
      </p>
      <label for="${e}" class="form-label"><strong>Your deployed service base URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-metrics.example.workers.dev" />
    </div>
  `;return{id:e,title:n,weight:o,question:l,answer:async i=>{let c=String(i||"").trim();if(!c)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(c))throw new Error("URL must start with http:// or https://.");let d;try{d=new URL(c).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(d))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let p=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t.email,quizSign:t.quizSign,response:c,weight:o,questionId:e,version:r})}),f=await p.json();if(!p.ok)throw new Error(f.error||"Unable to verify.");return f}}}var K=R(()=>{"use strict"});var G={};T(G,{default:()=>Te});import{html as ke}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import xe from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function Re(t,o=""){let r="abcdefghijklmnopqrstuvwxyz0123456789",e=xe(`q-oauth-jwks-verify-server#${(t||"").trim().toLowerCase()}#${o}`),n=s=>Array.from({length:s},()=>r[Math.floor(e()*r.length)]).join("");return{iss:Ee,aud:`tds-${n(8)}.apps.exam.local`,sub:`sub-${n(12)}`}}async function Te({user:t,weight:o=2,version:r=""}){let e="q-oauth-jwks-verify-server",n="OAuth 2.0 / OIDC Token Verification Service",{iss:s,aud:l}=Re(t.email,r),i=ke`
    <div class="mb-3">
      <p>
        A mock identity provider (IdP) issues <strong>RS256 JWTs</strong>. Deploy a
        <strong>FastAPI</strong> <code>POST /verify</code> endpoint that validates an incoming token
        and returns a structured result. The grader mints a fresh set of valid, expired,
        wrong-audience, and tampered tokens on every check.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Your assigned values</div>
        <div style="display:grid;gap:10px">
          <div>
            <span style="color:#94a3b8">Issuer (iss)</span><br/>
            <code style="color:#6ee7b7;font-size:0.95rem">${s}</code>
          </div>
          <div>
            <span style="color:#94a3b8">Audience (aud)</span><br/>
            <code style="color:#6ee7b7;font-size:0.95rem">${l}</code>
          </div>
          <div>
            <span style="color:#94a3b8">IdP public key (RS256)</span>
            <pre style="${"background:#212529;color:#f8f9fa;padding:8px 10px;border-radius:4px;font-size:0.78rem;margin:4px 0 0;white-space:pre-wrap;word-break:break-all"}">${$e}</pre>
          </div>
        </div>
      </div>

      <p><strong>Endpoint: <code>POST /verify</code></strong></p>
      <ul>
        <li>Request body: <code>{"token": "&lt;JWT string&gt;"}</code></li>
        <li>
          On a <strong>valid token</strong>: respond <code>200</code> with
          <code>{"valid": true, "email": "…", "sub": "…", "aud": "…"}</code> — echo the claims from
          inside the token.
        </li>
        <li>
          On <strong>any invalid token</strong>: respond with a non-200 status (401 recommended) and
          <code>{"valid": false}</code>.
        </li>
      </ul>

      <p><strong>Verification rules — reject the token if any of these fail:</strong></p>
      <ol>
        <li><strong>Signature</strong> — must verify against the RS256 public key shown above.</li>
        <li><strong>Issuer (<code>iss</code>)</strong> — must equal <code>${s}</code>.</li>
        <li><strong>Audience (<code>aud</code>)</strong> — must equal <code>${l}</code>.</li>
        <li><strong>Expiry (<code>exp</code>)</strong> — must be in the future.</li>
      </ol>

      <p><strong>What the grader checks (four probe tokens per verify call):</strong></p>
      <ol>
        <li>A freshly minted valid token → must return 200 + <code>valid: true</code> with correct claims.</li>
        <li>An expired token (exp in the past) → must be rejected.</li>
        <li>A token with the wrong audience → must be rejected.</li>
        <li>A token with a tampered payload and invalid signature → must be rejected.</li>
      </ol>

      <p>
        Deploy to any public host and paste your <code>/verify</code> endpoint URL below
        (include the full path, e.g. <code>https://my-app.example.com/verify</code>).
      </p>
      <label for="${e}" class="form-label"><strong>Your deployed /verify endpoint URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-oauth.example.workers.dev/verify" />
    </div>
  `;return{id:e,title:n,weight:o,question:i,answer:async d=>{let p=String(d||"").trim();if(!p)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(p))throw new Error("URL must start with http:// or https://.");let f;try{f=new URL(p).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(f))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let a=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t.email,quizSign:t.quizSign,response:p,weight:o,questionId:e,version:r})}),h=await a.json();if(!a.ok)throw new Error(h.error||"Unable to verify.");return h}}}var Ee,Se,$e,X=R(()=>{"use strict";Ee="https://idp.exam.local",Se="MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA2okOHspNjgA+2rTLbeuYcxiP/hG8C6Sb9iwg3yiLAA4HCnpITcbWCSelbvbYGuc3EbNy4xFyf5Cbj5DHJMIDEkryOgyd2giIIIBOUBj8S63uGcnRpOBh9NFatfNwheKuzsPuVNldu6A9cNteNpXcWyJjG2axVfmq7i6SuKr1JoWYG7xTTAvKPujSl4OtsQfO3h5NepzdfXpr28oNnzfWed+zclR6BcmNNo/WVfJ4xyCLSf0BCOgdTgW6PdaChd1l9VDetJZVEgC5tkyvXsfISI6iyrYbKR0NEBSqq4XkadEjsCs4F1RncsS4LlgniT7GlkL9Mce3b0wGLs9/7ZIXdQIDAQAB",$e=`-----BEGIN PUBLIC KEY-----
${Se.match(/.{1,64}/g).join(`
`)}
-----END PUBLIC KEY-----`});var F={};T(F,{default:()=>_e});import{html as Oe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import qe from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function W(t,o){return t==="port"||t==="workers"?parseInt(o,10):t==="debug"?/^(1|true|yes|on)$/i.test(String(o)):String(o)}function Le(t,o=""){let r=qe(`q-config-precedence-server#${(t||"").trim().toLowerCase()}#${o}`),e=a=>a[Math.floor(r()*a.length)],n=(a,h)=>a+Math.floor(r()*(h-a+1)),s={port:8e3,workers:1,debug:!1,log_level:"info",api_key:"default-secret-000"},l=()=>{let a={};for(let h of M)r()<.5&&(h==="port"?a[h]=n(8e3,9e3):h==="workers"?a[h]=n(1,16):h==="debug"?a[h]=r()<.5:h==="log_level"?a[h]=e(j):a[h]=`key-${Ae(r,10)}`);return a},u=l(),i=l(),c=l(),d=a=>Object.fromEntries(Object.entries(a).map(([h,y])=>[h==="num_workers"?"workers":h,y])),p={...s,...d(u),...d(i),...d(c)},f={};for(let a of M)f[a]=W(a,p[a]);return{baseEffective:f,fileYaml:u,dotenv:i,osenv:c}}function Pe(t){return Object.entries(t).map(([o,r])=>`${o}: ${typeof r=="boolean"?String(r):r}`).join(`
`)}function Ce(t){return Object.entries(t).map(([o,r])=>`${o==="workers"?"NUM_WORKERS":`APP_${o.toUpperCase()}`}=${r}`).join(`
`)}function Ue(t){return Object.entries(t).map(([o,r])=>`${`APP_${o.toUpperCase()}`}=${r}`).join(`
`)}async function _e({user:t,weight:o=1,version:r=""}){let e="q-config-precedence-server",n="Resolve 12-Factor Config Precedence",{baseEffective:s,fileYaml:l,dotenv:u,osenv:i}=Le(t.email,r),c="background:#212529;color:#f8f9fa;padding:8px 10px;border-radius:4px;font-size:0.82rem;margin:4px 0 0;white-space:pre",d=Oe`
    <div class="mb-3">
      <p>
        Deploy a <strong>FastAPI</strong> service that merges four configuration layers — defaults,
        environment-specific YAML, <code>.env</code> file, and OS-level environment variables — then
        applies <strong>CLI overrides</strong> passed as query parameters. The grader sends fresh
        random overrides on every check.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Your assigned config layers</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px">
          <div>
            <span style="color:#94a3b8">1. defaults (hardcoded)</span>
            <pre style="${c}">port: 8000\nworkers: 1\ndebug: false\nlog_level: info\napi_key: default-secret-000</pre>
          </div>
          <div>
            <span style="color:#94a3b8">2. config.development.yaml</span>
            <pre style="${c}">${Object.keys(l).length?Pe(l):"(empty)"}</pre>
          </div>
          <div>
            <span style="color:#94a3b8">3. .env file</span>
            <pre style="${c}">${Object.keys(u).length?Ce(u):"(empty)"}</pre>
          </div>
          <div>
            <span style="color:#94a3b8">4. OS env vars (APP_* prefix)</span>
            <pre style="${c}">${Object.keys(i).length?Ue(i):"(empty)"}</pre>
          </div>
        </div>
      </div>

      <p><strong>Endpoint: <code>GET /effective-config?set=key=value&amp;set=…</code></strong></p>
      <ul>
        <li>
          Merge the four config layers from low to high precedence:
          <strong>defaults → config.&lt;env&gt;.yaml → .env → OS env (APP_* prefix)</strong>.
        </li>
        <li>
          Apply any <code>?set=key=value</code> query parameters as the highest-precedence CLI overrides.
          Multiple <code>set</code> params are allowed.
        </li>
        <li>
          Return JSON: <code>{"port": 8000, "workers": 2, "debug": false, "log_level": "info",
          "api_key": "****"}</code>
        </li>
      </ul>

      <p><strong>Type coercion rules:</strong></p>
      <ul>
        <li><code>port</code>, <code>workers</code> → integer</li>
        <li><code>debug</code> → boolean (<code>true/1/yes/on</code> case-insensitive = <code>true</code>)</li>
        <li><code>log_level</code> and all other keys → string</li>
      </ul>

      <p><strong>Special cases:</strong></p>
      <ul>
        <li>
          <strong>Alias:</strong> <code>NUM_WORKERS</code> in the <code>.env</code> layer maps to the
          <code>workers</code> key.
        </li>
        <li>
          <strong>Secret masking:</strong> <code>api_key</code> must always appear as <code>"****"</code>
          in the response — never expose the real value.
        </li>
        <li>
          <strong>CORS:</strong> your service must allow cross-origin requests from this page so the
          browser can check it directly.
        </li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li>All five keys present with correct types (port as int, debug as bool, etc.).</li>
        <li>Alias <code>NUM_WORKERS → workers</code> correctly resolved.</li>
        <li><code>api_key</code> masked as <code>"****"</code>.</li>
        <li>
          Fresh CLI overrides (e.g. <code>?set=port=9000&amp;set=debug=true</code>) applied correctly
          with highest precedence.
        </li>
      </ol>

      <p>Deploy and paste your <code>/effective-config</code> endpoint URL below.</p>
      <label for="${e}" class="form-label"><strong>Your deployed /effective-config endpoint URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-config.example.workers.dev/effective-config" />
    </div>
  `;return{id:e,title:n,weight:o,question:d,answer:async f=>{let a=String(f||"").trim();if(!a)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(a))throw new Error("URL must start with http:// or https://.");let h;try{h=new URL(a).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(h))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let y=Math.random,v=[...Ie].sort(()=>y()-.5).slice(0,1+Math.floor(y()*2)),b={},m=[];for(let g of v){let w;if(g==="port")do w=String(8e3+Math.floor(y()*1e3));while(Number(w)===s.port);else if(g==="workers")do w=String(1+Math.floor(y()*16));while(Number(w)===s.workers);else if(g==="debug")w=s.debug?"false":"true";else do w=j[Math.floor(y()*j.length)];while(w===s.log_level);b[g]=w,m.push(`set=${encodeURIComponent(g)}=${encodeURIComponent(w)}`)}let k={...s};for(let[g,w]of Object.entries(b))k[g]=W(g,w);k.api_key="****";let S=a+(a.includes("?")?"&":"?")+m.join("&"),x;try{x=await fetch(S,{headers:{Accept:"application/json"}})}catch(g){throw new Error(`Could not reach ${a}. Is the service public and CORS enabled? ${g.message||g}`)}if(!x.ok)throw new Error(`GET /effective-config returned HTTP ${x.status}.`);let I;try{I=await x.json()}catch{throw new Error("Response must be a JSON object.")}for(let g of M){let w=I[g],O=k[g];if(typeof w!=typeof O)throw new Error(`"${g}" should be a ${typeof O} (${JSON.stringify(O)}), got ${JSON.stringify(w)} \u2014 check type coercion/masking.`);if(w!==O)throw new Error(`"${g}" should resolve to ${JSON.stringify(O)} (with CLI ${JSON.stringify(b)}), got ${JSON.stringify(w)}.`)}return{correct:!0,score:o,message:"Config precedence, type coercion, alias, and secret masking all verified. \u2705"}}}}var M,Ie,j,B,Ae,H=R(()=>{"use strict";M=["port","workers","debug","log_level","api_key"],Ie=["port","workers","debug","log_level"],j=["debug","info","warning","error"],B="abcdefghijklmnopqrstuvwxyz0123456789",Ae=(t,o)=>Array.from({length:o},()=>B[Math.floor(t()*B.length)]).join("")});var V={};T(V,{default:()=>je});import{html as Me}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function je({user:t,weight:o=2,version:r=""}){let e="q-compose-redis-tunnel-server",n="Multi-Container App via Compose, Exposed by Tunnel",s=Me`
    <div class="mb-3">
      <p>
        Run a <code>docker compose</code> stack that pairs a <strong>FastAPI</strong> API service with a
        <strong>Redis</strong> backend, then expose the API over a public tunnel. The grader hits your
        live service with random hit sequences and expects Redis-backed persistence.
      </p>

      <p><strong>Services in your <code>docker-compose.yml</code>:</strong></p>
      <ul>
        <li><code>api</code> — FastAPI app that talks to redis over the internal compose network.</li>
        <li><code>redis</code> — standard Redis image; no external port needed.</li>
      </ul>

      <p><strong>Endpoints your API must expose:</strong></p>
      <ul>
        <li>
          <code>POST /hit/{key}</code> — atomically increment a Redis counter for
          <code>key</code> and return <code>{"key": "…", "count": N}</code>.
        </li>
        <li>
          <code>GET /count/{key}</code> — return the current counter value
          (<code>{"key": "…", "count": N}</code>); return 0 for an unseen key.
        </li>
        <li>
          <code>GET /healthz</code> — return <code>{"status": "ok", "redis": "up"}</code>;
          actually ping Redis (not a static response).
        </li>
      </ul>

      <p><strong>Correctness requirements:</strong></p>
      <ul>
        <li>Use Redis <code>INCR</code> — not an in-memory Python dict — so counts survive worker restarts.</li>
        <li>Each key must maintain its own independent counter.</li>
        <li>The count after K hits must equal exactly K.</li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li><code>GET /healthz</code> → <code>{"status": "ok", "redis": "up"}</code>.</li>
        <li>
          A random sequence of <code>POST /hit/{key}</code> calls across two different keys, then
          <code>GET /count/{key}</code> for each — counts must match exactly.
        </li>
        <li>Two different keys must maintain independent counters.</li>
      </ol>

      <p>
        Expose your <code>api</code> service via a tunnel (<code>cloudflared tunnel --url
        http://localhost:8000</code> or <code>lt --port 8000</code>) and paste the tunnel base URL.
      </p>
      <label for="${e}" class="form-label"><strong>Your public tunnel base URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-stack.trycloudflare.com" />
    </div>
  `;return{id:e,title:n,weight:o,question:s,answer:async u=>{let i=String(u||"").trim();if(!i)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(i))throw new Error("URL must start with http:// or https://.");let c;try{c=new URL(i).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(c))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let d=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t.email,quizSign:t.quizSign,response:i,weight:o,questionId:e,version:r})}),p=await d.json();if(!d.ok)throw new Error(p.error||"Unable to verify.");return p}}}var Q=R(()=>{"use strict"});var te={};T(te,{default:()=>Ke});import{html as Ne}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import De from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function ee(t,o=""){let r=De(`q-deploy-analytics-platform-server#${(t||"").trim().toLowerCase()}#${o}`);return{apiKey:`ak_${ze(r,24)}`}}function Je(t){let o={},r=0;for(let s of t){let l=Number(s.amount);l>0&&(r+=l,o[s.user]=(o[s.user]||0)+l)}let e=null,n=-1/0;for(let[s,l]of Object.entries(o))l>n&&(n=l,e=s);return{total_events:t.length,unique_users:new Set(t.map(s=>s.user)).size,revenue:r,top_user:e}}function Ye(){let t=Array.from({length:4+Math.floor(Math.random()*3)},(n,s)=>`user-${s+1}`),o=[],r=8+Math.floor(Math.random()*10);for(let n=0;n<r;n++)o.push({user:t[Math.floor(Math.random()*t.length)],amount:Math.floor(Math.random()*551)-50,ts:175e7+Math.floor(Math.random()*1e6)});let e=0;for(;e++<50;){let n={};for(let u of o)u.amount>0&&(n[u.user]=(n[u.user]||0)+u.amount);let s=Object.values(n),l=Math.max(...s,0);if(s.filter(u=>u===l).length===1&&s.length>0)break;o.push({user:t[0],amount:600+e,ts:175e7})}return o}async function Ke({user:t,weight:o=1.5,version:r=""}){let e="q-deploy-analytics-platform-server",n="Deploy a POST Analytics Endpoint",{apiKey:s}=ee(t.email,r),l=Ne`
    <div class="mb-3">
      <p>
        Deploy a stateless <code>POST /analytics</code> endpoint that authenticates via your assigned API
        key and aggregates a batch of events. The grader sends a fresh randomized
        event batch on every check — you must compute results, not hard-code them.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">Your assigned values</div>
        <div>
          <span style="color:#94a3b8">API Key <code style="color:#94a3b8">(X-API-Key header)</code></span><br/>
          <code style="color:#6ee7b7;font-size:0.95rem">${s}</code>
        </div>
      </div>

      <p><strong>Endpoint: <code>POST /analytics</code></strong></p>
      <ul>
        <li>
          <strong>Auth:</strong> require header <code>X-API-Key: &lt;your-assigned-key&gt;</code>.
          Missing or wrong key → HTTP 401.
        </li>
        <li>
          <strong>Request body:</strong>
          <code>{"events": [{"user": "alice", "amount": 42.5, "ts": 1700000000}, …]}</code>
        </li>
        <li>
          <strong>Response:</strong>
          <code>{"email": "…", "total_events": N, "unique_users": N, "revenue": F, "top_user": "…"}</code>
        </li>
        <li>
          <strong>CORS:</strong> your endpoint must allow cross-origin requests from this page so the
          browser can verify it directly (set <code>Access-Control-Allow-Origin: *</code> or the exam
          domain).
        </li>
      </ul>

      <p><strong>Aggregation rules:</strong></p>
      <ul>
        <li><code>total_events</code> — count of all events in the batch.</li>
        <li><code>unique_users</code> — number of distinct <code>user</code> values.</li>
        <li>
          <code>revenue</code> — sum of <code>amount</code> values where <code>amount &gt; 0</code>
          only (ignore zero and negative amounts).
        </li>
        <li>
          <code>top_user</code> — the user whose positive-amount total is highest. The grader ensures
          there are no ties.
        </li>
        <li><code>email</code> — your logged-in email address.</li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li>Missing API key → 401.</li>
        <li>Wrong API key → 401.</li>
        <li>
          Valid key with a fresh 8-17 event batch (4-7 users, mixed positive/negative amounts) —
          checks all five response fields.
        </li>
      </ol>

      <p>Deploy to any public platform and paste your <code>/analytics</code> endpoint URL below.</p>
      <label for="${e}" class="form-label"><strong>Your deployed /analytics endpoint URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-app.vercel.app/analytics" />
    </div>
  `;return{id:e,title:n,weight:o,question:l,answer:async i=>{let c=String(i||"").trim();if(!c)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(c))throw new Error("URL must start with http:// or https://.");let d;try{d=new URL(c).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(d))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let{apiKey:p}=ee(t.email,r),f=(t.email||"").trim().toLowerCase(),a=async(m,k)=>{let S;try{S=await fetch(c,{method:"POST",headers:{"Content-Type":"application/json",...k?{"X-API-Key":k}:{}},body:JSON.stringify({events:m})})}catch(x){throw new Error(`Could not reach ${c}. Is it public with CORS enabled? ${x.message||x}`)}return S};if((await a([{user:"user-1",amount:1,ts:1}],"wrong-key")).status!==401)throw new Error("A wrong X-API-Key must return HTTP 401.");if((await a([{user:"user-1",amount:1,ts:1}],null)).status!==401)throw new Error("A missing X-API-Key must return HTTP 401.");let h=Ye(),y=await a(h,p);if(!y.ok)throw new Error(`POST /analytics with the correct key returned HTTP ${y.status}.`);let v;try{v=await y.json()}catch{throw new Error("Response must be a JSON object.")}if(String(v.email||"").trim().toLowerCase()!==f)throw new Error(`Response "email" must equal ${t.email}.`);let b=Je(h);for(let m of["total_events","unique_users","revenue"])if(Number(v[m])!==b[m])throw new Error(`"${m}" should be ${b[m]}, got ${v[m]??"missing"}.`);if(String(v.top_user)!==String(b.top_user))throw new Error(`"top_user" should be ${b.top_user} (highest positive-amount total), got ${v.top_user??"missing"}.`);return{correct:!0,score:o,message:"Auth enforced and analytics aggregates verified on a random batch. \u2705"}}}}var Z,ze,oe=R(()=>{"use strict";Z="abcdefghijklmnopqrstuvwxyz0123456789",ze=(t,o)=>Array.from({length:o},()=>Z[Math.floor(t()*Z.length)]).join("")});var re={};T(re,{default:()=>Xe});import{html as Ge}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Xe({user:t,weight:o=1.5,version:r=""}){let e="q-observability-metrics-server",n="Production Observability: Metrics, Health & Structured Logs",s=Ge`
    <div class="mb-3">
      <p>
        Deploy a <strong>FastAPI</strong> service instrumented with a Prometheus counter, a health
        check endpoint, and structured JSON logs. The grader drives real traffic to <code>/work</code>
        and then verifies that your counter actually increments and your logs record the requests.
      </p>

      <p><strong>Endpoints to implement:</strong></p>
      <ul>
        <li>
          <code>GET /work?n=K</code> — do K units of work, return
          <code>{"email": "…", "done": K}</code>. Each call must increment the request counter.
        </li>
        <li>
          <code>GET /metrics</code> — Prometheus text format. Must expose a counter named
          <code>http_requests_total</code> that increases with every request to any endpoint.
        </li>
        <li>
          <code>GET /healthz</code> — return <code>{"status": "ok", "uptime_s": &lt;number&gt;}</code>
          where <code>uptime_s</code> is a non-negative float representing seconds since startup.
        </li>
        <li>
          <code>GET /logs/tail?limit=N</code> — return a JSON array of the last N log entries. Each
          entry must be a JSON object with at minimum: <code>level</code>, <code>ts</code> (timestamp),
          <code>path</code> (request path), <code>request_id</code>.
        </li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li>
          Reads <code>http_requests_total</code> from <code>/metrics</code> as a baseline, then makes
          3-6 random calls to <code>/work?n=K</code>, then reads the counter again — it must have
          increased by at least the number of calls made.
        </li>
        <li>
          <code>/healthz</code> returns <code>status: "ok"</code> and a finite non-negative
          <code>uptime_s</code>.
        </li>
        <li>
          <code>/logs/tail</code> returns a valid JSON array where each object has the four required
          fields, and at least one entry has <code>path</code> containing <code>/work</code>.
        </li>
      </ol>

      <p>
        The counter must be live — a static Prometheus text file that doesn't update will fail. Deploy
        and paste your service base URL.
      </p>
      <label for="${e}" class="form-label"><strong>Your deployed service base URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-observable.example.workers.dev" />
    </div>
  `;return{id:e,title:n,weight:o,question:s,answer:async u=>{let i=String(u||"").trim();if(!i)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(i))throw new Error("URL must start with http:// or https://.");let c;try{c=new URL(i).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(c))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let d=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t.email,quizSign:t.quizSign,response:i,weight:o,questionId:e,version:r})}),p=await d.json();if(!d.ok)throw new Error(p.error||"Unable to verify.");return p}}}var se=R(()=>{"use strict"});var ne={};T(ne,{default:()=>We});import{html as Be}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function We({weight:t=1}){let o="q-ollama-tunnel-llm-server",r="Expose a Local LLM through a Tunnel",e=Be`
    <div class="mb-3">
      <p>
        Run a local LLM (e.g. <strong>Ollama</strong>) that exposes an
        <strong>OpenAI-compatible</strong> chat completions endpoint, expose it via a public tunnel,
        and submit the endpoint URL plus the model name. The grader sends two fresh prompts every check
        — an echo test and an arithmetic test.
      </p>

      <p><strong>Required setup:</strong></p>
      <ul>
        <li>
          Start Ollama (or any compatible server) so that
          <code>POST /v1/chat/completions</code> is accessible at your tunnel URL.
        </li>
        <li>
          Request format: <code>{"model": "…", "messages": [{"role": "user", "content": "…"}],
          "stream": false}</code>
        </li>
        <li>
          Response format: standard OpenAI structure — content is read from
          <code>choices[0].message.content</code> (or <code>choices[0].text</code> / top-level
          <code>response</code> as fallback).
        </li>
        <li>
          Enable CORS on your tunnel so this page can reach it directly
          (e.g. <code>OLLAMA_ORIGINS=*</code> for Ollama).
        </li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li>
          <strong>Echo test:</strong> asks the model to repeat a random token (format
          <code>TK&lt;6-hex&gt;</code>). The token must appear somewhere in the response (case-insensitive).
        </li>
        <li>
          <strong>Arithmetic test:</strong> asks "What is A + B?" with random integers (10-89). The
          correct sum must appear as digits in the response.
        </li>
      </ol>

      <p><strong>Submit as JSON:</strong></p>
      <pre style="background:#212529;color:#f8f9fa;padding:8px;border-radius:4px;font-size:0.85rem">{"url": "https://my-llm.trycloudflare.com/v1/chat/completions", "model": "llama3.2"}</pre>
      <ul>
        <li><code>url</code> — the full path to <code>/v1/chat/completions</code> at your tunnel.</li>
        <li><code>model</code> — the exact model name your server is running.</li>
      </ul>

      <label for="${o}" class="form-label"><strong>Your endpoint + model as JSON</strong></label>
      <textarea class="form-control font-monospace" id="${o}" name="${o}" rows="3"
        placeholder='{"url": "https://my-llm.trycloudflare.com/v1/chat/completions", "model": "llama3.2"}'></textarea>
    </div>
  `;return{id:o,title:r,weight:t,question:e,answer:async s=>{let l=String(s||"").trim();if(!l)throw new Error("Enter your answer as JSON.");let u;try{u=JSON.parse(l)}catch(m){throw new Error(`Your answer isn't valid JSON: ${m.message}`)}if(!u||typeof u!="object"||Array.isArray(u))throw new Error("Answer must be a JSON object.");let i=String(u.url||"").trim();if(!/^https?:\/\//i.test(i))throw new Error("`url` must start with http:// or https://.");let c;try{c=new URL(i).hostname}catch{throw new Error("`url` is not a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(c))throw new Error("The grader can't reach a private/localhost address \u2014 expose the model via a tunnel.");let d=String(u.model||"").trim();if(!d)throw new Error("Include the `model` name your server loads.");let p=m=>m?.choices?.[0]?.message?.content??m?.choices?.[0]?.text??m?.message?.content??m?.response??"",f=async m=>{let k;try{k=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:d,messages:[{role:"user",content:m}],stream:!1,temperature:0})})}catch(x){throw new Error(`Could not reach ${i}. Is the tunnel up and CORS enabled (OLLAMA_ORIGINS=*)? ${x.message||x}`)}if(!k.ok)throw new Error(`The endpoint returned HTTP ${k.status}.`);let S;try{S=await k.json()}catch{throw new Error("The endpoint must return JSON.")}return String(p(S)||"")},a=`TK${Math.random().toString(36).slice(2,8).toUpperCase()}`,h=await f(`Output ONLY this exact token and nothing else: ${a}`);if(!h.toUpperCase().includes(a))throw new Error(`Echo test failed: asked for "${a}", model replied "${h.slice(0,80)}".`);let y=10+Math.floor(Math.random()*80),v=10+Math.floor(Math.random()*80),b=await f(`What is ${y} + ${v}? Reply with only the number.`);if(!b.replace(/[^0-9]/g," ").split(/\s+/).includes(String(y+v)))throw new Error(`Reasoning test failed: ${y} + ${v} = ${y+v}, model replied "${b.slice(0,80)}".`);return{correct:!0,score:t,message:"Live local LLM verified: token echo and arithmetic both passed. \u2705"}}}}var ae=R(()=>{"use strict"});var ie={};T(ie,{default:()=>He});import{html as Fe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function He({user:t,weight:o=2,version:r=""}){let e="q-local-llm-structured-server",n="Local LLM Structured-Output Service",s=Fe`
    <div class="mb-3">
      <p>
        Wrap a local LLM in a <strong>FastAPI</strong> <code>POST /extract</code> endpoint that
        extracts structured invoice fields from free-form text and returns schema-validated JSON. The
        grader sends randomized invoice texts on every check — you must extract the right values, not
        hard-code them.
      </p>

      <p><strong>Endpoint: <code>POST /extract</code></strong></p>
      <ul>
        <li>Request body: <code>{"text": "&lt;invoice text&gt;"}</code></li>
        <li>
          Response: a JSON object with exactly these fields:
          <ul>
            <li><code>vendor</code> — the vendor name as a string.</li>
            <li><code>amount</code> — the total due as a number (float or int).</li>
            <li><code>currency</code> — 3-letter currency code, uppercase (e.g. <code>USD</code>).</li>
            <li><code>date</code> — payment due date as <code>YYYY-MM-DD</code>.</li>
          </ul>
        </li>
      </ul>

      <p><strong>Accuracy requirements:</strong></p>
      <ul>
        <li><code>vendor</code>: extracted value must contain the vendor name (case-insensitive substring match).</li>
        <li><code>amount</code>: within ±0.01 of the correct value.</li>
        <li><code>currency</code>: exact 3-letter uppercase match.</li>
        <li><code>date</code>: must contain the <code>YYYY-MM-DD</code> substring.</li>
      </ul>

      <p><strong>Error handling:</strong></p>
      <ul>
        <li>
          Malformed or empty input must <strong>not</strong> crash with HTTP 500. Return a 422
          validation error or best-effort valid JSON.
        </li>
      </ul>

      <p><strong>What the grader checks (two randomized invoices per call):</strong></p>
      <ol>
        <li>
          Invoice text contains a planted vendor (e.g. <code>Acme-xxxx Industries Ltd.</code>), amount
          (50-9050), currency (USD/EUR/GBP), and date (2026-MM-DD). All four fields are checked.
        </li>
        <li>Empty/garbage input — must not return HTTP 500.</li>
      </ol>

      <p>
        Use a Pydantic response model to guarantee schema compliance. Deploy and paste your
        <code>/extract</code> endpoint URL.
      </p>
      <label for="${e}" class="form-label"><strong>Your deployed /extract endpoint URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-extractor.example.workers.dev/extract" />
    </div>
  `;return{id:e,title:n,weight:o,question:s,answer:async u=>{let i=String(u||"").trim();if(!i)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(i))throw new Error("URL must start with http:// or https://.");let c;try{c=new URL(i).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(c))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let d=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t.email,quizSign:t.quizSign,response:i,weight:o,questionId:e,version:r})}),p=await d.json();if(!d.ok)throw new Error(p.error||"Unable to verify.");return p}}}var le=R(()=>{"use strict"});var de={};T(de,{default:()=>Ze});import{html as Ve}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import Qe from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function ce(t,o=""){let r=Qe(`q-api-idempotency-pagination-server#${(t||"").trim().toLowerCase()}#${o}`),e=(n,s)=>n+Math.floor(r()*(s-n+1));return{total:e(40,60),rateLimit:e(15,20)}}async function Ze({user:t,weight:o=2,version:r=""}){let e="q-api-idempotency-pagination-server",n="API Engineering: Idempotency + Pagination + Rate Limit",{total:s,rateLimit:l}=ce(t.email,r),u=Ve`
    <div class="mb-3">
      <p>
        Deploy a <strong>FastAPI</strong> orders API that demonstrates three production-grade API
        engineering patterns: idempotent POST, cursor-based pagination, and per-client rate limiting.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">Your assigned values</div>
        <div style="display:flex;gap:24px;flex-wrap:wrap">
          <div><span style="color:#94a3b8">Total orders (T)</span><br/><code style="color:#6ee7b7;font-size:0.95rem">${s}</code></div>
          <div><span style="color:#94a3b8">Rate limit (R requests / 10s)</span><br/><code style="color:#6ee7b7;font-size:0.95rem">${l}</code></div>
        </div>
      </div>

      <p><strong>1. Idempotent order creation</strong></p>
      <ul>
        <li>
          <code>POST /orders</code> with header <code>Idempotency-Key: &lt;k&gt;</code>.
        </li>
        <li>
          On first call: create the order, return <code>{"id": "…", …}</code> with HTTP 201.
        </li>
        <li>
          On repeat calls with the same key: return the <strong>same</strong> order id — never create
          a duplicate.
        </li>
      </ul>

      <p><strong>2. Cursor pagination</strong></p>
      <ul>
        <li>
          <code>GET /orders?limit=P&amp;cursor=C</code> — return up to <code>P</code> orders from
          your fixed catalog of IDs 1 through T (your assigned total, shown above).
        </li>
        <li>
          Response: <code>{"items": [{"id": 1, …}, …], "next_cursor": "…"}</code> (or
          <code>"next"</code> / <code>"orders"</code> field aliases are accepted).
        </li>
        <li>
          Cursors are opaque — the grader passes back your returned cursor verbatim. Never return more
          than <code>limit</code> items; serve every ID 1..T with no gaps or repeats across pages.
        </li>
      </ul>

      <p><strong>3. Per-client rate limiting</strong></p>
      <ul>
        <li>
          Read the <code>X-Client-Id</code> request header; bucket each client ID independently.
        </li>
        <li>
          Your assigned bucket size is R requests per 10 seconds (shown above).
        </li>
        <li>
          After R requests from the same client ID within the window, return HTTP 429 with a
          <code>Retry-After</code> header. Different client IDs must not share a bucket.
        </li>
        <li>
          <strong>CORS:</strong> your service must allow cross-origin requests from this page so the
          browser can verify it directly.
        </li>
      </ul>

      <p><strong>What the grader checks:</strong></p>
      <ol>
        <li>Same idempotency key used twice — both responses must return the same order id.</li>
        <li>Full paginated scan of orders 1..T — checks no gaps, no repeats, no over-sized pages.</li>
        <li>R+1 requests from the same client ID — the (R+1)th must be HTTP 429 with Retry-After; a different client ID must still be accepted.</li>
      </ol>

      <label for="${e}" class="form-label"><strong>Your deployed orders API base URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-orders.example.workers.dev" />
    </div>
  `;return{id:e,title:n,weight:o,question:u,answer:async c=>{let d=String(c||"").trim();if(!d)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(d))throw new Error("URL must start with http:// or https://.");let p;try{p=new URL(d).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(p))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let{total:f,rateLimit:a}=ce(t.email,r),h=d.replace(/\/+$/,""),y=async(E,{method:$="GET",clientId:L="grader",key:A}={})=>{let _={Accept:"application/json","X-Client-Id":L};A&&(_["Idempotency-Key"]=A),$==="POST"&&(_["Content-Type"]="application/json");let P={method:$,headers:_};$==="POST"&&(P.body=JSON.stringify({amount:100}));let N;try{N=await fetch(`${h}${E}`,P)}catch(D){throw new Error(`Could not reach ${h}${E} (${$}). Is it public with CORS enabled? ${D.message||D}`)}return N},v=async E=>{try{return await E.json()}catch{return{}}},b=`idem-${Math.random().toString(36).slice(2,12)}`,m=await y("/orders",{method:"POST",clientId:"grader-idem",key:b});if(!m.ok)throw new Error(`POST /orders returned HTTP ${m.status}.`);let k=(await v(m)).id;if(k==null)throw new Error('POST /orders must return {"id": ...}.');let S=await y("/orders",{method:"POST",clientId:"grader-idem",key:b}),x=(await v(S)).id;if(String(x)!==String(k))throw new Error(`Reusing Idempotency-Key must return the same id (${k}), got ${x} \u2014 you created a duplicate.`);let I=6+Math.floor(Math.random()*5),g=new Set,w="",O=0;for(;O++<=f+3;){let E=`/orders?limit=${I}`+(w?`&cursor=${encodeURIComponent(w)}`:""),$=await y(E,{clientId:"grader-pager"});if(!$.ok)throw new Error(`GET /orders pagination returned HTTP ${$.status}.`);let L=await v($),A=L.items||L.orders||[];if(!Array.isArray(A))throw new Error('GET /orders must return {"items": [...], "next_cursor": ...}.');if(A.length>I)throw new Error(`A page returned ${A.length} items but limit was ${I}.`);for(let _ of A){let P=Number(_.id);if(g.has(P))throw new Error(`Order id ${P} appeared on two pages \u2014 pagination must not repeat.`);g.add(P)}if(w=L.next_cursor??L.next??null,!w)break}if(g.size!==f)throw new Error(`Paginating yielded ${g.size} unique orders; expected exactly ${f}.`);for(let E=1;E<=f;E++)if(!g.has(E))throw new Error(`Order id ${E} was missing \u2014 serve ids 1..${f} with no gaps.`);let C=!1,U=!1;for(let E=0;E<a+5;E++){let $=await y("/orders?limit=1",{clientId:"grader-flood"});if($.status===429){C=!0,$.headers.get("retry-after")!==null&&(U=!0);break}}if(!C)throw new Error(`Sending ${a+5} requests from one X-Client-Id should trigger a 429 (limit ${a}/10s).`);if(!U)throw new Error("The 429 response must include a Retry-After header.");return{correct:!0,score:o,message:"Idempotency, cursor pagination, and per-client rate limiting all verified. \u2705"}}}}var ue=R(()=>{"use strict"});var he={};T(he,{default:()=>ot});import{html as et}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import tt from"https://cdn.jsdelivr.net/npm/seedrandom@3.0.5/+esm";function pe(t,o=""){let r="abcdefghijklmnopqrstuvwxyz0123456789",e=tt(`q-middleware-ratelimit-cors-server#${(t||"").trim().toLowerCase()}#${o}`);return{allowedOrigin:`https://app-${(s=>Array.from({length:s},()=>r[Math.floor(e()*r.length)]).join(""))(6)}.example.com`,bucket:8+Math.floor(e()*8)}}async function ot({user:t,weight:o=1.5,version:r=""}){let e="q-middleware-ratelimit-cors-server",n="Middleware Stack: Rate-Limit + CORS + Request Context",{allowedOrigin:s,bucket:l}=pe(t.email,r),u=et`
    <div class="mb-3">
      <p>
        Build a <strong>FastAPI</strong> service that composes three middleware layers: a scoped CORS
        policy, a per-client rate limiter, and a request-context propagator.
      </p>

      <div style="background:#1e293b;border-radius:8px;padding:12px 16px;margin-bottom:12px;font-size:0.88rem">
        <div style="color:#94a3b8;font-size:0.75rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">Your assigned values</div>
        <div style="display:flex;gap:24px;flex-wrap:wrap">
          <div><span style="color:#94a3b8">Allowed CORS origin</span><br/><code style="color:#6ee7b7;font-size:0.95rem">${s}</code></div>
          <div><span style="color:#94a3b8">Rate-limit bucket (B)</span><br/><code style="color:#6ee7b7;font-size:0.95rem">${l} req / 10s</code></div>
        </div>
      </div>

      <p><strong>Endpoint: <code>GET /ping</code></strong></p>
      <ul>
        <li>
          Return <code>{"email": "…", "request_id": "…"}</code> where <code>email</code> is your
          logged-in address and <code>request_id</code> is the request's ID (see context middleware
          below).
        </li>
      </ul>

      <p><strong>Middleware 1 — Request context</strong></p>
      <ul>
        <li>
          If the inbound request carries an <code>X-Request-ID</code> header, reuse that value as the
          <code>request_id</code>.
        </li>
        <li>Otherwise generate a fresh unique ID (e.g. UUID4).</li>
        <li>
          Always return the <code>request_id</code> both in the response JSON body and in the
          <code>X-Request-ID</code> response header.
        </li>
      </ul>

      <p><strong>Middleware 2 — CORS</strong></p>
      <ul>
        <li>
          Only your <em>assigned</em> allowed origin (shown above) may receive an
          <code>Access-Control-Allow-Origin</code> header — no wildcards (<code>*</code>).
        </li>
        <li>Preflight (<code>OPTIONS /ping</code>) from the allowed origin must succeed.</li>
        <li>Any other origin must not receive the ACAO header.</li>
        <li>
          <strong>Note:</strong> Also allow this exam page's origin so the browser can reach
          <code>/ping</code> during verification.
        </li>
      </ul>

      <p><strong>Middleware 3 — Per-client rate limiting</strong></p>
      <ul>
        <li>Read the <code>X-Client-Id</code> request header and bucket each ID independently.</li>
        <li>
          Your assigned bucket size is B requests (shown above). After B requests from
          the same client within the window, return HTTP 429. A fresh client ID must still be accepted.
        </li>
      </ul>

      <p><strong>What the grader checks (from your browser):</strong></p>
      <ol>
        <li>
          <code>GET /ping</code> with a supplied <code>X-Request-ID</code> — same value must appear
          in response body and response header.
        </li>
        <li>
          <code>GET /ping</code> without <code>X-Request-ID</code> — a fresh unique ID must be
          generated and appear in both places.
        </li>
        <li>${l+5} requests from the same client ID — must trigger 429; a different client ID must still succeed.</li>
      </ol>

      <label for="${e}" class="form-label"><strong>Your deployed service base URL</strong></label>
      <input class="form-control font-monospace" id="${e}" name="${e}" type="url"
        placeholder="https://my-mw.example.workers.dev" />
    </div>
  `;return{id:e,title:n,weight:o,question:u,answer:async c=>{let d=String(c||"").trim();if(!d)throw new Error("Enter a URL.");if(!/^https?:\/\//i.test(d))throw new Error("URL must start with http:// or https://.");let p;try{p=new URL(d).hostname}catch{throw new Error("That doesn't look like a valid URL.")}if(/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?)/i.test(p))throw new Error("The grader can't reach a private/localhost address \u2014 deploy it publicly.");let{bucket:f}=pe(t.email,r),a=(t.email||"").trim().toLowerCase(),h=d.replace(/\/+$/,""),y=async(g,{headers:w={},method:O="GET"}={})=>{let C;try{C=await fetch(`${h}${g}`,{method:O,headers:w})}catch(U){throw new Error(`Could not reach ${h}${g}. Is it public with CORS enabled? ${U.message||U}`)}return C},v=`rid-${Math.random().toString(36).slice(2,12)}`,b=await y("/ping",{headers:{"X-Request-ID":v,"X-Client-Id":"m-ctx1"}});if(!b.ok)throw new Error(`GET /ping returned HTTP ${b.status}.`);let m={};try{m=await b.json()}catch{throw new Error("GET /ping must return a JSON object.")}if(String(m.email||"").trim().toLowerCase()!==a)throw new Error(`GET /ping "email" must equal ${t.email}.`);if(m.request_id!==v)throw new Error(`When X-Request-ID is supplied, echo it in request_id (sent ${v}, got ${m.request_id}).`);if(b.headers.get("x-request-id")!==v)throw new Error("Echo the inbound X-Request-ID in the response header too.");let k=await y("/ping",{headers:{"X-Client-Id":"m-ctx2"}}),S=await k.json().catch(()=>({}));if(!S.request_id||S.request_id===v)throw new Error("Without an inbound X-Request-ID, generate a fresh non-empty request_id.");if(!k.headers.get("x-request-id"))throw new Error("Always set the X-Request-ID response header.");let x=!1;for(let g=0;g<f+5;g++)if((await y("/ping",{headers:{"X-Client-Id":"m-flood"}})).status===429){x=!0;break}if(!x)throw new Error(`More than ${f} requests from one X-Client-Id should return 429.`);if((await y("/ping",{headers:{"X-Client-Id":"m-fresh"}})).status===429)throw new Error("A different X-Client-Id must not be rate-limited (buckets are per-client).");return{correct:!0,score:o,message:"Request-ID propagation and per-client rate limiting verified. \u2705"}}}}var me=R(()=>{"use strict"});import{html as q,render as fe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var z=(t,o)=>`${t} ${t==1?"mark":"marks"}`+(o===void 0?"":` \xB7 Bonus: ${o} ${o==1?"mark":"marks"}`);function J(t,o){let r=q`<ol class="mt-3">
    ${t.map(({id:s,title:l,weight:u,bonus:i})=>q`<li><a href="#h${s}">${l}</a> (${z(u,i)})</li>`)}
  </ol>`,e=[q`<h1 class="display-6">Questions</h1>`,r,...t.map(({id:s,title:l,weight:u,bonus:i,bonusMessage:c,question:d,help:p},f)=>(p&&!Array.isArray(p)&&(p=[p]),q`
        <details class="card my-5" data-question="${s}" id="h${s}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${f+1}</span>
            <span class="flex-grow-1">${l} (${z(u,i)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${i===void 0?"":q`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${c||(i?q`Students who attempted it will receive <strong>${i} bonus ${i==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:q`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${p?p.map(a=>q`<div class="card-body border-bottom">${a}</div>`):""}
          <div class="card-body">${d}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${s}">Check</button>
          </div>
        </details>
      `))],n={index:r,questions:e};for(let[s,l]of o)fe(n[l],s)}async function Et(t,o){let r=[{...await Promise.resolve().then(()=>(K(),Y)).then(e=>e.default({user:t,weight:1.5}))},{...await Promise.resolve().then(()=>(X(),G)).then(e=>e.default({user:t,weight:2}))},{...await Promise.resolve().then(()=>(H(),F)).then(e=>e.default({user:t,weight:1}))},{...await Promise.resolve().then(()=>(Q(),V)).then(e=>e.default({user:t,weight:2}))},{...await Promise.resolve().then(()=>(oe(),te)).then(e=>e.default({user:t,weight:1.5}))},{...await Promise.resolve().then(()=>(se(),re)).then(e=>e.default({user:t,weight:1.5}))},{...await Promise.resolve().then(()=>(ae(),ne)).then(e=>e.default({user:t,weight:1}))},{...await Promise.resolve().then(()=>(le(),ie)).then(e=>e.default({user:t,weight:2}))},{...await Promise.resolve().then(()=>(ue(),de)).then(e=>e.default({user:t,weight:2}))},{...await Promise.resolve().then(()=>(me(),he)).then(e=>e.default({user:t,weight:1.5}))}];return J(r,o),Object.fromEntries(r.map(({id:e,...n})=>[e,n]))}export{Et as questions};
