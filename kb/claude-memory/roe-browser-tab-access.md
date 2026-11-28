---
name: roe-browser-tab-access
description: "User wants Claude to drive their already-open Brave tab for maze tasks, never open a new tab"
metadata:
  node_type: memory
  type: feedback
  originSessionId: d47b10c5-f810-48e8-99ae-19d63f958ee8
  modified: 2026-11-28T15:13:22.917Z
---

When the user says a task tab is already open in their Brave browser, use THAT tab; do not open a new tab (a fresh tab of a maze lab URL shows "Open this page from the maze" because the ticket comes from the maze launch).

**Why:** user rejected me opening a new tab; maze lab pages only work from the tab the maze opened.
**How to apply:** call tabs_context_mcp with createIfEmpty:true, tell the user to drag/"Add tab to group" their tab into the Claude group, and to KEEP the blank group tab open (closing it deletes the group and I lose access). Don't reload their tab. Related: [[roe-maze-forecast-lab]].
