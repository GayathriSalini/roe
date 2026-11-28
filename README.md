# ROE copilot (TDS, 29 Nov)

Human-gated: it analyses, suggests, runs tools when you say `y`, and drafts. It never submits/saves/approves.

## Setup
    cd roe-agent && source .venv/bin/activate     # deps already installed
    pytest -q                                      # 8 tests
    python copilot.py                              # paste a question, end with a line "."

## The moment the exam is live
    python kb_tool.py fetch tds-2026-11-roe        # grader JS (guess the id from the URL: exam.sanand.workers.dev/<id>)
    python kb_tool.py split tds-2026-11-roe        # kb/split/<exam>/<question>.js, one readable file per question
Open the split file for a question: it contains the question text, the data generator
(seeded `seedrandom(email + "#" + question-id)`) and the checker, so you can see exactly what is accepted.

## What is in kb/
- graders/: 47 exam bundles, 2025-01 .. 2026-09 (ROE, GA1-6, P1/P2) + exam.js
- questions.tsv: 530 questions (id, title, endpoints, tech hints)  -> `kb_tool.py search "<words>"`
- repos/: HypeMonk/ROE-hunt (skills.md playbook), sanand0/tools-in-data-science-public, tds-evals, talks

## Patterns seen in past ROEs (from the graders)
- REPEATS: region-containing-point (2025-01, 05, 09, 2026-01), shortest-path-between-cities (2025-01, 05, 09),
  fastapi-timeseries-cache (2025-09, 2026-01). Re-check these first; solutions carry over.
- Families: FastAPI/endpoint servers, DuckDB/SQL, CSV/ZIP analysis, graph (MST/shortest path), regex golf, encodings/ciphers,
  broken JSON, file renaming with shell, embeddings/search, GitHub Actions/Pages, audio/video (Gemini), OSINT (Street View),
  maze with constraints (keys in order, one-way, teleporters, decaying edges -> maze_solver.py), prompt-writing judged by LLM,
  collaboration-token exchange (humans only), games/sensors (Sep 2026 P1: trading, Air Ink, face expressions, ball tracker).
- Data is per-student (seeded by email), so another student's answer will not work.
- Checking is client-side JS with unlimited retries: read the error message the checker throws, it names the failing rule.

## Rules of thumb
1. Triage all questions first; start anything with latency (deploy, GitHub, teammates) before the quick compute ones.
2. Read the question's own checker (split file) before answering. Question beats this README.
3. Never paste cookies/tokens/JWTs into chats or logs.
