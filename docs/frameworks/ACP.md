---
title: ACP registry and registered CLI launchers
version: 3.8.56
lastUpdated: 2026-12-06
---

# ACP registry and registered CLI launchers

OmniRoute separates **CLI discovery**, **native Agent Client Protocol**, and
**legacy stdio adapters**. Finding an installed binary does not prove its
authentication, model compatibility, or readiness to handle a prompt.

The dashboard uses `GET /api/acp/agents` and `POST /api/acp/agents` for inventory
and custom-agent registration. These are local-only management routes, not a
public API for spawning processes or submitting prompts. The internal
`AcpManager` does not automatically become an HTTP provider fallback.

## Provider transport: `agy-acp`

Beyond the dashboard inventory, OmniRoute exposes an **Antigravity CLI (ACP)** provider. It is a
sibling of `antigravity`: the same account entitlement, but the turn runs through the official CLI
over ACP instead of a harvested OAuth token. The CLI owns sign-in, quota, and the model catalog; the
connection keeps its own CLI home and never stores a token.

- Binary lookup (`ensureAgyBinary()` in `open-sse/services/agyCliPlatform.ts`) performs host
  discovery only and never triggers remote installer execution on request paths. Explicit host
  installation requires `OMNIROUTE_AGY_ALLOW_INSTALL=true` and loopback `POST /api/providers/agy-auth/install-cli`
  (`installAgyBinaryExplicit()`), which passes only `{ PATH, HOME }` to the installer.

- Client tools are lent to the agent through the internal `ide-tools` MCP bridge; calls return to
  the caller with stable IDs and results.
- Known identity lines that the backend answers with a false 429 are reworded before dispatch.
- The HTTP provider is unchanged, and an ACP connection never falls back to it.
- A request that overlaps an unfinished turn in the same worker returns HTTP 409. If every worker is busy, a new conversation returns retryable HTTP 503.
- Required tool choice advertises only the permitted tools. If the CLI returns no call or calls a tool outside that set, the request fails with HTTP 502 before streaming begins, or one terminal SSE error after it begins. Upstream cancellation without a tool handoff uses the same error path; a client abort is recorded separately as 499.
- Output limits use the CLI's session option when available. The next request without an override restores the option's previous value. When the CLI offers no usable option, the limit is a prompt instruction and is advisory, not a hard cap.
- Only counters the CLI reports are used for cache accounting. Cache reads and writes can be reported independently; required Claude token fields use zero as a wire placeholder when that count is missing. The call log keeps the per-field provenance.

Unmodified harness use through ACP is the path Google's FAQ calls permitted; the direct consumer
endpoints are still the unsupported path used by the HTTP provider.

## Registered contracts

`config/cli-tools-manifest.json` is the source of truth for built-in launch
binaries, arguments, and backend modes. The registry derives its definitions
from that manifest. Detection is cached for 60 seconds.

- `acp`: the Gemini contract launches `gemini --acp`. The separate
  Antigravity CLI entry (`agy`) probes `agy --version` and launches `agy acp`.
  Both use newline-delimited ACP JSON-RPC through the official TypeScript SDK.
- `stdio-adapter`: other registered contracts retain the legacy newline-input,
  stdout-output adapter. A two-second output idle period ends its response.
  This adapter does **not** certify native ACP support for those CLIs.

See the official launch documentation for [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/)
and [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/).
The client uses the [official ACP SDK](https://github.com/agentclientprotocol/typescript-sdk)
for initialization, session creation, prompt requests, notifications, and cancellation.

Custom-agent definitions remain administrator-controlled launch contracts.
Registering a binary and arguments grants that process the server user's local
execution privileges; registration is not a sandbox. Version probes accept
only the registered executable and a recognized version flag.

## Internal launch API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` resolves the executable and arguments from the
registered definition and accepts `cwd` and `env` as its launch options.
Trusted application code can pass a separate third argument with `httpMcpServers`
and a tool update callback for a native session. The default grant is empty. The agent
must advertise HTTP MCP support before it receives any server descriptors in
`session/new`. The manager captures the grant at launch and uses the same values
for session creation. Antigravity's launch uses `--process-per-session` for
such a grant.

The child inherits the same operating-system, terminal, locale, and certificate
allowlist as the CLI launchers. Server/provider secrets are not copied from the
parent environment. Credentials needed by the chosen CLI must be passed
explicitly or supplied through that CLI's own local authentication. The child
still has the local user's filesystem permissions and may read its own config.

## Internal conversation reuse

`AcpManager.sendConversationPrompt(request)` retains a native ACP worker for
compatible turns of one conversation. Independent conversations use independent
workers, even when they use the same provider account. A follow-up uses the
session ID returned by that worker's `session/new`; OmniRoute does not inject a
legacy Cloud Code session hash into ACP.

This is an internal manager API. It does not expose a process-launching HTTP
route or register an ACP model provider on the Claude Code endpoint. Existing
callers of `spawn`, `sendPrompt`, and `sendPromptResult` keep their contracts.

The request contains:

| Field                         | Contract                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `agentId`                     | A registered native ACP launcher. Legacy stdio adapters are rejected before launch.                       |
| `scope.principalId`           | The authenticated application principal, supplied by trusted server code.                                 |
| `scope.connectionId`          | The account or connection selected by that code.                                                          |
| `scope.conversationId`        | A stable identity for this conversation, distinct from parallel conversations.                            |
| `scope.configurationRevision` | An owner-managed revision that changes with effective model, instructions, tool schema, or authorization. |
| `turnId`                      | A unique identifier assigned by the conversation owner to this turn.                                      |
| `previousTurnId`              | `null` for an initial turn; the last completed turn ID for a continuation.                                |
| `prompt`                      | The incremental turn. The retained worker already owns the preceding conversation.                        |
| `spawnOptions`                | The existing `cwd` and explicit `env` launch options.                                                     |
| `nativeOptions`               | The approved HTTP MCP descriptors and optional per-turn observation callbacks.                            |
| `timeoutMs`                   | The existing prompt deadline, including initialization.                                                   |
| `signal`                      | Optional cancellation of this operation, including its initial turn.                                      |

The manager validates these values but does not authenticate a claimed principal
or resolve a client header. The caller must supply trusted identities. The
configuration revision is an isolation boundary, not a command that selects a
CLI model or changes its instructions. Apply those settings through the supported
runtime configuration and advance the revision when they change.

Reuse also checks captured working directory, explicit environment, registered
launch contract, and HTTP MCP descriptors. Changed configuration or an unexpected
parent turn produces `ACP_CONVERSATION_RESET_REQUIRED`. Missing, expired, failed,
or cancelled history also requires an explicit initial turn; the manager never
sends an incremental continuation to a fresh worker silently. The owner must
decide how to reseed context after `resetConversation(identity)`.

One conversation permits one active prompt. Another turn for that conversation
fails with `ACP_CONVERSATION_BUSY`; it cannot interleave with the running prompt.
An identical retry of the latest completed turn returns a cloned result without
executing the worker or observation callbacks again. A changed retry conflicts.
This replay cache covers only the latest completed turn while its worker and
state are retained. Idle expiration, capacity eviction, transport failure,
cancellation, explicit reset, and process restart remove that protection. A
repeated initial turn after state loss can execute the task and its tools again.
The owner must not assume a retry after a lost response is durably deduplicated.
It remains responsible for unique turn IDs and the relationship between its
full transcript and the incremental prompts. Direct `sendPrompt` or
`sendPromptResult` calls to a conversation-owned session are rejected so manual
calls cannot silently alter that retained transcript.

Results include `sessionId`, `turnId`, `reused`, and `replayed`. `reused` describes
worker retention, not a provider cache hit. A `replayed` result must not be booked
as a new upstream request or added to usage totals again.

`new AcpManager({ maxSessions, idleTtlMs })` configures the conversation pool.
Defaults are 16 retained conversation workers and a five-minute idle lifetime.
Capacity eviction selects an idle worker; active workers are never evicted to
make room. An entirely busy pool returns `ACP_CONVERSATION_CAPACITY`. Retiring
processes can briefly overlap with retained workers during signal-based
shutdown. New creation and optional eviction stop when the retirement allowance
is occupied; directly launched CLI processes are bounded to twice `maxSessions`,
including those still exiting. This is not a bound on subprocesses that an
arbitrary registered CLI launches itself. Mandatory cancellation still proceeds
when that allowance is full. Idle
expiration closes the process. Prompt failure, cancellation, process exit,
explicit reset, and `killAll()` remove the associated retained state. These pool
limits apply to conversation-managed sessions; the original manual `spawn` API
keeps its existing caller-owned lifecycle.

Working examples and lifecycle assertions are in
`tests/unit/acp-conversation-pool.test.ts`.

## Optional usage observations

`NativeAcpClient.promptResult()` and the manager's native prompt results retain
the optional ACP `usage` object when it is supplied. The original client
`prompt()` method still returns its stop reason, and the manager's `sendPrompt()`
still returns text.

The observation includes `inputTokens`, `outputTokens`, `totalTokens`,
`thoughtTokens`, `cachedReadTokens`, and `cachedWriteTokens`. Each counter is a
nonnegative safe integer or `null`. An explicit reported zero remains zero;
absent or invalid counters remain unknown. Entirely absent usage is omitted from
the result. Read and write counters remain separate, and arbitrary `_meta`
properties are not interpreted as usage.

The observation records `source: "acp.prompt_response"`, `scope: "unknown"`, and
`inputTokensIncludeCache: null`. The SDK exposes these fields experimentally;
this transport does not establish whether a particular runtime reports a turn
or a cumulative session snapshot, or whether cached input is included in its
input count. Consumers must verify those semantics before summing observations,
subtracting cache tokens, computing prices, or translating them into another
provider's accounting contract. Nothing here invents a cache hit from prompt
equality or from retaining a worker.

The optional `nativeOptions.onUsageUpdate` callback observes separate
`usage_update` notifications during the active prompt. `used` and `size` measure
context occupancy and capacity. Optional `cost` is the reported cumulative
session cost, with its currency; it is not an API price estimate. These updates
do not establish cache-read tokens. Idle context updates are not a complete
session ledger through this per-turn callback.

Fixture tests prove that supplied counters survive the adapter. They do not
prove that a signed-in Antigravity version emits those optional ACP counters.
When it does not, consumers must keep cache read unknown instead of reporting
a measured zero. The headless CLI's separate usage schema is not evidence that
the ACP transport emits the same data.

## Native lifecycle and limits

1. Spawn the registered binary, initialize ACP, and create a session rooted at
   the selected working directory. Initialization has a ten-second limit.
2. Submit a prompt and collect text notifications for that session only.
   `sendPromptResult` returns the captured text and the reason reported in
   the native prompt RPC response. `sendPrompt` returns text for either backend.
3. Use one prompt deadline, including any unfinished initialization; the default
   is 120 seconds. Concurrent prompts in the same process are rejected.
4. On native timeout, attempt `session/cancel` and terminate the process. Allow
   up to 100 ms for the notification to flush; conversation-pool cleanup may
   terminate immediately.
5. Close transport state and remove the session when initialization fails, the
   connection closes, the process exits, or the caller kills it.

Tool permission requests are denied. No filesystem or terminal client
capabilities are advertised. These restrictions do not sandbox the child binary
itself or replace a CLI's own authorization settings.

Both native text and legacy stdout/stderr retain at most 1 MiB of characters,
keeping the newest output with a truncation notice. An individual native wire
frame is limited to 2 MiB of bytes before SDK parsing. Buffers reset per prompt.

`kill(sessionId)` sends SIGTERM, then SIGKILL after five seconds if the process
has not exited. Legacy prompt timeouts release listeners and timers but leave
the session available for another prompt; callers remain responsible for
`kill()` or `killAll()` when finished.

## Events and inspection

The manager emits `stdout`, `stderr`, and `exit`, each with `sessionId`.
`sessionError` reports a sanitized transport error. The compatibility `error`
event is emitted only when it has a subscriber, so a missing binary cannot
cause an unhandled EventEmitter error.

The optional tool update callback observes `tool_call` and `tool_call_update`
notifications for the originating session's current turn. Each update carries
the tool call ID and may include result or error data. The worker performs
the tool call and receives its result directly. Treat all observed payloads as
untrusted data.

- `getSession(sessionId)` returns a managed session or `undefined`.
- `getActiveSessions()` excludes stopped or stopping sessions.
- `sendInput(sessionId, input)` is available only for a live legacy adapter;
  native ACP rejects raw input to protect its JSON-RPC stream.
- `killAll()` terminates every session managed by that instance.

## Validation boundaries

Deterministic fixtures cover the native handshake, text output, denied
permissions, cancellation, concurrent prompts, failed initialization, process
exit, output limits, and secret isolation. Existing legacy buffer/listener
regressions remain covered. A local HTTP MCP fixture verifies that a test worker
gets real tool success and error results and reports both with matching IDs.
Live sign-in and tool round trips through OmniRoute's Claude Code endpoint
require separate validation in the target environment.

## Related documentation

- [Agent protocols](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI launch contracts](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI tools](../reference/CLI-TOOLS.md)
- [A2A server](./A2A-SERVER.md)
- [Cloud agents](./CLOUD_AGENT.md)
