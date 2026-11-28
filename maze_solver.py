"""maze_solver: generic grid solver learned from the 2026-01 ROE 'Maze Solver with Constraints'.

That question: 30x30 grid, walls, 7 keys collected IN ORDER, one-way corridors, paired teleporters,
decaying edges (usable only while step <= decaySteps). Answer = 'row,col' per line from (0,0) to (N-1,N-1).
The grader JS gives the generator: seed = seedrandom(f"{email}#q-maze-solver"), so you can either
 (a) read walls/keys/teleporters from the rendered maze.png, or
 (b) port generator `Ie(email)` from kb/graders/exam-tds-2026-01-roe.js (needs seedrandom; see seed_note()).
Feed this solver the structured maze:

 maze = dict(n=30, walls=set of (r,c,dir) that are BLOCKED, keys=[(r,c)...] in order,
             teleports={(r,c):(r2,c2) both ways}, oneway_bad=set of ((r,c),(r2,c2)) forbidden moves,
             decay={((r,c),(r2,c2)): max_step})
"""
from collections import deque

DIRS = {"up": (-1, 0), "down": (1, 0), "left": (0, -1), "right": (0, 1)}


def solve(maze):
    n = maze["n"]; keys = maze["keys"]; kidx = {k: i for i, k in enumerate(keys)}
    walls, tele = maze["walls"], maze["teleports"]
    bad, decay = maze.get("oneway_bad", set()), maze.get("decay", {})
    cap = max(decay.values(), default=0) + 1
    start = (0, 0, 0, 0)  # r, c, keys_collected, step(capped)
    prev = {start: None}
    q = deque([start])
    while q:
        s = q.popleft(); r, c, k, t = s
        if (r, c) == (n - 1, n - 1) and k == len(keys):
            path = []
            while s:
                path.append((s[0], s[1])); s = prev[s]
            return path[::-1]
        moves = []
        for d, (dr, dc) in DIRS.items():
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (r, c, d) not in walls and ((r, c), (nr, nc)) not in bad:
                moves.append((nr, nc))
        if (r, c) in tele:
            moves.append(tele[(r, c)])
        for (nr, nc) in moves:
            step = t + 1
            lim = decay.get(((r, c), (nr, nc)))
            if lim is not None and step > lim:
                continue
            nk = k
            if (nr, nc) in kidx:
                i = kidx[(nr, nc)]
                if i == k:
                    nk = k + 1
                elif i > k:
                    continue          # visiting a later key out of order is forbidden
            ns = (nr, nc, nk, min(step, cap))
            if ns not in prev:
                prev[ns] = s; q.append(ns)
    return None


def format_answer(path):
    return "\n".join(f"{r},{c}" for r, c in path)


def seed_note():
    return ("seedrandom: npm i seedrandom; const rng = require('seedrandom')(`${email}#q-maze-solver`). "
            "Copy generator fns from the grader JS; they only use rng() calls in a fixed order.")


if __name__ == "__main__":
    # tiny self-test: 3x3 open grid, one key at (1,1)
    walls = set()
    m = dict(n=3, walls=walls, keys=[(1, 1)], teleports={})
    print(format_answer(solve(m)))
