---
title: "Context rollover"
---

# Context rollover

Context rollover replaces older exchanges with ordered references when a chat approaches its input limit. Recent turns stay in the prompt. OmniRoute retrieves original passages on demand, without a client-side retrieval tool.

Private retrieval and goal calls share a limit of three continuation rounds per request. A provider that rejects a named goal call with HTTP 400 or 422 can also receive one retry with automatic tool choice. Allow for extra latency and provider charges.

## Enable rollover

Rollover is off by default. In **Compression Settings**, enable compression and **GrevCaching**. Open **GrevCaching** in the dashboard, select **Enable rollover** and apply the settings. Use an authenticated OpenAI-compatible Chat Completions route with tool support.

For API configuration, merge these fields into the compression settings.

```json
{
  "enabled": true,
  "grevCachingEnabled": true,
  "contextRollover": {
    "enabled": true,
    "triggerPercent": 90,
    "preserveRecentPercent": 10,
    "minRetainedMessages": 2
  }
}
```

Turning GrevCaching off stops new measurements, goal handling and rollover. Previous reports and settings remain. For KV tracking alone, leave GrevCaching on with rollover off. If the master setting is absent, it follows the existing rollover setting.

For each routed model, OmniRoute subtracts reserved output from the context limit and applies any lower input cap. With 90,000 input tokens available, the settings above trigger rollover at 81,000 tokens. If the prior active conversation contains 25,000 tokens, the retention target is 2,500 tokens. The incoming turn and older references are outside that calculation. The cutoff moves back to the start of a user turn so questions and tool results stay together.

For clients that resend history, use a stable session ID. The gateway reuses the previous boundary while the original prefix matches. Each group of 12 rollover batches packs once into an ordered index. Rewriting a prefix can cause a KV cache reread.

At a 90% trigger, a rollover that would still fill at least 85% of the input budget stops the request. This leaves five percentage points of headroom. Start a new chat or raise the model limit. An oversized protected turn can also be rejected.

Use `excludedModelKeys` to skip specific `provider/model` targets. The optional `currentPromptPipeline` processes only the newest user prompt.

## Prefix reuse with `llama-cpp`

For eligible OpenAI chat requests with a stable session ID, OmniRoute reuses the memory and skill instructions and tools it injected at the start of the session. The snapshot expires after one hour of inactivity.

Before reusing the prefix, OmniRoute checks the IDs and update times of the memories it injected. If one was edited, deleted or expired, the next request rebuilds the prefix. Adding an unrelated memory leaves the prefix unchanged. Changes to the opening messages, client tools, memory settings or skill list can also rebuild it.

Deleting a saved memory removes it from automatic injection. It does not erase text the client includes in the conversation history.

## Goals and memory across rollover

On eligible llama-cpp chats, the gateway gives the model a private `context_objective` tool. The model can register a multi-turn task, update progress and close a finished goal. The gateway keeps the committed goal and original user wording fixed. Use `/cancel 2` to clear goal 2 or `/cancel` to clear all goals in the chat.

At rollover the gateway places the active goals and latest progress near the live turn. Progress updates wait for the next rollover before changing the pinned text. Injected memory stays separate from archived exchanges. A memory change can cause a KV reread from its insertion point.

Below 128,000 tokens the chat can hold one goal. Larger windows accept as many goals as fit. Goals, original requests and notes together get up to 1.25% of the window. Injected memories keep their own normal limits. These goals are local to the gateway process and expire after an hour of inactivity.

## Reading the dashboard

- **Effective window** adds the estimated token savings from the current archive to the model limit. The model still receives only the references, recent messages and any retrieved passages.
- **KV reuse** weighs each turn by the number of comparable tokens. When rollover rebuilds the prompt, uncached tokens in that replacement count as rereads.
- **CCR delivery** measures whether requested passages reached the model. Verify answer accuracy separately.
- **Goals** shows a count and, for larger windows, an estimated capacity based on goal size. Goal text stays out of the report.

The management dashboard reads the latest 4,096 local measurements from `rollover_samples`. The migration creates this table automatically. Samples contain counts, timing, model identifiers, status and a scoped chat fingerprint. No-log requests skip reporting.

## Retrieval and limits

For a short recall question, the gateway can match keywords or identifiers and include relevant archived passages before the first call. The model can also request passages through the private `context_archive_retrieve` tool. Both paths use only references authorized for the request.

Use one completion and leave tool choice automatic. No-log requests, disabled compression and models known to lack tool support skip rollover. If the model requests both a client tool and an archive lookup, the gateway forwards the client calls once. The model can request the passage again after receiving the client results.

The archive is scoped to the authenticated principal and held in gateway memory. Expiry, eviction, restart or a request reaching another instance can make a reference unavailable. To verify recall, put a unique fact in an early exchange and ask for it after rollover. Compare the answer with the original text.
