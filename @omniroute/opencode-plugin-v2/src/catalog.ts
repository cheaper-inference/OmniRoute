import type { Model, Provider } from "@opencode/plugin";
import {
  passesProviderCombo,
  passesProviderFilter,
  resolveProviderFilter,
  warnProviderMatchedNothing,
  type ProviderFilter,
  type ProviderResolve,
} from "./provider-filter.js";
import type { LegacyModel } from "./legacy-model.js";
import {
  catalogOrderComparator,
  DEFAULT_CATALOG_ORDER,
  toOrderEntry,
  type CatalogOrderEntry,
  type CatalogOrderSpec,
} from "./catalog-order.js";
import { isUserComboRow, usesModelsComboSource, type CombosSource } from "./combos-source.js";
import {
  comboLookupName,
  filterRawPoolByPreset,
  foldComboPresetSteps,
  presetsActive,
  recordComboPresetVerdict,
  type CapabilityPresetFlags,
  passesCapabilityPresets,
} from "./capability-presets.js";
import { type FreeOptions, INFERRED_FREE_LABEL } from "./shared/free-signals.js";
import { isInferredFree, warnOnEmptyFreeOverlay } from "./shared/free-signals.js";
import { isRouterEntryId } from "./shared/router-id.js";
import {
  isHttpUrl,
  type ApiFormatV2,
  type LogLevel,
  type Logger,
  type OmniRouteCombosFetcher,
  type OmniRouteEnrichmentEntry,
  type OmniRouteEnrichmentFetcher,
  type OmniRouteEnrichmentMap,
  type OmniRouteModelsFetcher,
  type OmniRouteProviderConnection,
  type OmniRouteProvidersFetcher,
  type OmniRouteRawCombo,
  type OmniRouteRawModelEntry,
  applyEnrichment,
  buildAliasToCanonicalIdentityMap,
  buildCanonicalToAliasMap,
  buildModelDisplayName,
  canonicalDedupSet,
  canonicalInfo,
  countFreeTierMatch,
  createLogger,
  defaultOmniRouteEnrichmentFetcher,
  defaultOmniRouteProvidersFetcher,
  disambiguateDisplayNames,
  ensureV1Suffix,
  isUsableCombo,
  isUsableRawModelId,
  lookupEnrichment,
  mapComboToModelV2,
  mapRawModelToModelV2,
  slugAlias,
  stableIdSuffix,
  usableProviderAliasSet,
  withInferredFreeLabel,
} from "./shared/index.js";
import {
  compileModelListFilter,
  matchesModelFilter,
  type ModelListFilter,
} from "./model-filter.js";
import {
  FRESH_PER_OWNER,
  FRESH_WINDOW_DAYS,
  SHOWCASE_PER_OWNER,
  baseIdOf,
  freshWindowDaysToMs,
  isFlatVariantOf,
  passesWhatServes,
  readEntryStatus,
  selectFreshKeptIds,
  selectShowcaseIds,
  staysDropped,
} from "./catalog-freshness.js";
export {
  FRESH_PER_OWNER,
  FRESH_WINDOW_DAYS,
  FRESHNESS_WINDOW_MS,
  SHOWCASE_PER_OWNER,
  baseIdOf,
  compareByRecency,
  freshWindowDaysToMs,
  isFlatTierId,
  isFlatVariantOf,
  isFreshModel,
  ownerKeyOf,
  passesWhatServes,
  selectFreshKeptIds,
  selectShowcaseIds,
  staysDropped,
} from "./catalog-freshness.js";
export type { ModelListFilter } from "./model-filter.js";

export type ModelsFetcher = OmniRouteModelsFetcher;
export type CombosFetcher = OmniRouteCombosFetcher;
export type ProvidersFetcher = OmniRouteProvidersFetcher;
export type EnrichmentFetcher = OmniRouteEnrichmentFetcher;

export interface EndpointTimeouts {
  models?: number;
  combos?: number;
  enrichment?: number;
}

export interface ResolvedOptions extends FreeOptions {
  providerId: string;
  baseURL: string;
  apiKey: string;
  managementReadToken?: string;
  timeoutMs: number;
  timeouts?: EndpointTimeouts;
  logger?: Logger;
  logLevel?: LogLevel;
  startupDebug?: boolean;
  modelCacheTtlMs: number;
  /** Whether to render the editor in a trailing parenthesis (default true). */
  providerTag?: boolean;
  displayName?: string;
  apiFormat?: ApiFormatV2;
  visibleModels?: string[];
  hiddenModels?: string[];
  providersAllow?: string[];
  usableOnly: boolean;
  /** Hide every combo when false (default true keeps combos). */
  combos?: boolean;
  /** Hide routing entries when false (default true keeps them). */
  routers?: boolean;
  /**
   * Combo source. Absent or `"api"` keeps the member-verified `/api/combos`
   * pass; `"models"` opts into the `/v1/models` combo rows when no
   * member-level filter is on (see `usesModelsComboSource`).
   */
  combosSource?: CombosSource;
  toolsOnly?: boolean;
  visionOnly?: boolean;
  enrichment?: OmniRouteEnrichmentMap | boolean;
  /**
   * Ordered catalog sort criteria; each with an optional direction. Absent or
   * empty applies the default chain `provider → name → recency → id`.
   */
  modelOrder?: readonly CatalogOrderSpec[];
  /**
   * Per-provider showcase size. Absent means the catalog default
   * (`SHOWCASE_PER_OWNER`); direct callers keep working without it.
   */
  showcasePerOwner?: number;
  /**
   * Per-provider fresh cap. Absent means the catalog default
   * (`FRESH_PER_OWNER`); direct callers keep working without it.
   */
  freshPerOwner?: number;
  /**
   * Freshness window in days. Absent means the catalog default (FRESH_WINDOW_DAYS);
   * direct callers keep working without it.
   */
  freshWindowDays?: number;
  /**
   * Usage memory over the statically dropped entries. Absent means
   * enabled (default on); false disables it. Needs a management token —
   * without one the memory stays inert.
   */
  usageMemory?: boolean;
  /**
   * Shared collision-warning dedupe set keyed `cacheKey::comboKey`. When
   * omitted a fresh per-publish set is used. index.ts passes one setup-wide
   * set so a repeated publish (stale replay + refresh) warns once per key.
   */
  collisionWarned?: Set<string>;
  /**
   * Publish one provider per upstream canonical instead of a single provider.
   * Off by default: direct callers and existing configurations keep the
   * current single-provider output.
   */
  publishPerProvider?: boolean;
}

export interface CatalogFetchers {
  fetcher?: ModelsFetcher;
  combosFetcher?: CombosFetcher;
  providersFetcher?: ProvidersFetcher;
  enrichmentFetcher?: EnrichmentFetcher;
  models?: ModelsFetcher;
  combos?: CombosFetcher;
  providers?: ProvidersFetcher;
  enrichment?: EnrichmentFetcher;
  /**
   * Resolves the model ids used in the last 30 days from the gateway
   * usage analytics. Injected so unit tests can stub it; defaults to
   * a single `GET <root>/api/usage/analytics?range=30d` call.
   */
  usageFetcher?: OmniRouteUsageFetcher;
  /** Alias of `usageFetcher`, same shape as the other fetcher pairs. */
  usage?: OmniRouteUsageFetcher;
  /**
   * Called when a gateway source cannot be read. Without it this function
   * degrades silently — the catalog publishes with raw ids and no combos and
   * nothing says why, which is the failure the plugin path reports.
   */
  onSourceError?: (endpoint: string, reason: string) => void;
}

/** Contract for the 30-day usage memory: model ids only, never payloads. */
export type OmniRouteUsageFetcher = (
  rootBaseURL: string,
  managementToken: string,
  timeoutMs?: number,
  onSourceError?: (endpoint: string, reason: string) => void
) => Promise<string[]>;

function trimUsageSlashes(value: string): string {
  let i = value.length;
  while (i > 0 && value.charCodeAt(i - 1) === 0x2f /* "/" */) i--;
  return i === value.length ? value : value.slice(0, i);
}

/**
 * Default usage fetcher: one `GET <root>/api/usage/analytics?range=30d`
 * call with the management token, reading `byModel[].model` (plus
 * `rawModel` when present) as plain identifiers. Refusals, network
 * errors and a 2xx without a `byModel` table THROW so the caller keeps
 * the statically dropped entries; only a 2xx array (even empty)
 * narrows the catalog.
 */
export const defaultOmniRouteUsageFetcher: OmniRouteUsageFetcher = async (
  rootBaseURL,
  managementToken,
  timeoutMs = 10_000,
  onSourceError
) => {
  if (!rootBaseURL) throw new Error("[omniroute-v2] baseURL required to fetch usage analytics");
  if (!managementToken) throw new Error("[omniroute-v2] management token required");
  const trimmed = trimUsageSlashes(rootBaseURL);
  const root = trimmed.replace(/\/v\d+$/, "");
  const url = `${root}/api/usage/analytics?range=30d`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${managementToken}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      onSourceError?.("/api/usage/analytics", `HTTP ${res.status}`);
      throw new Error(`[omniroute-v2] GET ${url} failed: ${res.status} ${res.statusText}`);
    }
    const body = (await res.json()) as unknown;
    const table = (body as { byModel?: unknown } | null | undefined)?.byModel;
    if (!Array.isArray(table)) {
      onSourceError?.("/api/usage/analytics", "missing byModel table");
      throw new Error("[omniroute-v2] usage analytics response has no byModel table");
    }
    const rows = table as unknown[];
    const out: string[] = [];
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      const model = (row as { model?: unknown }).model;
      const rawModel = (row as { rawModel?: unknown }).rawModel;
      if (typeof model === "string" && model.length > 0) out.push(model);
      if (typeof rawModel === "string" && rawModel.length > 0 && rawModel !== model)
        out.push(rawModel);
    }
    return out;
  } catch (err) {
    throw err instanceof Error ? err : new Error(String(err));
  } finally {
    clearTimeout(timer);
  }
};

/**
 * Resolve the usage memory over the statically dropped entries only.
 * No dropped entries (or no management token) means no call at all.
 * Success returns the lowercased id set (empty set = the gateway
 * answered "no usage", a narrowed fallback); failure warns once and
 * returns an empty set, so a down gateway never reopens the picker.
 */
async function resolveUsageIds(
  dropped: readonly OmniRouteRawModelEntry[],
  opts: ResolvedOptions,
  fetchers: CatalogFetchers | undefined,
  log: Logger
): Promise<Set<string>> {
  if (dropped.length === 0) return new Set();
  if (!opts.managementReadToken) return new Set();
  const fetchUsage = fetchers?.usageFetcher ?? fetchers?.usage ?? defaultOmniRouteUsageFetcher;
  let used: string[];
  try {
    used = await fetchUsage(
      opts.baseURL,
      opts.managementReadToken,
      opts.timeoutMs,
      fetchers?.onSourceError
    );
  } catch (err) {
    log.warn(
      `[omniroute-v2] usage fetch failed, no dropped models restored: ${err instanceof Error ? err.message : String(err)}`
    );
    return new Set();
  }
  const out = new Set<string>();
  const capped = used.slice(0, 50);
  for (const id of capped) {
    if (typeof id !== "string" || id.length === 0) continue;
    out.add(id.toLowerCase());
  }
  return out;
}

/**
 * True on an exact usage hit, or when usage names a flat variant of this
 * base entry: the base restores in place of its flat, never the flat
 * itself (flats stay excluded by the `restorable` filter above).
 */
function matchesUsage(
  id: string,
  used: ReadonlySet<string>,
  allIds?: ReadonlySet<string>
): boolean {
  const lower = id.toLowerCase();
  if (used.has(lower)) return true;
  if (isFlatVariantOf(id, allIds)) return false;
  for (const name of used) {
    if (baseIdOf(name) === lower) return true;
  }
  return false;
}

export type StableModelInfo = Model.Info;
export type StableProviderInfo = Provider.Info;

/**
 * Every path the refresh flow may request. The removed virtual-entries route
 * is absent by construction: no fetcher may build it, and the route-guard
 * test below checks that no stubbed call ever matches it.
 */
export const DECLARED_REFRESH_ROUTES = [
  "/v1/models",
  "/api/combos",
  "/api/providers",
  "/api/pricing/models",
  "/api/pricing",
  "/api/free-tier/summary",
] as const;

/**
 * Whether a request pathname belongs to the declared refresh set. Exact
 * equality on purpose: a prefix check would re-admit the removed route via
 * its `/api/combos/` prefix.
 */
export function isDeclaredRefreshPath(pathname: string): boolean {
  return (DECLARED_REFRESH_ROUTES as readonly string[]).includes(pathname);
}

/**
 * Structural mirror of the stable `ctx.provider.transform` editor, used as
 * the parameter type where the payload is handed to the host (and in tests
 * that fake the editor). Kept as documentation of the contract surface even
 * where only `add` is exercised.
 */
export interface StableProviderEditor {
  add(input: { info: StableProviderInfo; models: readonly StableModelInfo[] }): void;
  get(providerID: string): { provider: StableProviderInfo } | undefined;
  list(): readonly { provider: StableProviderInfo }[];
  update(providerID: string, update: (provider: StableProviderInfo) => void): void;
  remove(providerID: string): void;
  readonly models: {
    set(providerID: string, models: readonly StableModelInfo[]): void;
    update(providerID: string, modelID: string, update: (model: StableModelInfo) => void): void;
    remove(providerID: string, modelID: string): void;
  };
}

/**
 * Project the legacy catalog entry the shared mappers produce onto the
 * stable `Model.Info` shape. The mapper layer stays untouched; only this
 * boundary knows both shapes. Extra legacy-only keys (`api`, `options`,
 * string `release_date`) are dropped, never cast across.
 */
export function legacyToStable(
  providerID: string,
  modelID: string,
  m: LegacyModel,
  apiKey: string,
  baseURL: string
): StableModelInfo {
  if (!m.api || typeof m.api.npm !== "string" || m.api.npm.length === 0) {
    throw new Error(
      "[omniroute-v2] refusing to publish a model without an api block (missing api.npm)"
    );
  }
  if (!isHttpUrl(m.api.url)) {
    throw new Error(
      "[omniroute-v2] refusing to publish a model whose api block carries no http(s) url"
    );
  }
  const stablePackage =
    m.api.npm === "@ai-sdk/anthropic" ? "@opencode/ai/providers/anthropic" : NPM_OPENAI_COMPAT;
  const input: string[] = [];
  if (m.capabilities.input.text) input.push("text");
  if (m.capabilities.input.audio) input.push("audio");
  if (m.capabilities.input.image) input.push("image");
  if (m.capabilities.input.video) input.push("video");
  if (m.capabilities.input.pdf) input.push("pdf");
  const output: string[] = [];
  if (m.capabilities.output.text) output.push("text");
  if (m.capabilities.output.audio) output.push("audio");
  if (m.capabilities.output.image) output.push("image");
  if (m.capabilities.output.video) output.push("video");
  if (m.capabilities.output.pdf) output.push("pdf");
  const variants = Object.entries(m.variants ?? {}).map(([id, body]) => ({
    id,
    settings: { ...(body as Record<string, unknown>) },
    headers: {},
    body: { ...(body as Record<string, unknown>) },
  }));
  const parsed = Date.parse(m.release_date);
  const info = {
    id: modelID,
    modelID,
    providerID,
    ...(m.family !== undefined ? { family: m.family } : {}),
    name: m.name,
    package: stablePackage,
    settings: { baseURL: ensureV1Suffix(baseURL), apiKey },
    headers: { ...m.headers },
    ...(Object.keys(m.options).length > 0 ? { body: { ...m.options } } : {}),
    capabilities: {
      tools: m.capabilities.toolcall,
      input,
      output,
      temperature: m.capabilities.temperature ?? true,
    },
    ...(m.capabilities.reasoning ? { compatibility: {} } : {}),
    variants,
    time: { released: Number.isNaN(parsed) ? 0 : parsed },
    cost: [{ input: m.cost.input, output: m.cost.output, cache: { ...m.cost.cache } }],
    status: m.status,
    enabled: true,
    limit: { ...m.limit },
  } as unknown;
  return info as StableModelInfo;
}

const NPM_OPENAI_COMPAT = "@opencode/ai/providers/openai-compatible";

/**
 * Fail-fast guard for a pre-mapped `api` block: the snapshot filter and the
 * stale-entry suite checks it, and the beta-replay adapter relies on the
 * same refusal for entries that bypass the mapper. New mapper output always
 * carries a valid block via `resolveApiBlockV2`, so this fires only on stale
 * snapshots or hand-built entries.
 */
export function legacyApiToInfoApi(api: LegacyModel["api"]): {
  id: string;
  type: "aisdk";
  package: string;
  url: string;
} {
  if (!api || typeof api.npm !== "string" || api.npm.length === 0) {
    throw new Error(
      "[omniroute-v2] refusing to publish a model without an api block (missing api.npm)"
    );
  }
  // The host reads `api.url` in `prepareOptions` and never falls back to the
  // provider's own, so a model published without one reaches the AI SDK with no
  // baseURL and fails at call time with a bare `Invalid URL` — no request on the
  // wire, nothing in the gateway logs, no model named.
  if (!isHttpUrl(api.url)) {
    throw new Error(
      "[omniroute-v2] refusing to publish a model whose api block carries no http(s) url"
    );
  }
  return { id: api.id, type: "aisdk", package: api.npm, url: api.url };
}

export interface PublishCounts {
  models: number;
  combos: number;
}

export function passesModelAllowlist(
  id: string,
  visible?: ModelListFilter,
  hidden?: ModelListFilter
): boolean {
  if (hidden) {
    if (matchesModelFilter(id, hidden)) return false;
  }
  if (visible) {
    if (!matchesModelFilter(id, visible)) return false;
  }
  return true;
}

export function passesComboAllowlist(combo: OmniRouteRawCombo, visible?: ModelListFilter): boolean {
  if (!visible) return true;
  const steps = Array.isArray(combo.models) ? combo.models : [];
  if (steps.length === 0) return true;
  let sawResolvableMember = false;
  for (const step of steps) {
    if (step?.kind === "combo-ref") continue;
    const modelId = typeof step?.model === "string" ? step.model : "";
    if (modelId.length === 0) continue;
    sawResolvableMember = true;
    if (matchesModelFilter(modelId, visible)) return true;
  }
  if (!sawResolvableMember) return true;
  return false;
}

/**
 * Copy the converted legacy fields onto a stable `Model.Info` target.
 * Kept for the beta-replay adapter below (`publishCatalog`), which reuses it
 * per entry; new code calls `legacyToStable` via `buildProviderPayload`.
 */
export function assignModelFields(
  target: StableModelInfo,
  source: LegacyModel,
  apiKey: string,
  baseURL: string
): void {
  const info = legacyToStable(
    (target.providerID as string) || source.providerID,
    (target.id as string) || source.id,
    source,
    apiKey,
    baseURL
  );
  Object.assign(target, info);
}

/**
 * Copy the provider identity fields onto a stable `Provider.Info` target.
 * Kept for the beta-replay adapter below (`publishCatalog` writes `name` /
 * `integrationID` through it before adding stable fields); new code builds
 * the provider object inline in `buildProviderPayload`.
 */
export function assignProviderFields(
  target: StableProviderInfo,
  source: { name: string; integrationID: string },
  _contract?: unknown
): void {
  (target as { name: string }).name = source.name;
  (target as { integrationID: string }).integrationID = source.integrationID;
}

/** A widened capability flag (`boolean | { field }`) read back as a plain flag. */
/**
 * Resolve the display-name + pricing overlay. A caller may hand over a
 * ready-made map (tests, pre-resolved overlays) or turn the fetch off; a
 * failed fetch soft-fails to an empty map so the catalog still publishes,
 * with mapper-default names and zeroed pricing rather than nothing at all.
 */
async function resolveEnrichmentOverlay(
  opts: ResolvedOptions,
  fetchers: CatalogFetchers | undefined,
  log: Logger
): Promise<OmniRouteEnrichmentMap> {
  if (opts.enrichment instanceof Map) return opts.enrichment;
  if (opts.enrichment === false) return new Map();
  const fetchEnrichment =
    fetchers?.enrichmentFetcher ?? fetchers?.enrichment ?? defaultOmniRouteEnrichmentFetcher;
  try {
    return await fetchEnrichment(
      opts.baseURL,
      opts.managementReadToken ?? opts.apiKey,
      opts.timeouts?.enrichment ?? opts.timeoutMs,
      fetchers?.onSourceError
    );
  } catch (err) {
    log.warn(
      `[omniroute-v2] enrichment fetch failed, continuing without names/pricing: ${err instanceof Error ? err.message : String(err)}`
    );
    return new Map();
  }
}

/**
 * Resolve the provider aliases worth publishing when `usableOnly` is on.
 * Gated on the flag, so the default configuration issues no request at all.
 * The filter subtracts: a failed or empty connections fetch yields
 * `undefined` and keeps the whole catalog, because only a prefix proven not
 * provisioned may be dropped.
 */
async function resolveUsableAliases(
  opts: ResolvedOptions,
  providersFetcher: OmniRouteProvidersFetcher | undefined,
  onSourceError: ((endpoint: string, reason: string) => void) | undefined,
  enrichment: OmniRouteEnrichmentMap,
  timeoutMs: number,
  log: Logger
): Promise<ReturnType<typeof usableProviderAliasSet> | undefined> {
  if (!opts.usableOnly) return undefined;
  let rawConnections: OmniRouteProviderConnection[];
  try {
    const fetchProviders = providersFetcher ?? defaultOmniRouteProvidersFetcher;
    rawConnections = await fetchProviders(
      opts.baseURL,
      opts.managementReadToken ?? opts.apiKey,
      timeoutMs,
      onSourceError
    );
  } catch (err) {
    log.warn(
      `[omniroute-v2] providers fetch failed, usableOnly filter disabled for this refresh: ${err instanceof Error ? err.message : String(err)}`
    );
    rawConnections = [];
  }
  return rawConnections.length > 0 ? usableProviderAliasSet(rawConnections, enrichment) : undefined;
}

/** Everything the combo collection pass reads, passed as one value. */
interface PublishContext {
  opts: ResolvedOptions;
  log: Logger;
  providerId: string;
  enrichment: OmniRouteEnrichmentMap;
  rawModelById: Map<string, OmniRouteRawModelEntry>;
  collected: Map<string, LegacyModel>;
  /** Publication groups, cleared when a combo overwrites an aliased model key. */
  groups?: Map<string, PublishGroup>;
  publishedKeys: Set<string>;
  publishedModelIds: Map<string, string>;
  visibleFilter: ReturnType<typeof compileModelListFilter>;
  hiddenFilter: ReturnType<typeof compileModelListFilter>;
  usable: ReturnType<typeof usableProviderAliasSet> | undefined;
  canonicalToAlias: ReturnType<typeof buildCanonicalToAliasMap>;
  providerFilter: ProviderFilter | undefined;
  providerResolve: ProviderResolve | undefined;
  /** Precomputed once per publish: every allow entry sits outside the vocabulary. */
  providerAllUnknown: boolean;
  combosFetcher: CatalogFetchers["combos"] | undefined;
  combosTimeout: number;
  /** Shared with the combos pass: one collision warning per key, per run. */
  warnedCombos: Set<string>;
  cacheKey: string;
  /** Per-entry inferred-free verdict, bound to this publish's overlay. */
  isFreeInferred: (id: string, entry: OmniRouteEnrichmentEntry | undefined) => boolean;
}

/**
 * Fetch the gateway's combos and publish them, resolving nested combo-refs to
 * a fixpoint first: a combo whose members are themselves combos only knows its
 * lowest common denominator once those are known. Combos that never resolve
 * are dropped rather than published with a fabricated capability set, and
 * reported once.
 *
 * Returns the published and provider-dropped counts, or `undefined` when the
 * combos fetch failed — the caller then publishes a models-only catalog
 * instead of an empty one.
 */
async function publishCombos(
  ctx: PublishContext
): Promise<{ published: number; providerDropped: number } | undefined> {
  const {
    opts,
    log,
    providerId: X,
    enrichment,
    rawModelById,
    collected,
    groups,
    publishedKeys,
    publishedModelIds,
    visibleFilter,
    hiddenFilter,
    usable,
    canonicalToAlias,
    providerFilter,
    providerResolve,
    providerAllUnknown,
    combosFetcher,
    combosTimeout,
    warnedCombos,
    cacheKey,
  } = ctx;
  const { isFreeInferred } = ctx;
  let rawCombos: OmniRouteRawCombo[];
  try {
    rawCombos = combosFetcher
      ? await combosFetcher(opts.baseURL, opts.managementReadToken ?? opts.apiKey, combosTimeout)
      : [];
  } catch (err) {
    log.warn(
      `[omniroute-v2] combos fetch failed, falling back to models-only catalog: ${err instanceof Error ? err.message : String(err)}`
    );
    return undefined;
  }

  let comboCount = 0;
  let providerDropped = 0;
  // Ported from v1 (fixpoint 8 passes + warn once per (cacheKey, comboKey)
  // + intentional-dedup exception). Nested combo-refs resolve against the
  // friendly combo name; unresolvable combos are dropped (never published
  // with a fabricated empty LCD) and reported once.
  const MAX_COMBO_PASSES = 8;
  const pending = rawCombos.filter((combo) => {
    if (!combo || !combo.id) return false;
    if (combo.isHidden === true) return false;
    if (usable && !isUsableCombo(combo, usable)) return false;
    if (visibleFilter && !passesComboAllowlist(combo, visibleFilter)) return false;
    // Deny wins for combos too: a user who hides an id expects it gone from
    // the picker whether it is a model or a combo built on it.
    if (hiddenFilter && passesComboAllowlist(combo, hiddenFilter)) return false;
    if (!passesProviderCombo(combo, providerFilter, providerResolve, providerAllUnknown)) {
      if (providerFilter) providerDropped += 1;
      return false;
    }
    return true;
  });
  const resolvedByName = new Map<string, LegacyModel>();
  const presetByName = new Map<string, boolean>();
  const activeFlags: CapabilityPresetFlags = {
    freeOnly: opts.freeOnly,
    toolsOnly: opts.toolsOnly,
    visionOnly: opts.visionOnly,
  };
  let unresolved: typeof pending = [];

  for (let pass = 0; pass < MAX_COMBO_PASSES && pending.length > 0; pass++) {
    const stillPending: typeof pending = [];
    for (const combo of pending) {
      const { memberEntries, deferred, failsPreset, countable, hasSkippedStep } =
        foldComboPresetSteps(
          combo,
          rawModelById,
          resolvedByName,
          presetByName,
          enrichment,
          canonicalToAlias,
          activeFlags,
          isFreeInferred
        );
      if (deferred) {
        stillPending.push(combo);
        continue;
      }
      const mapped = mapComboToModelV2(combo, memberEntries, X, opts.baseURL, opts.apiFormat, {
        hasSkippedStep,
      });
      mapped.name = buildModelDisplayName({
        rawId: mapped.name,
        isCombo: true,
        displayName: combo.displayName,
      });
      const comboEnrichment = lookupEnrichment(combo.id, enrichment, canonicalToAlias);
      applyEnrichment(mapped, comboEnrichment, {
        isCombo: true,
        displayName: combo.displayName,
      });
      const comboName = comboLookupName(combo);
      const comboInferred = isFreeInferred(combo.id, comboEnrichment);
      const passesMembers = recordComboPresetVerdict(
        presetByName,
        combo,
        failsPreset,
        countable,
        activeFlags
      );
      if (
        presetsActive(activeFlags)
          ? !passesMembers
          : !passesCapabilityPresets(mapped, comboEnrichment, {
              freeOnly: opts.freeOnly,
              freeInferred: comboInferred,
              toolsOnly: opts.toolsOnly,
              visionOnly: opts.visionOnly,
            } satisfies CapabilityPresetFlags)
      )
        continue;
      if (comboInferred) mapped.name = withInferredFreeLabel(mapped.name, INFERRED_FREE_LABEL);
      const mid = mapped.id.startsWith(X + "/") ? mapped.id.slice(X.length + 1) : mapped.id;
      const key = X + "/" + mid;
      if (publishedKeys.has(key)) {
        // Intentional dedup (v1 parity): `/v1/models` pre-mirrors combos as
        // raw entries, so the combo's friendly NAME matches the overwritten
        // entry's model id (bare or provider-prefixed, endsWith to cover
        // both). Only warn on a genuine accidental collision (name differs
        // from the entry it overwrites).
        const existingId = publishedModelIds.get(key) ?? "";
        const friendly =
          typeof combo.name === "string" && combo.name.trim().length > 0
            ? combo.name.trim()
            : combo.id;
        const isIntentionalDedup =
          existingId === friendly ||
          existingId === X + "/" + friendly ||
          existingId.endsWith("/" + friendly);
        if (!isIntentionalDedup) {
          const dedupeKey = `${cacheKey}::${key}`;
          if (!warnedCombos.has(dedupeKey)) {
            warnedCombos.add(dedupeKey);
            log.warn(`[omniroute-v2] combo key "${key}" collides with a model id; combo wins.`);
          }
        }
      }
      // A combo spanning providers stays on the base provider even when its
      // friendly name collides with an aliased model's publication key.
      groups?.delete(key);
      collected.set(key, mapped);
      publishedKeys.add(key);
      publishedModelIds.set(key, mapped.id);
      comboCount += 1;
      if (!resolvedByName.has(comboName)) resolvedByName.set(comboName, mapped);
    }
    if (stillPending.length === pending.length) {
      unresolved = stillPending;
      break;
    }
    unresolved = stillPending;
    pending.length = 0;
    pending.push(...stillPending);
  }

  if (unresolved.length > 0) {
    log.warn(
      `[omniroute-v2] ${unresolved.length} combo(s) could not resolve all nested combo-refs after ${MAX_COMBO_PASSES} passes; dropped to avoid over-claiming.`
    );
  }
  return { published: comboCount, providerDropped };
}

/** The publication target of one catalog entry when per-provider output is on. */
export interface PublishGroup {
  providerId: string;
  displayName: string;
}

/** One provider and its models as handed to the host editor. */
export interface ProviderPayload {
  info: StableProviderInfo;
  models: StableModelInfo[];
}

/** Mutable view of a provider while the host passes it to `editor.update`. */
type MutableProvider = { -readonly [K in keyof StableProviderInfo]: StableProviderInfo[K] };

/**
 * Collect the full catalog (models + combos) as legacy entries
 * keyed `providerId/bareId`, then project them onto the stable contract in
 * `buildProviderPayload`. Collect-then-project keeps every fetch/filter/LCD
 * behavior identical to the beta path while the only host touchpoint is the
 * single `editor.add` in the payload builder.
 */
export interface CollectedCatalog {
  entries: Map<string, LegacyModel>;
  counts: PublishCounts;
  /** Publication target per entry key. Absent on cold snapshots and direct calls. */
  groups?: Map<string, PublishGroup>;
}

/**
 * Warn-on-change gate for the structural catalog lines: identical counters
 * republished every refresh are the same information, so each line is emitted
 * once per options instance until its signature changes. State is keyed by
 * the options object (one per plugin instance in production), never global.
 */
const catalogWarnSignatures = new WeakMap<object, { summary?: string; freeOnly?: string }>();

function shouldEmitCatalogWarn(
  opts: object,
  kind: "summary" | "freeOnly",
  signature: string
): boolean {
  let seen = catalogWarnSignatures.get(opts);
  if (!seen) {
    seen = {};
    catalogWarnSignatures.set(opts, seen);
  }
  if (seen[kind] === signature) return false;
  seen[kind] = signature;
  return true;
}

function resetCatalogWarn(opts: object, kind: "summary" | "freeOnly"): void {
  const seen = catalogWarnSignatures.get(opts);
  if (seen) delete seen[kind];
}

export async function collectCatalog(
  opts: ResolvedOptions,
  fetchers?: CatalogFetchers
): Promise<CollectedCatalog> {
  const X = opts.providerId;
  const log = opts.logger ?? createLogger(opts.startupDebug ? "debug" : (opts.logLevel ?? "warn"));
  const perProvider = opts.publishPerProvider === true;
  const groups = perProvider ? new Map<string, PublishGroup>() : undefined;
  const usedProviderIds = new Set<string>([X]);
  // One upstream identity maps to one provider across every entry it serves.
  // Dirty aliases that normalize to the same slug keep distinct, stable ids.
  const providerIdByIdentity = new Map<string, string>();
  const baseDisplayName = opts.displayName ?? "OmniRoute";
  const canonicalFor = (
    rawId: string,
    enrichment: OmniRouteEnrichmentEntry | undefined,
    isCombo: boolean
  ): { identity: string; label: string } | undefined =>
    perProvider ? canonicalInfo(rawId, enrichment, isCombo, X, aliasIdentity) : undefined;
  const registerGroup = (key: string, group: { identity: string; label: string }): void => {
    if (!groups) return;
    let providerId = providerIdByIdentity.get(group.identity);
    if (providerId === undefined) {
      const slug = slugAlias(group.identity);
      const suffix = group.identity === slug ? "" : `-${stableIdSuffix(group.identity)}`;
      providerId = `${X}-${slug}${suffix}`;
      for (let n = 2; usedProviderIds.has(providerId); n++) {
        providerId = `${X}-${slug}${suffix}-${n}`;
      }
      usedProviderIds.add(providerId);
      providerIdByIdentity.set(group.identity, providerId);
    }
    groups.set(key, { providerId, displayName: `${baseDisplayName} - ${group.label}` });
  };
  const modelsTimeout = opts.timeouts?.models ?? opts.timeoutMs;
  const combosTimeout = opts.timeouts?.combos ?? opts.timeoutMs;

  const modelsFetcher = fetchers?.fetcher ?? fetchers?.models;
  const combosFetcher = fetchers?.combosFetcher ?? fetchers?.combos;
  const providersFetcher = fetchers?.providersFetcher ?? fetchers?.providers;

  const empty: CollectedCatalog = {
    entries: new Map(),
    counts: { models: 0, combos: 0 },
  };
  let rawModels: OmniRouteRawModelEntry[];
  try {
    rawModels = modelsFetcher ? await modelsFetcher(opts.baseURL, opts.apiKey, modelsTimeout) : [];
  } catch (err) {
    log.warn(
      `[omniroute-v2] models fetch failed, publishing empty catalog: ${err instanceof Error ? err.message : String(err)}`
    );
    return empty;
  }

  const catalogAll = opts.visibleModels?.includes("*") === true;
  const visibleFilter = catalogAll ? undefined : compileModelListFilter(opts.visibleModels);
  const hiddenFilter = compileModelListFilter(opts.hiddenModels);

  const enrichment = await resolveEnrichmentOverlay(opts, fetchers, log);
  const aliasIdentity = buildAliasToCanonicalIdentityMap(enrichment);
  const canonicalToAlias = buildCanonicalToAliasMap(enrichment);
  const canonicalDedup = canonicalDedupSet(rawModels, canonicalToAlias);
  warnOnEmptyFreeOverlay(opts, enrichment, (m) => log.warn(m));
  // A sparse overlay (free-tier lines that never meet a served id) warns
  // with its match ratio instead, so a short catalog names its cause.
  const {
    total: freeTotal,
    matched: freeMatched,
    unmatched: freeUnmatched,
  } = countFreeTierMatch(
    rawModels.map((e) => e.id),
    enrichment,
    canonicalToAlias
  );
  if (opts.freeOnly === true && freeTotal > 0) {
    if (freeUnmatched > 0) {
      const freeSignature = `${freeMatched}/${freeTotal} unmatched=${freeUnmatched}`;
      if (shouldEmitCatalogWarn(opts, "freeOnly", freeSignature)) {
        log.warn(
          `[omniroute-v2] freeOnly dropped ${freeUnmatched} of ${freeTotal} free-tier lines: ${freeMatched}/${freeTotal} free-tier entries match the served catalog.`
        );
      }
    } else {
      // Healthy refresh: nothing to warn, but re-arm so a later relapse warns again.
      resetCatalogWarn(opts, "freeOnly");
    }
  }

  const usable = await resolveUsableAliases(
    opts,
    providersFetcher,
    fetchers?.onSourceError,
    enrichment,
    modelsTimeout,
    log
  );

  // Provider allowlist (same seam as the allowlists above, applied last):
  // compiled once here, then one predicate per collection point.
  const warnedCombos = opts.collisionWarned ?? new Set<string>();
  const { providerFilter, providerResolve, providerAllUnknown } = resolveProviderFilter(
    opts.providersAllow,
    enrichment,
    canonicalToAlias,
    usable?.canonicals,
    warnedCombos,
    log
  );

  const rawModelById = new Map<string, OmniRouteRawModelEntry>();
  for (const entry of rawModels) {
    if (entry.id) rawModelById.set(entry.id, entry);
  }

  const publishedKeys = new Set<string>();
  // Mapped model id per published key (models and combos alike). Mirrors
  // v1's `models[comboKey]` lookup so the intentional-dedup check sees the
  // overwritten entry's id, not just key presence.
  const publishedModelIds = new Map<string, string>();
  const collected = new Map<string, LegacyModel>();
  let modelCount = 0;
  let providerDroppedCount = 0;
  // Showcase ranks the allowlisted pool so the default picker stays usable
  // without pinning plus the curated dates and pinned ids below.
  const presetFlags: CapabilityPresetFlags = {
    freeOnly: opts.freeOnly,
    toolsOnly: opts.toolsOnly,
    visionOnly: opts.visionOnly,
  };
  const isFreeInferred = (id: string, entry: OmniRouteEnrichmentEntry | undefined): boolean =>
    isInferredFree(id, entry, opts, enrichment, canonicalToAlias);
  const presetPool = catalogAll
    ? []
    : filterRawPoolByPreset(rawModels, enrichment, canonicalToAlias, presetFlags, isFreeInferred);
  // A flat effort id only counts as a variant when its base is served.
  const allRawIds = new Set(rawModels.map((e) => String(e.id ?? "").toLowerCase()));
  const showcasePool = catalogAll
    ? []
    : presetPool.filter(
        (entry) =>
          entry.id &&
          !canonicalDedup.has(entry.id) &&
          (!usable || isUsableRawModelId(entry.id, usable)) &&
          passesModelAllowlist(entry.id, visibleFilter, hiddenFilter) &&
          passesProviderFilter(entry.id, providerFilter, providerResolve, providerAllUnknown) &&
          readEntryStatus(entry) !== "deprecated" &&
          !isFlatVariantOf(entry.id, allRawIds)
      );
  const showcased = catalogAll
    ? new Set<string>()
    : selectShowcaseIds(showcasePool, opts.showcasePerOwner ?? SHOWCASE_PER_OWNER);
  const nowMs = Date.now();
  const windowMs = freshWindowDaysToMs(opts.freshWindowDays ?? FRESH_WINDOW_DAYS);
  const freshKept = catalogAll
    ? new Set<string>()
    : selectFreshKeptIds(
        presetPool,
        opts.freshPerOwner ?? FRESH_PER_OWNER,
        nowMs,
        visibleFilter,
        windowMs,
        allRawIds
      );
  const staticallyDropped: OmniRouteRawModelEntry[] = [];
  // Stage counters for the refresh summary line. Frozen at the end of the
  // static pass, before the usage-memory restoration below: restored
  // entries rejoin `collected` (so `published` can exceed `afterPresets`),
  // and the summary keeps reading the filter stages, not the restore.
  let afterDefaultView = 0;
  let afterPresets = 0;
  // Opt-in `combosSource: "models"`: the user combo rows of /v1/models are
  // the published combos, so they skip the default-view narrowing exactly
  // like the /api/combos pass never narrows a combo.
  const combosEnabled = opts.combos !== false;
  const routersEnabled = opts.routers !== false;
  const modelsComboSource = combosEnabled && usesModelsComboSource(opts);
  if (opts.combosSource === "models" && !modelsComboSource) {
    log.debug(
      "[omniroute-v2] combosSource=models needs no member-level filter; a preset, usableOnly, providersAllow or a visible/hidden list is on, so combos keep the /api/combos source."
    );
  }
  let modelsComboCount = 0;
  for (const entry of rawModels) {
    if (!entry.id) continue;
    if (combosEnabled === false && entry.owned_by === "combo") continue;
    if (routersEnabled === false && !isUserComboRow(entry) && isRouterEntryId(entry.id)) continue;
    if (canonicalDedup.has(entry.id)) continue;
    if (usable && !isUsableRawModelId(entry.id, usable)) continue;
    if (!passesModelAllowlist(entry.id, visibleFilter, hiddenFilter)) continue;
    if (!passesProviderFilter(entry.id, providerFilter, providerResolve, providerAllUnknown)) {
      providerDroppedCount += 1;
      continue;
    }
    const servedCombo = modelsComboSource && isUserComboRow(entry);
    if (
      !catalogAll &&
      !servedCombo &&
      !passesWhatServes(entry, showcased, visibleFilter, nowMs, freshKept, windowMs, allRawIds)
    ) {
      staticallyDropped.push(entry);
      continue;
    }
    afterDefaultView += 1;
    const mapped = mapRawModelToModelV2(entry, {
      providerId: X,
      baseURL: opts.baseURL,
      apiFormat: opts.apiFormat,
    });
    if (servedCombo) {
      // From the raw id: the mapper's name already carries the provider prefix.
      mapped.name = buildModelDisplayName({
        rawId: entry.id,
        isCombo: true,
        displayName: entry.display_name,
      });
    }
    const enrichmentEntry = lookupEnrichment(
      entry.id,
      enrichment,
      canonicalToAlias,
      entry.owned_by
    );
    // Raw combo rows stay on the base provider whatever the combos source.
    const identity = canonicalFor(entry.id, enrichmentEntry, entry.owned_by === "combo");
    applyEnrichment(mapped, enrichmentEntry, {
      isCombo: servedCombo,
      displayName: servedCombo ? entry.display_name : undefined,
      rawModelId: entry.id,
      providerTag: opts.providerTag,
      omitProvider: identity !== undefined,
    });
    const inferred = isInferredFree(entry.id, enrichmentEntry, opts, enrichment, canonicalToAlias);
    if (
      !passesCapabilityPresets(mapped, enrichmentEntry, {
        freeOnly: opts.freeOnly,
        freeInferred: inferred,
        toolsOnly: opts.toolsOnly,
        visionOnly: opts.visionOnly,
      } satisfies CapabilityPresetFlags)
    )
      continue;
    afterPresets += 1;
    if (inferred) mapped.name = withInferredFreeLabel(mapped.name, INFERRED_FREE_LABEL);
    const mid = mapped.id.startsWith(X + "/") ? mapped.id.slice(X.length + 1) : mapped.id;
    const key = X + "/" + mid;
    if (identity) registerGroup(key, identity);
    collected.set(key, mapped);
    publishedKeys.add(key);
    publishedModelIds.set(key, mapped.id);
    if (servedCombo) modelsComboCount += 1;
    else modelCount += 1;
  }
  // Memory branch: restore only what the static pass dropped and the last
  // 30 days of usage still names. Empty usage, a failed fetch, no token or
  // an explicit opt-out restores nothing; the narrowed fallback stands.
  if (!catalogAll && staticallyDropped.length > 0 && opts.usageMemory !== false) {
    // The exclusions above hold under the usage memory too: a retired
    // entry, a flat effort-variant id or an id past the fresh cap is
    // never restored — filter before resolving.
    const restorable = staticallyDropped.filter(
      (entry) => !staysDropped(entry, freshKept, nowMs, windowMs, allRawIds)
    );
    const used = await resolveUsageIds(restorable, opts, fetchers, log);
    const toRestore = restorable.filter((entry) => matchesUsage(entry.id, used, allRawIds));
    for (const entry of toRestore) {
      const mapped = mapRawModelToModelV2(entry, {
        providerId: X,
        baseURL: opts.baseURL,
        apiFormat: opts.apiFormat,
      });
      const restoreEnrichment = lookupEnrichment(
        entry.id,
        enrichment,
        canonicalToAlias,
        entry.owned_by
      );
      const restoreIdentity = canonicalFor(entry.id, restoreEnrichment, entry.owned_by === "combo");
      applyEnrichment(mapped, restoreEnrichment, {
        rawModelId: entry.id,
        providerTag: opts.providerTag,
        omitProvider: restoreIdentity !== undefined,
      });
      const restoreInferred = isInferredFree(
        entry.id,
        restoreEnrichment,
        opts,
        enrichment,
        canonicalToAlias
      );
      if (
        !passesCapabilityPresets(mapped, restoreEnrichment, {
          freeOnly: opts.freeOnly,
          freeInferred: restoreInferred,
          toolsOnly: opts.toolsOnly,
          visionOnly: opts.visionOnly,
        } satisfies CapabilityPresetFlags)
      )
        continue;
      if (restoreInferred) mapped.name = withInferredFreeLabel(mapped.name, INFERRED_FREE_LABEL);
      const mid = mapped.id.startsWith(X + "/") ? mapped.id.slice(X.length + 1) : mapped.id;
      const key = X + "/" + mid;
      if (restoreIdentity) registerGroup(key, restoreIdentity);
      collected.set(key, mapped);
      publishedKeys.add(key);
      publishedModelIds.set(key, mapped.id);
      modelCount += 1;
    }
  }

  const cacheKey = `${opts.baseURL}::${opts.providerId}`;
  const comboResult =
    combosEnabled === false
      ? { published: 0, providerDropped: 0 }
      : modelsComboSource
        ? { published: modelsComboCount, providerDropped: 0 }
        : await publishCombos({
            opts,
            log,
            providerId: X,
            enrichment,
            rawModelById,
            collected,
            groups,
            publishedKeys,
            publishedModelIds,
            visibleFilter,
            hiddenFilter,
            usable,
            canonicalToAlias,
            providerFilter,
            providerResolve,
            providerAllUnknown,
            combosFetcher,
            combosTimeout,
            warnedCombos,
            cacheKey,
            isFreeInferred,
          });
  // One summary line per successful refresh: the stage counters plus the
  // free-tier lines the served catalog never reached. Audible at the
  // default `warn` level so a service install (stdout lost) still reads
  // the cause of a short catalog in the host log. Identical consecutive
  // summaries are suppressed until the counters change.
  const emitSummary = (published: number): void => {
    const signature = `${rawModels.length}:${afterDefaultView}:${afterPresets}:${published}:${freeUnmatched}`;
    if (!shouldEmitCatalogWarn(opts, "summary", signature)) return;
    log.warn(
      `[omniroute-v2] catalog refresh: served=${rawModels.length} default=${afterDefaultView} presets=${afterPresets} published=${published} unmatched-free=${freeUnmatched}`
    );
  };
  // Same-named entries stay distinguishable: one disambiguation pass over
  // the published set renames collisions with a route suffix. Local to
  // this collect call — nothing survives the return.
  const applyNameDisambiguation = (): void => {
    if (perProvider && groups) {
      // Two providers may sell the same model name; each group keeps its own
      // namespace, so only same-name entries within one provider get a suffix.
      const buckets = new Map<string, Array<{ id: string; name: string }>>();
      for (const [id, entry] of collected) {
        const providerId = groups.get(id)?.providerId ?? X;
        const bucket = buckets.get(providerId);
        if (bucket) bucket.push({ id, name: entry.name });
        else buckets.set(providerId, [{ id, name: entry.name }]);
      }
      for (const bucket of buckets.values()) {
        const renamed = disambiguateDisplayNames(bucket);
        for (const [id, name] of renamed) collected.get(id)!.name = name;
      }
      return;
    }
    const renamed = disambiguateDisplayNames(
      [...collected].map(([id, entry]) => ({ id, name: entry.name }))
    );
    for (const [id, name] of renamed) {
      collected.get(id)!.name = name;
    }
  };
  if (comboResult === undefined) {
    applyNameDisambiguation();
    emitSummary(collected.size);
    return { entries: collected, counts: { models: modelCount, combos: 0 }, groups };
  }
  const comboCount = comboResult.published;
  providerDroppedCount += comboResult.providerDropped;

  // Migration: v1 published opencode-X; v2 publishes X bare. Sessions pinned
  // opencode-X resolve ModelUnavailableError -- see RELEASE.md migration note.
  // Re-publishing under "opencode-"+X here is FORBIDDEN: a double
  // publish would double chat entries in the picker.

  if (providerFilter && collected.size === 0 && providerDroppedCount > 0) {
    warnProviderMatchedNothing(providerFilter, warnedCombos, log);
  }

  applyNameDisambiguation();
  emitSummary(collected.size);
  return {
    entries: collected,
    counts: { models: modelCount, combos: comboCount },
    groups,
  };
}

/**
 * Project a collected catalog onto the stable contract: one provider `info`
 * plus one `Model.Info` per entry. The provider carries the endpoint and the
 * inference key (`settings.baseURL` + `settings.apiKey`, verified live
 * against 2.0.12) so inference authenticates; each model repeats them because
 * the host merges model settings over provider settings at request time.
 */
function buildProviderInfo(
  providerId: string,
  displayName: string,
  opts: ResolvedOptions
): StableProviderInfo {
  return {
    id: providerId,
    name: displayName,
    activation: "enabled",
    package: NPM_OPENAI_COMPAT,
    settings: { baseURL: ensureV1Suffix(opts.baseURL), apiKey: opts.apiKey },
    integrationID: providerId,
  } as unknown as StableProviderInfo;
}

/** One ordering of the collected catalog, shared by both projection paths. */
function orderedCollectedEntries(
  collected: CollectedCatalog,
  opts: ResolvedOptions
): Array<{ key: string; legacy: LegacyModel; entry: CatalogOrderEntry }> {
  const specs: readonly CatalogOrderSpec[] =
    opts.modelOrder && opts.modelOrder.length > 0 ? opts.modelOrder : DEFAULT_CATALOG_ORDER;
  const ordered = [...collected.entries].map(([key, legacy]) => ({
    key,
    legacy,
    entry: toOrderEntry(key, legacy),
  }));
  const compare = catalogOrderComparator(specs);
  ordered.sort((a, b) => compare(a.entry, b.entry));
  return ordered;
}

export function buildProviderPayload(
  collected: CollectedCatalog,
  opts: ResolvedOptions
): ProviderPayload {
  const X = opts.providerId;
  const info = buildProviderInfo(X, opts.displayName ?? "OmniRoute", opts);
  const models: StableModelInfo[] = [];
  const ordered = orderedCollectedEntries(collected, opts);
  for (const { key, legacy } of ordered) {
    const slash = key.indexOf("/");
    const bareId = slash > 0 ? key.slice(slash + 1) : legacy.id;
    models.push(legacyToStable(X, bareId, legacy, opts.apiKey, opts.baseURL));
  }
  return { info, models };
}

/**
 * Project a collected catalog onto one payload per publication group.
 * With the option off this is the single payload `buildProviderPayload` has
 * always produced; with it on, each upstream canonical identity becomes its
 * own provider while combos, auto strategies and unenriched entries stay on
 * the base one. The model id remains the full gateway id — only the provider
 * id changes.
 */
export function buildProviderPayloads(
  collected: CollectedCatalog,
  opts: ResolvedOptions
): ProviderPayload[] {
  if (opts.publishPerProvider !== true) return [buildProviderPayload(collected, opts)];
  const X = opts.providerId;
  const baseDisplayName = opts.displayName ?? "OmniRoute";
  const buckets = new Map<string, { displayName: string; models: StableModelInfo[] }>();
  for (const { key, legacy } of orderedCollectedEntries(collected, opts)) {
    const group = collected.groups?.get(key);
    const providerId = group?.providerId ?? X;
    const displayName = group?.displayName ?? baseDisplayName;
    let bucket = buckets.get(providerId);
    if (!bucket) {
      bucket = { displayName, models: [] };
      buckets.set(providerId, bucket);
    }
    const slash = key.indexOf("/");
    const bareId = slash > 0 ? key.slice(slash + 1) : legacy.id;
    bucket.models.push(legacyToStable(providerId, bareId, legacy, opts.apiKey, opts.baseURL));
  }
  const payloads: ProviderPayload[] = [];
  for (const [providerId, bucket] of buckets) {
    payloads.push({
      info: buildProviderInfo(providerId, bucket.displayName, opts),
      models: bucket.models,
    });
  }
  return payloads;
}

/**
 * Replay payloads into a host editor. Existing providers refresh their models
 * in place, new ones are added, and ids that vanished from the catalog are
 * removed. `published` is a setup-wide bounded set; removals are counted and
 * logged once per replay, never one line per removed provider. Hosts that
 * only expose `add` keep working through the set when `get`/`remove` or
 * `models.set` are absent.
 */
export function publishProviderPayloads(
  editor: StableProviderEditor,
  payloads: readonly ProviderPayload[],
  published: Set<string>,
  log?: { warn(message: string): void }
): void {
  const wanted = new Map<string, ProviderPayload>();
  for (const payload of payloads) wanted.set(String(payload.info.id), payload);

  let removed = 0;
  for (const id of [...published]) {
    if (wanted.has(id)) continue;
    if (typeof editor.get === "function" && editor.get(id) === undefined) {
      // The host no longer has it; nothing to remove.
    } else if (typeof editor.remove === "function") {
      editor.remove(id);
    }
    published.delete(id);
    removed += 1;
  }

  for (const [id, payload] of wanted) {
    // Refresh in place only when the host can both be queried and have its
    // models replaced. A host that exposes just `add` has no other way to
    // receive a refreshed snapshot, so every replay goes through `add` again.
    const canRefreshInPlace =
      typeof editor.get === "function" &&
      editor.get(id) !== undefined &&
      typeof editor.models?.set === "function";
    if (canRefreshInPlace) {
      if (typeof editor.update === "function") {
        // Enrichment can change a provider's label between refreshes; models
        // alone would leave the old name on an already-published provider.
        // The host type marks these fields read-only at compile time, so
        // write them through a mutable view of the same object.
        editor.update(id, (provider) => {
          const mutable = provider as MutableProvider;
          mutable.name = payload.info.name;
          mutable.activation = payload.info.activation;
          mutable.package = payload.info.package;
          mutable.integrationID = payload.info.integrationID;
          mutable.settings = payload.info.settings;
        });
      }
      editor.models.set(id, payload.models);
    } else {
      editor.add(payload as never);
    }
    published.add(id);
  }

  if (removed > 0 && typeof log?.warn === "function") {
    log.warn(`[omniroute-v2] removed ${removed} provider(s) no longer served by the catalog`);
  }
}

/**
 * Beta-draft publish path: replays a collected catalog into a beta
 * `CatalogDraft`-shaped editor. The 19 legacy suite files drive it with
 * injected fetchers and read back `api`/`request` aliases plus counts, so
 * removing it means rewriting those files to `collectCatalog` +
 * `buildProviderPayload` (done for host-contract/api-package/smoke; the rest
 * keep the adapter). New product code uses `collectCatalog` +
 * `buildProviderPayload` directly; `src/index.ts` never calls this.
 */
export async function publishCatalog(
  draft: {
    provider: { update: (id: string, fn: (p: Record<string, unknown>) => void) => void };
    model: {
      update: (pid: string, mid: string, fn: (m: Record<string, unknown>) => void) => void;
    };
  },
  opts: ResolvedOptions,
  fetchers?: CatalogFetchers
): Promise<PublishCounts> {
  const collected = await collectCatalog(opts, fetchers);
  const payload = buildProviderPayload(collected, opts);
  const X = opts.providerId;
  draft.provider.update(X, (p) => {
    const info = payload.info as unknown as Record<string, unknown>;
    for (const [k, v] of Object.entries(info)) p[k] = v;
    // Beta-shaped aliases the legacy suite reads: `api` block plus
    // `request` (headers/body). The stable payload carries the same data as
    // top-level `package`/`settings`/`headers`/`body`.
    const settings = (info.settings ?? {}) as Record<string, unknown>;
    const npm = String(info.package ?? "").replace("@opencode/ai/providers/", "@ai-sdk/");
    p["api"] = { type: "aisdk", package: npm, url: settings["baseURL"] };
    p["request"] = {
      headers: (info.headers ?? {}) as Record<string, string>,
      body: (info.body ?? {}) as Record<string, unknown>,
    };
  });
  for (const m of collected.entries.keys()) {
    const slash = m.indexOf("/");
    const mid = slash > 0 ? m.slice(slash + 1) : m;
    const stable = payload.models.find(
      (s) => (s.id as string) === mid || `${X}/${s.id as string}` === m
    );
    if (!stable) continue;
    draft.model.update(X, mid, (target) => {
      for (const [k, v] of Object.entries(stable as unknown as Record<string, unknown>))
        target[k] = v;
      // Beta-shaped aliases, same projection as the provider above.
      const s = stable as unknown as Record<string, any>;
      const npm = String(s.package ?? "").replace("@opencode/ai/providers/", "@ai-sdk/");
      target["api"] = { type: "aisdk", package: npm, url: s.settings?.baseURL };
      target["request"] = { headers: s.headers ?? {}, body: s.body ?? {} };
    });
  }
  return collected.counts;
}
