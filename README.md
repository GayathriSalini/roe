# ROE agent (TDS, Sep 2026 ROE: the maze)

## What this is, in simple words
The TDS exam on 29 Nov 2026 was a shared maze game plus four short camera/microphone games. AI, code and agents were allowed.
This repo is the toolkit built to get ready for it. It has three parts:

1. **A knowledge base of past exams** (`kb/`): 47 past exam files, an index of 530 questions, and notes on how the maze works,
   so similar questions can be found quickly.
2. **A copilot for ordinary questions** (`copilot.py` and the small tools): you paste a question, it explains what is asked,
   which parts only a person can do, suggests a tool and drafts an answer. It never submits anything.
3. **A maze kit** (`kb/maze/`, `userscript/`, `maze_agent.py`): scripts that run inside your own logged-in maze tab and act like a
   tireless teammate. One person, one account. They:
   - explore the whole building with a fast pathfinder that steers around known traps and avoids the Debrief Room (it closes the observatory);
   - find and read every task, and remember the map, rooms and task levels;
   - collect the observatory readings first, then use them for the debrief questions;
   - hand each task to a helper agent that works out the answer with code (ciphers, checksums, logs, ledgers, primes, room forensics,
     the food-stall forecast, the jigsaw puzzle table, the new-tab desks);
   - check answers before sending (client tasks against their SHA-256 hash), then submit them;
   - return to finished tasks when the next level opens.

   Using it took me into the **top 10%** of the class in the real maze.

People always handle: the "confirm it's you" Google sign-in, team doors and group games, the four webcam/mic games, and the
final Get my result -> Check -> Save on the exam page. Nothing here bypasses those.

## Quick start (copilot)
    source .venv/bin/activate
    pytest -q                 # 8 tests
    python copilot.py         # paste a question, end with a line containing only "."

New exam goes live:
    python kb_tool.py fetch <exam-id>      # download the exam's grader JS
    python kb_tool.py split <exam-id>      # one readable file per question (text, data generator, checker)
    python kb_tool.py search "maze keys"   # find similar past questions

## Maze kit
- Start with `kb/claude-memory/roe-maze-runbook.md` (step-by-step) and `kb/maze/PROTOCOL.md` (how the maze talks to the browser).
- `userscript/roe-maze-copilot.user.js`: in-page panel plus an agent that explores then solves; unsure answers go to "Needs you".
- `kb/maze/boot.js`, `harvest.js`, `explore.js`: the harvester/explorer; `kb/jigsaw_solver.js` for the puzzle table;
  `kb/maze/agent_prompt.md` for solver sub-agents.
- `maze_agent.py`: minimal single-account API client that only observes by default.
- Never paste your launch link, signed result, tokens or cookies into chats, logs or commits.

## What worked / lessons from the real maze
- Try one of every kind of task first. Marks per kind stop growing near its "mastery"; after that more of the same pays little.
- Doing deployment-style tasks (Deployment desk, API service desk) early was the main gap; they pay the most.
- Collect observatory readings before entering the Debrief Room: it closes behind you.
- Join group puzzles early; they need real classmates.
- Save the games' results before their deadline: Get my result -> Check -> **Save**.

## Folder map
| Path | What |
|---|---|
| `kb/graders/` | 47 past exam bundles (2025-01 .. 2026-09) + practice ROE |
| `kb/questions.tsv` | index of 530 past questions |
| `kb/maze/` | maze rules, front-end code, protocol notes, harvester/explorer |
| `kb/claude-memory/` | runbook and lab notes (forecast, stream, puzzle table) |
| `userscript/` | Tampermonkey co-pilot for the maze |
| `copilot.py`, `kb_tool.py`, `cdp_dump.py` | question copilot, KB tool, page dumper (needs your own logged-in Chrome) |
| `curl2py.py`, `fetch_helpers.py`, `data_tools.py`, `check_claims.py`, `validate_answer.py`, `sim.py`, `maze_solver.py` | small helpers |

`kb/repos/` (clones of ROE-hunt and sanand0 repos) is not committed; re-clone if needed.
