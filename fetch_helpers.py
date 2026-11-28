"""fetch_helpers: polite paginated fetching with retry/backoff, plus JSON/CSV/HTML-table parsing."""
import io, json, time, random
import httpx

RETRY_STATUS = {429, 500, 502, 503, 504}


def get(url, *, client=None, retries=5, delay=0.3, **kw):
    """GET with exponential backoff on 429/5xx (honours Retry-After) and a polite delay."""
    own = client is None
    client = client or httpx.Client(timeout=30, follow_redirects=True)
    try:
        for n in range(retries):
            r = client.get(url, **kw)
            if r.status_code not in RETRY_STATUS:
                time.sleep(delay)
                return r
            ra = r.headers.get("retry-after")
            wait = float(ra) if ra and ra.replace(".", "").isdigit() else (2 ** n) + random.random()
            time.sleep(wait)
        r.raise_for_status()
        return r
    finally:
        if own:
            client.close()


def paginate_pages(url, *, page_param="page", start=1, items_key=None, max_pages=200, params=None, **kw):
    """Page-number pagination; stops on an empty page."""
    out, params = [], dict(params or {})
    with httpx.Client(timeout=30, follow_redirects=True) as c:
        for p in range(start, start + max_pages):
            params[page_param] = p
            data = get(url, client=c, params=params, **kw).json()
            items = data[items_key] if items_key else data
            if not items:
                break
            out.extend(items)
    return out


def paginate_links(url, *, items_key=None, next_key="next", max_pages=200, **kw):
    """Next-link pagination (JSON field `next`, or HTTP Link rel=next header)."""
    out = []
    with httpx.Client(timeout=30, follow_redirects=True) as c:
        for _ in range(max_pages):
            r = get(url, client=c, **kw)
            data = r.json()
            items = data[items_key] if items_key else data
            out.extend(items)
            url = (data.get(next_key) if isinstance(data, dict) else None) or r.links.get("next", {}).get("url")
            if not url:
                break
    return out


def parse_json(text):
    try:
        return json.loads(text)
    except json.JSONDecodeError:                      # JSON Lines
        return [json.loads(l) for l in text.splitlines() if l.strip()]


def parse_csv(text):
    import pandas as pd
    return pd.read_csv(io.StringIO(text))


def parse_html_tables(html):
    import pandas as pd
    return pd.read_html(io.StringIO(html))
