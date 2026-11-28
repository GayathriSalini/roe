#!/usr/bin/env python3
"""ROE copilot: paste a question -> summary, human-only parts, suggested tool, run on request, draft answer.

HUMAN GATE: this program never submits, saves, approves or clicks anything. It only prints drafts.
Commands at the prompt:  (paste question, end with a line containing only ".")  |  run <n>  |  kb <words>
                         draft  |  tools  |  quit
"""
import re, os, sys, subprocess, shlex

HERE = os.path.dirname(os.path.abspath(__file__))
SECRET_RE = re.compile(r"(eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+|sk-[A-Za-z0-9]{16,}|"
                       r"(?i:cookie|authorization|bearer|api[_-]?key|token)\s*[:=]\s*\S{12,})")
DEADLINE_RE = re.compile(r"(\d+\s*(?:min|minutes|hours?|seconds?)|deadline|before\s+\d|by\s+\d{1,2}[:.]\d{2}|time-limited|live)", re.I)

# (bucket, regex, human-only parts, suggested tool command template)
RULES = [
    ("cURL / request level", r"curl|copy as|devtools|network tab|header|cookie|request",
     ["Open DevTools in YOUR logged-in browser, use 'Copy as cURL'", "Keep cookies/tokens local"],
     ["python curl2py.py < curl.txt", "fetch_helpers.get / paginate_*"]),
    ("data analysis from files", r"csv|jsonl|excel|xlsx|dataset|weighted|mean|group|parquet|duckdb|pandas|chart|plot",
     ["Download the file the question gives you"], ["data_tools.load/group_table/chart", "check_claims.check", "validate_answer.py"]),
    ("claims to verify", r"claim|verify|recompute|match|mismatch|statement",
     ["Decide which claims you accept"], ["check_claims.check"]),
    ("maze / grid / pathfinding", r"maze|grid|path|key|teleport|wall|shortest|route",
     ["Download the per-student image/data (needs your login)"], ["maze_solver.solve", "kb_tool.py show q-maze-solver-server"]),
    ("live game / payoff", r"game|payoff|trade|trading|round|opponent|strategy|exchange|negotiat",
     ["Play live rounds with other humans", "Press submit yourself"], ["sim.compare (edit payoff())"]),
    ("team / poster / collaboration", r"team|poster|classmate|token|collaborat|share|peer|review",
     ["Talk to teammates", "Exchange tokens with real people"], ["(human) + validate_answer.py for the final file"]),
    ("deploy-a-URL / artifact", r"deploy|endpoint|fastapi|server|tunnel|ngrok|vercel|github|pages|docker|actions",
     ["Log in to hosting / GitHub", "Keep the process alive during grading"], ["kb_tool.py search <topic>", "curl2py.py to test locally"]),
    ("sensor / phone / audio / camera", r"phone|camera|motion|sensor|audio|record|face|video|microphone",
     ["Use your phone/camera/mic yourself"], ["validate_answer.py"]),
    ("LLM-judged writing/prompt", r"prompt|essay|rubric|explain|write|judge|detect",
     ["Your own voice/experience in the text"], ["draft only; you edit & submit"]),
]


def classify(q):
    hits = []
    for name, rx, human, tools in RULES:
        n = len(re.findall(rx, q, re.I))
        if n:
            hits.append((n, name, human, tools))
    return sorted(hits, reverse=True)


def kb_matches(q, k=5):
    sys.path.insert(0, HERE)
    import kb_tool
    return kb_tool.search(q[:600], k)


def summarise(q):
    sents = re.split(r"(?<=[.?!])\s+|\n", q.strip())
    ask = [s for s in sents if re.search(r"\b(compute|find|write|submit|enter|return|paste|give|create|deploy|solve|print|calculate|determine)\b", s, re.I)]
    return (ask or sents)[:4]


def warn(q):
    if SECRET_RE.search(q):
        print("!! WARNING: your paste looks like it contains a cookie/token/JWT/API key. Do NOT log or share it; "
              "redact it and use environment variables. (Not stored by this program.)")
    d = DEADLINE_RE.findall(q)
    if d:
        print(f"!! TIME: question mentions timing ({', '.join(sorted(set(x.lower() for x in d))[:4])}). "
              "Watch the clock yourself; SAVE/SUBMIT before the deadline - this tool will not do it for you.")


def analyse(q):
    warn(q)
    print("\n(a) WHAT IS ASKED"); [print("  -", s.strip()) for s in summarise(q)]
    hits = classify(q)
    print("\n(b) ONLY YOU CAN DO")
    human = []
    for _, _, h, _ in hits[:3]:
        human += [x for x in h if x not in human]
    for x in human or ["Read the question and press Submit/Check yourself"]:
        print("  -", x)
    print("  - Press the final Submit/Save/Approve button (this tool never does)")
    print("\n(c) SUGGESTED TOOLS")
    for n, name, _, tools in hits[:3]:
        print(f"  [{name}]"); [print("    *", t) for t in tools]
    print("\n    similar PAST questions in the KB:")
    kb_matches(q)
    return hits


def draft(q, hits):
    print("\n(e) DRAFT ANSWER TEMPLATE (fill from tool output; you review and submit)")
    fmt = re.findall(r"(json|csv|row,col|one per line|url|https?://\S+|number|integer|hash|sha-?\d+)", q, re.I)
    print("  required format hints:", ", ".join(sorted(set(f.lower() for f in fmt))) or "(none found - re-read question)")
    print("  1) run the tool(s) above  2) validate_answer.py <file> '<schema json>'  3) paste into the page  4) YOU click Check/Submit")


def main():
    print(__doc__)
    q, hits = "", []
    while True:
        try:
            line = input("roe> ")
        except EOFError:
            break
        cmd = line.strip()
        if cmd in ("quit", "exit"):
            break
        if cmd.startswith("kb "):
            kb_matches(cmd[3:], 12); continue
        if cmd == "tools":
            print("curl2py, fetch_helpers, data_tools, check_claims, validate_answer, sim, maze_solver, kb_tool"); continue
        if cmd == "draft":
            draft(q, hits); continue
        if cmd.startswith("run "):
            # human gate for execution: show the exact command and require 'y'
            c = cmd[4:]
            if input(f"Run: {c}  ? [y/N] ").lower() == "y":
                subprocess.run(shlex.split(c), cwd=HERE)
            continue
        # otherwise: start of a pasted question
        buf = [line]
        while True:
            l = input("... ")
            if l.strip() == ".":
                break
            buf.append(l)
        q = "\n".join(buf)
        hits = analyse(q)


if __name__ == "__main__":
    main()
