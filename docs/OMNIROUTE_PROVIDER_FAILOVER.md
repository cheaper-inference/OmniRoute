# OmniRoute Provider Failover

Failures are classified before retry decisions are made.

Transient failures such as timeouts, network errors, rate limits, and provider 5xx responses may fail over. Exhausted quota or credit (a quota 429, or 402 Payment Required) is never retried on the same provider but does fail over to another one, whose quota is separate. Authentication errors, permission errors, invalid requests, unavailable models, and unknown failures are not retried blindly.

The default cross-provider policy allows up to three provider attempts, retries rate limits and timeouts, fails over on exhausted quota, and keeps administrative disablement separate from temporary circuit state.

## Where it applies

- **Combos** fail over between their targets according to the combo's own strategy and settings.
- **A bare model id** (no `provider/` prefix) that several active providers serve, with no combo of that exact name, is first sent to the provider inference picks. If that attempt fails in a way the policy fails over on, the same request is sent to the next active provider that serves the id. The response carries `x-omniroute-fallback-attempts` with the number of providers tried before the one that answered.
  - Each alternate is authorized exactly as if inference had picked it. A target the API key blocks or does not admit is skipped without an upstream call, and the client gets the real upstream error, not a policy rejection for a target it never named.
  - Only a failed response moves on: nothing fails over after the first streamed byte.
  - The emergency fallback model swap applies only after every provider of the requested model has failed.
  - A request pinned to a connection (`x-omniroute-connection`) stays on it.
  - A prefixed id (`provider/model`) is never rerouted to another provider.

## How a bare model id picks its provider

A model id without a `provider/` prefix goes to the model's own vendor where OmniRoute can tell. The rules live in `resolveModelByProviderInference` (`open-sse/services/model.ts`), and they name only Codex, OpenAI, OpenCode Zen, Claude Code, Anthropic and Gemini. No rule names a sponsor provider; `tests/unit/services/neutrality/bare-claude-maker-preference.test.ts` fails if one does.

- An id in OpenAI's catalog, such as `gpt-5.5`, goes to OpenAI even when you have no OpenAI connection. The exception is Codex. With a Codex connection active, Codex CLI's default models, such as `gpt-5.5`, go to Codex even when OpenAI is also connected, and other ids both catalogs share go to Codex when OpenAI is not connected.
- Claude Code gets bare `claude-*` ids only when you turn on the **Claude Code default** toggle on the Claude Code provider page. It is off by default.
- Claude Code's hyphenated ids, such as `claude-sonnet-4-6`, also match the dotted form other catalogs use (`claude-sonnet-4.6`). If one active provider serves the dotted form, it gets the request. If several do and Anthropic is one of them, Anthropic gets it. Otherwise the provider you connected first gets it, and the others become failover targets. Connections created in the same millisecond keep the catalog order. With none active, the id is ambiguous and needs a prefix.
- When no rule applies, the first active provider in catalog order serves the id: the order of OmniRoute's built-in model catalog, then providers whose synced model list has the id. The other active providers that serve it become failover targets (see above). With several candidates and none active, the request fails as ambiguous.
- Providers that list the id only in their synced or custom model list are ordered by your oldest active connection to each, so the provider you connected first leads.
- A `provider/model` prefix always wins.

Circuit states are `closed`, `open`, and `half_open`. A cooldown schedules a bounded probe; a successful probe closes the circuit and a failed probe reopens it.

Provider failover runs inside the gateway. See [When OmniRoute itself is unreachable](architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable) for client behavior during a gateway outage.
