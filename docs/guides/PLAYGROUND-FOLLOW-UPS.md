---
title: "Queue follow-ups in Playground"
---

# Queue follow-ups in Playground

Install an OmniRoute release containing this feature using the [installation guide](../getting-started/QUICK-START.md). Start OmniRoute and sign in to its dashboard. No Codex client, extra subscription, or new API key is needed for the queue. Existing inference access rules still apply.

1. Open **Playground → Chat**. Select the chat completions endpoint and the intended direct model, such as an available `cx/` model.
2. Before sending the first message, click **Choose account** and select the existing connection. The account stays pinned for this chat. The dashboard checks availability again before each send. Changes to the account or settings suspend pending work.
3. Click **Send**. During the reply, type another message and click **Queue** or press Enter. Shift+Enter adds a line. A queued message starts a separate turn at the next permitted boundary and uses the normal account allowance. The gateway checks its policies and budget on each request.
4. Edit, reorder or withdraw text that has yet to go out. Editing pauses dispatch. Save the edit, then choose **Continue queue**. **Stop** interrupts the current fetch and pauses pending work. It cannot undo a tool action or confirm that remote work stopped.
5. Check the status under each message. **Acknowledged** means the request reached a handler. **Applied** requires a completed reply. If a connection drops, inspect the conversation and any external effects before dismissing the unresolved item. There is no automatic retry. Tool results and approvals stay with the client that requested them. A denied action stays denied.
6. Before the first turn in an unsaved chat, **Unpin** returns to ordinary routing. In a saved library, **Clear chat** resets the transcript and cache identity while keeping the selected account. To close the library and change accounts, use **Chats → Switch account**. Finish or withdraw pending work and preserve any drafts first.

Choose a connection with a single credential. Before sending a pinned turn, the gateway checks the signed-in dashboard session, account and credential revision. Renaming a connection keeps the selection valid. Replacing its credentials stops dispatch, even when the connection ID stays the same. The database upgrade assigns revisions to existing connections automatically. It stores no extra copies of credentials.

A temporary outage or cooldown pauses the queue and keeps drafts in memory. If you change model settings, review each pending message with **Edit** and choose **Save with current settings** before continuing.

Switching Playground panels keeps the queue in memory. Reloading loses unsaved text. The queue holds plain text and opaque attachment references only. It stops if a file grant cannot be confirmed.

## Save and recover a chat

**Chats** lists pinned chats first, then recent chats. Create a project to group chats without a Git repository. Two projects with the same name keep separate IDs. You can rename a chat, collapse all groups, archive a chat and restore it later.

Saving starts off. To opt in, choose an account before the first message, then open **Chats → Save and restore on this device**. Use HTTPS or localhost in a browser with Web Locks and Web Crypto. The library stays in encrypted local storage at this dashboard origin. It belongs to the signed-in dashboard session, selected connection and Playground profile. Changing sessions or reauthorizing an account can make a previous copy inaccessible.

- Each save replaces one revision. Visible text, queue entries, drafts and model settings can include private content. Files, system instructions, credentials and tool permissions stay out. The limit is 2,000,000 bytes before encryption. If saving fails, the last successful revision remains intact. Keep a separate copy of unsaved changes before closing the page.
- Copies expire after seven days without a save. Playground removes expired copies when it next opens. **Turn off saving** deletes this account's saved copy after confirmation. Clearing site data removes all browser copies for this origin. This option leaves the server's separate `AGENT_SESSION_MESSAGES_ENABLED` setting unchanged.
- Only one window can hold a saved library. Close the other window before reloading here. A supported interrupted conversation less than 24 hours old reopens in the same session. An older interruption requires opening the same account from a fresh chat and reviewing the draft. Check the last response and any tool actions before continuing. Recovery never calls the model, grants approval or extends a launcher deadline.

## Fork from an earlier message

In **Chats**, choose **Include messages through** and press **Fork chat**. The fork gets a new chat ID and its own queue. Only completed visible text through the selection is copied. The original remains available for later work. Archiving its parent preserves the link. Deleting the parent lists affected forks first and detaches their independent copies.

To prepare a handoff for Claude Code, expand **Review an excerpt for Claude Code** and check every included message. Choose **Download approved excerpt** to save a plain JSON file. Keep it outside the repository and delete it when finished. Downloading the file leaves Claude's private session storage alone. Playground cannot verify ownership of a native Claude session or resume it at an arbitrary message.

The export accepts up to 128 turns and 64 KiB, with a separate 9,800-character limit on the prepared context. Choose an earlier message if the excerpt is too large. To use it with a local launcher, follow the handoff instructions for your installed release.

## Transport limits

Playground uses HTTP. **Steer** remains unavailable there, even when the gateway uses WebSockets internally. Claude Code retains its own interactive queue, send-now command and interrupt keys. Nothing injects keystrokes or mirrors Claude's turns.

The packaged server starts `dist/server-ws.mjs` when present. That wrapper uses the same Responses proxy as development. A client on an existing verified Responses WebSocket can use the steering adapter only with explicit support for the selected account, model and connection. This release has no live OAuth steering attestation. The flow has been tested with a loopback WebSocket server. A model name or successful handshake alone cannot enable it.

For an accepted correction, the client keeps the same socket open. It waits for a linked successor and its completion before marking the correction applied. If an approval is pending, the owning client submits its normal tool results once, with the original response ID and settings. The proxy counts usage once per response ID, including the original segment. A dropped connection leaves the correction unresolved.
