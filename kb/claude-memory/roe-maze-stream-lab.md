---
name: roe-maze-stream-lab
description: ROE maze stream lab (reply to JSON messages, rules change mid-stream) - API client recipe and gotchas
metadata:
  type: project
---
Stream lab: POST /maze/api/lab/stream/{task,start,sync,finish}, Bearer ticket. /task sandbox lists all waves' notices and expected replies, so test the handler on it first. 2026-11-28 run: 53 correct, 0 wrong, 11 missed/late, 1.38 earned; clock ran out at wave ~3.
**Gotchas:** Cloudflare returns 403 to Python-urllib's User-Agent, so send a curl UA. Live messages are wrapped {seq,at,deadline,body}; the purchase is in body. Live coupon codes DIFFER from the sandbox codes, so read the live notice. Use short HTTP timeouts and retry quickly; a 10s timeout caused the late replies.
**How to apply:** start this lab with plenty of maze clock (stream is 15 min). Reuse a hot-reload client (handler.py reloaded when its file changes). Related: [[roe-browser-tab-access]].
