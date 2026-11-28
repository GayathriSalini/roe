---
name: roe-maze-forecast-lab
description: "Recipe for the TDS ROE maze \"Festival food stall\" forecast lab (/maze/lab/forecast) — data, model, scoring, how to drive it"
metadata:
  node_type: memory
  type: project
  originSessionId: d47b10c5-f810-48e8-99ae-19d63f958ee8
  modified: 2026-11-28T15:21:24.623Z
---

ROE maze task "Festival food stall" at https://tds-network-games.sanand.workers.dev/maze/lab/forecast (seen 2026-11-28 in practice maze; real ROE 2026-11-29). See [[roe-browser-tab-access]].

**Task:** plan quantity per (date, slot lunch/evening, item) for next 7 days. 5 items (momos, bubble_tea, pizza, popcorn, ice_cream), price = 2x unit_cost, leftover_value 0 -> critical ratio 0.5 -> plan the MEDIAN demand. "Always prepared plenty" -> sold ≈ demand (almost no sell-outs in history).
Files (via API task): history_csv (28 days x 2 slots x 5 items: date,day,slot,temp_c,rain_mm,attendance,event,item,price,prepared,sold), upcoming_csv (same minus prepared/sold), starter_plan_csv (weekday mean).

**Scoring:** first check free, each later check costs 5% of level marks; submit is final and opens next level. Marks = (marks left) x quality. Each level ~4 marks; ticket/task clock ~45 min (T.ends_at - T.now).

**Model that worked:** per item×slot OLS on log(sold+1). Pick features by leave-one-out profit on history (profit = price*min(q,sold) - cost*q):
- L1: features [1, log(attendance)] best (weather/weekday no help). Quality 63-64%, beat weekday-mean starter by ~7%.
- L2: [1, log(attendance), temp_c, rain_mm] best (+5% over attendance-only). Upcoming attendance went above history max — log-log extrapolates ok. Free check quality 82% (waste 40k > sell-out 28k: slight over-forecast).
- After "Go to level 2" the page UI stayed on level 1 (stale) while the API was on level 2. Use the API directly: `api('forecast','check',{plan:csv})` and `api('forecast','submit',{plan:csv})` (signatures confirmed from page source). Always re-fetch `api('forecast','task')` first and assert T.level and T.checks.next_cost===0 before a check.
- L3: note "We sold out a lot last month" -> 175/280 rows censored (sold==prepared) + events (Cultural fest, Quiz league, Sports final). LOO on sold is useless here. What worked: per-item Tobit-EM in log space, features [lunch, evening, log(att/1400), temp/10-3, rain/10, event dummies], ridge 2 on event coefs (unpenalised -> pizza Quiz +2.0 blow-up). Raw Tobit plan was ~2x too high (check 1: 23%, waste 74k vs lost 8k). Scaling per item by the waste/lost ratio (momos .68, bubble_tea .70, pizza .62, popcorn .69, ice_cream .82; total ≈ 1.5x starter) -> check 2: 91% (waste 23k ≈ lost 29k). Next time: start around 1.4-1.5x the starter/sold-average for censored levels, use the free check to calibrate scale from waste:lost ratio (median target => waste ≈ lost).
- L4: costs/leftover values differ per item -> newsvendor: target quantile CR=(price-cost)/(price-leftover) (momos .44, bubble_tea .79, pizza .36, popcorn .94, ice_cream .81); q = exp(mu_tobit + shift + 0.35*invPhi(CR)). Censored again (178/280) + an event never seen in history (Sports final -> effect 0). Shift -0.36 (from L3) was now too LOW (check 1: 65%, lost 59k vs waste 14k). Per-item recalibration: solve actual z from observed lost/waste ratio under normal approx (lost ∝ (p-c)(phi(z)-z(1-Phi(z))), waste ∝ (c-s)(phi(z)+zPhi(z))), add 0.35*(z_target - z_actual) to log shift -> check 2: 79%. So the scale shift is NOT stable across levels: always do free check first, then one calibrated paid check.
- Paid-check math: 3rd check costs 10% (max 85%); only worth it if expected quality gain > ~12 points. Stop after 2 checks unless check 2 is still far off.
- Lost check result (tab detached mid-call)? It's in `api('forecast','task').feedback[]` — never re-run a paid check to recover it.
- Always re-run the LOO comparison per level; try event dummies if events appear, weekend dummy, rain flag.
Remaining loss looked like irreducible noise (waste ≈ sell-out loss ≈ balanced) — don't burn paid checks chasing it.

**Driving it (fast path, all in page JS):** `const {api}=await import('/maze/lab/lab.js'); T=await api('forecast','task')` gives task+files without needing the ticket. Fit in-page, put CSV into the page `textarea`, click "Use this plan" (verify `.plan td input` values), click "Check my plan" only while text says "Next check: free". Ask the user before "Submit level N (final)". javascript_tool output truncates ~1.5KB: return summaries, not whole CSVs.

**Why:** user asked to remember this so the task is done perfectly next time.
**How to apply:** when this lab appears again, skip exploration: fetch via api(), run LOO model pick, load best plan, free check, ask to submit.
