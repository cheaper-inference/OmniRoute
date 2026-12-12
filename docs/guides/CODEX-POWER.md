---
title: "Preview Codex settings and usage"
version: 3.8.56
lastUpdated: 2026-12-12
---

# Preview Codex settings and usage

Install an OmniRoute version with the Power controls and the [Codex discovery update](https://github.com/cheaper-inference/OmniRoute/pull/22735). Sign in to the dashboard. In Providers, refresh the model list for your existing Codex connections. The preview uses stored results and never starts discovery by itself.

1. In Playground, select Chat Completions or Responses and choose an available model such as `cx/gpt-6.3-astra`. **Pin model** prevents a preset from switching the model in this editor. Unpin to change it. A different preset model requires confirmation.
2. **Power** offers fixed reasoning levels present on every active account. **Route default** leaves the field out. Open **Advanced** to inspect the configured window, ceiling and output reserve. A maximum is not a promise that a client uses that window. Missing or stale values remain unknown.
3. Select a supported speed after checking your plan. Fast maps to `priority`. Ultrafast requires specific 6.2 account evidence and a compatible request body. It is unavailable on 6.3. The controls never buy credits or change paid usage settings.
4. In CLI Tools → Claude Code, select an available Codex mapping. Check its effective values and choose **Apply**. Profile settings use the existing model modifiers. A key policy can override a requested tier. To remove the overrides choose the plain model, return both fields to Route default and apply again. Ordinary max does not create workers or start a continuation controller.

The preview uses the common settings for active OAuth accounts so that an account rotation cannot silently grant an option. If a choice becomes stale, review the account catalog, refresh the preview and select a supported value before sending. Keep the original model if unavailable and check its entitlement separately.

For an eligible streamed reply, the dashboard distinguishes a reported charge from estimated credits and the public Standard API equivalent. The tier sent by Playground is the outgoing client field. A gateway policy can still change the upstream tier. An absent provider tier or incomplete usage leaves the credit estimate unknown. The API equivalent uses the [published pricing table](https://developers.openai.com/api/docs/models/gpt-6.3-astra) for the entire qualifying request above 272,000 input tokens. Subscription estimates use [plan-specific credit rates](https://learn.chatgpt.com/docs/pricing), including the temporary Business Fast exception. Estimates have no effect on billing.
