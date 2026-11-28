# ROE Maze Co-Pilot (userscript)

`roe-maze-copilot.user.js` runs inside **your own logged-in maze tab** (Tampermonkey/Violentmonkey in Brave) and drives the
page's own `window.maze` client. No launch link to copy, no second login, one account.

## Install
1. Install Tampermonkey (or Violentmonkey) in Brave.
2. Tampermonkey -> Create a new script -> paste the whole contents of `roe-maze-copilot.user.js` -> Save.
3. Open your exam page -> "Open the maze". A dark **ROE Co-Pilot v6.5** panel appears bottom-left (Alt+M hides it).
4. Solve tab -> paste your own AI Pipe token (https://aipipe.org/login) -> Test Key -> Save.

## Autonomous agent (🤖 tab, opens by default)
Click **Start Agent**. It works in two phases and shows what it is doing live (status line, counters, activity log):
1. **explore**: Explore All until no unexplored trap-free area is left. It does not solve anything yet.
2. **solve**: repeat { best reachable task -> walk there -> solve -> submit }. It re-scans when it goes quiet and
   revisits finished tasks in case the next level appeared.

It only submits when it is confident: SHA-256 verified, or (server-checked) local solver / code+AI agreeing at
>= 0.9 confidence. Everything else goes to **Needs you** with the answer already filled in, so a limited try is not
burned on a guess. Tick "Also submit single-source answers" to loosen that.

**Two tabs, one account (agent in one, you in the other).** Open the maze in two Brave tabs. Both tabs run the
co-pilot and talk to each other (BroadcastChannel, same browser). Start the agent in one; use the other by hand.
- **Shared outline:** tiles one tab has seen are used by the other for pathing/Explore All and drawn dimly on its map.
- **Shared "done":** a task finished in either tab is finished in both (green ring on the map, dropped from lists).
- **Auto-claim:** the task you are standing on in the manual tab is claimed, so the agent skips it. **Mine** buttons
  in the agent tab claim tasks ahead of time.
- **Other tab's ball:** an orange ring labelled A (agent) or M (manual) shows where the other tab is; its marks are
  shown under the stats.
- Marks are credited by the maze server to your one account, whichever tab submitted.
- Pressing a movement key / Esc in the agent tab pauses the agent. Click **Resume** afterwards.
- If the maze asks "Confirm it's you" the agent pauses and waits for you.

**Not under my control:** whether the maze server gives each tab its own ball or one shared ball for the account. If it
is one shared ball, the two tabs will drag each other around, so give the agent the walking and use the other tab for
answering / tasks you marked Mine. Tested only against a fake maze with a fake second tab, not two live tabs.

## Using it
- **Nav**: Explore All (trap-proof, non-stop), jump to the best `?` task / gift / cafe. Esc or WASD stops it.
- **Tasks**: ranked list of reachable tasks with Go (and teleport if you hold one).
- **Solve**: step on a `?` (or press E), click Solve. Local math/base64/hex first, then the AI. Answers that carry a
  client SHA-256 check are verified before you submit. Nothing is submitted unless you click Check, or you tick
  "Auto-submit verified" (only fires on a SHA-256-verified answer).
- **Intel**: records observatory/forensics readings for the debrief room. Collect them BEFORE entering it.
- **Copy Result** (Nav tab): signed result to paste into the exam page. Do it at 30/15/5/2 min and at the end.

## Rules it does not bypass
- "Confirm it's you" (Google step-up) and team doors are for you to do by hand.
- One account only.

## Changes from v6.4
- Model-written JS runs in a sandboxed Web Worker (no DOM, no storage, network stubbed, 8 s timeout), not in the page.
- Only runs on `/maze/*`; boot polling gives up after ~2 minutes.
- Removed the disabled ReAct agent and unused helpers; fixed the OpenRouter preset not persisting.

## Known limits (untested in a live maze when written)
- Worker sandbox is best-effort isolation. If the site's CSP blocks blob workers it fails closed and falls back to the
  model's own text answer.
- "Copy Tab Agent" puts your API key in the clipboard snippet. Paste it only into a lab tab you opened yourself.
