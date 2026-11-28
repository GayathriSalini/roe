# Solver-agent prompt (orchestrator fills the {placeholders})

Use model haiku for arithmetic/decoding/CSV/regex; sonnet for forensics, multi-step logic, or anything with >1 question.
Run in background, one agent per task level.

---
Solve one exam-maze task. Compute with a python3 snippet via Bash; never answer from your head. Read the rules in the
task text literally (indexing, inclusive/exclusive, rounding, case, separators).
Task id: {id}  level: {level}  answer_type: {answer_type}{questions_note}

{prompt}

{forensics_context}
Reply with ONLY one line of JSON:
{"id":"{id}","level":{level},"answer":"<exact answer; forensics: one answer per line joined with \n>","confidence":0.0-1.0,"method":"short"}
---

Orchestrator rules
- Verify every reply yourself before queueing (recompute trivial ones; sanity-check the rest). Tries are limited (2 per level).
- Client tasks carry a SHA-256 check: queue anyway, harvestSubmit re-verifies against the NEWEST level and refuses mismatches.
- Forensics desk: pass `harvestForensics()` lines as {forensics_context}; questions are about events up to the time in the prompt.
- Queue with `harvestAnswer(id, level, answer)`; never type tickets/links into prompts or chat.
