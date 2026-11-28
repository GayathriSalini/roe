import json, os, tempfile
import curl2py, check_claims, validate_answer, maze_solver, data_tools, sim, copilot


def test_curl_bash():
    r = curl2py.parse("curl 'https://x.io/api?a=1' -H 'Authorization: Bearer abc' -H 'Accept: application/json' "
                      "-b 'sid=123; t=9' --data-raw '{\"k\": 1}' --compressed")
    assert r["method"] == "POST" and r["cookies"] == {"sid": "123", "t": "9"} and r["data"] == '{"k": 1}'
    code = curl2py.to_python(r)
    assert "abc" not in code and "os.environ" in code and "json=payload" in code
    compile(code, "g", "exec")


def test_curl_cmd_and_X():
    r = curl2py.parse('curl ^"https://x.io/a^" ^\n -X PUT ^\n -H ^"X-Api-Key: zzz^"')
    assert r["method"] == "PUT" and r["url"] == "https://x.io/a"


def test_claims():
    rows = check_claims.check([("a", 10, "m"), ("b", 5, "m")], lambda l: {"a": 10.05, "b": 9}[l])
    assert [r[4] for r in rows] == ["MATCH", "MISMATCH"]


def test_validate():
    p = tempfile.mktemp(suffix=".json"); json.dump({"x": 1.0, "y": [1, 2]}, open(p, "w"))
    assert validate_answer.validate(p, {"required_keys": ["x", "y"], "max_bytes": 100})
    assert not validate_answer.validate(p, {"required_keys": ["z"]})


def test_maze_keys_order_teleport_decay():
    m = dict(n=3, walls=set(), keys=[(1, 1), (0, 2)], teleports={}, oneway_bad=set(), decay={})
    path = maze_solver.solve(m)
    assert path[0] == (0, 0) and path[-1] == (2, 2)
    assert path.index((1, 1)) < path.index((0, 2))
    m2 = dict(n=3, walls={(0, 0, "right"), (0, 0, "down")}, keys=[], teleports={(0, 0): (2, 2), (2, 2): (0, 0)})
    assert maze_solver.solve(m2) == [(0, 0), (2, 2)]
    m3 = dict(n=3, walls=set(), keys=[], teleports={}, decay={((0, 0), (0, 1)): 0, ((0, 0), (1, 0)): 5})
    assert maze_solver.solve(m3)[1] == (1, 0)


def test_data_tools():
    import pandas as pd
    df = pd.DataFrame({"g": ["a", "a", "b"], "v": [1., 3., 5.], "w": [1, 3, 1]})
    assert data_tools.weighted_mean(df, "v", "w") == (1 + 9 + 5) / 5
    assert data_tools.group_table(df, "g", "v", weight="w").shape == (2, 2)


def test_sim_runs():
    assert sim.play(sim.always("defect"), sim.always("cooperate"), 3) == (15, 0)


def test_copilot_classify_and_warn(capsys):
    q = "Find the shortest path through the maze collecting keys. Use cookie: abcdefghijklmnop. You have 45 minutes."
    assert copilot.classify(q)[0][1].startswith("maze")
    copilot.warn(q); out = capsys.readouterr().out
    assert "cookie" in out.lower() and "TIME" in out
