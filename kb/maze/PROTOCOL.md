# ROE maze protocol (read from the public front-end kb/maze/maze.js; no private code used)

Host: https://tds-network-games.sanand.workers.dev
- GET  /maze/api/worlds?question=<qid>      public list of mazes + open/close times (no auth)
- POST /maze/api/auth {launch_token}         exchanges the personal launch link (from your exam page) for a bearer token
- WS   wss://<host>/maze/api/w/<worldId>/ws  subprotocols ["tds-maze", <token>]; JSON commands `{t:<type>, id:<uniq>, ...}`;
                                             replies are matched by id; send "ping" every 20 s
- Command types seen: time step travel stop task examine inspect answer take give offer accept decline pick use press
  claim token hint helpful note chat roll gamble donate radio receipt report replay group_join group_leave stepup
- Error code `step_up_required` = the maze wants "Confirm it's you" (Google sign-in again). HUMAN ONLY - do not automate.
- Instructor said (23 Nov TDS ideation talk): the maze deliberately has a JSON API so students can give their agents a skill;
  agents are expected; more tasks than anyone can finish; IITM emails only at ROE to stop one agent using many accounts.
  => one agent on YOUR OWN single account is the intended use. No extra accounts, no bypassing step-up/team-door rules.
