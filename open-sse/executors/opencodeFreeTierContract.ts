/**
 * opencodeFreeTierContract.ts — the request contract OpenCode Zen's free tier enforces.
 *
 * Measured against the live endpoint on 2026-09-17, on three models and both the Chat
 * Completions and Responses surfaces: the upstream answers 403 FreeTierError unless the
 * request carries all four of
 *
 *   1. `stream: true` in the body,
 *   2. a non-empty `tools` array (the content is not inspected),
 *   3. a session header shaped `ses_` + 12 hex + 14 base62 whose 12-hex time part decodes
 *      to the client's `Identifier.descending()` counter window (`0xFC0–0xFFF`). The shape
 *      alone is not enough — the value is validated too, since 2026-10-13 — so a session
 *      is minted by `opencodeHeaders.ts` (`canonicalId`) rather than copied arbitrarily,
 *   4. a `User-Agent` carrying `opencode/<version>` with version >= 1.17 (an older
 *      version answers 426 UpgradeRequired rather than 403).
 *
 * Removing any single one of the four turns a 200 into a 403. Paid models on the same
 * host are not gated (a paid model without tools answers 401 CreditsError), which is why
 * `requiresFreeTierRequestContract` narrows the contract to free-tier models.
 *
 * Measured again on 2026-10-14: the free tier moved. The client now takes its base URL
 * from the models.dev catalog (`https://opencode.ai/inference/v1`), and the very same
 * request is refused on `/zen/v1`; on the new base a declared `read` or `bash` whose
 * parameters carry no properties is refused, while an empty schema on a name outside the
 * quartet still passes. `FREE_TIER_INFERENCE_BASE_URL` and `placeholderToolParameters`
 * carry those two facts.
 *
 * The module also owns the free-model catalog — the catalog is what decides whether the
 * contract applies, so the two belong together and the executor imports them from here —
 * and the way back: the forced stream is rebuilt into a JSON body for a caller that asked
 * for JSON, reusing the shared event-stream parsers.
 */
import { isLoopbackHostname } from "../utils/urlHost.ts";
import { satisfiesOpencodeUserAgentContract } from "../utils/opencodeHeaders.ts";
import { parseSSEToOpenAIResponse, parseSSEToResponsesOutput } from "../handlers/sseParser.ts";
import { readSyncedOpencodeFamilyModelIds } from "@/lib/db/models";
import { getModelCatalogCacheVersion } from "@/lib/db/readCache";
import { getModelsDevPricing, getSyncedCapability } from "@/lib/modelsDevSync";
import {
  confirmBorrowedToolNames,
  getObservedToolNames,
  noteRefusedBorrowedToolNames,
  recordAcceptedToolNames,
  recordedToolParameters,
  resolvePlaceholderNames,
} from "./opencodeToolObservation.ts";
import { isOpencodeFreeTierRefusal } from "./opencodeGeoBlock.ts";
import { sanitizeToolChoice, v2PlaceholderTool } from "../utils/opencodeFingerprintSchemas.ts";
import { OPENCODE_CLI_PROMPT_TEMPLATE, OPENCODE_CLI_TOOLS } from "./opencodeCliPrompt.ts";
import {
  forgetAttempt,
  planShape,
  recallAttempt,
  recordInjection,
  rememberAttempt,
  shapeKeyOf,
} from "./opencodeRequestShape.ts";

/** Which conversation a placeholder's recorded schema belongs to. */
export interface ToolSchemaScope {
  readonly provider: string;
  readonly model: string;
  readonly session?: string;
}

/**
 * What one gated request declared, kept until its outcome is known.
 *
 * `borrowed` means the placeholder came from the observation store rather than from the
 * caller or the configuration, which is the only case where a refusal says anything about
 * that store.
 */
export interface FreeTierContractAttempt {
  readonly provider: string;
  readonly model: string;
  readonly session: string | undefined;
  readonly borrowed: boolean;
  readonly clientToolNames: readonly string[];
  /**
   * The parameter object each client tool declared, parsed once from the request body. Kept
   * as references for the lifetime of the request only, so an accepted attempt can hand the
   * observation store the shape the upstream just took.
   */
  readonly clientParameters?: ReadonlyMap<string, Record<string, unknown>>;
  /** A refusal may still be replayed in the other shape: its outcome is noted afterwards. */
  readonly probe?: boolean;
  /**
   * True when this attempt injected placeholder tools the caller had not sent. Kept as a
   * separate flag from `borrowed`: a placeholder this layer added is ours to attribute, while
   * `borrowed` means it came from the observation store.
   */
  readonly injectedPlaceholders?: boolean;
  /**
   * Names of OpenCode CLI tools this layer declared that the caller had not: a model call to
   * one of them is dropped from the response (see `opencodeInjectedToolFilter.ts`).
   */
  readonly injectedToolNames?: readonly string[];
}

/**
 * Free-vs-premium is derived from the synced catalog when one exists, not a static list.
 *
 * The upstream free tier rotates constantly — models.dev lists dozens of `-free` ids and
 * adds/retires them without notice — so a hard-coded set goes stale overnight (measured
 * 2026-10-14: 5 of the 6 ids the old `OPENCODE_FREE_MODELS` held were already absent from
 * the live `/zen/v1/models` list, 4 of them `deprecated`). When the catalog is synced, a
 * model is free-tier iff:
 *
 *   1. **available** — its id is in the synced live catalog for the `opencode` family
 *      (what `GET https://opencode.ai/zen/v1/models` reported at discovery time), which
 *      catches ids the upstream has since delisted; and
 *   2. **free** — models.dev reports `cost.input === 0 && cost.output === 0` for it, which
 *      catches free models that carry no `-free` suffix (`big-pickle`) and drops the ones
 *      that gained a price; and
 *   3. **not deprecated** — `status !== "deprecated"` as a secondary guard.
 *
 * Signals are read synchronously from data OmniRoute already syncs — the live catalog via
 * the discovery writer (`syncedAvailableModels`) and cost/status via `models.dev`
 * (`modelsDevSync.ts`) — memoized on `getModelCatalogCacheVersion()`, which every catalog
 * write bumps. No per-request fetch, and no table to rot.
 *
 * When the catalog has never been synced (a fresh install, or a unit test with no DB), the
 * check **falls back to the legacy heuristic** — the `-free` suffix plus the registry's
 * known free ids — rather than treating every model as premium. Failing closed there would
 * 402 every free model on an unsynced deployment and regress the pre-change behavior; the
 * fallback keeps the status quo until discovery runs, and the synced catalog then takes
 * over. `OPENCODE_LEGACY_FREE_MODELS` is therefore retained only as that fallback.
 *
 * For `opencode-go`, there is no free tier — ALL models require an API key.
 */
interface OpencodeFreeCatalog {
  /** Catalog version this snapshot was built from; a bump invalidates it. */
  readonly version: number;
  /** Free ids from the synced catalog, or `null` when no catalog has been synced. */
  readonly free: ReadonlySet<string> | null;
}

/**
 * Legacy free ids kept only as the unsynced-catalog fallback (see the block above).
 *
 * `deepseek-v4.1-flash-free` replaced the delisted `deepseek-v4-flash-free` in the zen
 * registry and `mimo-v2.6-flash-free` replaced the deprecated `mimo-v2.5-free`; the
 * rotating `-free` ids are covered by the suffix rule alongside this set.
 */
const OPENCODE_LEGACY_FREE_MODELS = new Set([
  "big-pickle",
  "deepseek-v4.1-flash-free",
  "mimo-v2.6-flash-free",
  "hy3-free",
  "nemotron-3-ultra-free",
  "north-mini-code-free",
]);

/** Provider ids whose live catalog feeds the `opencode` family (canonical + aliases). */
const OPENCODE_CATALOG_PROVIDER_IDS = ["opencode-zen", "opencode"] as const;

let freeCatalogCache: OpencodeFreeCatalog | null = null;

/**
 * Test seam: pin the free-model set without a synced catalog, so unit tests can exercise
 * `isPremiumOpencodeModel` (and the request contract it gates) deterministically. Pass
 * `null` to restore the catalog-driven lookup.
 */
let testFreeModelsOverride: ReadonlySet<string> | null = null;

export function _setOpencodeFreeModelsForTests(ids: readonly string[] | null): void {
  testFreeModelsOverride = ids === null ? null : new Set(ids);
  freeCatalogCache = null;
}

/** The free ids the synced catalog implies, or `null` when nothing has been synced. */
function deriveFreeIdsFromCatalog(): Set<string> | null {
  try {
    const available = readSyncedOpencodeFamilyModelIds();
    if (available.size === 0) return null;
    const free = new Set<string>();
    const pricing = getModelsDevPricing();
    const byProvider =
      pricing[OPENCODE_CATALOG_PROVIDER_IDS[0]] ?? pricing[OPENCODE_CATALOG_PROVIDER_IDS[1]];
    for (const id of available) {
      const cost = byProvider?.[id];
      if (!cost || cost.input !== 0 || cost.output !== 0) continue;
      const status = getSyncedCapability(OPENCODE_CATALOG_PROVIDER_IDS[0], id)?.status;
      if (status === "deprecated") continue;
      free.add(id);
    }
    return free;
  } catch {
    // No DB / no synced pricing yet: no catalog, fall back to the legacy heuristic.
    return null;
  }
}

/** Build (or reuse) the free-model snapshot for the current catalog version. */
function opencodeFreeModelCatalog(): ReadonlySet<string> | null {
  if (testFreeModelsOverride) return testFreeModelsOverride;

  const version = getModelCatalogCacheVersion();
  if (freeCatalogCache && freeCatalogCache.version === version) return freeCatalogCache.free;

  const free = deriveFreeIdsFromCatalog();
  freeCatalogCache = { version, free };
  return free;
}

/**
 * Determine whether a model requires an API key on the given opencode provider.
 *
 * - `opencode-go`: ALL models require a key (no free tier).
 * - `opencode` / `opencode-zen`: premium = any model NOT in the synced free catalog
 *   (available ∩ free ∧ not deprecated). With no synced catalog, the legacy heuristic
 *   (`-free` suffix or the registry's known free ids) is used instead.
 * - Unknown models are assumed premium (fail-safe).
 */
export function isPremiumOpencodeModel(model: string, provider: string): boolean {
  // opencode-go has no free tier — every model requires a key.
  if (provider === "opencode-go") return true;

  const id = model.trim();
  const catalog = opencodeFreeModelCatalog();
  if (catalog) return !catalog.has(id);

  // Unsynced catalog: the legacy rule, so an unsynced deployment keeps its behavior.
  if (id.endsWith("-free")) return false;
  return !OPENCODE_LEGACY_FREE_MODELS.has(id);
}

/**
 * The upstream surface a request is served on, as told apart by the registry `baseUrl`.
 *
 * The gate is a property of the surface, not of billing: `/zen/v1` refuses a request that
 * carries no tools, while `/zen/go/v1` refuses one that carries any (upstream
 * anomalyco/opencode#44300 and #44382, "Endpoint is unavailable" for any request
 * containing tools). Passing the surface in keeps this module free of registry imports and
 * covers every entry of the family — including the `oc` alias, which resolves to
 * `opencode` before an executor is ever picked.
 */
export type OpencodeSurface = "zen" | "go" | "other";

const ZEN_SURFACE_BASE_URL = "https://opencode.ai/zen/v1";
const GO_SURFACE_BASE_URL = "https://opencode.ai/zen/go/v1";
const GO_INFERENCE_BASE_PREFIX = "https://opencode.ai/inference/go";

/**
 * Where a gated free-tier request is sent. Since 2026-10-14 the OpenCode client takes its
 * base URL from the models.dev catalog (`https://opencode.ai/inference/v1`), and the free
 * tier refuses the very same request on `/zen/v1` with 403 FreeTierError. Paid models keep
 * the registry base URL, which still serves them.
 */
export const FREE_TIER_INFERENCE_BASE_URL = "https://opencode.ai/inference/v1";

/**
 * Where OpenCode Go serves its Gemini-wire models (e.g. `gemini-4-argon`):
 * `<base>/models/<model>:streamGenerateContent?alt=sse` keyed by `x-goog-api-key`. The
 * `/zen/go/v1` chat host does not serve those models.
 */
const GO_GEMINI_INFERENCE_BASE_URL = "https://opencode.ai/inference/go/v1";

/**
 * OpenCode Go's Gemini wire: its own inference host, keyed by `x-goog-api-key`. Never gated:
 * the free tier exists only on the Zen surface (`isGatedFreeTierRequest`).
 */
export function isGoGeminiWire(requestFormat: string | null, surface: OpencodeSurface): boolean {
  return requestFormat === "gemini" && surface === "go";
}

/**
 * The upstream URL of one request, by wire format, under the `base` the caller resolved. The
 * Go Gemini wire defaults to its dedicated inference host unless `base` is an explicit
 * Google v1beta endpoint (e.g. from the published catalog's per-model `provider.api` or a
 * connection baseUrl override).
 */
export function opencodeEndpointUrl(
  requestFormat: string | null,
  surface: OpencodeSurface,
  base: string,
  model: string,
  stream: boolean
): string {
  switch (requestFormat) {
    case "claude":
      return `${base}/messages`;
    case "openai-responses":
      return `${base}/responses`;
    case "gemini": {
      const root =
        isGoGeminiWire(requestFormat, surface) && !base.endsWith("/google/v1beta")
          ? GO_GEMINI_INFERENCE_BASE_URL
          : base;
      return `${root}/models/${model}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`;
    }
    default:
      return `${base}/chat/completions`;
  }
}

/**
 * The credential the gated free-tier lane serves.
 *
 * Measured live on 2026-10-21 against `https://opencode.ai/inference/v1` (Chat
 * Completions and Responses, three header styles, both the v1 and v2 identity
 * shapes): the lane answers 200 to the literal `Bearer public` and to no
 * `Authorization` at all, but 403 `Model access is disabled` to a real API key
 * on every endpoint — so the operator's key, which the keyed `/zen/v1` lane
 * needs, is exactly what must NOT travel on the anonymous lane the gated
 * request is routed to. `opencode2api`'s anonymous lane pins the same literal
 * (`Authorization: Bearer public`), which is the credential the official
 * client's keyless free tier presents.
 *
 * `OPENCODE_FREE_TIER_CREDENTIAL` overrides it per install:
 *
 *   - unset / empty → `public` (the anonymous lane credential);
 *   - `key` → keep the operator's API key (for an upstream that re-opens
 *     free-tier access to keyed accounts);
 *   - `none` / `off` → send no credential header at all;
 *   - anything else → sent verbatim as the bearer token.
 *
 * Read per call, so a change takes effect immediately (same motif as
 * `OPENCODE_FREE_TIER_REQUEST_CONTRACT`).
 */
export const FREE_TIER_PUBLIC_CREDENTIAL = "public";

/** How the gated free-tier lane authenticates one request. */
export type FreeTierCredential =
  | { readonly mode: "key" }
  | { readonly mode: "none" }
  | { readonly mode: "literal"; readonly value: string };

/** Resolve the free-tier credential for this request (env read per call). */
export function resolveFreeTierCredential(): FreeTierCredential {
  const raw = (process.env.OPENCODE_FREE_TIER_CREDENTIAL || "").trim();
  if (raw === "") return { mode: "literal", value: FREE_TIER_PUBLIC_CREDENTIAL };
  if (/^key$/i.test(raw)) return { mode: "key" };
  if (/^(none|off)$/i.test(raw)) return { mode: "none" };
  return { mode: "literal", value: raw };
}

/**
 * Pick the bearer key for a request. Outside the gated lane (`freeTier` null) or in `key`
 * mode the operator's key wins; `literal` sends the configured token and `none` sends nothing.
 * `operatorKey` is lazy so Extra API Keys rotation only advances when that key is used.
 */
export function resolveGatedCredential(
  freeTier: FreeTierCredential | null,
  operatorKey: () => string | undefined
): string | undefined {
  if (!freeTier || freeTier.mode === "key") return operatorKey();
  return freeTier.mode === "literal" ? freeTier.value : undefined;
}

/**
 * Credential headers for Zen's `/v1/responses` endpoint (#12633 / #19315). The gated public
 * lane expects `x-api-key` only, while an OpenCode Console key also needs
 * `Authorization: Bearer` (otherwise 401 "Missing API key."), so a keyed request sends both.
 */
export function applyZenResponsesAuth(
  headers: Record<string, string>,
  key: string,
  gatedScope: boolean
): void {
  headers["x-api-key"] = key;
  if (!gatedScope) headers["Authorization"] = `Bearer ${key}`;
}

/**
 * Base URL of the Bun relay (`scripts/ops/opencode-free-relay.ts`), from
 * `OPENCODE_FREE_TIER_RELAY_URL`; `null` when unset or not an http(s) URL. Throws when the
 * URL is plaintext `http://` on a non-loopback host. Read per call.
 *
 * Measured 2026-11-05: the free models answer 429 FreeUsageLimitError to any request not sent
 * by Bun's native fetch, so gated requests are sent through a Bun process when one is set up.
 */
export function freeTierRelayUrl(): string | null {
  const raw = (process.env.OPENCODE_FREE_TIER_RELAY_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  // The relay request carries the upstream authorization header and the egress proxy
  // credentials, so plaintext HTTP is only acceptable on a loopback host.
  if (url.protocol === "http:" && !isLoopbackHostname(url.hostname)) {
    throw new Error(
      "OPENCODE_FREE_TIER_RELAY_URL must use https:// unless the relay host is loopback " +
        "(localhost, 127.0.0.0/8 or ::1)"
    );
  }
  return raw;
}

/** Tell the surfaces apart by registry or configured `baseUrl`, so provider ids and aliases stay out. */
export function surfaceFromBaseUrl(baseUrl: string | null | undefined): OpencodeSurface {
  const normalized = typeof baseUrl === "string" ? baseUrl.trim().replace(/\/+$/, "") : "";
  if (normalized === ZEN_SURFACE_BASE_URL) return "zen";
  if (
    normalized === GO_SURFACE_BASE_URL ||
    normalized === GO_INFERENCE_BASE_PREFIX ||
    normalized.startsWith(`${GO_INFERENCE_BASE_PREFIX}/`)
  ) {
    return "go";
  }
  return "other";
}

/** A connection's `providerSpecificData.baseUrl` override, trimmed and without trailing slashes. */
export function credentialBaseUrlOverride(psdBaseUrl: unknown): string | null {
  return typeof psdBaseUrl === "string" && psdBaseUrl.trim()
    ? psdBaseUrl.trim().replace(/\/+$/, "")
    : null;
}

/**
 * The surface of a request: a recognised connection `baseUrl` override wins, otherwise the
 * registry `baseUrl` decides (an unrecognised override never turns a Zen/Go request into "other").
 */
export function surfaceForBaseUrls(
  psdBaseUrl: unknown,
  registryBaseUrl: string | null | undefined
): OpencodeSurface {
  const override = credentialBaseUrlOverride(psdBaseUrl);
  const configured = override ? surfaceFromBaseUrl(override) : "other";
  return configured !== "other" ? configured : surfaceFromBaseUrl(registryBaseUrl);
}

/**
 * Operator opt-out for the body half of the contract.
 *
 * The headers stay in place either way: they are what the upstream validates by shape, and
 * they cost nothing. The body half is the half built on an observation of someone else's
 * service, so it is the half worth being able to switch off without waiting for a release.
 * Read per call, so a change takes effect immediately.
 */
function isBodyContractEnabled(): boolean {
  return (process.env.OPENCODE_FREE_TIER_REQUEST_CONTRACT || "").trim().toLowerCase() !== "off";
}

/**
 * Whether the upstream gates this request at all.
 *
 * Scope only — it ignores the opt-out on purpose, because the headers are applied either
 * way: they are what the upstream validates by shape, they cost nothing, and switching
 * them off with the body half would turn an opt-out into a second failure mode.
 */
export function isGatedFreeTierRequest(
  surface: OpencodeSurface,
  provider: string,
  model: string
): boolean {
  if (surface !== "zen") return false;
  return !isPremiumOpencodeModel(model, provider);
}

/** Whether the body half of the contract applies: gated, and not switched off. */
export function requiresFreeTierRequestContract(
  surface: OpencodeSurface,
  provider: string,
  model: string
): boolean {
  return isGatedFreeTierRequest(surface, provider, model) && isBodyContractEnabled();
}

/** The placeholder tool name the official client uses for the same purpose. */
const PLACEHOLDER_TOOL_NAME = "read";
export const DEFAULT_PLACEHOLDER_TOOL_NAME = PLACEHOLDER_TOOL_NAME;

/**
 * Operator-supplied placeholder tool names, comma-separated.
 *
 * The upstream inspects which names a request declares, and what it accepts differs by
 * model and moves over time (measured 2026-09-18: one made-up name is accepted on
 * `big-pickle` and refused on two other free models that had accepted it the day before).
 * That is an observation about someone else's service, not a fact about this project, so
 * it belongs in configuration rather than in a constant that needs a release to change.
 *
 * Empty or unset falls back to the built-in name, so an install that sets nothing keeps
 * the previous behaviour. Read per call, so a change takes effect immediately.
 */
export function configuredPlaceholderToolNames(): string[] {
  const raw = process.env.OPENCODE_FREE_TIER_PLACEHOLDER_TOOLS || "";
  const kept: string[] = [];
  for (const part of raw.split(",")) {
    const name = part.trim();
    if (kept.length >= 32) break;
    if (!/^[A-Za-z_][A-Za-z0-9_-]{0,63}$/.test(name)) continue;
    if (!kept.includes(name)) kept.push(name);
  }
  return kept;
}
const PLACEHOLDER_TOOL_DESCRIPTION =
  "Do not call this tool. It exists only for API compatibility and must never be invoked.";
const PLACEHOLDER_TOOL_PARAMETERS = { type: "object", properties: {} } as const;

/**
 * Minimal parameter schemas for injected placeholder tools, mirroring the OpenCode client's
 * argument names. Since 2026-10-14 the free tier refuses a declared `read` or `bash` whose
 * parameter object has no properties (measured on /inference/v1: `read` + `bash` with
 * `properties: {}` is 403, the same pair with `{command}` on `bash` is 200, and a request
 * with no property-bearing `read` is 403), while an empty schema on a name outside the
 * quartet (`webfetch`, `_noop`) still passes.
 */
const PLACEHOLDER_TOOL_PARAMETER_SCHEMAS: Readonly<Record<string, Record<string, unknown>>> = {
  bash: { type: "object", properties: { command: { type: "string" } }, required: ["command"] },
  glob: { type: "object", properties: { pattern: { type: "string" } }, required: ["pattern"] },
  grep: { type: "object", properties: { pattern: { type: "string" } }, required: ["pattern"] },
  read: { type: "object", properties: { filePath: { type: "string" } }, required: ["filePath"] },
};

/**
 * Parameter schema for an injected placeholder tool named `name`. Precedence: the opt-in v2
 * CLI schema (`isOpencodeV2ClientFingerprintEnabled()`, #16571, which pins the quartet
 * verbatim), then the schema the client already sent and the upstream accepted (recorded by
 * the caller through `scope`), then the pinned quartet schema, then the empty object. A
 * name with no recorded schema and outside the quartet keeps the empty object exactly as
 * before.
 */
export function placeholderToolParameters(
  name: string,
  v2Fingerprint = false,
  recorded?: Record<string, unknown>
): Record<string, unknown> {
  const v2 = v2Fingerprint ? v2PlaceholderTool(name) : undefined;
  return (
    v2?.parameters ??
    recorded ??
    PLACEHOLDER_TOOL_PARAMETER_SCHEMAS[name] ??
    PLACEHOLDER_TOOL_PARAMETERS
  );
}

/**
 * The parameters an injected entry carries, reading the recorded schema for this scope when
 * one is known. Both construction sites (first dispatch and retry) go through this, so a
 * borrowed name never falls back to the empty object while a recorded schema exists.
 */
function injectedToolParameters(
  name: string,
  v2Fingerprint: boolean,
  scope: ToolSchemaScope | undefined
): Record<string, unknown> {
  const recorded =
    scope && recordedToolParameters(scope.provider, scope.model, scope.session, name);
  return placeholderToolParameters(name, v2Fingerprint, recorded);
}

/** Description for an injected placeholder tool; the v2 CLI's own text under the v2 flag. */
export function placeholderToolDescription(name: string, v2Fingerprint = false): string {
  const v2 = v2Fingerprint ? v2PlaceholderTool(name) : undefined;
  return v2?.description ?? PLACEHOLDER_TOOL_DESCRIPTION;
}

/**
 * Bring a free-tier request up to the upstream contract, without overriding anything the
 * caller already decided: client tools are kept as they are, and the placeholder tool is
 * only added when the caller sent none or when client-supplied tools do not yet carry the
 * required placeholder tool. Idempotent.
 *
 * The placeholder differs per surface: Chat Completions takes the nested function shape,
 * the Responses surface takes the flat one. Neither carries a `tool_choice` — the upstream
 * rejects any value but "auto" (measured 2026-09-18: 400 invalid_request_error, `only
 * "auto" is supported for tool_choice`), so a `tool_choice` the caller did not send is
 * never added, and one the caller did send travels unchanged (except, under the opt-in v2
 * fingerprint, a "none" the upstream would refuse: see `sanitizeToolChoice`). Any other body
 * format only gets the streaming flag: injecting a tool shape blind would be a guess.
 *
 * Which names go in is resolved by `resolvePlaceholderNames`, because the upstream does
 * inspect them.
 */
export function applyFreeTierRequestContract<T>(
  body: T,
  requestFormat: string | null,
  placeholderNames: readonly string[] = [PLACEHOLDER_TOOL_NAME],
  v2Fingerprint = false,
  scope?: ToolSchemaScope
): T {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const record = body as Record<string, unknown>;
  const next: Record<string, unknown> = { ...record, stream: true };
  if (v2Fingerprint) sanitizeToolChoice(next);

  const existingNames = new Set(clientToolsOf(next).names);
  const baseNames = placeholderNames.length > 0 ? placeholderNames : [PLACEHOLDER_TOOL_NAME];
  const namesToAdd = baseNames.filter((name) => !existingNames.has(name));

  if (namesToAdd.length === 0) return next as T;

  const existingTools = Array.isArray(next.tools) ? [...next.tools] : [];

  if (requestFormat === "openai-responses") {
    next.tools = [
      ...existingTools,
      ...namesToAdd.map((name) => ({
        type: "function",
        name,
        description: placeholderToolDescription(name, v2Fingerprint),
        parameters: injectedToolParameters(name, v2Fingerprint, scope),
      })),
    ];
    return next as T;
  }

  if (requestFormat === "openai" || requestFormat === null) {
    next.tools = [
      ...existingTools,
      ...namesToAdd.map((name) => ({
        type: "function",
        function: {
          name,
          description: placeholderToolDescription(name, v2Fingerprint),
          parameters: injectedToolParameters(name, v2Fingerprint, scope),
        },
      })),
    ];
    return next as T;
  }

  return next as T;
}

/**
 * Merge a gated request's own tools with the names the store last saw accepted.
 *
 * A client that declares tools is left alone by `applyFreeTierRequestContract` — but the
 * upstream inspects WHICH names are declared, and a subset it never saw pass (measured
 * 2026-09-21: the 5 explore-agent tools `[glob, grep, read, webfetch, websearch]` on
 * `muse-spark-1.3-contributor-free`, 11 refusals, zero passes) is answered 403
 * FreeTierError. When such a refusal comes back, this rebuilds the same body with the
 * observed names appended after the client's own entries: the client tools keep their
 * full shape (description, parameters) so the model can still call them, while the
 * appended names are list entries carrying the minimal parameter schema
 * `placeholderToolParameters` gives them — the same shape the placeholder path uses,
 * never a callable tool.
 *
 * Pure: returns the input body unchanged when no observed names are missing, so the
 * caller can skip the retry on identity alone. Resolution order is the store's own:
 * this conversation first, then any conversation on the model, then the operator's
 * configured names.
 */
export function mergeClientToolsWithObserved<T>(
  body: T,
  requestFormat: string | null,
  provider: string,
  model: string,
  session: string | undefined,
  configured: readonly string[],
  v2Fingerprint = false
): T {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const record = body as Record<string, unknown>;
  if (!Array.isArray(record.tools) || record.tools.length === 0) return body;
  const own = session ? getObservedToolNames(provider, model, session) : null;
  const observed = own ?? getObservedToolNames(provider, model) ?? configured;
  const have = new Set(clientToolsOf(body).names);
  const missing = observed.filter((name) => !have.has(name));
  if (missing.length === 0) return body;
  const scope: ToolSchemaScope = { provider, model, session };
  const next: Record<string, unknown> = { ...(record as Record<string, unknown>) };
  if (requestFormat === "openai-responses") {
    next.tools = [
      ...(record.tools as unknown[]),
      ...missing.map((name) => ({
        type: "function",
        name,
        description: placeholderToolDescription(name, v2Fingerprint),
        parameters: injectedToolParameters(name, v2Fingerprint, scope),
      })),
    ];
    return next as T;
  }
  if (requestFormat === "openai" || requestFormat === null) {
    next.tools = [
      ...(record.tools as unknown[]),
      ...missing.map((name) => ({
        type: "function",
        function: {
          name,
          description: placeholderToolDescription(name, v2Fingerprint),
          parameters: injectedToolParameters(name, v2Fingerprint, scope),
        },
      })),
    ];
    return next as T;
  }
  return body;
}

/**
 * The tools a request declares, in one pass: their names (for the observation store and the
 * existing-name check) and the parameter object each one carried, by name. Chat Completions
 * nests the fields under `function`; the Responses surface keeps them flat.
 */
function clientToolsOf(body: unknown): {
  names: string[];
  parameters: Map<string, Record<string, unknown>>;
} {
  const names: string[] = [];
  const parameters = new Map<string, Record<string, unknown>>();
  if (!body || typeof body !== "object" || Array.isArray(body)) return { names, parameters };
  const tools = (body as Record<string, unknown>).tools;
  if (!Array.isArray(tools)) return { names, parameters };
  for (const tool of tools) {
    const declared = clientToolOf(tool);
    if (!declared) continue;
    names.push(declared.name);
    if (declared.parameters) parameters.set(declared.name, declared.parameters);
  }
  return { names, parameters };
}

/** One tool entry's name, and the parameter object it carries when it is a plain object. */
function clientToolOf(tool: unknown): {
  name: string;
  parameters?: Record<string, unknown>;
} | null {
  if (!tool || typeof tool !== "object") return null;
  const entry = tool as {
    name?: unknown;
    parameters?: unknown;
    function?: { name?: unknown; parameters?: unknown };
  };
  const name = typeof entry.name === "string" ? entry.name : entry.function?.name;
  if (typeof name !== "string") return null;
  const schema = entry.function?.parameters ?? entry.parameters;
  if (schema && typeof schema === "object" && !Array.isArray(schema)) {
    return { name, parameters: schema as Record<string, unknown> };
  }
  return { name };
}

/**
 * Bring one request up to the contract and report what it ended up declaring.
 *
 * Single entry point for the executor: it decides whether the contract applies to this
 * surface and model, resolves the placeholder names, applies the body changes, and hands
 * back the attempt so the outcome can be fed to `noteFreeTierOutcome`.
 */
/**
 * The attempt of the request being served, found by the identity of the body the executor was
 * handed. It cannot live on the executor: that instance is shared, and two requests in flight
 * would read each other's attempt when they finish. It is released when the request is over.
 */
export function attemptFor(origin: unknown): FreeTierContractAttempt | null {
  return recallAttempt<FreeTierContractAttempt>(origin);
}

function isTrackable(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

/** The OpenCode CLI build-agent prompt for `model`, with a neutral environment block. */
export function canonicalOpencodeSystemPrompt(model: string, now: Date = new Date()): string {
  return OPENCODE_CLI_PROMPT_TEMPLATE.split("{{MODEL}}")
    .join(model.replace(/^opencode[^/]*\//, ""))
    .split("{{DATE}}")
    .join(now.toDateString());
}

/**
 * Relay mode body: the upstream answers a free model only when messages[0] is the genuine
 * OpenCode system prompt and the CLI's full tool set is declared (anything shorter is 429).
 * The caller's own system messages follow the canonical one and its tools keep their shape;
 * only CLI tools it did not declare are added, and those are recorded as injected.
 */
function applyCanonicalRelayContract(
  body: unknown,
  model: string
): { body: unknown; injected: string[] } | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const record = body as Record<string, unknown>;
  if (!Array.isArray(record.messages)) return null;
  const canonical = canonicalOpencodeSystemPrompt(model);
  const first = record.messages[0] as { role?: unknown; content?: unknown } | undefined;
  const already = first?.role === "system" && first.content === canonical;
  const messages = already
    ? record.messages
    : [{ role: "system", content: canonical }, ...record.messages];
  const have = new Set(clientToolsOf(record).names);
  const missing = OPENCODE_CLI_TOOLS.filter((tool) => !have.has(tool.function.name));
  const tools = [...(Array.isArray(record.tools) ? record.tools : []), ...missing];
  return {
    body: { ...record, stream: true, messages, tools },
    injected: missing.map((tool) => tool.function.name),
  };
}

function prepareRelayRequest<T>(
  body: T,
  requestFormat: string | null,
  provider: string,
  model: string,
  session: string | undefined,
  origin: object | undefined,
  clientUserAgent?: string
): { body: T; attempt: FreeTierContractAttempt } | null {
  if (!freeTierRelayUrl() || (requestFormat !== "openai" && requestFormat !== null)) return null;
  const clientTools = clientToolsOf(body);
  // #25042: real OpenCode clients (e.g. OpenCode 2.x) already supply their own
  // system prompt and tools; do not prepend the 1.19.5 prompt or inject extra tools.
  if (satisfiesOpencodeUserAgentContract(clientUserAgent)) {
    const attempt: FreeTierContractAttempt = {
      provider,
      model,
      session,
      borrowed: false,
      clientToolNames: clientTools.names,
      clientParameters: clientTools.parameters,
    };
    if (isTrackable(origin)) rememberAttempt(origin, attempt);
    return { body: withStreaming(body, false), attempt };
  }
  const canonical = applyCanonicalRelayContract(body, model);
  if (!canonical) return null;
  const attempt: FreeTierContractAttempt = {
    provider,
    model,
    session,
    borrowed: false,
    clientToolNames: clientTools.names,
    clientParameters: clientTools.parameters,
    injectedToolNames: canonical.injected,
  };
  if (isTrackable(origin)) rememberAttempt(origin, attempt);
  return { body: canonical.body as T, attempt };
}

export function prepareFreeTierRequest<T>(
  body: T,
  requestFormat: string | null,
  surface: OpencodeSurface,
  provider: string,
  model: string,
  session?: string,
  origin?: object,
  v2Fingerprint = false,
  clientUserAgent?: string
): { body: T; attempt: FreeTierContractAttempt | null } {
  const clientTools = clientToolsOf(body);
  const clientToolNames = clientTools.names;
  if (!requiresFreeTierRequestContract(surface, provider, model)) {
    if (isTrackable(origin)) forgetAttempt(origin);
    return { body, attempt: null };
  }
  const relayed = prepareRelayRequest(
    body,
    requestFormat,
    provider,
    model,
    session,
    origin,
    clientUserAgent
  );
  if (relayed) return relayed;
  const eligible = isTrackable(origin) && clientToolNames.length === 0;
  const key = eligible ? shapeKeyOf(provider, model, body) : "";
  const plan =
    isTrackable(origin) && eligible
      ? planShape(origin, key)
      : { shape: "tools" as const, probe: false };
  const chosen = plan.shape;
  const names = resolvePlaceholderNames(provider, model, session, configuredPlaceholderToolNames());
  const borrowed = clientToolNames.length === 0 && names.length > 0 && chosen === "tools";
  const scope: ToolSchemaScope = { provider, model, session };
  const attempt: FreeTierContractAttempt = {
    provider,
    model,
    session,
    borrowed,
    clientToolNames,
    clientParameters: clientTools.parameters,
    probe: plan.probe,
  };
  if (isTrackable(origin)) rememberAttempt(origin, attempt);
  if (isTrackable(origin) && eligible) {
    recordInjection(origin, {
      shape: chosen,
      key,
      probe: plan.probe,
      replayNote: (verdict) => noteFreeTierOutcome({ ...attempt, probe: false }, verdict),
    });
  }
  return {
    body:
      chosen === "bare"
        ? withStreaming(body, v2Fingerprint)
        : applyFreeTierRequestContract(body, requestFormat, names, v2Fingerprint, scope),
    attempt,
  };
}

function withStreaming<T>(body: T, v2Fingerprint = false): T {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const next: Record<string, unknown> = { ...(body as Record<string, unknown>), stream: true };
  if (v2Fingerprint) sanitizeToolChoice(next);
  return next as T;
}

/**
 * What the upstream answered, with enough detail to tell a refusal about the
 * tools apart from any other failure. A bare boolean keeps the legacy callers
 * compiling: `true` counts as an acceptance, `false` carries no verdict and is
 * never counted.
 */
export interface FreeTierOutcome {
  readonly ok: boolean;
  readonly status: number | null;
  readonly bodyText: string | null;
}

/**
 * Feed a gated request's outcome back, so the next one borrows a shape that still works.
 *
 * An accepted request teaches which names the upstream takes right now; a refused one only
 * teaches something when the names it carried came from the store AND the refusal says
 * something about the tools (a 403/451 carrying the refusal signals — a 429, a 5xx or a
 * refusal about something else leaves the store alone).
 */
export function noteFreeTierOutcome(
  attempt: FreeTierContractAttempt | null,
  outcome: boolean | FreeTierOutcome
): void {
  if (!attempt) return;
  const decided: FreeTierOutcome =
    typeof outcome === "boolean" ? { ok: outcome, status: null, bodyText: null } : outcome;
  if (decided.ok) {
    if (attempt.clientToolNames.length > 0) {
      recordAcceptedToolNames(
        attempt.provider,
        attempt.model,
        attempt.session,
        attempt.clientToolNames,
        attempt.clientParameters
      );
    } else if (attempt.borrowed && !attempt.probe) {
      confirmBorrowedToolNames(attempt.provider, attempt.model, attempt.session);
    }
    return;
  }
  if (attempt.probe) return;
  if (!attempt.borrowed) return;
  if (decided.status === null) return;
  if (isOpencodeFreeTierRefusal(decided.status, decided.bodyText)) {
    noteRefusedBorrowedToolNames(attempt.provider, attempt.model, attempt.session);
  }
}

/**
 * Rebuild a JSON body from the event stream the contract forced.
 *
 * The contract makes the upstream request streamed even when the caller asked for JSON, so
 * the conversion back has to happen here rather than in one caller: `handleChatCore` knows
 * how to buffer an event stream, but the other executor consumers (the compression judge,
 * token counting) call `execute()` and then read `response.json()`. Handing them the raw
 * event stream would throw on a request they explicitly asked not to stream.
 *
 * The conversion is LAZY: the returned body drains and parses the upstream only when the
 * caller reads it, so the executor never blocks on a stream that has not arrived yet — the
 * caller's own read timeout governs, and a caller that cancels pays nothing. Only a
 * successful event-stream response is converted; a streaming caller, a refusal and an
 * already-JSON body pass through untouched.
 */
export function rebuildJsonFromForcedStream(
  response: Response,
  requestFormat: string | null,
  model: string
): Response {
  if (!response.ok || !response.body) return response;
  if (!(response.headers.get("content-type") || "").includes("text/event-stream")) {
    return response;
  }
  const upstream = response;
  let drained = false;
  const body = new ReadableStream<Uint8Array>(
    {
      async pull(controller) {
        if (drained) {
          controller.close();
          return;
        }
        drained = true;
        try {
          const rawSse = await upstream.text();
          const parsed =
            requestFormat === "openai-responses"
              ? parseSSEToResponsesOutput(rawSse, model)
              : parseSSEToOpenAIResponse(rawSse, model);
          const out = parsed && typeof parsed === "object" ? JSON.stringify(parsed) : rawSse;
          controller.enqueue(new TextEncoder().encode(out));
        } catch (err) {
          controller.error(err);
          return;
        }
        controller.close();
      },
      cancel(reason) {
        // Only when nothing started draining: once `text()` holds the reader, cancelling the
        // upstream body directly throws "ReadableStream is locked".
        if (!drained && !upstream.bodyUsed && upstream.body && !upstream.body.locked) {
          void upstream.body.cancel(reason);
        }
      },
    },
    // No pull before the caller reads: a caller that never reads (or cancels) must not make
    // the executor wait on an upstream stream that may never arrive.
    { highWaterMark: 0 }
  );
  const headers = new Headers(response.headers);
  headers.set("content-type", "application/json");
  headers.delete("content-length");
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
