"""check_claims: recompute claims and print a match/mismatch table.

claims = [("girls 13-14 rural study", 385.2, "minutes"), ...]
check(claims, recompute)   # recompute(label) -> float
"""


def check(claims, recompute, rel_tol=0.01, abs_tol=0.0):
    rows, bad = [], 0
    for label, claimed, unit in claims:
        try:
            actual = float(recompute(label))
            ok = abs(actual - claimed) <= max(abs_tol, rel_tol * abs(claimed))
        except Exception as e:  # noqa
            actual, ok = float("nan"), False
        bad += not ok
        rows.append((label, claimed, actual, unit, "MATCH" if ok else "MISMATCH"))
    w = max(len(r[0]) for r in rows) if rows else 10
    print(f"{'claim':<{w}}  {'claimed':>10}  {'recomputed':>10}  unit  result")
    for l, c, a, u, s in rows:
        print(f"{l:<{w}}  {c:>10.3f}  {a:>10.3f}  {u}  {s}")
    print(f"\n{len(rows) - bad}/{len(rows)} match")
    return rows
