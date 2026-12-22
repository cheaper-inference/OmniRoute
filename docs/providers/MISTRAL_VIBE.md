---
title: "Mistral Vibe Provider"
version: 3.8.56
lastUpdated: 2026-12-17
---

# Mistral Vibe Provider

`mistral-vibe` (alias `mvibe`) connects a Mistral Vibe plan key: the key Mistral issues for
its Vibe CLI, as opposed to a Studio API key. To add a connection, sign in with Mistral, import
the key the local CLI wrote to `~/.vibe/.env`, or paste a key.

Each connection runs one of two transports. The transport decides what a request can carry and
which of the plan's budgets it spends.

## Transports

The connection card has a **Transport Mode** selector. The choice is stored per connection as
`providerSpecificData.transportMode`; a connection that names none runs ACP.

|                                 | ACP harness (default)                       | Direct HTTP                                     |
| ------------------------------- | ------------------------------------------- | ----------------------------------------------- |
| How the request travels         | `vibe-acp`, Mistral's own agent, over stdio | `https://api.mistral.ai/v1/chat/completions`    |
| Text, system prompt, history    | yes, as one text prompt                     | yes                                             |
| Image input                     | **no**                                      | yes                                             |
| Tool calling                    | **no**                                      | yes                                             |
| Budget spent on a Vibe plan key | `vibe_budget`                               | `api_budget`, or `vibe_budget` with attribution |
| Needs on the server             | the `vibe-acp` binary                       | nothing                                         |

**Image input and tool calling work only over Direct HTTP.**

## What ACP leaves out

ACP takes a single text prompt per turn. OmniRoute writes the conversation into that prompt, with
`[System]`, `[User]` and `[Assistant]` markers. Whatever is not text has no place in it:

- image parts, and any other non-text part such as audio;
- the `tools` list and `tool_choice`;
- tool calls the assistant made earlier in the conversation.

The request still answers. The model replies to the text it received, and the response never
carries `tool_calls`. Three things make the limit visible instead of silent:

- `/v1/models` lists the provider's models with `vision: false`, `tool_calling: false` and
  `input_modalities: ["text"]` while any active connection of the provider runs ACP. A request
  can land on any active connection, so one ACP connection is enough. When every active
  connection uses Direct HTTP, the rows advertise what the models accept. A combo row keeps what
  its targets declare.
- A request that loses something writes one warning under the `MISTRAL_VIBE` log tag with the
  counts, for example `images=2 tools=3 tool_choice=1`. The line holds counts only: no URL, no
  tool name, no prompt text, no header.
- The connection card shows a notice while ACP is selected.

A request with `tools` is not rejected on an ACP connection. If a client depends on images or
tools, switch the connection to Direct HTTP.

During an ACP turn the agent may ask for permission to run one of its own tools. OmniRoute
answers every such request with `cancelled`, so the turn continues without it.

## Budgets and the quota card

A Vibe plan has two monthly budgets: `vibe_budget`, spent by Mistral's own harness, and
`api_budget`, a pay-as-you-go allowance spent by plain API calls. The quota card, and the
routing that parks an exhausted connection, read the budget the connection really spends:

| Connection                                       | Budget read                                                                  |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| ACP                                              | the plan's own: Vibe Budget for a Vibe plan key, API Budget for a Studio key |
| Direct HTTP                                      | API Budget                                                                   |
| Direct HTTP with attribution, on a Vibe plan key | Vibe Budget                                                                  |

With attribution on, the budget depends on the plan. If Mistral does not answer the plan lookup,
the card shows no budget for that connection until the next refresh.

Attribution stamps `metadata.call_source = "vibe_code"` on the request, the field Mistral's own
CLI sends. It needs both the feature flag `MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED` and the
connection's own switch (`providerSpecificData.httpCallSourceAttribution`), and it applies only
to a key whose plan type is `chat`. See [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md).

When the API budget runs out, Mistral answers `402` with code `2303`. OmniRoute returns it as
`billing_api_budget_exhausted`, with a hint to switch the transport.

A Vibe plan key is accepted by the ordinary Mistral (Studio) provider as well: it validates, and
every call from that connection then spends `api_budget`. In the Add and Edit connection dialogs,
a key check that recognizes a `chat` plan says so and points to this provider, so the small
budget does not run out unnoticed. A connection whose endpoint is not Mistral's own is left
alone: its credential is never sent to Mistral's console to ask about a plan.

## The ACP binary

ACP needs `vibe-acp` on the machine that runs OmniRoute. It is installed with the
`mistral-vibe` package. OmniRoute looks for it on `PATH` and in the usual install locations;
`VIBE_ACP_BIN` names another location, and a connection can pick one of the fixed locations in
**ACP Binary Override**. Each turn runs in a session directory of its own, removed when the turn
ends, so routing a request never edits your `~/.vibe/config.toml`. See
[ENVIRONMENT.md](../reference/ENVIRONMENT.md) for `VIBE_ACP_BIN` and `VIBE_HOME`.

## Pointing the Vibe CLI at OmniRoute

The opposite direction is the **Mistral Vibe CLI** card on the CLI Code page. It writes an
`omniroute` provider and model into `config.toml` of the Vibe home, and `OMNIROUTE_API_KEY`
into its `.env`.

- The card opens on the endpoint the config already uses. Changing only the model and applying
  keeps that address.
- **Apply** and **Reset** replace both files or neither. If the second write fails, the first is
  put back. Putting it back is best effort: if that fails as well, the request answers with an
  error and the server log records it. After a failed Apply or Reset, check the endpoint and the
  key together.
- A backup is taken of `config.toml` before each change. It never holds the key. After a
  restore, the card says so when `.env` has no `OMNIROUTE_API_KEY`: click **Apply** to write
  the key again.
