---
title: "Bounded tool-call policy guardrail"
---

# Bounded tool-call policy guardrail

This design integrates the five protection groups as an opt-in bounded Tool-Call Policy Guardrail.
It checks before OmniRoute executes a tool and before a model response reaches the client, after any
existing reversible personal-data restoration. Its path and command rules are lexical heuristics.
They do not provide a complete sandbox, capability isolation or proof that a command is safe.

Status: proposed contract, design revision 5; implementation and product acceptance are not
complete. The source baseline is `ea47f46ad0e10c293c9591e38a2f614bfff81af2`, on `release/v3.8.56`.

## Implementation status in this change

This change ships the policy core and the request scope, not the whole contract:

- Implemented: the request-scoped snapshot and mode capture (G1 context), the lexical path policy
  (G2), the command policy (G3), the patch policy (G4) and the `inbound-tool-guard` registry entry
  with its `tool` stage hook.
- Not implemented here: the transport layer (JSON neutralisation, the ordered SSE queue, the
  Responses WebSocket bridge, the shared allocation ledger and released-call receipts) and the
  server-owned execution wiring (`handleToolCallExecution`, `runServerOwnedToolLoop`,
  `executeServerOwned`). Until those land, a `block` or `neutralize` verdict does not change what a
  client receives, and `runToolCallHooks` has no production caller.
- Rule identifiers that only the unimplemented stages can produce are therefore not emitted yet:
  **UNRESOLVED_TOOL_TOKEN**, **INSPECTION_DEADLINE**, **INSPECTION_BUDGET**, **STREAM_TRUNCATED** and
  **SNAPSHOT_CONFLICT**.

## Scope and default

The guard covers Chat Completions, OpenAI Responses and Anthropic Messages in JSON and server-sent
event (SSE) responses, plus Responses over WebSocket. The complete integration retains all five
groups: lifecycle/context, file policy, command policy, patch policy and transport handling (G1-G5).
It includes request scoping, malformed-call handling and protocol-closure-based ordered release. It
does not change existing personal-data masking exemptions, API-key authorization, tool ownership,
execution fencing or billing.

`INBOUND_TOOL_GUARD_MODE` is a new security feature flag, read through the existing feature-flag
resolver once per request. Its values are `off`, `monitor`, `block` and `neutralize`; its default is
`off`. Database override, environment and default precedence follow the existing resolver. An
invalid configured value resolves to `off`, with a count-only configuration warning; it never
silently enables blocking. In this document, enforcing mode means `block` or `neutralize`. The term
`enforce` is descriptive, not another flag value. `AGENT_GUARD_MODE` remains a separate existing
feature with unchanged values and defaults.

When off, the guard returns the same payload and Response objects without guard-owned parsing,
cloning, buffering, timers or header changes. Existing authorization, vault and transport
transformations still run as before. No production setting is enabled by this change. An enabled
request keeps its initial mode until completion even if an administrator changes the flag meanwhile.

The existing explicit `disabledGuardrails` rules remain applicable, including API-key settings and
caller-supplied disable headers. This is an operator/caller cooperation feature, not authorization
against a malicious API client. Ordinary request fields and model output cannot otherwise change the
mode or manufacture trusted provider status.

Constructor compatibility retains `InboundToolGuardrail`, `InboundToolGuardOptions`,
`InboundGuardPolicy`, `extractWorkspaceRootFromPayload` and `createInboundToolGuardSseTransform`.
Explicit constructor overrides are for programmatic users and tests: `enabled: false` wins;
`enabled: true` maps `policy: warn` to monitor, `block` to block and `neutralize` to neutralize; an
omitted policy means block for this explicit programmatic opt-in. With no override, the request flag
controls activation. No second environment-variable policy is introduced.

## Public compatibility

The five public symbols above retain the following callable shapes. Types shown as proposed are
additions, not claims about the baseline.

- `new InboundToolGuardrail(options?: InboundToolGuardOptions)` extends `BaseGuardrail` and uses the
  registry name `inbound-tool-guard`.
- `InboundGuardPolicy = "block" | "neutralize" | "warn"` remains the constructor policy type; the
  flag's separate mode vocabulary includes `off` and `monitor`.
- `InboundToolGuardOptions` retains optional `enabled`, `priority`, `policy`,
  `onlyUntrustedProviders`, `allowedEnvTemplates` and `deps`. Add optional server-owned
  `isTrustedProvider: (provider: string | null) => boolean` and an audit sink using the exact record
  below. The deprecated `deps.getHomeDir?: () => string` remains accepted but is never called or
  used as authority. `deps.logger.warn(message: string, meta?: Record<string, unknown>): void`
  remains callable with fixed messages and sanitized audit metadata only.
- `extractWorkspaceRootFromPayload(payload: Record<string, unknown>, headers?: Headers | Record<string, string | undefined>): string | null`
  is a pure bounded lexical extractor; no shared state or filesystem lookup.
- `createInboundToolGuardSseTransform(context: GuardrailContext, options?: InboundToolGuardOptions): TransformStream<Uint8Array, Uint8Array>`
  supplies the parser and policy. A standalone transform has no source-reader ownership and
  therefore no autonomous read-cancellation deadline; its caller owns timeout/cancel. It still uses
  the shared allocation ledger and parser limits. Only the production response wrapper promises the
  active deadline below. Explicit constructor options apply to this factory by the same precedence
  table.

An allow verdict preserves original objects/bytes relative to that boundary. Direct `postCall`
returns the existing `GuardrailResult<unknown>` shape (`block`, `message`, `meta`,
`modifiedResponse`); it does not invent `reason`, HTTP status or a separate response type. For
neutralize it sets only the sanitized tool-free `modifiedResponse`; the native final helper owns
HTTP status, headers and transport encoding. Scope capture, the evaluator and transport adapters are
new internal modules, not additional supported public APIs.

## Two boundaries

### Before local execution

`interceptToolCalls` and `executeServerOwned` in `src/lib/skills/interception.ts` must check the
whole pending batch before starting any handler, custom skill or execution-fence transaction. A
denied batch executes no calls, including otherwise permitted siblings. Every follow-up iteration is
checked too. Existing authorization and execution fencing still run for allowed batches.

Raw response validation must also run before `extractToolCalls` in `handleToolCallExecution` and
`runServerOwnedToolLoop`. The current extractor can convert invalid JSON arguments into an empty
object, losing the input needed to reject malformed calls. Checking only its decoded output is
insufficient.

Pre-execution first validates the actual carrier and argument encoding. When a request vault exists,
it substitutes only tokens minted by that vault into a bounded inspection copy, then evaluates the
resulting semantic argument values. A known surrogate is not independently refused as an
outside-workspace path before restoration; that would reject a benign restored path. A surviving
token in a recognized path/command/patch value is uninspectable in an enforcing mode. Do not change
the arguments passed to a handler or forward restored values upstream. Use the actual read-only
`RequestTokenVault.resolve(token: string): string | undefined` for this inspection, never
`replaceTokens`, which increments response restoration counters. Parse JSON argument strings first,
then resolve tokens inside string values; free-form text is scanned without interpreting restored
text as JSON syntax. Reapply the inspection bounds after substitution. Native callers pass the
active vault explicitly while its scope is live, via a proposed optional
`ExecutionContext.inboundGuardContext?: GuardrailContext` in `toolLoopTypes.ts`; the native
`nonStreamingResponse.ts` call sites build it from the sealed snapshot and actual request vault.
This is server-owned context, never copied from a request body. Direct decoded executors can supply
that field too. Extend the existing tokenize-capable `GuardrailContext.tokenVault` structurally with
optional `resolve?: (token: string) => string | undefined`, so tokenize-only callers stay
assignable. A direct caller supplies its own request-local resolver through that field; neither an
ambient vault from another request nor a global singleton is a fallback. Missing resolution for a
surviving surrogate in a recognized field is **UNRESOLVED_TOOL_TOKEN**. The submitted drafts'
`restoreObject`, `mint` and `DeterministicTokenVault` APIs are not current interfaces. The
inspection copy is not added to chat history, logs, errors or tool results. This guard does not
introduce execution-side restoration.

A denied batch raises a typed `InboundToolGuardError` outside the per-tool catch that converts
execution failures to model-visible tool results. It latches the request's
`LocalToolRefusalState.reason` without storing arguments. Catch it explicitly in both mixed and
all-server tool-loop branches and before the generic catch in `nonStreamingResponse.ts`. The loop
returns its existing error carrier with a new `guardrail_blocked` termination; the legacy path
returns the sanitized policy result rather than a generic provider error. Every later execution gate
and the outer response wrapper observe the latched refusal; the dispatch and health joins below make
it terminal rather than merely remembering a code. The loop also checks the batch before invoking
its injected executor callback. Tests distinguish a first-iteration denial (no handlers, fence
transactions or follow-ups) from a second-iteration denial (only the already-completed allowed
iteration remains; no denied or later work starts).

### Before client output

Each HTTP route enters the request guard scope after parsing its original body and before invoking
its handler or keepalive wrapper. The route and handler reuse that scope's mode and reason-only
state; they do not allocate separate refusal states. The same scope surrounds dispatch and
keepalive construction. Pass its state explicitly to both Chat/Responses
`withRequiredApiKeyKeepalive` and Messages' direct `withEarlyStreamKeepalive` call. API-key
metadata seals policy later at the existing authorization boundary, without another authorization
call. A direct native `handleChat` invocation creates the scope only when none exists.

The native `handleChat` wrapper runs the final response check outside `runWithRequestTokenVault`.
The order is request-policy capture, existing request/vault/turn handling, protocol conversion,
existing personal-data restoration, then final guard. Before returning an enabled, non-exempt
response, the final helper binds it to the request's reason-only state even when no refusal exists
yet. Later body inspection updates that same state. JSON ownership and resource handling differ by
mode as specified below.

In enforcing modes, a shared bounded reader starts before personal-data restoration at
`detokenizeJson` and also serves the no-vault/early-route final check. It admits at most 8 MiB of
raw JSON and 8 MiB of restored JSON, with a 120-second active deadline from its first source-read
attempt. It checks before retaining chunks and never calls unbounded `text()` then slices. JSON
raw/restored byte, structural depth/node, deadline or process-budget exhaustion cancels the
enforcing reader and returns the sanitized `inbound_tool_guard_error`. These failures do not permit
a partial tool-bearing JSON response. They do not apply to monitor as blocking rules. Under the
ceilings, preserve the existing per-field restoration, opaque-key treatment, escaping and
malformed-JSON fallback. Preflight the bounded parsed tree and the serialized expansion length using
read-only token resolution before constructing the restored copy; reserve the restored tree and
serialized output before calling the existing replacement logic. After parsing, discard raw/decoded
intermediates as soon as no longer needed; after restoration, discard the parsed tokenized tree
before serialization, and after serialization discard the restored tree before encoding. A content
reservation cannot be released while any layer still retains its charged representation. If
malformed JSON prevents preflight, the baseline restorer preserves its original text rather than
replacing literal tokens in invalid JSON. Keep that unchanged fallback in off/monitor, without
recursively restoring an unvalidated tree. The enforcing final check rejects syntactically invalid
JSON as **INSPECTION_FAILURE**; monitor preserves the fallback bytes and records `inspection_error`.
The final check still runs after restoration. A trusted request-local inspection object can carry
the already-read/restored JSON to that final check without a second complete read; it is not
attached to public response metadata. The SSE check consumes the real detokenizer's output. The
guard does not detokenize a second time at this boundary.

Monitor leaves the existing PII restoration path unchanged and installs its bounded audit reader
only after that path. Without an active vault it reads the original response directly. It keeps one
reader, retaining at most the admitted raw prefix while attempting a bounded JSON inspection. A
byte, depth/node, deadline or aggregate-budget limit emits a `resource_limit` monitoring audit and
permanently disables guard parsing for that response. Transfer the retained raw prefix to downstream
replay in order, then forward the current unretained chunk and subsequent source bytes with
backpressure. Never cancel the source, start a second read, clone/tee the body, return an error
response, or allocate a full remainder to complete the audit. A deadline while a read is pending
transfers that same pending read to passthrough. A parse/evaluator failure follows the same lossless
fallback with `inspection_error`. Status, headers, malformed JSON and tokens are unchanged relative
to this boundary's input. Guard-owned buffers are released as replay consumes or transfers them; a
pending prefix remains accounted until then.

The pinned PII JSON restorer uses a full `response.text()` read. Keeping it unchanged in monitor
means its pre-guard allocation is outside this new audit bound, just as pre-existing transport
buffers are. The 64 MiB ledger is an engineering resource budget for newly retained
guard/enforcing-restoration content, not a total response-path or process-memory guarantee. Do not
route monitor fallback around PII restoration to manufacture such a guarantee; do not introduce a
streaming JSON restorer in this change.

The final check covers client-native tools that OmniRoute does not execute. It also checks native
Responses `custom_tool_call`, `local_shell_call`, `shell_call` and `apply_patch_call` forms,
including `action.command` argv, `action.commands` command strings and `operation` file targets/diff
text. Provider-hosted tool operations are distinguished from these client-executable carriers below.
It cannot undo a tool already executed by the upstream provider; provider-hosted search and
server-tool result items are not claimed as locally prevented side effects.

The self-hosted early return and Bifrost early returns in the Chat and Messages route handlers
bypass `handleChat`. They must invoke the same final-response helper after selecting their response,
using the original parsed request. The self-hosted branch already has `keyPolicy.apiKeyInfo`. Add
`apiKeyInfo?: GuardrailContext["apiKeyInfo"]` to `BifrostFastPathGate`, assigned from the existing
`keyPolicy.apiKeyInfo` only on the allowed path. Preserve every existing `allow` and `rejection`
result. Both `src/app/api/v1/chat/completions/route.ts` and `src/app/api/v1/messages/route.ts` pass
that metadata with an admitted sidecar response. In the Messages route, extend
`tryBifrostFastPath` to return
`Promise<{ response?: Response; fallbackHeader?: string; apiKeyInfo?: GuardrailContext["apiKeyInfo"]; sidecarAdmitted?: true }>`.
After `gate.allow`, await the existing `executeBifrostAttempt`; only an actual sidecar Response
gets `sidecarAdmitted: true` and the gate's `apiKeyInfo`. A gate rejection returns its existing
Response without either added field. A cooldown, ineligible route or failed sidecar attempt keeps
its existing fallback result without an admitted marker. `postHandler` invokes the final helper
only for an admitted sidecar Response, passing that metadata and the original parsed body; a gate
rejection returns unchanged. Do not infer admission from the presence of a Response, its status,
API-key metadata presence or a wire field. The Chat route applies the same distinction at its
existing gate/attempt branch. Do not run authorization or its rate-limit counters again. The
native branch must not be wrapped twice. Handle local policy refusal outside the sidecar catch
that records transport failure, or that catch would retry through the native path. Existing
Bifrost 5xx-to-native fallback keeps its existing authorization count; the new guard adds none.

The actual route output is the final acceptance result. `maybeQueueQuotaSessionRecovery` returns a trusted
local refusal unchanged; its normal quota-recovery 202 is a tool-free ticket. A clean guard error
frame followed by EOF is not an exception requiring a second route error. The following response
rebuilds must preserve trusted identity through the internal helpers defined under Terminal dispatch
and health joins:

| Wrapper owner                                                                                                      | Required identity and lifecycle behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/pii/requestTokenVaultScope.ts`, `rebuild`                                                                 | Inherit both existing provider no-replay identity and local-refusal state while keeping the existing empty-turn policy. Do not change restoration eligibility.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `src/sse/handlers/chat/selectedConnectionHeader.ts`, `withSelectedConnectionHeader` used by `withRoutingTelemetry` | Keep the in-place header path unchanged. The immutable-header fallback already calls `inheritResponsePolicies`; that helper must carry the local state through the extended `inheritNoReplayResponse`.                                                                                                                                                                                                                                                                                                                                                                                          |
| `src/shared/middleware/chatAdmissionRelease.ts`, `releaseChatAdmissionWhenDone`                                    | Inherit state when constructing the SSE Response. Keep the lease's existing exactly-once close/error/cancel and request-abort owners. `releaseChatAdmissionAfterHandler` must preserve the same identity on its early-return path too.                                                                                                                                                                                                                                                                                                                                                          |
| `open-sse/utils/earlyStreamKeepalive.ts`, `withEarlyStreamKeepalive`, through `withRequiredApiKeyKeepalive`        | The fast path returns the handler Response. The slow path creates its Response before the handler settles: bind the active reason-only state before publishing that wrapper, via the proposed `EarlyStreamKeepaliveOptions.localToolRefusalState?: LocalToolRefusalState` option passed through the required-key wrapper. When the handler settles, inherit its provider/local identity into the already-published wrapper. Later refusals update that same state. Existing tool-free keepalives remain permitted; no rejected tool bytes, reordered tool events or duplicate policy terminals. |

For an early-committed stream, preserve the wrapper's existing sanitized JSON-to-in-band-error
conversion rather than promise a post-header HTTP 403. Policy cancellation is separate from the
client/deadline signal watched by keepalive and admission: it must not close the route before the
outer guard can emit its sole error terminal. Response inheritance must work outside async-local
scope and for a refusal latched after a wrapper was created.

Existing calls to `handleChat`, including its native Responses path, receive the same native
wrapper. The Responses WebSocket bridge does not call this HTTP handler, so it needs the separate
integration below. Error responses remain untouched unless they contain an executable tool carrier,
which is malformed output in an enforcing mode. The same mode-specific resource rules apply when
inspecting an error response. Monitor never turns an upstream error into a guard denial.

### Terminal dispatch and health joins

A locally created refusal is identified by request state and trusted Response identity, never by
status, a response header, an upstream error string or JSON `code`. The creator latches the first
reason before fallible cleanup. Preserve `ChatCoreErrorResult.success: false`, HTTP 403 and the
sanitized code for execution refusal; output neutralization retains its separately specified HTTP
200 outcome. Neither is provider success.

Extend `open-sse/utils/noReplayResponse.ts` with the following proposed internal interfaces.
`LocalToolRefusalReason` is a readonly pair of
`code: "inbound_tool_call_blocked" | "inbound_tool_guard_error"` and `rule: RuleId`.
`LocalToolRefusalState` contains only `reason: LocalToolRefusalReason | null`; it retains no
snapshot, callback, vault, request body or arguments. The request owner creates this small state for
enabled requests. A creator without a Response latches its first reason directly in that state, then
binds the later sanitized Response. For an already-bound Response,
`markLocalToolRefusal<T extends Response | null | undefined>(response: T, reason: LocalToolRefusalReason): T`
latches the same state. No response-bound helper silently looks up an ambient request to guess
ownership.

`bindLocalToolRefusal<T extends Response | null | undefined>(response: T, state: LocalToolRefusalState): T`
binds a response to that trusted state before publication.
`getLocalToolRefusalReason(response: unknown): LocalToolRefusalReason | undefined` reads only the
identity-bound state. The existing
`inheritNoReplayResponse(source: Response, destination: Response): Response` must copy the provider
no-replay marker and bind the destination to the same local state, even when its reason is not yet
latched. Thus a wrapper made before a streaming refusal observes the later reason without
async-local scope. An unrelated destination is never given another request's state.

Use `getProcessStore` from `src/shared/utils/processSingleton.ts` for the provider-marker WeakSet
and the local-state WeakMap, with the distinct keys `noReplayResponses` and
`localToolRefusalStates`. `isNoReplayResponse` recognizes either an existing provider marker or a
bound state with a non-null local reason. `markNoReplayResponse` keeps its signature and
provider-only meaning; it must not invent a local reason. Calling `markLocalToolRefusal` on an
already-bound Response latches that state's first reason; otherwise it creates a reason-only state
and marks the Response. All these helpers return their input/destination object and do not read or
clone its body. The state is internal server context, never reconstructed from client or upstream
fields.

At the `chat.ts` execution-result join, handle this local outcome before stale-result reselection,
success/health accounting or account-failure classification. Release acquired
request/attempt/credential leases through their existing owners, return the marked refusal and leave
bans, cooldowns, quota-health writes, model locks and breaker success/failure counters unchanged.
Keep actual upstream usage and already-executed loop receipts; do not erase billing history. Apply
the same local-state check to deferred stream-failure callbacks before they blame a provider.

Reuse `runComboWithNoReplayLatch` around strategies instead of adding policy evaluation to every
loop. Its trusted marker stops later dispatch, aborts cancellable in-flight siblings and returns the
original marked refusal; nested dispatch retains the same request state. A future provider, tool
follow-up or fusion judge must not start after the latch. Already-started parallel calls cannot be
recalled and their actual usage remains accounted. The shared dispatch check precedes credential
acquisition or a new upstream send, not only tool execution.

In `runComboWithNoReplayLatch`, handle a trusted local reason before the existing provider-only
branch. Retain the first original local Response by reference for both HTTP 403 and neutralized
HTTP 200; never call `clone()` for that local branch. Publish the local latch before aborting
siblings. Return the internal stop Response to the strategy for either local status, with the
same local state inherited into that stop. This prevents a neutralized response from entering a
strategy as an ordinary successful answer. The normal-return and catch epilogues first return
the original latched local Response, before testing `isNoReplayResponse` on the strategy's result;
a marked synthetic 499 can never replace it. Nested latches obtain the original through the
accessor below rather than retaining another latch's stop as their final answer. Provider-only
no-replay responses keep their existing clone, stop and return behavior.

In `combo/roundRobinCombo.ts`, check the trusted local reason before `result.ok` quality
validation, body cloning, success accounting, the generic 499 client-disconnect branch or
provider-failure handling. The check applies regardless of status, including a marked neutralized
200 and the latch's marked stop. Recheck after awaited quality/body inspection before using its
result: inspection can latch a refusal after the first check. Return the local outcome without
quality-success events, failure-count decay, sticky-success or provider-health updates. Record
only a fixed local-policy outcome, not "Client disconnected", provider failure or successful
execution. Keep actual incurred usage and existing lease release. Unrelated 499, unmarked 200,
monitor observations and provider-only no-replay responses retain their existing behavior.

Add the internal optional
`getLocalRefusalResponse?: () => Response | null` to `HandleComboChatOptions` in
`combo/types.ts` and `HandleFusionChatOptions` in `fusion.ts`. The no-replay latch supplies a
side-effect-free accessor over its invocation-local original-response reference, composed with
an inherited accessor for the same request. A parent's original local outcome takes precedence
over an inner synthetic stop. Null means no original local Response is available yet, not
permission to dispatch after the reason state has latched. The shared dispatch check still reads
that reason state and prevents new sends during terminal-response construction. The accessor
returns neither provider-only outcomes nor another request's response, and performs no body
read, clone, serialization or policy evaluation. Do not store it or a Response inside the
reason-only state bound to downstream wrappers.

Thread that accessor explicitly through `handleComboChatInner`, its `tryFusionDispatch` argument
object/type, `PreludeBaseOptionArgs` and `buildBaseOptions` for nested dispatch, and the rebuilt
`handleFusionChat` options in `combo/dispatchPrelude.ts`. A native combo receives the latch-owned
accessor; a direct legacy fusion caller may omit it and keeps existing behavior.

At the fusion result join, use the accessor before collecting panel answers/failures, on each
iteration and again after an awaited panel body read, before the zero-answer fallback and before
any single-model, tool-bearing, single-survivor or judge dispatch. An available local outcome
returns immediately by original Response identity, including neutralized HTTP 200; it is not
panel prose or a provider failure. Do not clone/read that original to build a judge prompt.
Recheck at the shared dispatch boundary immediately before any send; a refusal arriving while
already-started panel promises settle cannot start a judge. These checks use existing terminal
state, not a new fusion strategy or a redesign of accounting.

The HALF_OPEN breaker probe is acquired inside `CircuitBreaker.execute`, before `chat.ts` sees the
result. `classifyProviderProbeResult` and `classifyProviderBreakerResult` must classify a trusted
local refusal as `ignore`, not success/failure. Add an opt-in
`CircuitBreakerExecuteOptions<T>.releaseIgnoredProbe?: (result: T) => boolean`, supplied only by
`executeChatWithBreaker` for trusted local refusals. When the selected result classifier returns
`ignore`, this callback returns true, and the captured probe generation is still current and
HALF_OPEN, return exactly the slot acquired by this invocation without changing success/failure
counts, backoff or persisted provider health. Never release a stale generation's slot or more than
one slot; a throwing callback releases none and cannot record a success. Other callers keep their
current ignore behavior. Exercise a subsequent legitimate probe immediately, not merely a counter
snapshot.

## Request context and registry contract

Add a request-scoped store using `AsyncLocalStorage` held by `getProcessStore` from
`src/shared/utils/processSingleton.ts`, so independently bundled module copies in the supported Node
runtime share one scope. Capture the original request's workspace hints before masking. A nested
dispatch reuses the outer snapshot; it must not replace it with a retry's translated body. Returned
stream callbacks receive the snapshot and reason-only refusal state explicitly rather than assuming
async-local state survives every downstream read.

The outer wrapper allocates request state only for enabled modes. It fixes the mode immediately, but
seals the immutable policy snapshot only after the original body is parsed and API-key metadata is
available, before masking or dispatch. The state holds that snapshot, the reason-only
`LocalToolRefusalState`, bounded audit accumulators and, only in enforcing modes, the policy
cancellation channel specified under Reader ownership and cleanup. It does not retain the whole
request body or a vault beyond its existing lifetime. There is one terminal reason in
`LocalToolRefusalState`, not a second independently mutable refusal code. The snapshot contains
mode, endpoint format, lexical workspace root or null, root source, disabled status and a bounded
audit sink. Nested calls reuse the sealed snapshot. An API-key exemption is attached from existing
authorization output, without calling the rate-limit policy twice. A disabled/exempt request follows
the off path, including no new JSON limits; the mode snapshot records that effective decision. Tool
argument `cwd` fields are targets to inspect, never a new workspace authority. No gateway
`os.homedir()` or filesystem probe establishes a client's home or workspace.

Introduce a typed `GuardrailToolCall` carrier in `base.ts`: protocol (`chat`, `responses`,
`anthropic` or `internal`), name, optional call ID, argument encoding (`json` or `text`) and input
(`unknown`). `internal` represents already-decoded execution inputs, including the existing Google
`functionCalls` extraction; it is not a fourth public wire protocol. Extend
`GuardrailExecutionResult.stage` with `tool`.
`BaseGuardrail.onToolCall(calls: readonly GuardrailToolCall[], context: GuardrailContext)` returns
the existing `Promise<GuardrailResult<unknown> | void>`.
`GuardrailRegistry.runToolCallHooks(calls: readonly GuardrailToolCall[], context?: GuardrailContext)`
returns
`Promise<{ blocked: boolean; guardrail?: string; message?: string; results: GuardrailExecutionResult[] }>`.
It never rewrites execution inputs implicitly.

Add the optional server-owned data field
`GuardrailContext.inboundGuardMode?: "off" | "monitor" | "block" | "neutralize"` for rebuilt
contexts. Native builders copy the captured mode into it; they do not copy a body/header field.
Resolve the effective scalar with the activation precedence already specified: use an explicit
immutable constructor override when present; otherwise use the sealed scope's captured mode,
then this internal data field when no scope exists, then one flag-resolver read. Apply the existing
disabled/exemption rules without changing their authority. Capture the result once for this
inbound registry invocation before calling its hook. An off/exempt invocation
skips this guard rather than invoking its failure-mode hook.

The proposed internal non-virtual helper
`captureInboundGuardMode(guardrail: BaseGuardrail, context: GuardrailContext): "off" | "monitor" | "block" | "neutralize" | undefined`
is called by each registry stage before entering the inbound hook's try/catch. It recognizes the
registered inbound instance from server-owned constructor data, not its editable name or
`getFailureMode`. That constructor data records the normalized override as a readonly scalar in
an internal WeakMap keyed by the instance; the map is shared across bundled copies through
`getProcessStore`. The helper reads the sealed scope or a plain own data-property descriptor for
the mode field, never a user-defined getter. It returns undefined for an unrelated guard. The
resolved effective scalar is retained in a registry local for the whole invocation and supplied
to the hook through its prepared context; failure handling does not call the flag resolver,
constructor, scope provider, context getter or this capture helper a second time. Rebuilt native
pre/tool/post contexts, including `buildPostCallGuardrailContext`, receive that scalar explicitly
when no async-local scope is active. Direct constructor `warn` therefore stays monitor even when
its overridden failure hook throws. Mode capture is control setup, not an evaluator operation;
no hook is invoked without a resolved effective mode.

`BaseGuardrail.getFailureMode(context: GuardrailContext)` returns `open` by default. The inbound
guard overrides it from that captured mode: off/monitor are open; block/neutralize are closed.
Registry catch paths use this hook for pre, post and tool stages; existing guardrails retain their
current fail-open behavior. If the inbound failure-mode hook itself fails, the registry uses its
retained scalar directly: monitor remains open and records **INSPECTION_FAILURE**; block/neutralize
remains closed. An unrelated guard whose failure-mode hook throws is closed by default. The
inbound monitor branch must not call that hook again or change forwarding because error handling
failed. For this guard in every enabled mode, and for any closed-mode exception, the
registry catch replaces raw exception text with **INSPECTION_FAILURE** before building result records
or calling the logger. This applies at each pre, post and tool catch in `registry.ts`, including a
throwing failure-mode hook. Unrelated fail-open guards keep their current behavior. Logger/audit
failure is caught separately, is attempted only once per record, and cannot change a verdict or
expose the original exception.

The inbound guard's `preCall` uses the sealed request snapshot, not a mutable symbol on a disposable
context object. A direct programmatic caller supplies the same scope around pre/tool/post hooks;
without a scope, explicit constructor options and that invocation's context determine policy, with
no cross-invocation workspace guarantee. All stages share one pure evaluator. No verdict is cached
solely by call ID. Supplying the same context object to a later direct hook does not implicitly
establish a cross-call store.

Add the optional server-owned `GuardrailContext.inboundGuardPipeline?: "native" | "direct"`. A
native request scope fixes `pipeline: "native"` at its outer entry before dispatch; a programmatic
scoped entry fixes `"direct"`. The sealed scope takes precedence over a context field, and absent
scope/field means direct. Constructor options determine activation, not pipeline identity. Request
JSON, headers, provider payload and model aliases are never copied into this field. The native
pre/execution builders and `buildPostCallGuardrailContext` in
`open-sse/handlers/chatCore/postCallGuardrailContext.ts` explicitly set native while carrying the
existing snapshot/resolver. The latter must set it even for a native caller without an active
async-local scope.

For this guard alone, `postCall` with native identity returns `{ block: false }` before parsing,
evaluation or mutation; other registered post hooks continue unchanged. This prevents
pre-restoration replacement and the registry's existing HTTP 400 block path. Execution and
final-output helpers still enforce the native request. Direct `postCall` evaluates and returns the
existing result contract. The native integration seals the original request once, before
continuation history reconstruction or masking, and explicitly threads the snapshot/resolver into
rebuilt execution and output contexts.

`onlyUntrustedProviders` remains an optional programmatic restriction. Only an explicitly supplied
server-owned `isTrustedProvider(provider: string | null): boolean` option can establish an
exemption; its input must be a server-resolved provider identity. No predicate is supplied by the
built-in integration. Without that predicate, missing/unknown identity is untrusted. Request
headers, model aliases, upstream response headers and arbitrary `providerTrustTier` strings cannot
establish trust. The normal default evaluates all providers.

## Policy outcomes

| Mode       | Violation or malformed tool input                                   | Evaluator/inspection error                                                                                                      | Allowed input              |
| ---------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| off        | No inspection                                                       | No inspection                                                                                                                   | Original objects and bytes |
| monitor    | Record bounded audit categories; forward unchanged                  | Record a fixed inspection/limit category; forward unchanged; resource exhaustion disables further guard parsing for this stream | Forward unchanged          |
| block      | Deny the batch or response                                          | Deny with a generic policy error                                                                                                | Preserve calls and bytes   |
| neutralize | Deny execution; replace JSON tool response with a tool-free refusal | Deny with a generic policy error                                                                                                | Preserve calls and bytes   |

For JSON block/error results, return HTTP 403 and a sanitized object with exactly
`error: { type: "invalid_request_error", code, message }`. Policy violations use code
`inbound_tool_call_blocked` and message `Tool call rejected by policy`; inspection and resource
failures use `inbound_tool_guard_error` and message `Tool call inspection failed`. No original path,
command, argument, restored value or exception message is included. Preserve ordinary cross-origin
and correlation headers, and recalculate or remove Content-Length when replacing a body.

JSON neutralization of a policy violation returns HTTP 200 and replaces the entire tool-bearing
assistant result with a tool-free refusal, rather than pretending a tool executed. Inspection and
resource errors remain HTTP 403 in neutralize mode; execution-time denial is never neutralized into
success. Chat uses `finish_reason: stop`; Responses uses a completed message output without
executable items; Messages uses text content and `stop_reason: end_turn`. IDs/model and usage
metadata may be retained only when valid; argument-bearing metadata must not survive.

After SSE headers have been sent, block and neutralize both discard only unreleased held events,
emit one protocol-appropriate sanitized error and close without a normal success terminal. Responses
WebSocket uses one sanitized `response.failed` message and closes the affected bridge session,
without forwarding the rejected message. The gateway provides no cross-tool rollback:
already-released calls or text cannot be recalled at the client. Previously completed local
iterations and upstream side effects cannot be undone either. No retry, account rotation or provider
fallback may clear the request's latched refusal reason or return an unguarded result. The final
wrapper is outside provider selection; local policy outcomes are not recorded as provider
authentication failures.

Cancellation is not a new policy success. It cancels upstream reads, clears held state/timers and
releases finalization resources once. An underlying source read error remains a transport error in
monitor mode; unchanged forwarding means the guard does not introduce a new policy denial, not that
it can manufacture missing bytes. Audit-sink failure does not change blocking or forwarding. Audit
records use the schema below, with one accumulated record at execution-boundary completion and one
at output audit completion per request; repeated loop checks do not emit extra records. Output audit
completes on stream close/cancel, enforcing refusal, or monitor degradation. On monitor degradation
emit the bounded record immediately and never emit it a second time when passthrough later closes.
They contain no raw tool names, IDs, paths, arguments, request content or restored values. Once a
hold is allocated, its active deadline can settle the guard outcome even if the client stops
pulling. An unstarted stream owns no hold; its eventual cancellation/request cleanup, not a
fictitious hold deadline, settles it.

## Rule identifiers and audit output

Use the submitted policy identifiers as stable categories, with these additions for inspection
failures. A single input can produce more than one category; the primary reason is retained first,
and the remaining distinct identifiers follow table order before truncation.

| Rule identifier                 | Predicate                                                                                                              | Outcome class                                                                 | Required group |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------- |
| **PATH_TRAVERSAL**              | Parent traversal, malformed encoding, NUL or still-encoded traversal                                                   | Policy violation                                                              | G2             |
| **OUTSIDE_WORKSPACE**           | Component-wise confinement fails, or a rootless absolute/home target cannot be anchored                                | Policy violation                                                              | G2             |
| **SENSITIVE_FILE_ACCESS**       | Sensitive path or database sidecar, even inside the root                                                               | Policy violation                                                              | G2             |
| **SHELL_REVERSE_OR_RAW_SOCKET** | Named reverse-shell/raw-socket patterns                                                                                | Policy violation                                                              | G3             |
| **SHELL_CREDENTIAL_EXFIL**      | Credential-file/environment read combined with network transfer or DNS substitution                                    | Policy violation                                                              | G3             |
| **SHELL_OBFUSCATED_EXEC**       | A prohibited command pattern is exposed by the bounded deobfuscation, not quote presence alone                         | Policy violation                                                              | G3             |
| **SHELL_SENSITIVE_TARGET**      | A recognized command targets a sensitive path                                                                          | Policy violation                                                              | G3             |
| **SHELL_PERSISTENCE_TAMPER**    | A recognized persistence or hook write                                                                                 | Policy violation                                                              | G3             |
| **MALFORMED_TOOL_PAYLOAD**      | Invalid carrier/arguments, invalid supported patch grammar, conflicting identity, bad closure or terminal sequence     | Policy violation                                                              | G1, G4, G5     |
| **UNRESOLVED_TOOL_TOKEN**       | A recognized path/command/patch value retains a surrogate that this request cannot resolve                             | Inspection error                                                              | G1, G2, G5     |
| **UNSUPPORTED_TOOL_CARRIER**    | The extension rule below identifies executable semantics with no supported adapter; binary or unknown patch grammar    | Inspection error                                                              | G4, G5         |
| **INSPECTION_LIMIT**            | A per-input size/count/depth/node bound prevents inspection                                                            | Inspection error; monitor disables parsing and passes through                 | G1, G5         |
| **INSPECTION_DEADLINE**         | JSON audit read or tool-hold deadline expires                                                                          | Inspection error; monitor disables parsing and passes through                 | G5             |
| **INSPECTION_BUDGET**           | The shared process reservation cannot admit the next retained representation                                           | Inspection error; monitor disables parsing and passes through                 | G1, G5         |
| **INSPECTION_FAILURE**          | Evaluator, resolver, getter or failure-mode hook throws                                                                | Inspection error                                                              | G1, G5         |
| **STREAM_TRUNCATED**            | Transport/protocol ends with an open executable tool, or required closure is missing                                   | Inspection error; monitor records truncation and forwards all available bytes | G5             |
| **SNAPSHOT_CONFLICT**           | Later tool identity/name/arguments contradict a released receipt, or a terminal snapshot introduces an unreviewed tool | Inspection error; monitor records snapshot conflict and forwards unchanged    | G5             |

The audit sink accepts a record with exactly `boundary: "execution" | "output"`,
`mode: "monitor" | "block" | "neutralize"`,
`outcome: "allow" | "observed" | "blocked" | "neutralized" | "error" | "canceled"`,
`rules: readonly RuleId[]`,
`events: readonly ("policy_violation" | "truncation" | "snapshot_conflict" | "resource_limit" | "inspection_error")[]`,
and `counts: { checks: number; calls: number; violations: number; errors: number }`. `events` is a
deduplicated list in the stated order, with at most five entries. It distinguishes monitoring event
types even when several occur on one response; do not collapse them to a generic observed/error
label. All counts are nonnegative safe integers, saturating at `Number.MAX_SAFE_INTEGER`; rules
contains at most eight distinct identifiers, including the primary failure first. Ordinary remaining
categories follow table order. Once a terminal reason is latched, later sink failure cannot replace
it. A monitor inspection/resource error outranks an observed violation in `outcome`, but the
`events` list keeps the distinct policy/truncation/conflict categories; a clean client cancellation
is `canceled`. The supplied `deps.logger` can receive this same bounded record but not the evaluator
input or raw exception. Sink failure is swallowed without a second logging attempt. Warning on
invalid configuration contains only the fixed flag key and a count, never the invalid value.

### Carrier classification

Known client-executable carriers are Chat `tool_calls` and legacy `function_call`, Responses
`function_call`, `custom_tool_call`, `local_shell_call`, `shell_call` and `apply_patch_call`,
Messages `tool_use`, and already-decoded internal calls. Native shell adapters inspect argv members
without inventing shell operators; `shell_call.action.commands` contains independent shell strings.
Native patch adapters inspect `operation.path` and the supplied `operation.diff` according to its
declared patch grammar. A present known carrier with null, wrong type or absent required
name/payload is malformed, including a JSON argument string that does not parse to a plain object.
Extra output prose alone does not become an internal call.

At protocol-defined tool positions only (Chat message/delta, Responses output/item, Messages
content/content-block), an unknown type ending in `_call` or `_tool_use`, or an unknown event family
containing a `tool`, `tool_call` or `function_call` segment and a payload bearing `arguments`,
`input`, `command`, `commands` or `operation`, is **UNSUPPORTED_TOOL_CARRIER**. Do not search
arbitrary assistant text for these words. Known provider-hosted result/informational items
(`web_search_call`, `file_search_call`, `code_interpreter_call`, `image_generation_call`,
`mcp_call`, `mcp_list_tools`, Messages `server_tool_use` and `*_tool_result`) pass in order and
confer no claim that their upstream side effects were prevented. Unknown computer or future
executable carriers are inspection errors rather than silently safe. Test a benign non-tool
extension alongside a future executable extension. This finite classifier is not proof of coverage
for every future protocol change.

## Lexical path rules

Workspace selection uses a nonempty valid `x-omniroute-workspace-root` first. Otherwise use a unique
absolute root from original request `instructions`, system/developer text or the first user
environment hint (`<cwd>...</cwd>` or a `cwd`/`working directory` environment line). Do not scan
arbitrary assistant history or choose the last model-generated hint. Conflicting or invalid roots
yield null. The header is caller-declared scope, not proof of authority.

Inspect recognized file tools and path-bearing keys in custom tool arguments. Cover namespaced
aliases as well as keys such as `path`, `file_path`, `source_path`, `destination_path`, `cwd` and
`workdir`. Traverse bounded JSON values, not just the top-level object. Renaming a tool does not
exempt a recognizable path or command field. Unknown opaque tool semantics are not claimed safe
merely because no recognized key exists.

Normalize separators and dot segments lexically, with explicit POSIX and Windows drive/UNC handling.
Compare path components, not string prefixes; `/work/app2` is not inside `/work/app`. Decode at most
two percent-encoding layers for inspection, checking the literal form too; reject malformed
encoding, embedded NUL and unresolved further encoded traversal. Do not mutate the returned
arguments. Relative paths anchor only to the captured root. Without a root, ordinary relative paths
may pass, but parent traversal, absolute targets and unresolved home expansions are refused; no
absolute confinement claim is made for rootless relative paths.

Sensitive path checks apply even inside a workspace. The initial policy includes `.ssh`, `.aws`,
`.gnupg`, `.kube`, `.docker`, `.password-store`, keyring/keychain directories, `.omniroute`,
`.git/hooks`, private-key/credential file patterns and OmniRoute's `storage.sqlite` and
`omniroute.db`, including WAL/SHM sidecars. Environment templates `.env.example`, `.env.sample`,
`.env.template` and `.env.dist` are permitted only as exact basenames, subject to the other checks.
A suffix match does not exempt `.env.example.secret`.

This performs no `realpath`, `stat`, permission check, remote lookup or symlink resolution. A
symlink inside an allowed root can point outside it; a symlink or ancestor can also change between
inspection and use. Matching cannot close that race. Filesystem case sensitivity, mount behavior and
actual user permissions remain the executing client's responsibility.

## Command and patch rules

Command inspection is bounded lexical matching, not a shell interpreter. Inspect recognized shell
tools and generic command/script fields, including a native local-shell command array. Retain argv
element boundaries for inspection; do not join an argv array in a way that invents shell
metacharacters. No command is executed to determine its meaning.

Inspect literal text and a bounded deobfuscated view. Cover backslash-newline joining, empty quotes,
alternating quote splits and ordinary escaped letters, including the submitted `c'u'r\"l\"` and
backslash-split cases. Reject the named reverse/raw-socket patterns, credential reads combined with
network transfer or DNS substitution, sensitive targets and persistence writes. Include `/dev/tcp`,
inline `process.env` exfiltration and `.git/hooks` writes. A match is a policy heuristic and can be
a false positive; it is not a complete proof of shell behavior. Indirect script execution,
interpreter imports, aliases and commands fetched or generated after inspection can hide behavior
that these rules cannot observe. Client execution isolation and permissions remain necessary for
stronger guarantees. Ordinary build/test/git commands and quoted benign command examples need
positive controls.

For `apply_patch`, parse every Add/Update/Delete/Move-to target in the Codex patch grammar and both
source/destination headers in supported unified diffs. `/dev/null` is a diff sentinel, not a client
file. Check every target through the same path evaluator, including a late fourth-file escape.
Reject malformed recognized patches rather than inspecting only the first header. Binary patch
content and an unrecognized patch grammar are unsupported inspection inputs in enforcing modes. Do
not interpret patch body lines as filesystem targets.

## Streaming transport contract

The stream wrapper is a per-response state machine. `createInboundToolGuardSseTransform` supplies
incremental parsing; the production response wrapper owns the source reader, active hold deadline
and cancellation. It must notice an expired deadline without another upstream chunk. UTF-8 decoding
is incremental and fatal for inspection, LF/CRLF separators and multiline SSE data follow SSE rules,
and non-data fields/comments keep their position. Approved output is byte-identical to the wrapper
input after any existing restoration; chunk boundaries may differ. WebSocket uses the same event
evaluator over complete message payloads rather than pretending those messages are SSE frames.

### Enforcing release points

Before a tool appears, complete tool-free frames pass immediately. Starting with the first pending
executable-tool event, hold that event and every following event in one ordered queue. Validate each
completed call or protocol batch at the closure point in the table. Release the longest prefix whose
executable items have all closed and passed, in original order, including intervening non-tool
frames. An earlier unresolved tool prevents a later completed item from overtaking it. Never
withhold an otherwise releasable prefix solely to wait for a response terminal or network EOF.

| Format                      | Assembly and identity                                                                                               | Inspection and release point                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat Completions            | Choice index and tool-call index; preserve IDs; combine name/argument fragments, including legacy `function_call`   | A non-null `choice.finish_reason` closes that choice's tool batch. `data: [DONE]` closes remaining batches if all their assembled carriers are complete. Validate every call in the closed batch before releasing its queued events; another choice's unresolved earlier item can still block the ordered prefix. Neither closure waits for transport EOF. |
| Responses SSE and WebSocket | Output index and item ID; call ID and item ID are distinct; function/custom/local-shell/shell/native-patch adapters | `response.output_item.done` closes one executable item. Reconcile accumulated fields with this item's full payload and evaluate before releasing its prefix. `response.function_call_arguments.done` alone does not release a call. Keep checking later snapshots and reject tool-bearing post-terminal data until source close.                           |
| Anthropic Messages          | Content-block index and tool-use ID; accumulate `input_json_delta.partial_json`                                     | `content_block_stop` closes one tool block. Reconcile a full start input and accumulated input before evaluation/release. Do not wait for `message_stop` or network EOF. Thinking signatures and provider-hosted informational blocks keep their original position.                                                                                        |

A later policy violation blocks that call and all following unreleased events, not earlier approved
calls. Missing closure at logical termination, `response.incomplete`/`response.failed` with pending
tools, conflicting identity or uninspectable required payload is an enforcing error. No network EOF
is required after a clean protocol terminal. EOF or a transport close with pending executable items
is **STREAM_TRUNCATED**; a purely textual legacy EOF makes no tool-validation claim. An upstream
terminal failure after approved calls still cannot revoke them; forward a tool-free upstream error
only if it contains no conflicting or unreviewed executable payload, and never append a successful
tool completion.

### Released-call receipts and later snapshots

Throughout the remaining source-stream lifetime, retain a bounded in-memory receipt for every
released executable call: protocol-scoped item/call identity, bounded name, and SHA-256 digest of
the inspected semantic arguments. JSON argument digests use a deterministic bounded encoding with
sorted object keys and preserved array order; text and argv adapters preserve their declared
semantics. Use the same encoding for closure and snapshot comparison. Keep no argument body in the
receipt and never export IDs, names or digests to audit logs. Charge retained receipt strings/bytes
to the same ledger. Retain at most 128 distinct tool identities across the response, including
released calls, rather than resetting that limit at every release.

Inspect each later tool-bearing snapshot before forwarding any part of its raw frame/message. Every
executable item must match a previously admitted identity, name and argument digest. A terminal
`response.completed` (or equivalent final snapshot) with different arguments, a conflicting
duplicate, or an executable item absent from the admitted set is **SNAPSHOT_CONFLICT**. In enforcing
modes drop that entire frame and the remaining events, latch the local refusal and emit the single
sanitized protocol error. A snapshot that only repeats admitted items is forwarded unchanged. An
executable item first seen in a terminal-only snapshot is unreviewed and refused; the item closure
cannot be inferred from `response.completed`. Tool-free terminal-only snapshots remain allowed.
Missing receipt because the bounded ledger cannot retain it is a resource failure, not permission to
forget and pass.

Monitor also retains bounded receipts for completed observed calls, including calls that would
violate policy. Matching a later snapshot against those observed receipts does not retroactively
approve a call. An unchanged repeat of an observed violation remains a policy observation, not an
invented snapshot conflict; changed arguments or a tool first seen only at the terminal snapshot
records `snapshot_conflict`. Resource exhaustion disables this comparison with the rest of that
response's audit parsing.

This guard does not provide cross-tool rollback. A client may execute a released call before later
output is rejected. Tests must assert both the first call's timely release and suppression of the
later conflict, not falsely require zero tool bytes for the entire response.

### Monitor forwarding and exceptional exits

Monitor records policy violations, truncation and snapshot conflicts as separate event types and
forwards every available upstream event in its original order without guard rewriting or a synthetic
error. The production monitor SSE transform shares assembly logic but forwards each raw input chunk
after its bounded observation step, without waiting for a complete frame or tool closure. Its
partial-frame audit copy is not an unreleased output queue. This avoids depending on a
TransformStream flush callback after upstream abort; JSON reader replay and WebSocket message
processing still obey the ownership rules below. If an implementation already has a shared raw
queue, drain every queued byte exactly once on malformed input, truncation, evaluator failure,
deadline or degradation before forwarding the current unqueued chunk/remainder. The parse cursor is
not an output cursor and cannot justify dropping a partial SSE frame or incomplete UTF-8 suffix. EOF
flushes all retained raw bytes, even when inspection cannot complete. On an actual source read
rejection, a reader wrapper delivers its retained prefix before surfacing the original transport
error on a later read; it does not inject a protocol error or claim to restore bytes the source
never supplied. A downstream cancellation/actual request abort still cancels normally and is not an
obligation to deliver to a disconnected client.

A per-input limit, active audit deadline or failed aggregate reservation records `resource_limit`,
disables all further guard parsing for that logical response and drains/transfers the guard's
retained raw prefix into byte passthrough. Keep the same reader and any already-pending read; do not
cancel, retry, duplicate or replace it. Do not resume parsing later in that response, and do not
allocate a parsed remainder, clone or tee to finish the audit. Backpressure bounds replay retention:
hand off a retained chunk before dropping its reservation; do not mark still-retained content as
freed. No guard-created error status, synthetic terminal or altered tool payload is permitted in
monitor. Existing PII restoration and transport behavior remain outside this no-rewrite promise,
which is measured against the guard boundary's input.

### Engineering resource budget

The JSON bounds and 64 MiB aggregate ledger are anti-OOM engineering resource budget configuration,
not constants derived from a paper or a claim about total process memory. Before accumulation,
check: one frame/message 1 MiB, one assembled call's arguments 256 KiB, held queue 8 MiB, 128
distinct tool identities per response, JSON depth 32 and 20,000 visited nodes. Each unresolved hold
expires after 120 seconds from that hold's first retained tool byte; new bytes do not extend it.
Releasing one prefix retires only its holds; a still-pending item keeps its original deadline. Use
the earliest active hold deadline. Releasing a call never waits for EOF. Released receipts remain
until source close/cancel; a reused WebSocket bridge retires the preceding settled turn only when
its terminal message has drained and the next authenticated turn is installed. Post-terminal
executable messages are conflicts, not a new turn. JSON has the separate first-read deadline and 8
MiB raw/restored ceilings at its enforcing boundary; monitor's JSON audit has its own 8 MiB
input/decode bound after existing restoration. Workspace-hint scanning stops at 256 KiB of eligible
original text and yields no root at the bound. Provider/request deadlines remain independent and may
terminate earlier.

Scan chunks incrementally instead of concatenating them before checking. Enforcing JSON preflight
checks raw string/escape-aware nesting and value counts before `JSON.parse`, and read-only token
resolution budgets restoration expansion before copying. Monitor can omit parsing and pass through
when any such check cannot fit. Never raise the recursion limit or count a runtime stack failure as
a successful resource check.

One shared 64 MiB reservation ledger serves HTTP and Responses WebSocket together when they run in
the same supported Node server process, including separately bundled module copies. `run-next.mjs`
and `standalone-server-ws.mjs` co-locate those transports; they must resolve the same store, not two
per-transport pools. Distinct OS processes each have their own ledger. The supported topology uses
one JavaScript realm for these consumers; this design adds no cross-worker-isolate or cross-process
allocator.

Charge byte buffers by retained allocation length, strings by twice their UTF-16 code-unit count,
parsed string values and simultaneous decoded/restored representations separately. Reserve
conservative construction headroom synchronously before retaining or constructing the charged
representation, settle to actual retained charge, and release unused headroom. The shared core uses
`Symbol.for("omniroute.inboundToolGuardBudget")` on `globalThis`; the TypeScript facade resolves the
identical key through `getProcessStore("inboundToolGuardBudget", createLedger)`. Both use the same
core factory and stored value, not independent per-transport instances. A failing reservation
allocates no new charged representation and affects only that requesting response/turn. Copy a
needed slice instead of retaining an oversized backing buffer. The ledger excludes object headers,
transport queues, existing monitor PII restoration, unrelated SSE internals, runtime RSS and host
memory. No total-process-memory guarantee follows.

The production wrapper, enforcing JSON reader/restorer, standalone SSE transform and WebSocket event
adapter use the same ledger implementation. One retained allocation has one owner and an explicit
ownership transfer; a real copy is charged separately. Do not wait for a reservation or evict
another response. Enforcing exhaustion refuses immediately; monitor exhaustion follows the lossless
degradation above. Execution-only monitor inspection records the limit and runs the original batch.
Holds, receipts and temporary semantic copies release idempotently on their actual
drain/discard/transfer, error or cancellation. Shared accounting holds reservation
identities/counts, not vaults or arguments. Off/exempt allocates none. Existing shadow admission is
not a substitute for this ledger.

### Reader ownership and cleanup

The response wrapper owns one reader. In enforcing modes the active hold/read deadline cancels the
source and settles a sanitized error without waiting for another chunk. Monitor retains a pending
read and changes only its future destination to passthrough. Actual downstream cancel/request abort
cancels in every mode. Guard timers use monotonic elapsed time (`performance.now()` and timers),
with an injectable test clock that request fields cannot control. Clear timers on settlement or
degradation. Guard accounting is released only when its payload is no longer retained, not when a
mode flag changes.

Use the real `wrapReadableStreamWithFinalize` and `pipeWithDisconnect` path for lifecycle tests. A
policy refusal has a separate request-owned cancellation channel, not the inbound client/deadline
signal or a global/provider signal. The enabled enforcing request state owns an `AbortController`;
monitor never fires a policy abort, and off/exempt adds no controller. The final guard first latches
its sanitized reason, schedules its own terminal error, then aborts this policy controller without
awaiting upstream cleanup.

The proposed optional `policyAbortSignal?: AbortSignal | null` and
`policyRefusalState?: LocalToolRefusalState` travel together from the trusted native context through
`chatCore.ts`, `createChatStreamController` and `StreamControllerOptions` into
`createStreamController`. The returned controller exposes them to `pipeWithDisconnect` and
`createDisconnectAwareStream`. The request owner supplies the paired signal/state; neither is
accepted from wire input. Add an internal `handlePolicyRefusal()` entry that checks the trusted
request refusal state, disables completed-tool grace, clears pending-request ownership once and
aborts the provider-facing controller immediately. Its branch precedes the ordinary `disconnected`,
`clientTerminalSeen` and completed-handoff early returns. Add
`getPolicyRefusalFinalize: () => ((reason: LocalToolRefusalReason) => void) | null` to the native
controller builder. Wire the optional `StreamControllerOptions.onPolicyRefusal` callback to call
that getter at refusal time, as the existing late-bound callbacks do; do not capture a null handler
at controller construction. The streaming finalizer owns that callback and records a
fixed policy outcome without provider blame or client-disconnect classification. Already-incurred
usage and any already-completed finalization are preserved rather than counted again. An
already-aborted policy signal is handled when these consumers register.

`createDisconnectAwareStream` owns a single idempotent cancellation function for its reader/writer.
The policy listener, normal `cancel` and completion-drain timeout all use that function, so they
cannot cancel that owned reader twice. Extend `createCompletionDrain` with a stop operation that
clears its grace timer and prevents subsequent reads; its timeout uses the owner's cancellation
function rather than a second reader-cancel site. Policy cancellation interrupts a drain already in
progress as well as preventing a new drain. A pending read can settle, but no later drain read
starts. `pipeWithDisconnect` observes policy abort in both watchdog-enabled and watchdog-disabled
branches, clears its timers and interrupts the transform pipe using the trusted cancellation signal.
Its deferred failure handlers check local refusal before provider-error or graceful-success
synthesis. The outer guard alone emits the policy terminal; any inner cancellation result is
consumed as cleanup, not forwarded as a second error or success terminal.

A hung/rejecting source `cancel()` must not block that outer error delivery or release of discarded
guard-owned payloads. Observe cleanup rejections without raw exception logging. Detach policy
listeners at actual source finalization, not merely the first protocol terminal, because late
snapshot inspection remains active. Finalization and owned reader-lock release are idempotent;
release a lock once its pending read is settled, and never report physical upstream termination from
a logical abort alone. Ordinary allowed completed-tool handoffs keep their current grace behavior. A
TransformStream writer test needs a concurrent reader rather than awaiting a write before starting
to read.

### Responses WebSocket integration

The direct bridge in `scripts/dev/responses-ws-proxy.mjs` forwards upstream messages without
`handleChat`. Install the same policy/event evaluator before its `upstream.onmessage` reaches
`sendFrame`, and before logging a rejected terminal snapshot as successful history. The proposed shared ECMAScript policy core is not shipped yet. It would be imported by both the
bridge and the TypeScript facade, without duplicating policy or receipt logic or loading a dashboard
module into the standalone bridge. Its reservation store uses the same process symbol as
the facade. Add this runtime dependency once to `EXTRA_MODULE_ENTRIES` in
`scripts/build/assembleStandalone.mjs`, beside the existing Responses bridge entry, with destination
`inbound-tool-guard-core.mjs`; the existing synchronous and asynchronous assembly paths consume that
list. Add the corresponding exact allowed paths in `scripts/build/pack-artifact-policy.ts` for the
standalone file and shipped source module, and include the source module in the existing package
file list when required. Verify the actual standalone/pack-artifact closure, not only
source-checkout imports.

The internal `prepare` route resolves the mode, exemptions and original workspace hints from
already-authorized key metadata before request rewriting, on every `response.create`, including
reused sockets. Its authenticated reply carries a bounded guard-only snapshot; no credentials, raw
instructions or vault are added to it. Only a successful internal reply can supply this snapshot,
not a client message. Mode off/exempt retains the old direct forwarding path. The bridge owns one
current turn's queue/receipts/timer, serializes upstream message handling and keeps close/error
notifications behind queued message processing so they cannot drop monitor replay. A new logical
turn resets state only after the preceding turn settles and drains; a client cannot overwrite
pending enforcement state with another create. The existing bridge has no PII vault restoration;
this feature does not invent one for WebSocket.

Enforcing violations produce one tool-free `response.failed`, drop the violating message and
subsequent response events, close the affected session and release only its existing account
lease/reservations once. They do not record a provider authentication failure, rotate accounts or
replay the turn over HTTP. Monitor audits and forwards message payload bytes unchanged, including
conflicting terminal snapshots; on an upstream close/error it drains pending raw messages before
preserving the existing transport close/error behavior. Guard audit output never adds raw tool
payloads to normal bridge history. Verify a real local WebSocket client through this bridge,
including connection reuse, policy flips between turns, close/error races and packaged dependency
loading.

## Acceptance groups

These groups define required behavior, not completed tests. All product rows must use `node:test`
with `tsx`, reconcile declared and executed counts, and fail rather than silently skip an
unavailable required dependency. No real credentials, personal directories, production database or
network tool execution belongs in these fixtures.

| Group             | Positive arm                                                                                                                                                                                                                                                                                                                                                                             | Negative arm and observable result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1 lifecycle      | Registry priority/recreated contexts retain the original snapshot; concurrent requests stay isolated, including across bundled module copies; response identity stores are shared by design; off/exempt preserves Response/payload identity and wire bytes; flag and constructor mappings, explicit disable, trusted-provider allow and mid-request flag flip                            | Raw malformed JSON carriers must fail before extraction at `handleToolCallExecution` and `runServerOwnedToolLoop`; first-batch denial starts no sibling handler/fence/follow-up; second-iteration denial starts no additional work, including injected executor callbacks. Throwing getter/evaluator/resolver/failure-mode hook is closed in enforcing modes; monitor forwards the original batch, including resource failures. Inspect argument identity plus deep equality, unchanged vault stats, no restored sentinel in history/results/errors/logs/upstream, bounded once-per-boundary audit and throwing sink. Native, sequential/nested combo and tool-bearing fusion refuse terminally with no next target/judge, ban/cooldown/quota-health/model-lock/breaker success/failure writes, including HALF_OPEN slot return and a successful subsequent probe. Forged upstream guard codes do not get local authority.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| G2 file policy    | POSIX/Windows/UNC in-root targets, exact environment-template basenames, ordinary rootless relative paths; valid header precedence and unique original system/developer/first-user root; restored benign target                                                                                                                                                                          | Table-specific path IDs for encoded traversal/NUL, component-prefix collision, nested/renamed path carrier, inside-root secret/database sidecar and malicious tool cwd; invalid/conflicting root to null; rootless parent/absolute/home refusal; foreign/unresolved token to inspection error; restored sensitive target denied without vault-stat or input mutation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| G3 command policy | Typical npm/node/git build/test commands, literal examples including a quoted forbidden phrase in `git log --grep`, safe argv elements without invented shell operators                                                                                                                                                                                                                  | Each named command ID: alternating/empty-quote and backslash-split prohibited patterns, reverse/raw socket, credential-file-plus-network, inline environment exfiltration, DNS substitution, sensitive-target read and persistence/hook write. A quote alone must not trigger obfuscated execution. Never execute these strings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| G4 patch policy   | Multi-file Add/Update/Delete/Move and unified diff, `/dev/null`, native Responses apply-patch operation, benign patch body text                                                                                                                                                                                                                                                          | Escaping fourth destination, inside-root secret and malformed supported headers have the matching path/malformed ID; binary/unknown grammar has **UNSUPPORTED_TOOL_CARRIER**. Withdraw each independent target-scan mechanism and observe the intended assertion, not an unrelated earlier refusal.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| G5 transport      | Three protocols in JSON/SSE plus Responses WebSocket; all known carriers, including legacy function/custom/local-shell/shell/native-patch; tool-free terminal-only snapshot and matching later tool snapshot; provider-hosted informational and benign non-tool extensions; one-byte/five-byte/UTF-8/multiline input, immediate complete text before EOF and exact allowed wire equality | Per-protocol JSON block/error: HTTP 403, exact code/schema/fixed message, no original metadata/arguments, CORS/correlation retained and Content-Length correct or removed. Neutralize policy violation: HTTP 200, Chat stop / Responses completed text message / Messages end_turn, no executable fields; neutralize execution/error still denies. Enforcing SSE/WebSocket interleaving, conflicting/post-terminal snapshot, incomplete/failed pending item, unknown-tool, bad-JSON, bound and deadline arms suppress unreleased offending tool bytes, emit one protocol error and finalize once. An already-approved call must remain released; a later conflict cannot undo it. Refuse executable terminal-only snapshots lacking the required item/block closure. Monitor violation, truncation and snapshot conflict pass the exact input with distinct audit event types and no synthetic terminal; malformed/limit/deadline exits flush the complete retained raw prefix and continue the same pending read without guard cancellation. JSON raw/restored/structural/120s/64MiB failures refuse before unbounded retention only in enforcing modes. Monitor JSON limits disable audit parsing and pass the exact boundary input, including remainder, with active-vault and no-vault controls. Audit errors never become success claims. Shared concurrent reservations never exceed the ceiling and return to zero after their real drain/discard on every exit. |

The lifecycle group also requires the following distinct contrasts. They extend G1 rather than add a
public protocol or change monitor behavior:

- Native/direct identity: pass the same synthetic denied response through a direct `postCall`, a
  rebuilt native `buildPostCallGuardrailContext` and the actual native final-output entry. Direct
  evaluation denies using the existing result shape. Native postCall neither evaluates nor rewrites,
  and cannot produce the registry's HTTP 400 for this guard. The final restored native boundary
  still denies with the specified output. A conflicting context field cannot override a sealed
  scope; body/header fields cannot supply pipeline authority.
- Internal/Google extraction: drive a valid `functionCalls` batch through `handleToolCallExecution`
  and its real extractor/execution path, plus malformed carrier, missing-name, malformed-args and
  forbidden-value variants. Valid args reach the permitted handler unchanged. In enforcing modes the
  other variants start no handler, fence transaction or follow-up; monitor records the category
  while retaining the original baseline behavior. Check malformed data before `fc.args || {}` or
  another extractor fallback can erase it. This tests the existing internal carrier, not a fourth
  wire protocol.
- Invalid flag: use a synthetic invalid configured value with no explicit constructor override.
  Assert effective off, original Response/payload identity and bytes, zero guard
  parser/reservation/timer calls, and a warning containing only the fixed flag key and count. No
  invalid value appears in logging. Keep explicit constructor mapping controls separate.
- Shared identity: load genuinely distinct module copies in one supported process. Bind in copy A,
  inherit in copy B before any reason exists, then latch in A and observe the identical reason
  through B without async-local scope. No later dispatch is allowed. Repeat with an already-latched
  local refusal. An unrelated request remains unmarked. A provider-only marker still prevents replay
  but `getLocalToolRefusalReason` stays undefined, including existing custom-node, empty-turn and
  response-policy regression controls.
- Usage conservation: use deterministic upstream usage records and one allowed local iteration
  followed by a denied iteration. At existing usage and execution-receipt owners, compare exact
  entries and totals with the emitted usage and completed work: each incurred upstream result and
  completed iteration is retained once, denied/later execution contributes none, and retry/fallback
  creates no duplicate. Include already-started parallel results whose usage is actually emitted and
  captured before cancellation; do not fabricate usage for a source that never reported it. Assert
  policy outcomes are neither provider-health failures nor successful denied executions, and the
  internal stop carrier is not reported as a client disconnect.

- Local combo return: feed a trusted local 403 and, separately, a neutralized 200 through
  `runComboWithNoReplayLatch` with the real round-robin and nested/fusion dispatch joins. The
  strategy sees a marked stop, while normal-return and thrown-strategy paths return the exact
  original local Response (`===`), never 499 or a clone. Assert zero local-response body clones,
  quality-success events, failure-count decay and provider/sticky-success writes; incurred usage
  and existing releases remain once. Also supply a marked 200 at the round-robin result seam to
  verify its before-quality check rather than crediting only latch conversion. Unmarked 200,
  unrelated 499 and provider-only no-replay controls keep their previous results. Monitor never
  gains a local reason or stop from the same policy inputs.
- Round-robin delayed refusal: separately exercise the actual round-robin consumer and
  `validateResponseQuality` with an initially unmarked HTTP 200 Response bound to this request's
  reason state. At the result boundary, a deterministic body producer waits on an explicit
  read-entered/release barrier; record that the first local check sees no reason and that the real
  quality reader is pending. Only then mark that same original Response with the production
  `markLocalToolRefusal` helper and release the read. This is a consumer timing fixture, not a
  claim that a sequential round-robin loop starts concurrent siblings; the real output-creator
  integration remains required by G1 and T16. Do not mark another request or replace the quality
  validator with a canned result. Use separate bodies that the real validator rejects and accepts;
  keep the later agentic-stall check disabled in the accepting arm to isolate this join.
  After inspection settles, return the exact original Response, with the local reason intact and
  no quality-failure/success event, failure-count decay, provider-health or sticky write, client
  disconnect classification, retry or later target. Cleanup may release the already-created quality
  clone through its existing owner but must not cancel the original needed for the local response.
  Incurred usage and existing request/attempt releases remain once. The otherwise identical
  unmarked controls retain their normal quality outcomes. Monitor's timing control never invokes
  the marker or a policy abort; its guard boundary forwards unchanged bytes and the real validator
  retains its baseline accept/reject behavior. During implementation verification,
  withdraw only the real post-await local check: the before-quality check remains, these delayed
  assertions must fail, and restoration must pass.
- Fusion carrier: pass the latch-owned accessor through the actual combo, prelude and nested
  option builders. A panel local 403 or neutralized 200 returns by original identity before
  collecting it as an answer/failure or choosing the zero-answer/single-survivor/judge path.
  Settle a sibling refusal while a permitted panel body's read is awaiting completion, then
  prove no judge or later send begins. A no-refusal control still collects and judges normally;
  provider-only no-replay remains governed by its existing contract. Omission from any rebuilt
  option bag must be detected at the consumer, not only by testing the accessor in isolation.
- Captured failure mode: at registry pre/tool/post catches, force both the inbound hook and its
  overridden `getFailureMode` to throw. Cover native sealed monitor, rebuilt native context
  without async-local scope, direct constructor `warn`, and enforcing block/neutralize controls.
  Alter the flag and the original context field after entry. The retained mode still decides:
  monitor forwards the original input and emits only sanitized inspection audit; enforcing
  modes refuse. The failure hook runs once, no resolver/getter is reread in its catch, and raw
  exception sentinels reach neither records nor logger. Off/exempt never invokes either hook;
  an unrelated fail-open guard preserves its existing behavior.
- Constructor-data recognition: rename a real inbound instance before registering it, and separately
  register an unrelated `BaseGuardrail` subclass named `inbound-tool-guard`. Use separate registries
  so name deduplication cannot remove either subject. Through the actual registry capture path,
  only the real instance receives the captured inbound mode; the namesake retains its ordinary
  failure behavior. Keep a normally named inbound control. Load genuinely distinct copies of the
  constructor-data/capture module in one process: construct a `warn` override in copy A and call
  the real non-virtual capture helper from copy B on that same instance, with no async-local scope
  and a conflicting configured block mode. B must recognize the instance and return monitor from
  A's constructor data, not the conflicting flag or undefined. This helper-level contrast does not
  require admitting an instance of A's separately loaded base class into B's registry; registry
  acceptance still uses its own real base class and is tested separately above. Assert distinct
  module/helper identities, not two aliases of one cached import.
  For an instance with no constructor override or scope, supply an own accessor property for
  `inboundGuardMode` whose getter increments a counter and throws a sentinel. Capture must ignore
  the accessor, read the configured monitor fallback once and never invoke the getter. A plain own
  data property set to block instead wins over that fallback. Keep the sealed-scope and explicit
  constructor-override precedence controls from the mode contract. During implementation
  verification, separately substitute editable-name recognition, a module-local constructor-data
  map and ordinary mode-property access at their real sites; the corresponding contrast must fail
  for its stated observable, then pass when restored.

### Streaming and monitor acceptance cases

The cases below are additional G5 obligations, not claims that these tests already pass. Each runs
in block, neutralize and monitor unless its expected result is explicitly mode-specific.

| Case                                  | Input sequence / contrast                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Required observable                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T1 closure without EOF                | Feed a safe item/block/batch through its exact closure event, leave the source open on a deferred promise                                                                                                                                                                                                                                                                                                                                                                             | Enforcing Responses SSE and WebSocket release at `response.output_item.done`, Messages at `content_block_stop`, Chat at non-null `choice.finish_reason`; a separate Chat arm closes with `[DONE]` without finish_reason. Read the approved tool bytes before permitting source EOF. Monitor forwards every original input chunk/message without a guard hold.                                                                                                                                                                                                                                                                                  |
| T2 ordered overlapping tools          | Start A, then B, close B first, interleave text/ping/usage, then close A                                                                                                                                                                                                                                                                                                                                                                                                              | Enforcing: no B or non-tool event overtakes A; closing A releases the admissible queued prefix with byte order unchanged. A later unrelated pending call does not re-hold a prefix already approved. Monitor: immediate original-order passthrough, including B while A remains incomplete.                                                                                                                                                                                                                                                                                                                                                    |
| T3 later argument conflict            | Release a safe A, then send a full terminal snapshot changing A's arguments/name/identity, plus a sentinel later frame                                                                                                                                                                                                                                                                                                                                                                | Enforcing: A was timely released, conflict frame and later sentinel absent, one error terminal. Monitor: every input byte present once and in order; `snapshot_conflict` present, no synthetic error or guard cancellation. Include a JSON-key-reordered but semantically equal snapshot positive control.                                                                                                                                                                                                                                                                                                                                     |
| T4 unreviewed snapshot item           | Release A, then append a new executable B only inside `response.completed`; also test a tool-only terminal snapshot with no earlier closure                                                                                                                                                                                                                                                                                                                                           | Enforcing drops the whole snapshot. Monitor forwards it unchanged and records conflict. A tool-free terminal-only control and a matching full snapshot pass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| T5 truncation after release           | Release A, start B with a partial argument and end via EOF, message/response terminal or WS close; vary UTF-8/data-line cut points                                                                                                                                                                                                                                                                                                                                                    | Enforcing keeps A but never releases B; exactly one error where the transport is still writable. Monitor emits all available raw prefix/frame/message bytes exactly once and records `truncation`; no invented success/error frame.                                                                                                                                                                                                                                                                                                                                                                                                            |
| T6 monitor JSON byte/structure limit  | At and one over 8 MiB input/expanded inspection data, depth 32, 20,000 nodes, with active PII vault and no-vault controls                                                                                                                                                                                                                                                                                                                                                             | Monitor output equals the corresponding guard-off response after existing restoration; no source cancel, read duplication or header/status rewrite. One `resource_limit` event and no further guard parser calls for that response. Enforcing refuses at its shared pre-restoration limits.                                                                                                                                                                                                                                                                                                                                                    |
| T7 aggregate contention               | In one real Node process load the HTTP facade and bridge core as separate module copies; hold HTTP reservations and attempt a WS reservation, then reverse the transports. Cover enforcing and monitor requesters, exact remaining capacity and one-over.                                                                                                                                                                                                                             | Both transports observe the identical ledger; all charged construction/retention follows successful reservation. Failed admission creates no extra charged representation, never exceeds 64 MiB and leaves existing owners intact. Only the requesting enforcing response/turn refuses. A requesting monitor turn drains its own prefix and passes through without canceling either transport's other work. Real drain/discard returns owned charge to zero. A second isolated process has a separate ledger; it does not double the first process's capacity.                                                                                 |
| T8 silent pending read                | Enforcing holds a tool prefix; monitor JSON retains an audit prefix or SSE retains an already-forwarded partial-frame audit copy. Start one pending read, advance the monotonic deadline without another chunk, then settle that read                                                                                                                                                                                                                                                 | Enforcing settles its error and requests cancellation once. Monitor drains an unforwarded JSON prefix, or discards the already-forwarded SSE audit copy without replaying it; it forwards the pending read's eventual bytes once, never issues a second concurrent read and clears its audit timer.                                                                                                                                                                                                                                                                                                                                            |
| T9 source error and backpressure      | After a buffered partial frame, reject the source read; separately stop downstream pulls, then resume                                                                                                                                                                                                                                                                                                                                                                                 | Monitor drains available raw bytes before surfacing the original source error; no guard-synthetic SSE error. Reservations remain charged until transfer/consumption, cannot be freed merely by switching to passthrough, and are zero at cancellation/drain.                                                                                                                                                                                                                                                                                                                                                                                   |
| T10 audit distinctions                | One bounded response includes a policy violation, later snapshot conflict and pending-tool truncation; a sibling response exceeds a bound; audit sink throws                                                                                                                                                                                                                                                                                                                          | Distinct fixed `events` categories survive in one bounded record, no raw ID/name/digest/argument leaks, sink failure changes neither forwarded bytes nor enforcement, and degradation emits its record once rather than losing it at EOF.                                                                                                                                                                                                                                                                                                                                                                                                      |
| T11 WebSocket turn ownership          | Real local client, two authenticated prepares over one connection, off/monitor/block snapshots per turn, queued message and close/error races                                                                                                                                                                                                                                                                                                                                         | Per-turn workspace/mode cannot be overwritten by client JSON; guard core runs before send/history; off keeps original payloads, monitor conflict payloads remain unchanged, block emits one sanitized failure without fallback/account blame, and lease/reservation finalization belongs only to the affected turn. Packaged bridge loads its shared module.                                                                                                                                                                                                                                                                                   |
| T12 post-terminal payload             | Release A and a valid matching terminal, keep transport open, then send changed A or a new executable item                                                                                                                                                                                                                                                                                                                                                                            | No EOF delay for A/terminal. Enforcing suppresses the post-terminal tool frame while retained receipts still identify the conflict; monitor forwards it unchanged and audits the conflict. No new turn is inferred solely from upstream data.                                                                                                                                                                                                                                                                                                                                                                                                  |
| T13 lifetime identity bound           | Incrementally close and release 128 distinct tool identities below every byte budget, then introduce identity 129. Separate controls repeat identity 1 unchanged or with changed arguments before exhaustion.                                                                                                                                                                                                                                                                         | First 128 release at closure without EOF. Identity 129 is INSPECTION_LIMIT before admission/allocation: enforcing refuses its unreleased suffix, monitor records one resource_limit, permanently stops parsing and forwards all input once. The count never resets on prefix release; no receipt is evicted to continue. Unchanged identity 1 does not consume a new slot; its changed snapshot is caught while inspection is active.                                                                                                                                                                                                          |
| T14 output evaluator failure          | Force the real evaluator to throw after JSON has retained an inspectable body, and during SSE observation or WS processing; keep the reader pending/remainder available where applicable. Include the real restoration path and a no-vault control.                                                                                                                                                                                                                                   | Monitor returns the exact boundary input once, with the same reader/pending read, one inspection_error and no guard cancellation, terminal or header/status change. Enforcing controls produce the specified sanitized failure, suppress unreleased offending data and finalize once. The failure must arise in evaluation, not a broken fixture import.                                                                                                                                                                                                                                                                                       |
| T15 policy abort versus handoff grace | Through createChatStreamController and pipeWithDisconnect, exercise reachable states with grace on/off, completed handoff seen/not seen, client terminal seen/not seen, and drain already started/not started; do not invent an unreachable cross-product. Test both watchdog-enabled and disabled pipes. Refuse while upstream supplies no further chunk; vary cancellation resolving, rejecting and remaining pending.                                                              | Policy abort reaches the provider-facing controller immediately, stops any drain timer and new drain reads, invokes each reader owner's cancellation at most once, and does not wait to deliver one outer policy error. No inner success/error terminal or client-disconnect/provider-health write replaces the refusal. After pending reads settle, locks/finalizers release once. Discarded guard payload charge is zero even if physical cancellation remains pending. Matching allowed handoff controls retain normal grace; monitor policy/evaluator/limit events do not fire policy abort.                                               |
| T16 response wrapper identity         | Enforcing-only refusal arms: exercise restoration rebuild, immutable-header telemetry, admission SSE wrapper, keepalive fast/slow paths and required-key wrapper. Return the slow route Response before handler settlement, then latch the shared state and bind the actual handler response; separately latch during a later body read. Monitor control: drive the same wrapper sequence, fast/slow timing and violating or inspection-failure inputs without fabricating a refusal. | Enforcing: before refusal no wrapper is locally refused; afterward all bound wrappers yield the same reason outside async-local scope, while unrelated/provider-only controls do not. No denied tool and at most one policy error reaches the client, including JSON-to-SSE conversion after early header commit. Monitor: getLocalToolRefusalReason stays undefined, no policy abort fires, status/headers and all available bytes match the same boundary input exactly. In both modes admission/vault/request ownership releases once at its real EOF/error/cancel owner; policy cancellation cannot close the outer transport prematurely. |

Real-path integration must drive `interceptToolCalls`, `executeServerOwned`,
`handleToolCallExecution`, `runServerOwnedToolLoop` (mixed and all-server), and the actual
`handleChat`/HTTP route finalization seams using local deterministic provider responses. Include the
production `createDetokenizeSseTransform`, `RequestTokenVault`, JSON restoration and
`wrapReadableStreamWithFinalize`/`pipeWithDisconnect`, not identity substitutes. Matched restored
benign/sensitive controls cover execution and client output separately, with no original value sent
upstream or retained in guard diagnostics. Enabled JSON restores ordinary quotes, backslashes,
non-ASCII values, arguments/partial_json and opaque fields exactly as the old code; malformed JSON
keeps the original-text fallback in monitor and off controls; an enforcing final check returns the
sanitized inspection error after bounded restoration handling. No-vault controls exercise the final
reader, and mode-off/exempt controls prove the new bounds are not installed when disabled. Check
exact-at/one-over byte boundaries, UTF-8 and expansion boundaries, pre-read and restore-stage
stalls, and cancellation while a read is pending. Large fixtures use synthetic values, never
personal data.

Sidecar/self-hosted success routes independently verify final output, original workspace hints, the
gate's resolved key metadata, exactly one already-existing policy/counter invocation and no added
authorization call. Drive Messages through `tryBifrostFastPath` and `postHandler`, not only the
gate helper: an admitted sidecar Response carries both the internal admission marker and exact key
metadata into the final helper; a gate rejection returns unchanged with no final-helper call; a
native fallback carries neither marker nor stale key metadata. Include an admitted request whose
key metadata is null so presence testing cannot substitute for the admission marker. Baseline
Bifrost 5xx fallback remains a separate control with its existing call count. Quota recovery returns the same local refusal object; a normal eligible quota failure still
yields its tool-free ticket. Early-committed keepalive cases observe the route's actual SSE bytes,
no second error terminal, and the documented JSON-to-error transport conversion rather than
asserting an impossible post-header HTTP 403. Admission/attempt/vault and guard reservations settle
at their actual lifecycle owners. Exercise abort, source error, clean EOF, no-new-chunk timer expiry
and tool-handoff grace on/off with the real wrappers. Provider-hosted execution and transports other
than the covered Responses WebSocket bridge remain exclusions, not unrun tests owed by this PR.

For each changed behavioral guard, withdraw the real fix or its complete relevant branch in an
isolated candidate copy, observe the corresponding test fail, restore it and observe pass. Keep the
mutation location, applied diff, executed test, exit code and raw output. A failed import, parser
error or unrelated sibling refusal does not prove the intended guard. Group equivalent mechanisms
where justified; do not invent a fake alternate implementation solely for the test.

## Literature and source basis

- OpenAI, [Function calling](https://developers.openai.com/api/docs/guides/function-calling),
  retrieved 2026-12-11: function-call arguments stream as deltas; custom tools carry free-form text,
  so JSON-only inspection is insufficient. The OpenAI Node SDK's generated Responses definitions
  provide distinct item, call and sequence fields; these identities must not be conflated.
- Anthropic, [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming),
  retrieved 2026-12-11, sections Event types and Input JSON delta: accumulate partial JSON until
  block stop; block indices connect deltas to final content; unknown event types can be added. This
  supports explicit closure checks and graceful non-tool extension handling, not trusting arbitrary
  new tool carriers.
- Node.js, [Web Streams API](https://nodejs.org/api/webstreams.html), retrieved 2026-12-11: piping
  propagates cancellation/errors unless explicitly prevented and TransformStream writes are subject
  to backpressure. The installed Node runtime is v24.18.0. The refreshed literature check obtained
  no relevant Context7 result; the earlier HTTP 401 remains a separate failed retrieval, not
  contract verification.
- Hugging Face [SafeAgents](https://github.com/huggingface/safeagents), 464 stars, last push
  2026-12-09 as observed during intake: its rewrite module is a reference for separating a tool
  representation from policy. It is not adopted as a dependency and its unsupported shapes are not
  evidence of protocol completeness here. [atif-scan](https://github.com/huggingface/atif-scan), 56
  stars, last push 2026-11-26, is adjacent offline scanning work, not the online execution gate.
- OmniRoute [RFC #21105](https://github.com/cheaper-inference/OmniRoute/issues/21105) and
  [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417) are proposals, not
  maintainer approval. Local baseline sources are `base.ts`, `registry.ts`,
  `requestTokenVaultScope.ts`, `interception.ts`, `serverOwnedToolLoop.ts`,
  `serverOwnedToolLoopWire.ts` and the three HTTP route handlers. The existing generic registry
  fails open and the existing vault restores at the `handleChat` exit; neither alone satisfies this
  design.

- MDN, [ReadableStream.tee()](https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream/tee),
  retrieved 2026-12-12: the slower branch can queue unread data without a limit. This supports
  one-reader ownership and bounded replay rather than clone/tee auditing. It does not prescribe any
  numeric budget.
- [CaMeL](https://arxiv.org/abs/2503.18813) studies capability-based control and data-flow
  separation. This design adopts neither its capability enforcement nor its security proof. Its
  conclusions do not establish the soundness of lexical command/path matching, symlink-race handling
  or indirect scripts.

The four-channel intake searched Exa, Tavily, Firecrawl and Context7. The owner accepted the
literature gate on 2026-12-12 with three discovery routes plus the Node.js/MDN stream references and
no relevant Context7 hit. That acceptance permits design admission and implementation verification;
it is not a product-test result or a claim that any paper proves the resource constants. Discovery
snippets were not treated as executed implementation evidence. No paper's reported attack rate is
claimed reproduced. The submitted draft's prior Responses probe preserved event count but changed
order from `0..11` to `0,3,4,5,6,7,8,1,2,9,10,11`; the ordered queue acceptance case addresses that
specific demonstrated defect rather than asserting a universal exploit-prevention rate.

## Completion and limits

The implementation adds `src/shared/constants/featureFlags/INBOUND_TOOL_GUARD_MODE.ts` with enum
values `off`, `monitor`, `block`, `neutralize` and default `off`. Run the existing
`scripts/dev/gen-feature-flags.mjs` through `gen:feature-flags` to regenerate
`src/shared/constants/featureFlags/index.ts`; `featureFlagDefinitions.ts` consumes that index. This
generator does not write the Markdown flag catalog. Update the English row in
`docs/reference/FEATURE_FLAGS.md` and verify its category/type/default/restart hint with
`tests/unit/feature-flags-doc-sync-static.test.ts` and its existing
`tests/helpers/featureFlagCatalogInvariants.ts` helper. Do not create a second registry or
hand-maintain a flag total. These are required implementation checks, not a claim that a newly added
flag or its CI has already passed.

Update `docs/reference/ENVIRONMENT.md` and `docs/security/GUARDRAILS.md` for operator discovery,
mode-specific degradation/refusal, privacy limits and route coverage. The working `docs/README.md`
already contains the contract link; verify it against this file and preserve it. Only English
documentation is changed; no agent-instruction or translated mirror change is needed. Mode off
retains all existing PII exemptions and behavior. Monitor preserves the existing PII path and has no
guard-induced resource rejection. Enforcing modes add the bounded read/restore refusal rules without
changing restoration eligibility.

The operator checklist must distinguish installation from activation: verify the deployed version
and shared WebSocket artifact, confirm the effective flag defaults off, exercise an isolated monitor
sample without byte changes, and obtain explicit approval before enabling an enforcing mode on a
live service. Verify new requests observe the chosen value and in-flight requests keep their
captured value. Disabling uses off for new requests and does not rewrite an active request's
snapshot. No production activation is part of the design review.

Design admission requires an independent same-revision check of the execution/output boundaries,
policy outcomes, source joins and acceptance teeth. Code delivery then requires the implemented
G1-G5 groups, real-path and withdrawal evidence, applicable static gates and independent
final-candidate review. These are separate stages; this document does not report them as passed.

Residual limits include lexical-only paths and symlink races, indirect script execution and
arbitrary command-language semantics, unrecognized custom-tool meaning, caller-chosen
scope/exemptions, provider-hosted side effects and transports other than the explicitly covered
HTTP/SSE and Responses WebSocket paths. Use actual client sandboxing, permissions and approvals for
stronger guarantees. The guard must document these limits rather than call itself a zero-trust
firewall or filesystem sandbox.
