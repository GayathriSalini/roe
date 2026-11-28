#!/usr/bin/env python3
"""kb_tool: work with the exam knowledge base.

  python kb_tool.py fetch tds-2026-11-roe     # pull a (new) exam's grader JS the moment it exists
  python kb_tool.py split tds-2026-11-roe     # one file per question in kb/split/<exam>/
  python kb_tool.py search "maze path keys"   # rank past questions by keyword overlap
  python kb_tool.py show q-maze-solver-server # print the readable source of a question (all exams)
  python kb_tool.py index                     # rebuild kb/questions.tsv
"""
import os, re, sys, glob, subprocess, shutil
import httpx

HERE = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(HERE, "kb", "graders")
BASE = "https://exam.sanand.workers.dev"


def fetch(exam):
    exam = exam.removesuffix(".js")
    name = exam if exam.startswith("exam-") else f"exam-{exam}"
    r = httpx.get(f"{BASE}/{name}.js", timeout=60, follow_redirects=True)
    if r.status_code != 200 or len(r.text) < 2000:
        print(f"{name}: HTTP {r.status_code} (not live yet?)"); return None
    p = os.path.join(G, name + ".js"); open(p, "w").write(r.text)
    if not os.path.exists(os.path.join(G, "exam.js")):
        open(os.path.join(G, "exam.js"), "w").write(httpx.get(f"{BASE}/exam.js", timeout=60).text)
    print("saved", p, len(r.text), "bytes"); return p


def _pretty(src):
    if shutil.which("npx"):
        r = subprocess.run(["npx", "--yes", "prettier", "--parser", "babel"], input=src, text=True, capture_output=True)
        if r.returncode == 0 and r.stdout:
            return r.stdout
    return re.sub(r";(?=[a-zA-Z_$])", ";\n", src)          # crude fallback


def split(exam):
    name = exam if exam.startswith("exam-") else f"exam-{exam}"
    src = open(os.path.join(G, name + ".js"), encoding="utf8").read()
    out = os.path.join(HERE, "kb", "split", name[5:]); os.makedirs(out, exist_ok=True)
    ids = [(m.start(), m.group(1)) for m in re.finditer(r'[a-z]=["\'](q-[a-z0-9-]+)["\'],[a-z]=["\'`]', src)]
    for i, (pos, qid) in enumerate(ids):
        end = ids[i + 1][0] if i + 1 < len(ids) else len(src)
        open(os.path.join(out, qid + ".js"), "w").write(_pretty(src[max(0, pos - 200):end]))
    print(len(ids), "questions ->", out)


def _rows():
    p = os.path.join(HERE, "kb", "questions.tsv")
    return [l.split("\t") for l in open(p, encoding="utf8").read().splitlines()[1:]]


def search(query, k=12):
    words = set(re.findall(r"[a-z0-9]+", query.lower()))
    scored = []
    for ex, qid, title, eps, hints in _rows():
        hay = set(re.findall(r"[a-z0-9]+", f"{qid} {title} {hints}".lower()))
        s = len(words & hay)
        if s:
            scored.append((s, ex, qid, title))
    for s, ex, qid, title in sorted(scored, reverse=True)[:k]:
        print(f"{s}  {ex:<16} {qid:<46} {title}")
    return scored


def show(qid):
    for p in sorted(glob.glob(os.path.join(G, "exam-tds-*.js"))):
        src = open(p, encoding="utf8").read()
        i = src.find(f'"{qid}"')
        if i >= 0:
            print("=====", os.path.basename(p)); print(_pretty(src[i:i + 14000])[:6000]); return
    print("not found")


if __name__ == "__main__":
    cmd, *a = sys.argv[1:] or ["search", ""]
    {"fetch": lambda: fetch(a[0]), "split": lambda: split(a[0]), "search": lambda: search(" ".join(a)),
     "show": lambda: show(a[0]), "index": lambda: subprocess.run([sys.executable, os.path.join(HERE, "kb_index.py")])}[cmd]()
