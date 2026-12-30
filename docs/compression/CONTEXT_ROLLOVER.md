---
title: "Context rollover"
---

# Context rollover

Context rollover replaces older exchanges with ordered references when a chat approaches its input limit. Recent turns stay in the prompt. OmniRoute retrieves original passages on demand, without a client-side retrieval tool.

**Automatic retrieval can make up to three extra upstream calls per request.** Allow for extra latency and provider charges when enabling it.

## Enable rollover

Rollover is off by default. Merge these fields into the compression settings for an authenticated OpenAI-compatible Chat Completions route with tool support.

```json
{
  "enabled": true,
  "contextRollover": {
    "enabled": true,
    "triggerPercent": 90,
    "preserveRecentPercent": 10,
    "minRetainedMessages": 2
  }
}
```

For each routed model, OmniRoute subtracts reserved output from the context limit and applies any lower input cap. With 90,000 input tokens available, the settings above trigger rollover at 81,000 tokens. If the prior active conversation contains 25,000 tokens, the retention target is 2,500 tokens. The incoming turn and older references are outside that calculation. The cutoff moves back to the start of a user turn so questions and tool results stay together.

For clients that resend history, use a stable session ID. The gateway reuses the previous boundary while the original prefix matches. Each group of 12 rollover batches packs once into an ordered index. Rewriting a prefix can cause a KV cache reread.

At a 90% trigger, a rollover that would still fill at least 85% of the input budget stops the request. This leaves five percentage points of headroom. Start a new chat or raise the model limit. An oversized protected turn can also be rejected.

Use `excludedModelKeys` to skip specific `provider/model` targets. The optional `currentPromptPipeline` processes only the newest user prompt.

## Prefix reuse with `llama-cpp`

For eligible OpenAI chat requests with a stable session ID, OmniRoute reuses the memory and skill instructions and tools it injected at the start of the session. The snapshot expires after one hour of inactivity.

Before reusing the prefix, OmniRoute checks the IDs and update times of the memories it injected. If one was edited, deleted or expired, the next request rebuilds the prefix. Adding an unrelated memory leaves the prefix unchanged. Changes to the opening messages, client tools, memory settings or skill list can also rebuild it.

Deleting a saved memory removes it from automatic injection. It does not erase text the client includes in the conversation history.

## Retrieval and limits

For a short recall question, the gateway can match keywords or identifiers and include relevant archived passages before the first call. The model can also request passages through the private `context_archive_retrieve` tool. Both paths use only references authorized for the request.

Use one completion and leave tool choice automatic. No-log requests, disabled compression and models known to lack tool support skip rollover. If the model requests both a client tool and an archive lookup, the gateway forwards the client calls once. The model can request the passage again after receiving the client results.

The archive is scoped to the authenticated principal and held in gateway memory. Expiry, eviction, restart or a request reaching another instance can make a reference unavailable. To verify recall, put a unique fact in an early exchange and ask for it after rollover. Compare the answer with the original text.
