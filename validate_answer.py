"""validate_answer: check a JSON/CSV answer file against a simple schema.

schema = {"required_keys": [...], "rows": 10, "columns": ["a","b"], "max_bytes": 100000,
          "finite": True}      # all keys optional
CLI: python validate_answer.py answer.json '{"required_keys":["x"],"max_bytes":50000}'
"""
import json, math, os, sys


def _numbers(o):
    if isinstance(o, bool):
        return
    if isinstance(o, (int, float)):
        yield o
    elif isinstance(o, dict):
        for v in o.values():
            yield from _numbers(v)
    elif isinstance(o, list):
        for v in o:
            yield from _numbers(v)


def validate(path, schema):
    errs = []
    size = os.path.getsize(path)
    if "max_bytes" in schema and size > schema["max_bytes"]:
        errs.append(f"file is {size} bytes > {schema['max_bytes']}")
    if path.lower().endswith(".csv"):
        import pandas as pd
        df = pd.read_csv(path)
        if "rows" in schema and len(df) != schema["rows"]:
            errs.append(f"{len(df)} rows, expected {schema['rows']}")
        if "columns" in schema and list(df.columns) != schema["columns"]:
            errs.append(f"columns {list(df.columns)} != {schema['columns']}")
        if schema.get("finite", True) and df.select_dtypes("number").isna().any().any():
            errs.append("NaN/blank numeric cells")
        if schema.get("finite", True):
            import numpy as np
            if np.isinf(df.select_dtypes("number").to_numpy()).any():
                errs.append("infinite numbers")
    else:
        data = json.load(open(path))
        for k in schema.get("required_keys", []):
            if not isinstance(data, dict) or k not in data:
                errs.append(f"missing key {k!r}")
        if "rows" in schema:
            n = len(data) if isinstance(data, list) else None
            if n != schema["rows"]:
                errs.append(f"{n} items, expected {schema['rows']}")
        if schema.get("finite", True):
            if any(isinstance(x, float) and not math.isfinite(x) for x in _numbers(data)):
                errs.append("NaN/Infinity present")
    print("OK" if not errs else "FAIL:\n  - " + "\n  - ".join(errs))
    return not errs


if __name__ == "__main__":
    validate(sys.argv[1], json.loads(sys.argv[2]) if len(sys.argv) > 2 else {})
