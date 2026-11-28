"""maze_agent: minimal single-account client for the ROE maze JSON API (see kb/maze/PROTOCOL.md).

Reads the personal launch link from ~/.maze_launch (never pass it on the command line or paste it in chat),
exchanges it for a bearer token, opens the websocket and logs every server message to maze_log.jsonl.
It only observes by default. Add commands (examine/task/answer) once the message shapes are known.
It never automates `step_up_required` (Google "Confirm it's you") or team doors.

Usage:  python maze_agent.py practice-v4
Needs:  pip install websockets
"""
import asyncio, json, os, sys, time, urllib.parse, urllib.request

HOST = "https://tds-network-games.sanand.workers.dev"


def launch_token():
    raw = open(os.path.expanduser("~/.maze_launch")).read().strip()
    frag = urllib.parse.urlparse(raw).fragment
    return urllib.parse.parse_qs(frag).get("launch_token", [raw])[0]


def auth(tok):
    req = urllib.request.Request(f"{HOST}/maze/api/auth", data=json.dumps({"launch_token": tok}).encode(),
                                 headers={"content-type": "application/json"})
    return json.load(urllib.request.urlopen(req))


async def main(world):
    import websockets
    r = auth(launch_token())
    print("signed in; question:", r.get("question"))
    url = HOST.replace("https", "wss") + f"/maze/api/w/{world}/ws"
    async with websockets.connect(url, subprotocols=["tds-maze", r["token"]]) as ws:
        await ws.send(json.dumps({"t": "time", "c": int(time.time() * 1000), "id": "t0"}))

        async def ping():
            while True:
                await asyncio.sleep(20)
                await ws.send("ping")
        asyncio.create_task(ping())
        with open("maze_log.jsonl", "a") as log:
            async for msg in ws:
                if msg == "pong":
                    continue
                log.write(msg + "\n"); log.flush()
                print(msg[:300])


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "practice-v4"))
