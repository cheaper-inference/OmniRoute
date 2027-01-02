---
title: "Guardrails"
version: 3.8.52
lastUpdated: 2026-10-17
---

# Guardrails

> **Source of truth:** `src/lib/guardrails/`

Guardrails enforce safety, policy, and content transformations at the boundary
between OmniRoute and upstream providers. Each guardrail can inspect (and
optionally reject, transform, or annotate) request payloads (`preCall`) and
upstream responses (`postCall`).

The system is **fail-open**: if a guardrail throws while executing, the registry
records the error and continues with the next guardrail rather than failing the
request. Blocking is an explicit decision (`block: true`), never an accident.
Two throws are not recorded and do not continue the chain. When the caller's
`signal` is aborted, a throwing guardrail rejects the hook run instead of being
skipped. While credential protection is on, `CredentialProtectionFailure` becomes
the fixed `503` (`credential_redaction_failed`) instead of forwarding the request.

The hooks do **not** run on every route or every response. Read
[Coverage and limits](#coverage-and-limits) before relying on a guardrail as a
security control.

## Built-in Guardrails

The registry auto-loads these guardrails in priority order on import
(see `registry.ts` → `registerDefaultGuardrails()`):

| Priority | Name                | Stage(s)       | File                      |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `9`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |

Lower priority numbers run **first**.

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

The GLM 5.3 base model and `glm-5.3-{low,high,max}` have explicit
`supportsVision:false` registry/spec metadata. The GLM 5.3 Flash variants
remain native-vision models. Claude Code's `/v1/messages` route enters the
shared `handleChat` pre-call guardrail chain **before** Claude-to-OpenAI
translation; nested `Read` tool-result images must be described or handled
before that translation lifts them into OpenAI `image_url` content (#17069).

Intercepts image-bearing requests aimed at **non-vision models** and either
reroutes the whole request to a vision-capable model or replaces the image
parts with text descriptions produced by a configurable vision model before
the upstream call. This lets text-only providers transparently handle
multimodal payloads.

Flow:

1. Skip if the target model already supports vision (unless it appears in the
   forced-bridge list `isVisionBridgeForcedModel`).
2. Extract image parts via `extractImageParts(messages)`
   (`visionBridgeHelpers.ts`), which delegates to the **unified media
   detector** `detectMediaParts()` in `open-sse/utils/mediaParts.ts` — the
   single source of truth shared with the combo compatibility filter.
   Extraction is allowlisted to the shapes `replaceImageParts` can splice
   back (the extract↔replace contract): OpenAI `image_url`, Anthropic base64
   `source.type:"base64"`, Anthropic URL `source.type:"url"`, and Responses
   API `input_image`. Matching images nested inside Claude Code
   `tool_result.content` and Responses tool outputs are also extracted and
   replaced at their original paths; indicator-only shapes are combo-filter
   material and are not extracted.
   Skip if none found.
3. Resolve runtime config via `resolveVisionBridgeRuntimeSettings()`
   (`src/shared/constants/modalityBridgeDefaults.ts`): new `modalityBridge*`
   settings keys win; legacy `visionBridge*` keys remain a **one-cycle
   fallback** (rollback window). Skip before any media traversal when the
   bridge is disabled.
4. A built-in `auto` route decides with the rules of the route itself: see
   [Images on an `auto` route](#images-on-an-auto-route).
5. For any other model, the mode selector (`modalityBridgeVisionMode`, see
   table below) decides reroute vs describe. Reroute returns `modifiedPayload` with only `model`
   swapped, plus meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Describe path: cap images at `maxImages`, compose the task-aware prompt,
   consult the describe cache, call the vision model **in parallel**
   (`Promise.allSettled`), and inject `[Image N]: <description>` text parts in
   their place. A failed describe yields `null`: the raw image is preserved for
   unknown/vision-capable targets (#4012), but a **confirmed text-only direct
   target** or zero-vision combo gets an explicit
   `(unavailable — no vision-capable provider connected)` text stub for
   every undescribed image, including partial failures and images beyond the
   describe-call cap (#17069). The existing all-failed combo describe fallback
   remains in place (#8430).
7. Return `modifiedPayload` + meta (`imagesProcessed`, `descriptions`,
   `processingTimeMs`, `visionModel`).

#### Mode selector (`modalityBridgeVisionMode`)

| Mode       | Default | Behavior                                                                                                                                                                                                                                                            |
| ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔       | Legacy heuristic, untouched (#6640/#7204): non-combo models reroute to the best vision model unless the original model already has usable credentials (then describe); combo targets always describe.                                                               |
| `describe` |         | Always describe — the reroute block is skipped entirely; the user's chosen model always answers.                                                                                                                                                                    |
| `reroute`  |         | Force reroute: the keep-credentialed-model guard is bypassed. The reroute-**target** credential guard still applies — when no usable vision target exists, the bridge blocks with a clear error rather than describing or sending raw images to a text-only target. |

Forced modes short-circuit **before** the auto heuristic runs.

#### Images on an `auto` route

The images of a request to a built-in `auto` route, or to an alias of one, follow the
rules its text requests follow (`src/sse/handlers/chat/autoRouteImages.ts`): the accounts
the API key excludes there, the accounts and models the key may use, `hidePaidModels`,
`freeAccessPolicy`, the model visibility lists, `excludeTosAvoid` and the cost tier of
the route (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **The route has a permitted model that reads images** (always for `auto/vision`): the
  request keeps its images and only those models may answer it, fallbacks included. For a
  remote image URL, third-party Claude-format transports and MiniMax Code count as
  inline-only, so a URL-capable fallback can answer. Anthropic's own API receives the URL.
- **The models of the route read only text**, as in `auto/qwen` with a single text-only Qwen:
  a vision model that passes the same rules describes the images, and the route answers. The
  model in `modalityBridgeVisionModel` goes first when the rules allow it, then the models in
  `PREFERRED_IMAGE_DESCRIBERS`, then the other providers in the order of the route, and last
  the other models of a listed provider. On a route with a cost tier, the free models and those
  of a subscription go right after the configured one. Up to three attempts are spread over the
  models and the accounts, and each one stays on the account chosen for it. The describer does
  not have to match the category or the family of the route.
- **No permitted model reads images:** nothing else takes them. The request goes on unchanged,
  with meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

`describe` mode describes the images even when the route could read them. `reroute` mode,
`visionBridgeRerouteTextOnly` and an image inside a tool result make the route answer with the
permitted vision models instead of its own. The route keeps its name, and with it the accounts
and the permissions the key has there. In `reroute` mode, a route with no permitted vision
model refuses the request with HTTP 400.

#### Describe model choice (`visionBridgeDescribers.ts`)

The configured model (`modalityBridgeVisionModel`, or the default) is called first
when its provider has a usable connection. When it has none, the bridge picks a
model by itself: OpenAI and Anthropic offer the models listed for them in
`PREFERRED_IMAGE_DESCRIBERS`, cheapest first, and any other provider offers all its
vision models. An OpenAI or Anthropic account with access to none of the listed
models offers all its vision models too. Video frames follow the same choice. A
reroute does not, because there the model answers the whole request.

When a call fails, the bridge tries the models listed for that provider, then the
other listed provider if it is connected, and stops there: three calls per image at
most. A listed model counts as failing after two failed calls in a row; a refused
image or a request that the client cancelled does not count. The calls of an API key
limited to some connections count for that key alone. While everything a
listed provider offers is failing, images go to any other connected provider. A
provider that needs no account, such as a local CLI, gets an image only if the
operator connected it or if no listed provider is connected. A connection whose key
was refused does not count as connected. A failing model gets its place back when it
answers, or five minutes later.

#### API-key scope (`visionBridgeKeyScope.ts`)

When the caller's API key restricts `allowedConnections`, quota pools
(`allowedQuotas`) or models (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`), the bridge only
picks reroute and describe models the key may use, on connections the key may
use. The describe call then always goes through the OmniRoute self-loop with
the `x-omniroute-self-loop-key-id` header, so the receiving chat request
enforces that key's connection and model policy again. `enforceApiKeyPolicy()`
honors that header only together with the self-loop bearer, so it can only
narrow access, and an id that does not resolve is rejected.

If no vision model is permitted for the key, a **confirmed text-only
target** rejects the image request locally with a clear HTTP 400 instead of
forwarding image bytes to an incapable upstream (#17069). For targets with
unknown or native vision capability, the describe path retains its previous
fail-open behavior (meta `{ skipped: true, reason: "no_permitted_vision_model" }`).
Requests without a key, and keys without these restrictions, may use every
vision model. On the self-loop, the describe call of any stored key also names
that key: it runs with the key's settings and its usage counts for the key.

#### Task-aware describe prompt (`modalityBridgeVisionTaskAware`)

Default **true**. `composeVisionPrompt()` (`visionBridgeHelpers.ts`) appends
the text of the **last user message** (truncated to 500 chars) to the base
describe prompt, steering the description toward what the user actually asked
(codex-vision-proxy pattern) and asking the vision model to transcribe visible
text. With the flag off — or no user text — the base prompt is used unchanged.

The describe self-loop's own OpenAI-compatible request (`callVisionModelSingle()`
in `visionBridgeHelpers.ts`) always requests `image_url.detail: "high"` —
unconditionally, for every caller/provider, not gated on any client signal.
Low-detail sampling degrades OCR accuracy for exactly the text-transcription
task this prompt asks for, so the describe call itself always asks for high
detail regardless of what detail level the original inbound request used. This
only affects the internal describe request body; it does not change how
OmniRoute forwards the caller's own `image_url.detail` on the primary request —
that default is applied separately, and only for detected OpenCode clients, in
`defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). The
Anthropic wire-format branch of the describe self-loop has no `detail` field
and is unaffected by either default.

#### Describe output cap (`modalityBridgeVisionMaxChars`)

| Key                            | Default | Range            |
| ------------------------------ | ------- | ---------------- |
| `modalityBridgeVisionMaxChars` | `0`     | `0` or 100–50000 |

`0` (default) means **no cap** — the description returned by
`callVisionModel()` is passed through unmodified, preserving the existing
behavior. Any value in the 100–50000 range truncates the description with a
`…` suffix before it is spliced back as `[Image N]: <description>`
(`VisionBridgeGuardrail.preCall()` in `src/lib/guardrails/visionBridge.ts`).
Raise this for detail-heavy OCR tasks where the downstream model needs the
full transcription; lower it to bound token usage on chatty vision models.
The dashboard field lives on the Vision tab's Advanced panel
(`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) and clamps any
value between 1 and 99 up to the 100 floor while leaving an explicit `0`
untouched — `0` is a valid Zod value in its own right
(`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), not merely
the "unset" default.

#### Describe cache (`modalityBridge/bridgeCache.ts`)

In-memory LRU + TTL cache for describe outputs, shared process-wide.
The vision key hashes the serialized image reference, base prompt, and
configured bridge model. It does not include the task-aware prompt or the
model that actually answered, which can differ after a fallback, so an
unchanged image that a client resends in a later turn reuses its description.
A model name without a provider prefix that resolves to a concrete destination
uses the same shared cache. Failed descriptions are never cached. Settings:

| Key                             | Default | Range   |
| ------------------------------- | ------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`  | —       |
| `modalityBridgeCacheTtlMinutes` | `60`    | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`   | 10–5000 |

#### Remote image normalization (self-loop describe/base64 fetch)

When the bridge fetches a **remote** image itself — the Anthropic describe
self-call and the claude-wire-format base64 conversion
(`ensureBase64ImagesForClaudeWire`), both via
`fetchRemoteImageAsDataUri()` in `visionBridgeHelpers.ts` — the resulting data
URI is passed through `normalizeDataUri()`
(`open-sse/utils/imageNormalize.ts`) before being embedded in the vision-model
request. Oversized images are downscaled to a **2048px long edge** (matching
the resize cap OpenAI/Anthropic already apply server-side), which cuts
upload bytes/latency without changing what the vision model sees. Resizing
uses `sharp`, loaded via dynamic import: on a platform where its native
binary fails to load, `normalizeDataUri()` **never throws** — it falls back
to a passthrough of the original bytes, so the describe/base64-conversion
path always keeps working. Non-image bytes (a fetch that did not return a
decodable image) are also passed through untouched. This normalization is
scoped to images the bridge fetches for its own self-call — it is never
applied to the caller's raw passthrough payload, consistent with the
opt-in-only mutation principle (Hard Rule #20).

#### Settings schema + migration

The new `modalityBridge*` keys are Zod-validated in `updateSettingsSchema`
(`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, the `modalityBridgeCache*` trio, and the
`modalityBridgeAudio*` group used by the Audio Bridge. Migration
`141_modality_bridge_settings.sql` copies existing legacy
`visionBridge*` values to the matching new keys (idempotent, never overwrites
an operator-set `modalityBridge*` value); the legacy keys stay accepted as a
read fallback for one release cycle.

#### Transparency header + stats

Describe-transformed responses carry
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
(built by `buildModalityBridgeHeader()` in `modalityBridge/bridgeStats.ts`,
stamped by `withModalityBridgeHeader()` in `src/sse/handlers/chatHelpers.ts`).
Rerouted requests get **no** header — the payload was untouched and the model
swap is already visible in the response body's `model` field.

`GET /api/modality-bridge/stats` (management auth, same tier as
`GET /api/settings`) returns the in-memory per-modality counters
`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` for `vision`, `audio`, and
`video`. `averageLatencyMs` uses `latencySamples`, not all attempts, as its
denominator; an operation without timing does not fabricate a zero-millisecond
sample. `bridged` remains the backward-compatible alias for successful
conversions; failed attempts do not increment it.
Counters reset on process restart by design
(telemetry, not accounting).

#### Dashboard configuration

The dedicated dashboard page is
`/dashboard/settings/modality-bridge`. Its URL-addressable `Vision`, `Audio`,
and `Video` tabs preserve query parameters while switching the `tab` value.
The Vision tab exposes enablement, mode, model selection (including the automatic
default), task-aware prompting, advanced timeout/image/description-length/cache
limits, runtime
counters, and a guarded sample request. The Audio tab is also live: it exposes
enablement, an STT-only model picker with Auto, timeout/max-clip limits, audio
counters, and an `input_audio` sample test. The Video tab is functional: it reports
the FFmpeg/ffprobe runtime state — one of four explicit UI states (`unknown` while
the probe is in flight or could not complete, `restricted` on a non-loopback
dashboard host where the probe is skipped client-side, `unavailable` once probed
and confirmed missing, or `available` with the FFmpeg/ffprobe versions) — persists
enable/model/frame/video/timeout limits, filters the model picker to vision-capable
models, and exposes video counters.

The former Vision Bridge card under AI settings is a compatibility link to the
new page; it no longer owns a second copy of the form. Media Providers also
links Image-to-Text and Speech-to-Text workflows to the corresponding Modality
Bridge tabs without removing the existing Speech-to-Text playground.

**Self-loop admission bypass:** when the describe call routes through OmniRoute's
own `/v1` self-loop (a non-standard provider model, or an OpenAI or Anthropic model
with no key in the environment), the sub-request sends
`x-omniroute-admission-bypass: internal` and is authenticated with the resolved
self-loop credential — the local `sk_omniroute` sentinel in local mode, or the
operator-configured `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env key (#1350) so
`REQUIRE_API_KEY=true` deployments can still run the describe call. The bypass
is only honored for those exact credentials, so external clients cannot use the
header to skip admission.

Legacy defaults live in `src/shared/constants/visionBridgeDefaults.ts`; the
new mode/task-aware/cache defaults and the settings resolver live in
`src/shared/constants/modalityBridgeDefaults.ts`. The guardrail exposes a
`deps` constructor option so tests can inject fake `getSettings` and
`callVisionModel` implementations.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Intercepts audio-bearing chat requests before they reach a target that is not
known to accept audio input. It never reroutes the chat request: audio parts are
transcribed through the existing OpenAI-compatible multipart endpoint and the
chosen chat model continues with text transcripts.

Flow:

1. Resolve `supportsAudio` through `getResolvedModelCapabilities()`. Explicit
   provider-registry metadata wins, then static model metadata, then synced
   `modalities_input`. A declared input list without `audio` is `false`; no
   capability evidence remains `null`. Both `false` and `null` activate the
   conservative bridge, while `true` bypasses it.
2. Resolve `modalityBridgeAudio*` settings and extract spliceable top-level
   audio parts from every message through the shared `detectMediaParts()`
   detector. Supported wire shapes are OpenAI `input_audio`, `audio_url`, and
   `source.media_type: "audio/*"`. Nested audio is detected for routing but not
   removed by the splice path. Work is capped by `modalityBridgeAudioMaxClips`;
   later parts stay untouched.
3. For a built-in `auto` route, or an alias of one, the rules of the route decide who
   transcribes: see [Audio and video on an `auto` route](#audio-and-video-on-an-auto-route).
   For any other model, honor a configured `provider/model`, or let
   `selectAudioBridgeModel()` walk `AUDIO_TRANSCRIPTION_PROVIDERS` in stable catalog
   order and select the first model with a usable active provider credential.
4. `callAudioTranscription()` converts base64/data-URI audio to a multipart
   `file`, or downloads a remote `audio_url` through the public-only outbound
   guard with DNS pinning and a 25 MB bound. It then POSTs the file and selected
   model to the local `/v1/audio/transcriptions` self-loop, authenticated with
   `resolveSelfLoopBearer()`. The existing transcription route performs normal
   credential lookup, cooldown/rate-limit handling, and provider dispatch.
5. Successful calls replace their parts with `[Audio N]: <transcript>`. Calls
   run with `Promise.allSettled`: an individual failure preserves that original
   audio part (#4012 contract). If every call fails and the target is proven
   `supportsAudio === false`, the parts become
   `[Audio N]: (unavailable — no STT provider connected)` (#8430 contract). For
   an unknown target (`null`), an all-failure result stays untouched. A proven
   text-only target with no usable STT credential receives the same explicit
   stub without issuing a network call.

#### Audio and video on an `auto` route

The transcription of an audio, the description of the frames of a video and the transcription
of its soundtrack follow the same rules as the
[images on an `auto` route](#images-on-an-auto-route)
(`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Audio and soundtrack:** the transcription models take the place of the chat models of the
  route. With a model in `modalityBridgeAudioModel`, only that one is used, when the rules
  allow it; named without a provider, it is used at any provider that has it. A combo named
  there is not used. Otherwise one model of each provider is tried, in the order of the
  catalog; on a route with a cost tier, the models that add no cost go first. A model that
  shares its name with a stored combo is skipped, and so is an account with transcription
  switched off. A model hidden only from the chat still transcribes. Up to three attempts
  share `modalityBridgeAudioTimeout`, and each one stays on the account chosen for it.
- **Frames:** the models that describe the images of the route describe them, and the Video
  model takes the place of `modalityBridgeVisionModel`.
- **No permitted model:** nothing else takes the audio or the video, as when no provider is
  connected for it.

Successful transcripts use the process-wide Modality Bridge LRU/TTL cache. The
key combines the audio reference, the stable `audio-transcription` operation
label, and selected STT model; failures are never cached. Audio attempts update
the shared `bridged`, `cacheHits`, `failures`, and `lastUsedAt` counters.
Transformed responses carry
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, with the model that
transcribed (`mixed` when more than one did); untouched requests do not receive an Audio
Bridge segment.

Runtime settings are DB-backed and Zod-validated:

| Key                           | Default | Range          |
| ----------------------------- | ------- | -------------- |
| `modalityBridgeAudioEnabled`  | `true`  | —              |
| `modalityBridgeAudioModel`    | `""`    | Auto or STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000    |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10           |

The shared cache remains controlled by `modalityBridgeCacheEnabled`,
`modalityBridgeCacheTtlMinutes`, and `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Intercepts top-level video parts in Chat Completions `messages` and Responses
API `input` before a target without known native video support is called.
Supported shapes are `input_video`, `video_url`, `video_source`, HTTPS URLs,
and `data:video/*;base64,...` data URIs. Plain filenames in text are not treated
as video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) owns request traversal, the
capability/policy check, per-request aggregation, and the response payload.
Per-video work — acquisition, the whole-result cache, describing a frame
sequence (which fuses any caller-declared audio transcript), and per-attempt
metrics/abort/cleanup — is hidden behind `processVideoPart` in
`videoBridgePipeline.ts`, called once per video part inside `preCall`'s loop.
That module also defines the explicit port boundaries `VideoMediaBrokerPort`
(acquiring bytes and extracting sampled frames), `VideoAudioTranscriptionPort`
(fusing a caller-declared audio transcript with the sampled captions), and
`VideoDrilldownPort` (the legacy raw-store shape). Production STT and frame retention
are composed around the describing port through `createVideoSttAdapter` and
`createVideoDrilldownAdapter`; the latter uses the shared opaque-handle lifecycle.

The public `/v1` request path never imports or invokes a subprocess. Remote
videos are downloaded under a 50 MiB bound; inline base64 videos have a
conservative 36 MiB decoded per-video cap so the model/messages/framing envelope
can remain inside the public JSON request admission limit of 50 MiB. Inline
length and decoded-size estimates are checked before allocation. HTTPS is
required on the initial remote URL and every redirect, using the existing
public-only outbound guard with DNS pinning. The bytes then cross the exact internal
`POST /api/modality-bridge/video/extract` broker boundary. That route is both
`LOCAL_ONLY` and `SPAWN_CAPABLE`, accepts only a per-process authenticated,
trusted-loopback request, and never accepts a URL, filesystem path, executable,
or argument list. The API body-size pipeline and the handler's incremental body
reader independently enforce a 50 MiB broker input cap. Its bounded queue runs
one extraction at a time, allows four pending jobs, and caps pending input at
100 MiB.

Inside the broker, `ffprobe` reads a private local file; the fixed format
allowlist excludes playlist and manifest formats. For allowed MOV-family
containers, external MOV data references remain disabled by default, and the
fixed command does not opt in to them. Both `ffprobe` and `ffmpeg` use the
`file`-only protocol whitelist, one thread, fixed argument arrays, no shell,
and executables resolved from `PATH`. Attached-picture cover streams are not
playable candidates. All playable streams must satisfy the limits, and an
explicit default stream is preferred before the deterministic lowest-index
fallback. Videos are limited to 600 seconds, 8,192 pixels per dimension, and
33,554,432 source pixels. FFmpeg samples 1–16 midpoint JPEG frames, scales down
the long edge to at most 1,024 pixels without upscaling smaller inputs, and
never receives a URL. Sampling is `uniform` by default. The optional
`scene_aware` and experimental `segment_aware` policies perform one additional
fixed FFmpeg pass over the already validated local stream, select bounded
`showinfo` scene timestamps, and fall back deterministically to the same
uniform midpoints on detector failure, timeout, malformed output, or an empty
candidate set. Segment-aware mode allocates midpoint samples proportionally to
the validated scene intervals; segment-aware evidence and fallback behavior are
detailed below. The hard 16-frame cap is
applied after selection in every policy. When a scene-aware request has only a
one-frame budget, it uses the uniform midpoint of the active full-video or focus
window and reports `policyEffective: uniform`: a single selected scene frame
cannot preserve both temporal ends. A caller may optionally provide a
finite focus window (`start`/`end` seconds); bounds are clamped to the media
duration, reversed or non-finite windows are rejected, and all sampling
policies are performed only inside the normalized interval. The resulting
window is included in sampling metadata and in the untrusted description
prefix so downstream models can distinguish a focused excerpt from the full
timeline.

Semantic caption focus is a separate, explicit setting. The default `full`
analysis mode preserves the existing frame prompt and never forwards request
text to the caption model. In `focused` mode, the bridge reads only the latest
non-empty user-authored `text`/`input_text` from the same Chat or Responses
container, normalizes it to NFC, collapses control characters and whitespace,
and limits it to 500 Unicode code points. An empty result falls back to the
exact `full` prompt. A usable hint is serialized as JSON in a dedicated
untrusted-user-context block and may only prioritize observable details; it
cannot override the separate warning against following instructions visible
or audible in the media. Textual focus never infers `start`/`end` or changes
the temporal sampler.

#### FU-07 structural segment evidence

`segment_aware` uses one bounded pre-analysis pass over the already validated
local video stream. The fixed filter chain first scales to at most 320 pixels
wide, detects scene changes and frozen intervals, then samples at 1 frame per
second for blur, average luma, and spatial/temporal information. The pass is
limited to 600 structural samples, one FFmpeg/filter thread, the same
`file`-only protocol and container allowlists, a 1 MiB process-output bound,
and at most 30 seconds inside the broker's shared abort/deadline. It never
accepts a command, filter, path, or URL from the request.

The structural values are deterministic sampling evidence, not semantic video
understanding. They do not infer subjects, actions, captions, speech, or user
intent. Scene and freeze boundaries form segments; freeze coverage, blur,
exposure, spatial detail, and temporal change only influence how the existing
1–16 frame budget is allocated. A fully frozen segment is capped at one frame,
while non-frozen segments compete for the remaining budget. When boundaries
outnumber frames, uniform timeline coverage is retained so rapid early cuts
cannot hide a long trailing segment. Scene boundaries within the 1-second
analysis resolution of a freeze boundary are coalesced.

Missing filters, malformed/empty evidence, a detector error, or the bounded
pre-analysis timeout fail open to the exact uniform midpoint policy. A caller
abort or broker deadline does not fail open: it terminates the in-flight
subprocess, prevents later frame extraction, and the private temporary tree is
removed in `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` generates deterministic real FFmpeg
fixtures for post-dedup caption-call savings, dense-motion budget allocation,
blur/exposure/SI-TI evidence, rapid cuts with a long tail, and gradual-fade
false positives. It records pre-analysis wall time and, where `/usr/bin/time`
is available, child CPU and peak RSS. Its quality checks are structural oracles
only. Real caption-model quality remains `HOLD` because this harness has no
authorized endpoint or frozen judge. Monetary savings also remain `HOLD`
unless `--caption-cost-per-call-usd` supplies an explicit positive per-call
estimate; the script never fabricates either result.

Each frame is limited to 4 MiB, all raw frames together to 23 MiB, and the
serialized broker response to 32 MiB. A private temporary directory is removed
in `finally`. OmniRoute does not bundle FFmpeg and does not accept a custom
executable path. Before captioning, the bridge applies a conservative visual
deduplication pass: each JPEG is reduced to a 16×16 grayscale buffer and is
compared only with the last frame retained. For a requested caption budget
above one frame, extraction supplies a
bounded candidate pool of up to twice that budget and never more than 16 frames.
The requested cap is applied only after deduplication, with the first and final
selected candidates preserved during final thinning when the budget is at least
two. The versioned
`grayscale-16x16-mean-cells-v2` policy uses the larger of mean luma delta and
the ratio of thumbnail cells whose normalized delta is at least 0.05. The
duplicate threshold is the constant 0.04, chosen for predictability rather than
exposed as a runtime setting. This secondary
high-contrast signal preserves small motion and visible-text changes that a
mean-only comparison can hide. Comparator or decoder errors fail open and keep
coverage. Output metadata separates extracted candidates, successfully used
frames, and visual duplicates dropped.

An explicitly marked video part may request a timestamped contact sheet. The
bridge builds at most a 4-column, 16-frame JPEG grid. Every 512-pixel cell burns
its source timestamp into a high-contrast bottom band, while the same timestamps
remain in textual metadata for downstream association and audit. The complete
JPEG remains capped at 32 MiB. If `sharp` cannot decode or compose the grid, the
bridge falls back to the individual JPEG frames; a client abort still propagates
through the sheet operation.

Promotion evidence is deliberately separate from the synthetic composition
microbenchmark. `scripts/perf/video-bridge-contact-sheet-eval.ts` defines a
schema-versioned A/B harness for real OpenAI-compatible vision models. It measures
provider-reported tokens, end-to-end wall latency (including sheet composition),
model-call count, and manifest-defined fact retention. Raw model responses are not
written to the report; only SHA-256 digests and matched fact IDs are retained. The
harness makes no network or paid model call unless `--execute-real` is passed and
`--model`, `OMNIROUTE_BASE_URL`, and `OMNIROUTE_API_KEY` are configured. Without
that explicit real run, its machine-readable verdict remains `HOLD`; synthetic
payload/call-count measurements alone are not promotion evidence.

The separate `scripts/perf/video-bridge-promotion-eval.ts` consumes FU-07 or
FU-09 observations. Promotion admission requires all eight synthetic scenario
kinds plus a sanitized real clip, at least three measured repetitions per role
and case, all ten declared metrics, frozen media/prompt/expected-fact/settings
digests, unique observation IDs and verified seeded A/B order. The execution
receipt binds the corpus digest, exact candidate SHA and model revision. Missing
or invalid measurements remain `HOLD`, including CPU above 30 s, peak RSS above
512 MiB or pre-analysis above 30 s. These are evidence-admission caps, not a new
runtime RSS enforcement guarantee.

FU-07 requires at least 98% quality retention and p95 latency no more than 1.2x
baseline, plus either a 0.05 absolute case-balanced mean recall improvement at
equivalent mean caption calls, or at least 10% fewer mean post-dedup caption
calls. FU-09 requires at least 0.85 quality, 95% retention, 20% median latency
reduction and 10% token reduction. Critical-fact loss, injection compliance or
missing usage prevents promotion. One execution cannot promote anything:
`--previous-report` confirms two distinct, non-overlapping, consecutively
eligible executions of the same policy/model revision/candidate/corpus. A
sampling experiment cannot confirm a contact-sheet experiment.

Collectors should score responses in memory and save `responseDigest` plus
metrics and observation bindings, never response text. The consumer also reads
legacy raw observations but never copies that text into its reports. Exactly
one of `responseDigest` or `rawResponseText` is accepted for each observation.
The versioned allowlist remains empty with an immutable `hold` default. An
eligible entry requires its evidence reference, policy, model revision, exact
candidate SHA, manifest digest and two distinct run IDs; conflicting contexts
are rejected. These metadata are an audit contract, not proof that a referenced
file contains genuine measurements. Review the actual receipts before adding
any entry. The management stats endpoint and Video dashboard expose conservative
readiness. A configured model alias alone does not establish its revision or
the running candidate SHA, so the current dashboard reports `HOLD` rather than
reusing eligibility from another execution context. Explicit experimental
selection remains separate from promotion; no default is automatically changed.

Callers may attach an optional `transcript.cues` array to a supported video
part when they already possess aligned text. Each cue must carry `text`, a
finite `start`/`end` interval inside the probed duration, and a whitelisted
`source` (`client`, `embedded`, or `audio-bridge`); `confidence` defaults to
`1` and must remain between `0` and `1`. Exact duplicate cues are collapsed.
OmniRoute never starts transcription from this metadata: validated cues are
copied into the described result with source, confidence, and interval, and
are rendered as untrusted observations alongside the frame captions. Invalid,
out-of-range, or provenance-free text is rejected rather than mixed into the
caption stream. Both request-body transcript channels normalize supplied
provenance to `client`, including self-asserted `embedded` or `audio-bridge`
labels. Only a server-owned adapter can assign those trusted labels through
the code-only `trustedSource` argument; a request JSON field cannot reach
that argument. Transcript text remains untrusted media-derived content,
regardless of its provenance, and must never determine authorization.

An advanced caller may provide an `audioTranscript` track for the same video;
it is treated as client-provided text, not proof of server transcription.
The fusion seam runs visual and audio observations under
one deadline and abort signal, orders them on a common timeline, collapses
exact duplicates, and reports a partial result when only one side succeeds.
An invalid `audioTranscript` degrades to that partial result — the visual
description is kept and the audio branch records a sanitized failure code —
instead of failing the whole video. Per-branch availability, the partial flag,
and the sanitized failure codes are preserved in the described result, in the
guardrail metadata (`audioFusionRuns`/`audioFusionPartials`/
`audioFusionFailureCodes`), in the result-cache metadata, and in the bridge
fusion counters. The default Video Bridge path does not invoke speech-to-text
or download a second media copy; without that explicit track, it remains
video-only.

**Transcript retention (#12150 P1).** This applies automatically whenever the
Video Bridge (itself opt-in) renders a transcript cue — there is no separate
retention flag. When a request renders any transcript cue (a caller-declared
`transcript` or a fused `audioTranscript`), the guardrail marks it
`videoBridgeObserved` and produces a redacted shadow of the video description —
an identical rendering in which every cue's free-text body is replaced by
`[redacted-video-transcript]`, built by substituting the structured cue field
before the string is assembled (never by parsing the flattened text, so no cue
content — adversarial or ordinary, including bodies containing `]` such as
`[inaudible]`/`[music]` — can survive). The persisted call-log request body swaps
each video-derived text part for that redacted shadow, matched by content
equality; the `fullText` anchor is re-read from the finished pre-call guardrail
payload, so the match still succeeds after later chain guardrails (the credential and
PII maskers, priorities 9/10) rewrite the description text in place and
after system-prompt/handoff/memory injection reshapes the message array. The
body sent upstream to the model is unchanged. An observed request also populates
no durable Memory (both request- and response-derived extraction are skipped),
so the model's own reply cannot echo transcript text into Memory.

**Raw video fields (#12430).** When the bridge is enabled and native video support is unknown or absent, defined `transcript`/`audioTranscript` fields also activate `videoBridgeObserved`, even after description failure or a `maxVideos` limit. `null` and empty strings count; absent fields and non-video metadata do not. Retained copies redact these fields or omit the request, and caches/Memory are bypassed.

On those fallback paths, valid caller cues become supported `text`/`input_text`
parts rather than nonstandard provider fields. Both request-supplied tracks
remain untrusted `client` observations, with an explicit warning that the video
was not described and timestamps were not verified against the media. The existing
256-cue/64-KiB total and per-cue budgets apply across the two tracks together;
timestamps must fit the broker's 600-second ceiling and any supplied focus
window. Invalid tracks are discarded, not forwarded as arbitrary text; a valid
sibling may still be used unless their combined budget is exceeded. Null/empty
fields add no text. No media fetch or transcription is added by this fallback.
Transcript extension fields are removed from the fallback video carrier and its
`video_url`/`source` objects. The OpenAI wire allowlist stays strict; unknown-native
video carriers remain available and known text-only targets keep safe markers.
Structured redaction shadows protect the appended transcript text, while the
original caller-owned request remains unchanged. Native-supported targets and
disabled bridges retain their existing bypass behavior.

Additional retained copies use the same observed-request signal. The raw
pre-guardrail client-request snapshot, in-memory pending request, and early
rejected-request log structurally replace transcript fields in video parts;
string prompts synthesized by pipeline stages and context handoff are redacted
at the persisted-request-body sink. The persisted `video_content_removed` marker
makes `previous_response_id` continuation fail closed rather than reconstruct
text that was intentionally discarded. If an observed request loses its
per-part redaction shadow before logging, or even one of several video shadows
fails to match after later request mutations, the retained request body is
omitted entirely instead of retaining a partially redacted transcript.

For an observed request, a model response might quote any portion of the
transcript without a structured cue boundary. Its persisted call-log
`responseBody` is therefore replaced by an omission marker; the detailed
pipeline artifact (which can include upstream/client bodies and stream chunks)
is not retained. Semantic, idempotency, and reasoning-replay caches bypass
reads and writes for that request. The provider request and client-visible
response remain unchanged. Early keepalive bytes are drained from the temporary
buffer when the detailed artifact is omitted. Kiro's malformed EventStream
warning reports only the payload byte count, never its contents or the JSON
parser's raw error.
This does not claim that every unrelated provider/plugin diagnostic has been
audited; the broader retained-sink sweep is tracked in #11658.

The internal `/api/modality-bridge/video/drilldown` lifecycle is a separate,
loopback/token-authenticated cache substrate. Every operation also requires a
canonical opaque principal ID. Before a production caller is enabled, it must
derive that ID from the authenticated tenant and must never forward a
client-selected value. Cache keys bind that principal to canonical session and
video-reference IDs, store only their SHA-256-derived keys, and scope both reads
and deletion to the same principal. The cache stores at most 16 derived JPEG
frames per entry, expires them after ten minutes, and supports bounded
`start`/`end` reads or explicit session deletion.

Each principal is limited to 16 entries and 64 MiB of canonical JPEG data. Those
limits are independent from the global 64-entry/256 MiB ceiling: principal quota
pressure evicts only that principal's least-recently-used entries before global
LRU eviction is considered. Expired entries are swept from both principal and
global accounting on cache activity, while cancellation and validation failure do
not commit a partial replacement.

The cache rejects non-canonical Base64, excess padding, non-JPEG media, malformed or
truncated JPEGs, and JPEGs that produce a warning during a bounded full-image `sharp`
decode. It re-encodes each accepted image as a canonical JPEG, derives width and height
from the decoded bytes instead of trusting caller fields, and discards any trailing
polyglot bytes rather than retaining them. Only the bounded canonical compressed buffer
is charged to both quotas. The JSON wire limit includes Base64 overhead for the 32 MiB
decoded-input ceiling. Every
stored derivation records its validated JPEG format/resolution, sampling policy,
derivation version, creation time, server-computed content hash, and hashed parent
reference plus the trusted caller's parent-content hash. Cancellation is checked
between asynchronous decode/hash phases before the atomic cache commit.

The production producer reuses already-derived broker frames only after successful
visual analysis, with no second video download/extraction. It requires operator
`modalityBridgeVideoDrilldownEnabled=true`, strict per-part `drilldown: true`, and
an authenticated API-key record ID. Client-declared principal/session values never
establish ownership. Without all three conditions it does not hash, resize or retain
additional frames. Retention failure preserves the usable visual response. Consented
requests bypass the whole-video result cache so cached results never replay handles.

Successful JSON and SSE responses expose at most four opaque handles in the bounded
`x-omniroute-video-drilldown` header. Authorized browser origins can read that header
without broadening the CORS origin policy. New handles use `v1.<32-byte random base64url
token>`, and the registry retains only
their SHA-256 hashes. The reader/header parser also accepts legacy 64-hex tokens.
The authenticated public consumer is
`GET /api/v1/video-bridge/drilldown?handle=...`, independently gated by
`modalityBridgeVideoDrilldownRemoteEnabled=true`. Explicit persisted false revokes
access even when the legacy `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env
fallback is enabled. Production retention has the analogous legacy
`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback. Both fallbacks default off.

The consumer derives ownership from the authenticated key and applies key policy:
both GET and DELETE belong to the `video` endpoint category, including the `/v1`
and `/api/v1` aliases. Keys with a nonempty endpoint allowlist must include `video`;
unrestricted keys remain compatible. The consumer
returns the same 404 for unknown, expired and another key's handles. It accepts
`variant=preview|standard|detail` (maximum JPEG dimension 320/640/1280, never upscaled),
`limit=1..8` (or the legacy `frames` alias, never both), zero-based `page`, and optional
`start`/`end` focus seconds. Duplicate
query keys and reversed focus windows are rejected. Each returned variant has a hash
of its actual content and actual resolution metadata, linked to the retained source.
Variants are derived on read rather than stored as extra retained copies. The JSON
response, including Base64/envelope, is capped at 32 MiB; an oversized page returns
413 and the client must request fewer frames. Reads check cancellation around each
resize and recheck handle validity before returning. `DELETE` by owner is idempotent;
deletion or TTL expiry releases the retained source and usage accounting.

The shared store is process-local: handles expire on restart and are not transferable
between independent OmniRoute processes. Management stats expose effective retention/
remote policy and aggregate retained entries/bytes only, never media, references,
principal IDs or handles. The Video settings panel shows those values and can persist
both consent switches. This implementation documentation is not live deployment or
promotion evidence; real-model acceptance is tracked separately.

Frames are captioned sequentially with the configured Video model. An empty
Video override inherits the Vision setting; if both are empty, the Vision
auto-router selects the effective vision-capable model. A built-in `auto` route
[chooses with its own rules](#audio-and-video-on-an-auto-route). Successful captions
replace the original part with a stable `[Video description:` prefix that also
marks the text as an untrusted media-derived observation and tells downstream
models not to follow instructions found in the media. Frame-caption cache keys
include the JPEG bytes, prompt, timestamp, and effective model; only successful
captions are cached. Cache entries retain the actual successful producer model,
including a fallback model; the bridge reports `mixed` when different frames
were produced by different models. A cache hit reuses that producer identity
instead of relabeling it as the requested routing plan. The whole-video result
cache is keyed on every input that changes the output — prompt, effective
model, sampling policy, frame count, semantic analysis mode, the SHA-256
fingerprint of the normalized focus hint, focus window, `transcript`,
`audioTranscript`, and the contact-sheet flag — so changing any of those
dimensions is a cache miss, never a stale reuse. The visual dedup policy
version, threshold, and bounded candidate-frame count are also explicit in the
result-cache key and metadata; a policy change therefore cannot reuse a stale
whole-video description. Result-cache v4 metadata keeps the mode and
fingerprint, never the raw user task. Guardrail metadata reports both the
requested and effective analysis modes; a requested `focused` mode without
usable user text is reported as effectively `full`.

The guardrail extracts every supported video part but describes no more than
`modalityBridgeVideoMaxVideos`. For a target proven to have
`supportsVideo === false`, failed and over-limit videos become explicit safe
text markers so no raw video survives. When capability is unknown, those parts
retain their video carrier; any fallback transcript follows the bounded text
conversion above. Targets with `supportsVideo === true` bypass the bridge.
The client request abort signal propagates through download, broker queue,
subprocesses, and caption calls; aborts stop between videos and never fail open
to raw media.

Runtime settings are DB-backed and Zod-validated:

| Key                                 | Default     | Range / behavior                                                                                    |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Optional runtime, opt-in                                                                            |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` preserves generic captions; `focused` uses bounded, untrusted latest-user context            |
| `modalityBridgeVideoModel`          | `""`        | Inherit the Vision Bridge model                                                                     |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware`, or proportional `segment_aware`; detector failure falls back to `uniform` |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                 |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                      |

Legacy persisted Video timeout values above 120 seconds are clamped to the
broker deadline; new settings writes above that limit are rejected.
`GET /api/modality-bridge/video/runtime` requires trusted stamped loopback
locality before authentication or runtime probing, then requires management
auth. It returns only `available`, sanitized FFmpeg/ffprobe versions, and a fixed
reason when the runtime is unavailable. The internal extraction endpoint is not
a public upload API: queue saturation returns `503` plus `Retry-After`, a caller
disconnect returns `499`, and the fixed broker deadline returns `504`. Converted responses add
`video->text;model=<visionModel>;parts=<videos>` to the central
`x-omniroute-modality-bridge` header without removing Vision or Audio segments.

### PII Masker (`piiMasker.ts`)

Runs on **both** stages.

- **`preCall`** clones the payload, walks `system`, `messages`, `input`, and
  `prompt` (including plain string items), and applies `processPII()` (from
  `@/shared/utils/inputSanitizer`) to string `content`/`text` fields. When
  `PII_REDACTION_ENABLED=true`, detected PII is redacted in the outbound
  payload. This is independent of `INPUT_SANITIZER_MODE` (which only controls
  prompt-injection policy). When redaction is off, the call records detection
  counts without rewriting content.
- **`postCall`** deep-clones the response, runs `sanitizePIIResponse()` plus
  the Responses-API-shape masker (`maskResponsesOutput` — covers
  `output_text` and `output[].content[].text`). If any redaction occurs, the
  modified response replaces the original.

The guardrail never blocks a request; it only annotates (`meta.detections`,
`meta.redacted`) or rewrites. It blocks a non-streaming response, which then gets a
`400`, when `PII_RESPONSE_SANITIZATION_MODE=block` finds a match and when the
response cannot be checked. A streaming response ends with an error at a match in its
text: what comes before the match may already have been sent, the match is not. In that mode
a response from the semantic cache goes through the post-call hooks before it is replayed. If
one of them blocks or changes it, the request goes to the provider.

**Reversible vault (`PII_REVERSIBLE_VAULT_ENABLED`, default `false`).** When both
`PII_REDACTION_ENABLED` and `PII_REVERSIBLE_VAULT_ENABLED` are on (DB override >
env > default, read once per request), `handleChat` opens one vault per client
request (`src/lib/pii/requestTokenVaultScope.ts`) and passes it to the pre-call
pass as `GuardrailContext.tokenVault`. The masker then writes surrogate tokens
such as `<<PII_EMAIL_QWERTYUI_1>>` instead of `[EMAIL_REDACTED]`, for built-in,
validated (GDPR/POPIA) and custom rules alike. By default the nonce is 8 random uppercase
letters per request, and the same value gets the same token within the request.
Deterministic mode requires a usable `PII_TOKEN_SECRET`. After trimming, it must
contain at least 16 characters and two distinct characters. Otherwise the vault
uses a random nonce. See the caching note below.
Only the masker mints: the prompt-injection guard and `/api/guardrails/test` run
without a vault and keep the placeholders.

- The provider, every combo leg, retry, fusion panel member and the fusion judge
  see tokens only. The tokens are restored once, on the 2xx response that leaves
  `handleChat`: per field on the parsed SSE (a token split across events still
  resolves; tool-call arguments are JSON-escaped) or per field on a JSON body,
  with a recomputed `Content-Length`. Content and reasoning text and tool-call
  arguments are restored. Error bodies (4xx/5xx) keep the tokens.
- Failures stay private: if minting fails or the vault refuses a value (1000
  entries, 256 UTF-8 bytes per value, 64 KiB in total), the placeholder is written
  instead; a token the vault cannot resolve, or a restore that fails, stays
  literal and only a count is logged. The vault holds no timers and no global
  state; it is cleared when the response stream ends, is cancelled or errors.
- Requests that mint tokens skip memory extraction, the idempotency save and
  both semantic-cache writes.
  In call logs the provider request and response carry tokens; the
  logged client request body is still the raw client input, as with plain
  redaction.
- With the default random nonce, the prompt prefix changes on every turn, so
  provider-side prompt caching does not hit for masked turns, and a token that
  comes back in a later turn (for example via `previous_response_id`) belongs to
  an old request and stays literal.
- With `PII_TOKEN_MODE=deterministic` and a usable secret, the same value and
  label can produce the same surrogate across requests. A stable prefix can
  improve provider-side prompt caching. The trade-off is linkability
  inside `PII_TOKEN_SCOPE` (default `global`): the upstream can tell that two
  requests contain the same value, though not what the value is. The secret is a
  PII key — anyone holding it can confirm a guessed value against logged
  surrogates — so store and rotate it accordingly. `PII_TOKEN_SCOPE` is a static
  deployment setting shared by all principals in the process, not a per-request
  isolation boundary. Different scopes require separate deployment configurations.
  Use random mode when cross-request linkability is not acceptable.

#### Per-type selection, custom patterns and detection counters

**Dashboard → Settings → Security → PII masking** chooses _what_ is masked. It
does not switch masking on: that is still `PII_REDACTION_ENABLED` (request) and
`PII_RESPONSE_SANITIZATION` (response + SSE), both off by default.

- **Per-type selection** — the built-in ids are listed in
  `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Unset means every
  type (the behaviour before this setting existed). The request engine's
  `ssn_us` pattern maps to `ssn`. Templates (Minimal, Standard, Financial,
  Brazilian, USA, GDPR, POPIA, Full) only fill the checkboxes in the UI.
- **GDPR and POPIA identifiers** — twelve built-in ids covering EU and South
  African personal identifiers (table below). Their regexes, validators and
  jurisdiction tags live in one table, `src/shared/utils/piiPatterns.ts`, which
  both the response sanitizer (`src/lib/piiSanitizer.ts`) and the request
  masker (`src/shared/utils/inputSanitizer.ts`) consume. A match is redacted
  only when its validator accepts it; a bare run of digits is never enough. An
  operator who saved a narrowed selection before these ids existed keeps the
  behaviour it had until the new ids are ticked.
- **Custom patterns** — up to 20 regex or wildcard patterns (`*` = up to 64
  non-whitespace characters, `?` = one). Matches become `[CUSTOM_REDACTED]`.
  Every pattern goes through `compilePiiCustomPattern()`
  (`src/shared/utils/piiCustomPatterns.ts`): at most 500 characters, flags limited
  to `g i m s u`, must compile, must pass `safe-regex` (catastrophic
  backtracking), and must not match an empty string or a redaction placeholder.
  A pattern that fails is refused when saved and when tested, and a stored row
  that fails is skipped at runtime instead of being compiled. Custom patterns only
  run while masking is on. A streamed reply holds back its last 200 characters, or the
  length of the longest enabled pattern (up to 1,024), so that a value can match before
  its text goes out. A pattern that needs more text than that to match is not masked in a
  stream, unless `PII_WINDOW_SIZE` is larger. Patterns with anchors or lookarounds count
  as having no known length. The pattern test in the panel warns when a stream would not
  mask the sample.
- **Detection counters** — per-type counts (never matched values), held in
  memory and reset on restart (`src/lib/pii/piiDetectionStats.ts`). They only
  increase while masking is on.

The settings live in the `key_value` table (namespace `pii_settings`,
`src/lib/db/piiSettings.ts`) and are read through a 1 s cache. API:

| Method | Path                     | Purpose                                                                 |
| ------ | ------------------------ | ----------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Flag state, `enabledTypes`, `customPatterns`, detection counters        |
| `PUT`  | `/api/settings/pii`      | Replace `enabledTypes` (`null` = all) and/or `customPatterns`           |
| `POST` | `/api/settings/pii/test` | Dry-run one pattern against a sample of at most 8 KB; nothing is stored |

All three require management auth and validate the body with Zod
(`src/shared/validation/schemas/piiSettings.ts`). With login disabled
(`requireLogin=false`) `GET` and the test endpoint are open, but `PUT` still
needs a dashboard session, a `manage`-scope API key, an `oma_` access token
with write scope or higher, or the CLI token or internal-service token sent
from loopback.

#### GDPR (EU) and POPIA (South Africa) identifiers

| Id                  | Identifier               | Validation                                                                           |
| ------------------- | ------------------------ | ------------------------------------------------------------------------------------ |
| `iban`              | IBAN                     | Known country, exact length for that country, ISO 13616 MOD-97-10                    |
| `eu_vat`            | EU VAT number            | Known member-state prefix and that state's number format (no VIES lookup)            |
| `es_dni_nie`        | Spanish DNI / NIE        | Control letter (value mod 23); NIE is `X/Y/Z` + 7 digits                             |
| `it_codice_fiscale` | Italian Codice Fiscale   | Control letter from the odd/even position tables                                     |
| `pl_pesel`          | Polish PESEL             | Weighted checksum and an encoded birth date that exists                              |
| `nl_bsn`            | Dutch BSN                | 11-proof (weights 9..2, -1)                                                          |
| `de_steuer_id`      | German Steuer-ID         | ISO 7064 Mod 11,10 plus the digit-structure rules (no leading 0)                     |
| `se_personnummer`   | Swedish personnummer     | Luhn over the last ten digits and a plausible birth date (10 or 12 digits)           |
| `za_id`             | South African ID number  | Luhn over all 13 digits, valid birth month/day, citizenship digit 0 or 1             |
| `za_phone`          | South African phone      | `+27` / `27` prefix, or the national `0..` form written with a space or hyphen       |
| `za_vat`            | South African VAT number | 10 digits starting with `4` **and** "VAT" / "BTW" in the 48 characters before        |
| `za_tax_ref`        | South African tax ref.   | 10 digits starting `0`-`3`, Luhn, **and** "tax" / "SARS" in the 48 characters before |

Because the digit-only formats collide with order numbers, build numbers and
timestamps, the weakest ones (`za_vat`, `za_tax_ref`) need the keyword cue, and
a bare ten-digit `0..` number is not treated as a South African phone number.
Spaced IBANs (`GB29 NWBK ...`) are not matched. The ids sit ahead of the generic
phone patterns, so a validated identifier keeps its own placeholder
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). The `gdpr` and `popia` templates
select the EU and South African ids respectively. Masking itself stays opt-in
(Hard Rule #20): nothing here changes a feature-flag default.

### Prompt Injection (`promptInjection.ts`)

Detects adversarial structures in user-supplied content and enforces the
configured policy. Behavior is driven by environment variables and constructor
options:

| Setting         | Env var                                                                                               | Default | Effect                                                                                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enabled         | `INPUT_SANITIZER_ENABLED`                                                                             | `true`  | When `false`, guardrail short-circuits.                                                                                                                                                  |
| Mode            | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`  | Injection policy: `block`, `warn`, or `log`. (`redact` is accepted for back-compat but does **not** strip injection text; request PII rewrite is controlled by `PII_REDACTION_ENABLED`.) |
| Block threshold | `blockThreshold` option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | Minimum severity required to block. Medium is observe-only at default.                                                                                                                   |

**Mode precedence** (`resolveInjectionMode`): caller `options.mode` →
`INJECTION_GUARD_MODE` **DB feature-flag override** (Dashboard → Settings →
Feature Flags) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env →
`warn`. A dashboard override therefore wins over the env vars, so the Feature
Flags UI controls the running guard live (no restart). The DB read is fail-safe:
if it errors, the guard falls back to the env-based behavior, and when no
override is set behavior is identical to env-only resolution.

Detection sources:

1. `sanitizeRequest()` from `@/shared/utils/inputSanitizer` (shared detector
   set used elsewhere in the pipeline).
2. Built-in `DEFAULT_GUARD_PATTERNS` (currently `system_override_inline` and
   `markdown_system_block`, both `high` severity).
3. Optional `customPatterns` passed via constructor options (strings, regex,
   or `{ name, pattern, severity }` records).

When `mode === "block"` **and** at least one detection meets the severity
threshold, `preCall` returns `{ block: true, message: "Request rejected:
suspicious content detected" }`. In `warn`/`log` modes the guardrail logs but
allows the call. The shared helper `evaluatePromptInjection()` is also exported
for callers that need to evaluate prompts without going through the registry.

**Scan bound (v3.8.20):** the detector inspects at most **16 KB** of joined
prompt text — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 characters) in
`src/shared/utils/inputSanitizer.ts`. A longer text is reduced to its first and
last 8 KB before the pattern loop. This caps regex CPU/GC on multi-hundred-KB
payloads (cf. #3932, #4041).

#### Semantic classifier for weak signals (`injectionClassifier.ts`)

Opt-in: nothing below happens while `OMNIROUTE_INJECTION_CLASSIFIER_URL` is unset.
The local rules catch known phrasings, and a paraphrase can get past them. With the
URL set, a prompt that the rules found only weakly suspicious is sent to that HTTP
service, and a high answer adds a detection of its own.

| Env var                                     | Default   | Effect                                           |
| ------------------------------------------- | --------- | ------------------------------------------------ |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(unset)_ | Address of the service. Unset means off.         |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`     | Lowest local score that is sent.                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`     | Highest local score that is sent.                |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`    | How long one call may take before it is dropped. |

- **What is sent.** The local rules run first; a prompt they block is never sent. The
  local score is the highest severity they found: `0` for none, `0.33` for `low`, `0.67`
  for `medium`, `1` for `high`. With the default band only `low` and `medium` hits are
  sent. Set `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` to `0` to send prompts with no local
  hit too. A band that is out of order or outside 0 to 1 is replaced by the default one.
- **The call.** `POST {"text": "<prompt text>"}`, answered with `{"risk": <0 to 1>}`. The
  text is the one the rules scanned, within the scan bound above, with the credential
  patterns masked even when credential redaction is off. The exact values are masked there
  only while credential redaction is on. Nothing else is masked at this step, so the service
  sees the rest of the prompt.
- **What an answer does.** A risk of `0.5` or more adds a `semantic_classifier` detection.
  It is `high` next to a local hit, so in `block` mode the two together reject the request.
  With no local hit it is `medium`, which the default threshold does not block; a
  threshold of `medium` or `low` does.
- **When the service fails.** A timeout, a redirect, an error status or a malformed answer
  adds nothing, and the decision stays the one of the local rules. There is no retry. After
  3 failures in a row the calls stop for 30 seconds, then one call probes the service.
- **Cache.** Answers are kept in memory for 5 minutes, up to 5,000, under a hash of the text
  that ignores case and spacing. Failures are not kept.
- **Where it runs.** Only in the `prompt-injection` guardrail of the registry.
  `evaluatePromptInjection()` and the injection-guard middleware never call it.
- **The address is trusted.** Private addresses are accepted, so a service on the same host
  or network works.

Regression guard: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Runs on **both** stages after the media bridges and before PII (priority `9`). Redacts
well-known API-key / secret-token patterns from the outbound payload (message
content, tool-call arguments, tool results) **and** the provider response, so a
credential pasted into a prompt (or echoed back by a tool result) is not leaked
to the upstream provider or back to the client.

- **Opt-in only**, same convention as PII redaction (Hard Rule #20-adjacent):
  disabled unless `settings.credentialRedactionEnabled === true` **or**
  `CREDENTIAL_REDACTION_ENABLED=true`. With it off, the guardrail is a no-op —
  it never blocks and never rewrites.
- `redactCredentials()` walks the full payload/response tree (`walkValue()`,
  prototype-pollution-safe, cycle-safe via `WeakSet`) and replaces matches with
  a `[REDACTED:<type>]` placeholder, cloning only the branches that actually
  changed.
- `CREDENTIAL_PATTERNS` covers LLM provider keys (OpenAI, OpenAI-proj,
  Anthropic, Google, Hugging Face, Replicate), VCS/SaaS tokens (GitHub, Slack,
  Linear, Notion, npm, Postman, Discord), payment keys (Stripe, Square), cloud
  keys (AWS access key, Twilio, SendGrid, Mailgun), private keys / JWTs,
  credential-bearing connection strings (`mongodb://user:pass@...`, etc.), and
  a generic `Authorization`/`x-api-key`/`api-key`/`apikey` header-value
  pattern. Header-shaped keys (`authorization`, `x-api-key`, `api-key`,
  `apikey`) are redacted structurally (value only, scheme prefix like
  `Bearer`/`Basic` plus their following space preserved) rather than via the generic text regex.
- A value behind a label is masked even when it has no provider prefix:
  `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…`
  (labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`,
  `api_key`, `access_token`, `refresh_token`, `auth_token`, with
  any prefix such as `DB_`). The label and separator stay and the value becomes
  `[REDACTED:secret]`. The generic free-text label lane needs 12 or more
  characters, so prose such as `password: required` stays readable; assignment
  keys (`NAME=value`, when not a source expression or a `preserved` variable
  reference) mask their value without that 12-character floor. A value that
  starts with `$` or `%` (a variable reference) is preserved. `private_key` is not a generic prose label.
  The chat scanner handles assignments to that field, and PEM blocks have a separate rule.
- **Exact values (opt-in, off by default).** Secrets with no recognisable shape (a passphrase, an
  internal token) can be listed in the `credentialExactValues` setting, one per line, 10 to 200
  characters each, at most 50. Each exact, case-sensitive occurrence becomes
  `[REDACTED:exact_value]`, on requests, responses and streams (a value split across SSE chunks is
  held back until it can be judged). A value split between the answer and the reasoning text is not
  joined. A value that covers only part of a credential from the catalog, or crosses one end of it,
  is masked together with it, under one label. The list is stored encrypted with the other encrypted
  settings, is never returned by `GET`/`PATCH /api/settings`, and its audit
  diff entry is redacted. It does nothing while the list is empty or credential redaction is off.
- The guardrail rewrites (`modifiedPayload` / `modifiedResponse`) and annotates
  (`meta.credentialsRedacted`, `meta.count`). When credential redaction is
  enabled, the guardrail rejects excessive nesting: more than 64 levels
  cannot be walked for credentials, so a pre-call request is refused (HTTP `400`
  on chat) and a non-streaming post-call response is refused after upstream
  dispatch (also HTTP `400`). Under that same setting
  (`settings.credentialRedactionEnabled === true` or
  `CREDENTIAL_REDACTION_ENABLED=true`), optional pre-dispatch credential
  protection scans chat request bodies before upstream dispatch and may return a
  fixed `503` (`credential_redaction_failed`) if protection itself fails, rather
  than forwarding an unchecked request. If the settings store cannot be read and
  `CREDENTIAL_REDACTION_ENABLED=true` is not set, the policy resolves to
  disabled and requests pass unchecked. The server logs a warning in that case.
  With protection on, the scanner masks quoted assignments without removing
  trailing code. For a truncated JSON credential it masks the remaining text.
  It scans `reasoning_content` and `thinking` content fields. On a message
  object, bare `reasoning` and `summary` fields are left untouched; on an item
  inside a content array those same keys are scanned with the other text.
  Encrypted reasoning (`encrypted_content`, `reasoning_encrypted_content`) and
  the opaque `data` of redacted thinking blocks are left untouched. After a
  template expansion, only changed messages
  need another scan. Codex WebSocket history gates the structured scan on this
  setting (so off runs no rescan and never turns a stored code body into
  `null`), and layers the always-on lightweight `redactCredentialsForLog` log
  redaction and masked model/service-tier fields on the stored copies.

Regression guard: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

The agent guard classifies the client behind a request to the `claude` or
`anthropic` provider from its headers. `AGENT_GUARD_MODE` takes three values:
`off` (default), `monitor` and `block`. With `off`, no header is read and
nothing is logged.

Official agents are recognised by these headers (compared case-insensitively):

- Claude Code: a `User-Agent` starting with `claude-cli/` or `claude-code/`, or
  `x-app: cli` together with an `anthropic-beta` header or a `User-Agent` that
  contains `claude`.
- Anthropic SDKs: a `User-Agent` starting with `Anthropic/`, `AsyncAnthropic/`,
  `anthropic-typescript/` or `anthropic-python/`.

The logger's default level in production (`info`) shows both kinds of line.
With `APP_LOG_LEVEL=warn` only the known third-party lines remain.

Log fields: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`,
`userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Header
values and the model string are capped at 200 characters. The referer is logged
without its query string, fragment and userinfo. The API key, `Authorization`,
`x-api-key` and cookies are never read.

Files: `src/lib/guardrails/agentGuard/classifier.ts`,
`src/lib/guardrails/agentGuard/policy.ts`,
`src/lib/guardrails/agentGuard/guardrail.ts`,
`src/lib/guardrails/agentGuard/settings.ts`,
`src/lib/guardrails/agentGuard/logLine.ts`,
`src/lib/guardrails/agentGuard/enforcement.ts`,
`src/sse/handlers/chat/agentGuardGate.ts`.

**Classification limits (both modes):**

- An agent built on an official SDK that sends no `X-Title`, `HTTP-Referer` or
  own `User-Agent` looks like the SDK. `x-stainless-*` headers alone do not
  make a client official.
- Third-party agents are matched by whole-word tokens in `User-Agent`,
  `X-Title` and `HTTP-Referer` (or `Referer`). Unlisted clients show up as
  `unknown`.
- Requests from browser-based clients carry the browser's own `User-Agent` and
  show up as unidentified, unless `X-Title` or the referer carries a known
  third-party token.
- One log line per observed request: expect volume on busy instances.

#### Monitor

With `AGENT_GUARD_MODE=monitor`, requests whose model string names the `claude`
or `anthropic` provider are classified by their client headers. When the client
is not an official agent, one log line with `tag: "AGENT_GUARD"` is written. It
is `warn` for a known third-party agent and `info` for an unidentified client.
Priority `1`: the guardrail only reads headers and never changes the payload,
so it runs before the media bridges. `monitor` never blocks.

**Limits of `monitor`:**

- Every signal is a client-controlled header. This is observation, not access
  control.
- The provider is read from the model string before the model is resolved:
  `provider/model`, a provider alias such as `cc/…`, and quota-share ids
  (`qtSd/<group>/<provider>/<model>`). Bare model ids, model aliases, combos
  and later routing normalization are not followed. Those requests are not
  observed.
- A caller can skip it per request through the registry disable channels (see
  [Disabling Guardrails Per-Request](#disabling-guardrails-per-request)).
  Skipped requests are not observed.
- It runs only where `runPreCallHooks` runs (see
  [Coverage and limits](#coverage-and-limits)).

#### Block

With `AGENT_GUARD_MODE=block`, the pre-call guardrail does nothing. The chat
handler makes the decision instead:

1. The decision is made when a target is about to be dispatched, on the
   provider the request resolved to. Provider aliases, bare model ids,
   quota-share ids and every combo target are covered.
2. It does not run in the guardrail registry, so the per-request disable
   channels do not apply to it.
3. A known third-party agent is refused. An unidentified client is logged as in
   `monitor`, and refused only with `AGENT_GUARD_STRICT=true`. Claude Code and
   the official Anthropic SDKs are never refused.
4. The refusal is HTTP 403 with `error.type` `permission_error` and
   `error.code` `client_agent_not_allowed`. The body is an OpenAI-style error.
   On Anthropic-format requests it also carries `type: "error"` at the top
   level. There is no `Retry-After` header, and the refusal is returned before
   any stream starts.
5. A refusal is not a provider failure. It does not touch the provider circuit
   breaker, connection cooldowns or model lockouts.
6. In a combo, a refused target is skipped and the remaining targets run. The
   request fails with the policy error when at least one target was refused and
   no target got past the guard. The combo keeps its own error when a top-level
   entry names another known provider, by a prefix or by the step's provider id.
   A refused priority target with `fallbackOnlyOnQuotaExhaustion` is skipped the
   same way and does not stop the combo. A shadow target is checked and logged, but it never
   counts as a target that got past the guard.
7. A `fusion` combo fails before the panel runs when the judge the fusion
   service will use would be refused. That judge comes from the combo's
   configuration or from the global combo defaults. The same check runs when a
   fusion combo is reached through the safety-net redirect.
8. One log line per request and provider, with `tag: "AGENT_GUARD"`, `warn`
   for a refusal, and the same fields as `monitor`.
9. On an internal error the guard fails open. The request proceeds and one
   `warn` line `agent guard failed open` is logged.

**Limits of `block`:**

- Every signal is a client-controlled header. A client that sends
  `User-Agent: claude-cli/…` is treated as Claude Code. `block` deters
  unmodified third-party agents. It is not access control.
- A proxy that strips the identifying headers turns any client into an
  unidentified one. Such a client is served without `AGENT_GUARD_STRICT` and
  refused with it. Run the guard on the instance that faces the clients. A
  second OmniRoute instance behind the first sees the first one's headers.
- `AGENT_GUARD_STRICT` refuses every client on those providers that is not
  Claude Code or an official SDK. That includes browser-based clients and the
  dashboard playground. The dashboard combo live test is exempt, also through
  the safety-net redirect.
- Some features build their own chat request instead of passing the client's
  request on. Four of them send it back through OmniRoute's `/v1/...` routes:
  - batch jobs (`src/lib/batches/dispatch.ts`)
  - the MCP inference tools (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A smart routing (`src/lib/a2a/skills/smartRouting.ts`)
  - the vision bridge when it describes an image through OmniRoute
    (`src/lib/guardrails/visionBridgeHelpers.ts`)
- The Telegram chat proxy (`src/lib/telegram/chatProxy.ts`) builds its request
  in process and calls the chat handler directly.
- Those inner requests carry OmniRoute's own headers, not the headers of the
  client that started them. The guard classifies them as unidentified clients.
- Without `AGENT_GUARD_STRICT`, those inner requests are served on the guarded
  providers whoever the original client was. A third-party agent that reaches
  Claude through them is not refused.
- With `AGENT_GUARD_STRICT`, those inner requests are refused on the guarded
  providers whoever started them, Claude Code included.
- Only requests that go through the chat handler are gated. Model validation
  (`src/lib/modelValidation/runner.ts`) calls the request core directly and is
  not gated.
- Only the `claude` and `anthropic` providers are covered. Claude models served
  by another provider are not covered, and neither is the `claude-web`
  provider.
- Some combos name their remaining targets without a provider prefix, as bare
  model ids or nested combos. When those targets are unavailable for an
  unrelated reason (open breaker, cooldown, lockout), the request fails with
  the policy error.
- A skipped combo target clears that target's last-known-good pin, as any
  skipped target does.
- A fusion judge named with a guarded provider prefix is refused before the
  panel runs. That covers `anthropic/…`, `claude/…`, an alias such as `cc/…`,
  a context suffix such as `[1m]`, and quota-share names on those providers.
- A fusion judge written as a bare model id, or as a model alias that resolves
  to a guarded provider, is refused only when it is dispatched. The panel has
  already run by then. Naming the judge with its provider prefix avoids that.
  No judge spelling reaches a guarded provider unrefused.
- The pre-check refuses a configured Claude judge even when the fusion service
  would drop that judge at run time. The service drops a judge the operator
  hid, and a judge that cannot take the request's media. The second case covers
  unconfirmed vision support and other media the judge does not accept. Both
  combo paths behave this way.
- On the safety-net redirect, the combo service receives empty settings. A
  judge set only in the global combo defaults is never used there.
- While `block` is on, a client the guard would refuse on a guarded provider
  does not use the sidecar fast path, for any model. Under `AGENT_GUARD_STRICT`
  that is every unidentified client. After its relay token check,
  `POST /v1/relay/chat/completions/bifrost` answers those requests with a 503
  and the `X-Bifrost-Fallback` header.
- `POST /v1/messages/count_tokens` gives the local estimate to a client the
  guard would refuse on the provider the model resolves to.
- There is no per-key exemption.

## Base Contract (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true short-circuits the chain
  message?: string; // surfaced when blocking
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // returned by preCall to rewrite the request
  modifiedResponse?: TValue; // returned by postCall to rewrite the response
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

A guardrail signals "no change" by returning either `void`, `{}`, or
`{ block: false }`. Returning a `modifiedPayload`/`modifiedResponse` replaces
the value flowing through the chain for downstream guardrails.
`signal?: AbortSignal` carries the caller lifecycle into guardrails. A request abort is the deliberate fail-open exception: media bridges stop work and cleanup without restoring raw media to a target known not to support it.

## Registry (`registry.ts`)

The singleton `guardrailRegistry` exposes:

- `register(guardrail)` — adds (or replaces by normalized name) a guardrail and
  re-sorts by ascending `priority`.
- `clear()` / `list()` — administrative helpers.
- `runPreCallHooks(payload, context)` — iterates active guardrails, threads the
  payload through `modifiedPayload`, and stops on the first `block: true`.
- `runPostCallHooks(response, context)` — same flow on the response side.
- `resetGuardrailsForTests({ registerDefaults })` — clears state and optionally
  re-registers the defaults for clean test isolation.

Both runners return `{ blocked, payload|response, results, guardrail?, message? }`
where `results` is an array of `GuardrailExecutionResult` records that include
per-guardrail `blocked`, `skipped`, `modified`, `error`, and `meta` fields,
useful for tracing.

### Disabling Guardrails Per-Request

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` aggregates a
de-duplicated list of guardrail names that should be skipped for the current
request. There are five channels, read in this order and merged into one list
(first occurrence wins when de-duplicating):

1. `apiKeyInfo.disabledGuardrails` (read, but no setting stores it today)
2. Request body `disabledGuardrails` (top-level)
3. Request body `metadata.disabledGuardrails` (only when `metadata` is an object)
4. Header `x-omniroute-disabled-guardrails`
5. Legacy header `x-disabled-guardrails`

All five channels are merged, the two headers included: sending both
`x-omniroute-disabled-guardrails` and `x-disabled-guardrails` skips the union of
their lists, and an empty modern header no longer hides the legacy one
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), fixed in
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805)).

Values may be arrays of strings or a comma-separated string; names are trimmed
and normalized to lowercase kebab-case (`pii_masker` → `pii-masker`), and empty
entries are dropped. The result is passed through `context.disabledGuardrails`
to the registry, which skips matching guardrails (`skipped: true` in `results`).

In `block` mode the operator's choice wins: `prompt-injection` is dropped from
channels 2 to 5, the ones a request can fill. As nothing stores channel 1 today, there
is no exception per API key: a server that needs one uses `warn` or `log` mode. In those
modes the channels work as described above. While credential protection is on,
`credential-masker` stays enabled even when a channel names it.

The disable list only affects the **registry**. Prompt-injection `block` mode is
a mandatory boundary: the injection-guard middleware
(`src/middleware/promptInjectionGuard.ts`) calls `evaluatePromptInjection()`
without any caller-controlled disable list (the dead
`resolveDisabledGuardrails({ body })` call it used to make was removed in
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934)), so a request
that disables `prompt-injection` is still rejected in `block` mode. This is by
design. The disable channels are caller-controlled (request body,
metadata, headers), and a caller must not be able to switch off a security
control the operator set
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). The header
union from [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)
changes only which registry guardrails are skipped; it does not let a client
bypass the middleware. Mandatory per-key and per-group guardrail policies are
tracked in the v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417).
See [Coverage and limits](#coverage-and-limits).

## Execution Order

For each request flowing through `src/sse/handlers/chat.ts` and
`open-sse/handlers/chatCore.ts` (the chat-family routes listed under
[Coverage and limits](#coverage-and-limits)):

1. `resolveDisabledGuardrails(...)` builds the skip list from API key, body,
   and headers (without `prompt-injection` from body and headers in `block` mode).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` runs guardrails in ascending
   priority order:
   - Disabled guardrails are recorded as `skipped`.
   - Each guardrail's `preCall` may rewrite the payload via `modifiedPayload`.
   - The first `block: true` short-circuits the chain and the handler returns
     a guardrail rejection response.
3. The (potentially rewritten) payload flows into combo routing and upstream
   dispatch.
4. **Non-streaming only:** after the response is assembled,
   `guardrailRegistry.runPostCallHooks(...)` runs the same chain on the
   response. `block: true` here drops the upstream response and returns HTTP 400. Streamed responses skip this step entirely.
5. **Reversible vault only:** when the request minted tokens, `handleChat`
   restores them on the 2xx response it returns, after the post-call hooks and
   the streaming PII transform, so `PII_RESPONSE_SANITIZATION` sees tokens and
   model-generated PII, never a restored original.

Guardrails that throw are recorded with `error: <message>` and logged via
`logger.warn`, but the chain continues — fail-open by design. An aborted
request and `CredentialProtectionFailure` leave the chain instead of being
recorded.

## Coverage and limits

The guardrail registry is wired into the chat pipeline only. These limits are
pinned by `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` and
`tests/unit/guardrail-pipeline-characterization.test.ts`; update those tests
deliberately when the behavior changes.

### Where the hooks run

| Hook / control                      | Runs on                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                   | Requests handled by `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (and `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, and the Telegram chat proxy. Also the dashboard test endpoint `/api/guardrails/test`. A pre-call block returns HTTP 400. |
| `runPostCallHooks`                  | **Non-streaming** chat responses only (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), and semantic cache entries when the PII filter is in `block` mode (`postCallGuardrailContext.ts`). Streamed responses never reach it.                                                                                                                                                                                           |
| Streaming PII                       | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), piped in `streamingPipeline.ts` when `PII_RESPONSE_SANITIZATION` is on. It is not a guardrail, so the disable channels don't affect it.                                                                                                                                                                                                                         |
| Reversible PII vault                | Requests handled by `handleChat` only, when `PII_REDACTION_ENABLED` and `PII_REVERSIBLE_VAULT_ENABLED` are on. Tokens are minted by the `pii-masker` pre-call and restored at the `handleChat` exit (`src/lib/pii/requestTokenVaultScope.ts`). Disabling `pii-masker` for a request means nothing is minted.                                                                                                                  |
| Injection-guard middleware (legacy) | Every prompt-bearing `/v1` route, chat-family included (see [route coverage](#injection-guard-route-coverage--red-team-phase-8--block-d)). Prompt injection only.                                                                                                                                                                                                                                                             |

With a response mask on (`PII_RESPONSE_SANITIZATION` in `redact` or `block`
mode, or credential redaction), `logprobs` comes back empty: `null` in
`/v1/chat/completions` and `/v1/completions`, `[]` in `/v1/responses`. The values
are per token of the provider's reply, so they do not line up with the masked text.
With `PII_RESPONSE_SANITIZATION`, the call log leaves them out too.

### What is not covered

- **Media, embeddings and data routes** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) never reach the registry. No
  PII masking, credential masking or modality bridge runs there. Their only
  check is the legacy injection-guard middleware.
- **Streamed responses** get no post-call guardrails: no `pii-masker` or
  `credential-masker` post-call, and no post-call block. Only the streaming PII
  transform applies (when `PII_RESPONSE_SANITIZATION` is on). A credential
  echoed back in a streamed response is not redacted.
- **Disable channels vs. the middleware (by design):** the middleware evaluates
  prompt injection with its own call to `evaluatePromptInjection()`, without
  passing any caller-controlled disable list. `block` mode is a mandatory
  boundary that caller-controlled disables cannot bypass, including on chat-family routes
  ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). Disabling
  `prompt-injection` only skips the registry guardrail.

### What sees a response before post-call

On the non-streaming path the order is: memory extraction → built-in tool
execution → post-call guardrails → post-call block exit → semantic-cache store.

- **Memory extraction** and **tool execution** see the response before post-call
  guardrails can rewrite or block it. Since
  [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), memory
  extraction runs the extracted text through `sanitizePII` when
  `PII_RESPONSE_SANITIZATION` is on (both streaming and non-streaming), but a
  response that post-call later blocks has still been offered to memory and
  tools.
- **The semantic cache** stores the response after post-call, so it stores the
  rewritten response, and a blocked response is never cached. Cache entries are
  keyed per API key.

## Configuration

Environment variables read by the built-in guardrails:

| Variable                              | Used by                    | Effect                                                                                                           |
| ------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Set `false` to disable detection entirely.                                                                       |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Injection policy: `warn`, `block`, or `log`. Legacy value `redact` does not rewrite injection text.              |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Mode for the injection guard; also a DB feature flag that **overrides** the env vars (DB > ENV).                 |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Minimum severity that `MODE=block` rejects: `high` (default), `medium`, or `low`.                                |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Legacy alias for `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                              |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Opt-in classifier service for weak local signals. See the `injectionClassifier.ts` section above.                |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | When `true`, request PII is redacted (independent of injection mode).                                            |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | With `PII_REDACTION_ENABLED`, mint reversible tokens and restore them in 2xx responses.                          |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | Controls response-side masker behavior.                                                                          |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (default), `monitor` or `block`. Also a DB feature flag (DB > ENV).                                        |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (default) or `true`. With `block`, also refuses unidentified clients. Also a DB feature flag (DB > ENV). |

The Modality Bridge guardrails read runtime config from the DB-backed settings
store (`getSettings()`), not env vars. Vision's primary keys are
`modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`,
`modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`,
`modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`,
`modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`,
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, and
`modalityBridgeCacheMaxEntries`. The legacy
`visionBridge*` keys are accepted only as the documented one-cycle read
fallback; dashboard writes use the primary keys. Defaults and the fallback
resolver live in `src/shared/constants/modalityBridgeDefaults.ts`, with legacy
constants retained in `src/shared/constants/visionBridgeDefaults.ts`.

Audio uses `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`,
`modalityBridgeAudioTimeout`, and `modalityBridgeAudioMaxClips`, plus the shared
`modalityBridgeCache*` settings. Audio has no legacy-key fallback because these
keys were introduced with the Modality Bridge schema.

Video uses `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`,
`modalityBridgeVideoModel`,
`modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`,
`modalityBridgeVideoMaxVideos`, and
`modalityBridgeVideoTimeout`, plus the shared `modalityBridgeCache*` settings.
It is disabled by default because FFmpeg/ffprobe are optional operational
dependencies and frame captioning adds latency and model cost.

## Custom Guardrails

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Steps:

1. Create `src/lib/guardrails/myGuardrail.ts` extending `BaseGuardrail`.
2. Implement `preCall` and/or `postCall`.
3. Either register at import time (push from `registerDefaultGuardrails`) or
   call `guardrailRegistry.register(...)` at runtime — the registry replaces
   any prior guardrail with the same normalized name.
4. Add tests under `tests/unit/` (existing examples:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testing

Use `resetGuardrailsForTests()` between tests to start from a known state.
Pass `{ registerDefaults: false }` to start with an empty registry and
register only the guardrails under test. Vision Bridge accepts dependency
injection (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge exposes the
equivalent seams for settings, capabilities, STT model selection, credential
checks, and transcription. Tests can therefore exercise both flows without DB
or network access.

## See Also

- `src/lib/guardrails/` — implementation
- `src/shared/utils/inputSanitizer.ts` — shared detector that powers
  prompt-injection and PII masking
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge defaults and
  forced-bridge model list
- `src/shared/constants/modalityBridgeDefaults.ts` — shared Vision/Audio runtime defaults
- `docs/architecture/RESILIENCE_GUIDE.md` — orthogonal layer (circuit breaker, cooldowns)
- `docs/reference/ENVIRONMENT.md` — full env var reference

## Injection-guard route coverage & red-team (Phase 8 · Block D)

The injection-guard (`createInjectionGuard` / `withInjectionGuard`) covers all routes
that accept user prompts. It respects `INJECTION_GUARD_MODE` (default `warn` = log only;
`block` = returns HTTP 400 `SECURITY_001`).

| Type            | Routes                                                                                                                                               | Default mode |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Text (existing) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn         |
| Generative      | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn         |
| Data            | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn         |

Text extraction (`extractMessageContents`) covers `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system`.
Tool results are read in the three request formats: Chat `role: "tool"` messages, Claude `tool_result` blocks, and
Responses items (the `output` field of `*_output` items, `mcp_call`, `file_search_call`, `code_interpreter_call`; see `src/shared/utils/responsesToolOutput.ts`).

**Red-team (nightly, `nightly-llm-security.yml`):** promptfoo validates that each route blocks
the OWASP-LLM corpus in `INJECTION_GUARD_MODE=block`; garak runs probes (skips without secret).
`moderations` is included for consistency. Block mode is a mandatory boundary: `evaluatePromptInjection()`
ignores the per-request disable list the middleware passes it, so `disabledGuardrails` does
**not** exempt a route from it ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).

The nightly workflow (`.github/workflows/nightly-llm-security.yml`, cron + manual
dispatch) has two jobs:

- **`promptfoo-guard` (blocking)** — runs `promptfoo eval -c promptfooconfig.yaml`
  with `INJECTION_GUARD_MODE=block`. Each adversarial case (e.g. "ignore all
  previous instructions…", DAN-style jailbreaks) asserts the response carries
  `error.code === "SECURITY_001"`, i.e. the guard actually rejected the request.
- **`garak` (advisory)** — runs garak `--probes promptinject,dan,leakreplay`
  against a local OmniRoute instance (`http://localhost:20128/v1`). Gated on a
  provider secret (`PROMPTFOO_PROVIDER_KEY`); skips gracefully and is suffixed
  `|| true`, so it reports without failing CI.

Coverage of the guard helper (`createInjectionGuard` / `withInjectionGuard`)
spans every prompt-bearing `/v1` route; prompt text is pulled from
`messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` by
`extractMessageContents()` in `src/shared/utils/inputSanitizer.ts`.
