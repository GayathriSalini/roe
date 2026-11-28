#!/usr/bin/env python3
"""curl2py: turn a pasted 'Copy as cURL (bash|cmd)' string into httpx code.

Usage:  python curl2py.py < curl.txt      (or)   python curl2py.py "curl 'https://...' -H 'a: b'"
Supports -X, -H, -b/--cookie, -d/--data/--data-raw/--data-binary, -u, --compressed, --json, -G, -L.
Helpers (set_header, set_cookie, show) are included in the generated code.
Cookies/tokens in the output are replaced by os.environ lookups so you never paste secrets into logs.
"""
import shlex, sys, re, json
from urllib.parse import urlsplit


def _normalise(s: str) -> str:
    s = s.strip()
    s = re.sub(r"\^\s*\r?\n", " ", s)            # cmd line continuations
    s = re.sub(r"\\\s*\r?\n", " ", s)            # bash line continuations
    if "^\"" in s:                               # Windows cmd quoting
        s = s.replace('^"', '"').replace("^%", "%").replace("^&", "&").replace("^^", "^").replace("\\^", "")
        s = s.replace('\\"', '\x00')             # keep escaped quotes
        s = s.replace('\x00', '\\"')
    if s.startswith("$'") or "$'" in s:
        s = s.replace("$'", "'")
    return s


def parse(curl: str) -> dict:
    toks = shlex.split(_normalise(curl), posix=True)
    if toks and toks[0] == "curl":
        toks = toks[1:]
    req = {"method": None, "url": None, "headers": {}, "cookies": {}, "data": None, "json": None,
           "auth": None, "get_params": False, "follow": False, "compressed": False}
    i = 0
    while i < len(toks):
        t = toks[i]
        nxt = toks[i + 1] if i + 1 < len(toks) else None
        if t in ("-X", "--request"):
            req["method"] = nxt.upper(); i += 1
        elif t in ("-H", "--header"):
            k, _, v = nxt.partition(":"); req["headers"][k.strip()] = v.strip(); i += 1
        elif t in ("-b", "--cookie"):
            for part in nxt.split(";"):
                if "=" in part:
                    k, _, v = part.strip().partition("="); req["cookies"][k] = v
            i += 1
        elif t in ("-d", "--data", "--data-raw", "--data-binary", "--data-ascii", "--data-urlencode"):
            req["data"] = (req["data"] + "&" if req["data"] else "") + nxt; i += 1
        elif t == "--json":
            req["json"] = nxt; i += 1
        elif t in ("-u", "--user"):
            req["auth"] = nxt; i += 1
        elif t == "-G" or t == "--get":
            req["get_params"] = True
        elif t in ("-L", "--location"):
            req["follow"] = True
        elif t == "--compressed":
            req["compressed"] = True
        elif t == "--url":
            req["url"] = nxt; i += 1
        elif t.startswith("-") and t not in ("-s", "-S", "-k", "-i", "-v", "-I"):
            if nxt and not nxt.startswith("-") and not nxt.startswith("http"):
                i += 1                      # unknown flag with value: skip both
        elif t == "-I":
            req["method"] = "HEAD"
        elif not t.startswith("-"):
            req["url"] = t
        i += 1
    if "Cookie" in req["headers"] or "cookie" in req["headers"]:
        k = "Cookie" if "Cookie" in req["headers"] else "cookie"
        for part in req["headers"].pop(k).split(";"):
            if "=" in part:
                a, _, b = part.strip().partition("="); req["cookies"][a] = b
    req["headers"].pop("Accept-Encoding", None) if req["compressed"] else None
    if req["method"] is None:
        req["method"] = "POST" if (req["data"] or req["json"]) else "GET"
    return req


SECRET = re.compile(r"(authorization|cookie|token|api[-_]?key|x-.*-key|jwt|session)", re.I)


def to_python(req: dict) -> str:
    lines = ["import os, httpx", "", "URL = %r" % req["url"], "headers = {"]
    for k, v in req["headers"].items():
        if SECRET.search(k):
            lines.append("    %r: os.environ.get(%r, 'PASTE_AT_RUNTIME')," % (k, re.sub(r"\W", "_", k).upper()))
        else:
            lines.append("    %r: %r," % (k, v))
    lines.append("}")
    lines.append("cookies = {")
    for k, v in req["cookies"].items():
        lines.append("    %r: os.environ.get(%r, 'PASTE_AT_RUNTIME')," % (k, "COOKIE_" + re.sub(r"\W", "_", k).upper()))
    lines.append("}")
    kw = ["headers=headers", "cookies=cookies"]
    if req["auth"]:
        u, _, p = req["auth"].partition(":")
        lines.append("auth = (%r, os.environ.get('CURL_PASSWORD', 'PASTE_AT_RUNTIME'))" % u); kw.append("auth=auth")
    body = req["json"] if req["json"] is not None else req["data"]
    if body is not None:
        try:
            obj = json.loads(body); lines.append("payload = %r" % (obj,)); kw.append("json=payload")
        except Exception:
            if req["get_params"]:
                lines.append("params = %r" % (dict(x.split("=", 1) for x in body.split("&") if "=" in x),)); kw.append("params=params")
            else:
                lines.append("payload = %r" % body); kw.append("content=payload")
    lines += ["", "# helpers",
              "def set_header(k, v): headers[k] = v",
              "def set_cookie(k, v): cookies[k] = v",
              "def show(r):",
              "    print(r.status_code, r.headers.get('content-type'))",
              "    try: print(r.json())",
              "    except Exception: print(r.text[:2000])", "",
              "with httpx.Client(follow_redirects=%s, timeout=30) as c:" % req["follow"],
              "    r = c.request(%r, URL, %s)" % (req["method"], ", ".join(kw)),
              "    show(r)"]
    return "\n".join(lines)


if __name__ == "__main__":
    src = " ".join(sys.argv[1:]) if len(sys.argv) > 1 else sys.stdin.read()
    print(to_python(parse(src)))
