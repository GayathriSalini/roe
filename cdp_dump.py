#!/usr/bin/env python3
"""cdp_dump: attach to YOUR already-logged-in Chrome and dump every question on an exam page.

1) Start Chrome yourself (separate profile) and log in with your own OTP:
     google-chrome --remote-debugging-port=9222 --user-data-dir=$HOME/.roe-chrome https://exam.sanand.workers.dev/<exam-id>
2) python cdp_dump.py tds-2026-05-roe
Reads only: question text, the page's questionData responses, and downloadable file links.
It does NOT click Check/Submit and never stores cookies/tokens (quizSign is stripped from saved URLs).
Output: runs/<exam>/questions.json, questions.md, data/<files>
"""
import sys, os, re, json
from playwright.sync_api import sync_playwright

exam = sys.argv[1] if len(sys.argv) > 1 else input("exam id: ")
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "runs", exam)
os.makedirs(os.path.join(out, "data"), exist_ok=True)
clean = lambda u: re.sub(r"(quizSign|token|jwt)=[^&]+", r"\1=REDACTED", u)

with sync_playwright() as p:
    b = p.chromium.connect_over_cdp("http://localhost:9222")
    ctx = b.contexts[0]
    page = next((pg for pg in ctx.pages if exam in pg.url), None) or ctx.new_page()
    qdata = {}
    def on_resp(r):
        if "questionData" in r.url:
            try:
                qid = re.search(r"questionId=([^&]+)", r.url).group(1)
                qdata[qid] = r.json()
            except Exception:
                pass
    page.on("response", on_resp)
    if exam not in page.url:
        page.goto(f"https://exam.sanand.workers.dev/{exam}")
    page.reload(); page.wait_for_load_state("networkidle"); page.wait_for_timeout(4000)
    qs = page.evaluate("""() => [...document.querySelectorAll('form, section, .card, [id^="q-"]')]
        .filter(e => e.querySelector('h2,h3,h4') && e.innerText.length > 80)
        .map(e => ({id: e.id || (e.querySelector('[id^="q-"]')||{}).id || '', text: e.innerText,
                    links: [...e.querySelectorAll('a[href]')].map(a => a.href)}))""")
    seen, res = set(), []
    for q in qs:
        k = q["text"][:80]
        if k in seen: continue
        seen.add(k); q["links"] = [clean(l) for l in q["links"]]; res.append(q)
    json.dump({"questions": res, "questionData": qdata}, open(os.path.join(out, "questions.json"), "w"), indent=1, ensure_ascii=False)
    open(os.path.join(out, "questions.md"), "w").write("\n\n---\n\n".join(f"## {q['id']}\n{q['text']}" for q in res))
    print(f"{len(res)} questions, {len(qdata)} questionData payloads -> {out}")
