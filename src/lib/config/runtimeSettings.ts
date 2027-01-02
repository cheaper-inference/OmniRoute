import {
  normalizeAntigravityCreditsOverride,
  type CreditsMode,
} from "@omniroute/open-sse/config/antigravityCreditsMode.ts";
import { setAntigravityCreditsMode } from "@omniroute/open-sse/services/antigravityCredits.ts";
import { clearHealthCheckLogCache } from "@/lib/tokenHealthCheck";
import { setCustomBannedSignals } from "@omniroute/open-sse/services/accountFallback.ts";
import { setOpencodeServerSettings } from "@omniroute/open-sse/services/opencodeServerSettings.ts";
import {
  setOperatorProviderErrorDefaults,
  setOperatorProviderErrorRules,
  type OperatorProviderErrorDefault,
  type OperatorProviderErrorRule,
} from "@omniroute/open-sse/config/providerErrorRules.ts";
import { isAutomatedTestProcess } from "@/shared/utils/testProcess";
import { isSpawnCapableBypassPrefix } from "@/shared/constants/spawnCapablePrefixes";
import {
  normalizeCliVersionOverrides,
  setCliVersionOverrides,
  type CliVersionOverrides,
} from "@omniroute/open-sse/config/cliVersions.ts";

type JsonRecord = Record<string, unknown>;

export type RuntimeReloadSection =
  | "payloadRules"
  | "modelAliases"
  | "backgroundDegradation"
  | "cliCompatProviders"
  | "cacheControl"
  | "usageTracking"
  | "healthCheckLogs"
  | "thoughtSignature"
  | "antigravityCredits"
  | "modelsDevSync"
  | "corsOrigins"
  | "ccBridgeTransforms"
  | "systemTransforms"
  | "systemPrompt"
  | "authzBypass"
  | "bannedSignals"
  | "opencodeServer"
  | "cliVersionOverrides";

export interface RuntimeReloadChange {
  section: RuntimeReloadSection;
  source: string;
}

interface AuthzBypassSnapshot {
  enabled: boolean;
  prefixes: string[];
}

interface RuntimeSettingsSnapshot {
  payloadRules: unknown;
  modelAliases: Record<string, string>;
  backgroundDegradation: JsonRecord | null;
  cliCompatProviders: string[];
  alwaysPreserveClientCache: string;
  antigravitySignatureCacheMode: string;
  antigravityCreditsMode: CreditsMode | null;
  usageTokenBuffer: unknown;
  hideHealthCheckLogs: boolean;
  modelsDevSyncEnabled: boolean;
  modelsDevSyncInterval: number | null;
  corsOrigins: string;
  ccBridgeTransforms: unknown;
  systemTransforms: unknown;
  systemPrompt: unknown;
  authzBypass: AuthzBypassSnapshot;
  customBannedSignals: string[];
  providerErrorRules: Record<string, OperatorProviderErrorRule[]> | null;
  opencodeServerUrl: string;
  providerErrorDefaults: Record<string, OperatorProviderErrorDefault> | null;
  cliVersionOverrides: CliVersionOverrides;
}

// Default bypass policy: kill-switch on, `/api/mcp/` and the read-only
// `/api/resilience/connections` bypassable. Mirrors the compile-time constant
// `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (routeGuard.ts) and the stored default
// in `src/lib/db/settings.ts`, so the route guard works identically before the
// first `applyRuntimeSettings` call (e.g. cold-boot requests).
const DEFAULT_AUTHZ_BYPASS_SNAPSHOT: AuthzBypassSnapshot = {
  enabled: true,
  prefixes: ["/api/mcp/", "/api/resilience/connections"],
};

const DEFAULT_RUNTIME_SETTINGS_SNAPSHOT: RuntimeSettingsSnapshot = {
  payloadRules: null,
  modelAliases: {},
  backgroundDegradation: null,
  cliCompatProviders: [],
  alwaysPreserveClientCache: "auto",
  antigravitySignatureCacheMode: "enabled",
  antigravityCreditsMode: null,
  usageTokenBuffer: null,
  hideHealthCheckLogs: false,
  modelsDevSyncEnabled: false,
  modelsDevSyncInterval: null,
  corsOrigins: "",
  ccBridgeTransforms: null,
  systemTransforms: null,
  systemPrompt: null,
  authzBypass: DEFAULT_AUTHZ_BYPASS_SNAPSHOT,
  customBannedSignals: [],
  providerErrorRules: null,
  opencodeServerUrl: "",
  providerErrorDefaults: null,
  cliVersionOverrides: {},
};

let lastAppliedSnapshot: RuntimeSettingsSnapshot | null = null;

// Shared bypass-policy store, read by the route guard on every non-loopback hit
// to a LOCAL_ONLY path via `getAuthzBypassSnapshot`. Backed by `globalThis` —
// NOT a plain module-local `let` — so every Next.js standalone-build webpack
// chunk that imports this module (e.g. the settings-PATCH route's bundle vs.
// the proxy route-guard's bundle) shares one object. A module-local `let`
// would leave a manage-scope-configured bypass prefix invisible to whichever
// bundle evaluates the route guard (#13995), the same class of defect
// previously fixed via globalThis in systemPrompt.ts (#2470) and
// modelDeprecation.ts (#5777).
const AUTHZ_BYPASS_GLOBAL_KEY = "__omniroute_authzBypass_config__";
const _authzBypassStore = globalThis as unknown as Record<string, AuthzBypassSnapshot | undefined>;

// Initialised to the default so cold-boot requests (before any
// `applyRuntimeSettings` call) behave identically to PR #2473.
function getCurrentAuthzBypass(): AuthzBypassSnapshot {
  if (!_authzBypassStore[AUTHZ_BYPASS_GLOBAL_KEY]) {
    _authzBypassStore[AUTHZ_BYPASS_GLOBAL_KEY] = DEFAULT_AUTHZ_BYPASS_SNAPSHOT;
  }
  return _authzBypassStore[AUTHZ_BYPASS_GLOBAL_KEY]!;
}

function setCurrentAuthzBypass(snapshot: AuthzBypassSnapshot): void {
  _authzBypassStore[AUTHZ_BYPASS_GLOBAL_KEY] = snapshot;
}

function isTruthyEnvFlag(value: string | undefined): boolean {
  if (typeof value !== "string") return false;
  return new Set(["1", "true", "yes", "on"]).has(value.trim().toLowerCase());
}

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function stableSerialize(value: unknown): string {
  return JSON.stringify(canonicalize(value));
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((entry) => canonicalize(entry));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value as JsonRecord)
        .sort((left, right) => left.localeCompare(right))
        .map((key) => [key, canonicalize((value as JsonRecord)[key])])
    );
  }

  return value;
}

function parseStoredJson(value: unknown, field: string): unknown {
  if (typeof value !== "string") return value;

  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn(
      `[HOT_RELOAD] Failed to parse persisted settings field "${field}":`,
      error instanceof Error ? error.message : error
    );
    return null;
  }
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return Array.from(
    new Set(
      value
        .map((entry) => (typeof entry === "string" ? entry.trim() : ""))
        .filter((entry) => entry.length > 0)
    )
  );
}

/**
 * Defensive shape-check of operator-declared error rules pulled from settings.
 * The settings schema already validates this on write; this guard prevents a
 * malformed stored value (or an unexpected shape) from crashing the
 * error-classification hot path. Returns null when the value is missing or not
 * a record of non-empty rule arrays.
 */
function normalizeOperatorProviderErrorRules(
  value: unknown
): Record<string, OperatorProviderErrorRule[]> | null {
  if (value === null || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const result: Record<string, OperatorProviderErrorRule[]> = {};
  for (const [provider, list] of Object.entries(record)) {
    if (!Array.isArray(list) || list.length === 0) continue;
    const rules = list.filter(
      (entry): entry is OperatorProviderErrorRule =>
        !!entry &&
        typeof entry === "object" &&
        (typeof (entry as OperatorProviderErrorRule).status === "number" ||
          typeof (entry as OperatorProviderErrorRule).match === "string") &&
        typeof (entry as OperatorProviderErrorRule).scope === "string"
    );
    if (rules.length > 0) result[provider.toLowerCase()] = rules;
  }
  return Object.keys(result).length > 0 ? result : null;
}

/** Same defensive shape-check for the operator catch-all defaults. */
function normalizeOperatorProviderErrorDefaults(
  value: unknown
): Record<string, OperatorProviderErrorDefault> | null {
  if (value === null || typeof value !== "object") return null;
  const result: Record<string, OperatorProviderErrorDefault> = {};
  for (const [provider, entry] of Object.entries(value as Record<string, unknown>)) {
    const cooldownMs = (entry as OperatorProviderErrorDefault | null)?.cooldownMs;
    if (typeof cooldownMs === "number" && cooldownMs > 0) {
      result[provider.toLowerCase()] = entry as OperatorProviderErrorDefault;
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

function normalizeStringRecord(value: unknown): Record<string, string> {
  const record = toRecord(parseStoredJson(value, "modelAliases"));
  const entries = Object.entries(record)
    .map(([key, entryValue]) => [
      key.trim(),
      typeof entryValue === "string" ? entryValue.trim() : "",
    ])
    .filter(([key, entryValue]) => key.length > 0 && entryValue.length > 0);

  return Object.fromEntries(entries);
}

function normalizeBackgroundDegradation(value: unknown): JsonRecord | null {
  const record = toRecord(parseStoredJson(value, "backgroundDegradation"));
  if (Object.keys(record).length === 0) return null;

  const degradationMap = Object.fromEntries(
    Object.entries(toRecord(record.degradationMap))
      .map(([key, entryValue]) => [
        key.trim(),
        typeof entryValue === "string" ? entryValue.trim() : "",
      ])
      .filter(([key, entryValue]) => key.length > 0 && entryValue.length > 0)
  );
  const detectionPatterns = normalizeStringArray(record.detectionPatterns);

  return {
    enabled: record.enabled === true,
    degradationMap,
    detectionPatterns,
  };
}

function normalizeNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function normalizePayloadRules(value: unknown): unknown {
  return parseStoredJson(value, "payloadRules");
}

function normalizeAuthzBypass(settings: Record<string, unknown>): AuthzBypassSnapshot {
  const enabled =
    settings.localOnlyManageScopeBypassEnabled === false
      ? false
      : settings.localOnlyManageScopeBypassEnabled === true
        ? true
        : DEFAULT_AUTHZ_BYPASS_SNAPSHOT.enabled;
  const rawPrefixes = settings.localOnlyManageScopeBypassPrefixes;
  const prefixes = Array.isArray(rawPrefixes)
    ? Array.from(
        new Set(
          rawPrefixes
            .map((entry) => (typeof entry === "string" ? entry.trim() : ""))
            // Defence-in-depth (Hard Rules #15/#17): the settings PATCH schema already
            // refuses spawn-capable prefixes, but other write paths (legacy JSON import,
            // full DB restore, hand-edited rows) bypass that schema. Never let one of
            // them become a live bypass entry.
            .filter(
              (entry) =>
                entry.length > 0 && entry.startsWith("/") && !isSpawnCapableBypassPrefix(entry)
            )
        )
      )
    : [...DEFAULT_AUTHZ_BYPASS_SNAPSHOT.prefixes];
  return { enabled, prefixes };
}

/**
 * O(1) accessor for the current LOCAL_ONLY manage-scope bypass policy.
 *
 * Consumed by the route-guard hot path (`isLocalOnlyBypassableByManageScope`).
 * Returns the default snapshot (`{ enabled: true, prefixes: ["/api/mcp/"] }`)
 * before the first `applyRuntimeSettings` call so cold-boot requests behave
 * identically to PR #2473. Mutated only by `applyAuthzBypassSection`.
 *
 * Hot-reload latency: <50 ms (no I/O, no async, pure read of the shared
 * globalThis-backed store). Spec §Non-Functional Requirements / Performance.
 */
export function getAuthzBypassSnapshot(): AuthzBypassSnapshot {
  return getCurrentAuthzBypass();
}

export function buildRuntimeSettingsSnapshot(
  settings: Record<string, unknown>
): RuntimeSettingsSnapshot {
  return {
    payloadRules: normalizePayloadRules(settings.payloadRules),
    modelAliases: normalizeStringRecord(settings.modelAliases),
    backgroundDegradation: normalizeBackgroundDegradation(settings.backgroundDegradation),
    cliCompatProviders: normalizeStringArray(settings.cliCompatProviders),
    alwaysPreserveClientCache:
      typeof settings.alwaysPreserveClientCache === "string"
        ? settings.alwaysPreserveClientCache
        : DEFAULT_RUNTIME_SETTINGS_SNAPSHOT.alwaysPreserveClientCache,
    antigravitySignatureCacheMode:
      typeof settings.antigravitySignatureCacheMode === "string"
        ? settings.antigravitySignatureCacheMode
        : DEFAULT_RUNTIME_SETTINGS_SNAPSHOT.antigravitySignatureCacheMode,
    antigravityCreditsMode: normalizeAntigravityCreditsOverride(settings.antigravityCreditsMode),
    usageTokenBuffer: settings.usageTokenBuffer ?? null,
    hideHealthCheckLogs: settings.hideHealthCheckLogs === true,
    modelsDevSyncEnabled: settings.modelsDevSyncEnabled === true,
    modelsDevSyncInterval: normalizeNumber(settings.modelsDevSyncInterval),
    corsOrigins: typeof settings.corsOrigins === "string" ? settings.corsOrigins : "",
    ccBridgeTransforms: parseStoredJson(settings.ccBridgeTransforms, "ccBridgeTransforms"),
    systemTransforms: parseStoredJson(settings.systemTransforms, "systemTransforms"),
    systemPrompt: settings.systemPrompt
      ? parseStoredJson(settings.systemPrompt, "systemPrompt")
      : null,
    authzBypass: normalizeAuthzBypass(settings),
    customBannedSignals: normalizeStringArray(settings.customBannedSignals),
    providerErrorRules: normalizeOperatorProviderErrorRules(settings.providerErrorRules),
    opencodeServerUrl:
      typeof settings.opencode_server_url === "string" ? settings.opencode_server_url.trim() : "",
    providerErrorDefaults: normalizeOperatorProviderErrorDefaults(settings.providerErrorDefaults),
    cliVersionOverrides: normalizeCliVersionOverrides(settings.cliVersionOverrides),
  };
}

function getPreviousSnapshot(): RuntimeSettingsSnapshot {
  return lastAppliedSnapshot || DEFAULT_RUNTIME_SETTINGS_SNAPSHOT;
}

async function applyPayloadRulesSection(payloadRules: unknown) {
  let apply = getPayloadRulesApplier();
  if (!apply) {
    const loaded = await import("@omniroute/open-sse/services/payloadRules.ts");
    apply = (rules) => {
      if (rules === null || rules === undefined) loaded.clearPayloadRulesConfigOverride();
      else loaded.setPayloadRulesConfig(rules);
    };
  }
  await apply(payloadRules);
}

async function applyModelAliasesSection(modelAliases: Record<string, string>) {
  const { setCustomAliases } = await import("@omniroute/open-sse/services/modelDeprecation.ts");
  setCustomAliases(modelAliases);
}

async function applyBackgroundDegradationSection(backgroundDegradation: JsonRecord | null) {
  const { getDefaultDegradationMap, getDefaultDetectionPatterns, setBackgroundDegradationConfig } =
    await import("@omniroute/open-sse/services/backgroundTaskDetector.ts");

  if (!backgroundDegradation) {
    setBackgroundDegradationConfig({
      enabled: false,
      degradationMap: getDefaultDegradationMap(),
      detectionPatterns: getDefaultDetectionPatterns(),
    });
    return;
  }

  setBackgroundDegradationConfig({
    enabled: backgroundDegradation.enabled === true,
    // #12424: a present stored record is authoritative for degradationMap — do NOT back-fill
    // defaults, or a key the user deleted (absent from the stored map) resurrects on every
    // apply/restart. Mirrors detectionPatterns below, which already treats a present stored
    // value as authoritative and only falls back to defaults when it is empty.
    degradationMap: normalizeStringRecord(backgroundDegradation.degradationMap),
    detectionPatterns:
      normalizeStringArray(backgroundDegradation.detectionPatterns).length > 0
        ? normalizeStringArray(backgroundDegradation.detectionPatterns)
        : getDefaultDetectionPatterns(),
  });
}

async function applyCliCompatProvidersSection(cliCompatProviders: string[]) {
  const { setCliCompatProviders } = await import("@omniroute/open-sse/config/cliFingerprints");
  setCliCompatProviders(cliCompatProviders);
}

async function applyCacheControlSection() {
  let invalidate = getCacheControlInvalidator();
  if (!invalidate) {
    const loaded = await import("@/lib/cacheControlSettings");
    invalidate = loaded.invalidateCacheControlSettingsCache;
  }
  invalidate();
}

async function applyUsageTrackingSection(newBuffer: number | null) {
  let applyBuffer = getUsageBufferApplier();
  if (!applyBuffer) {
    const loaded = await import("@omniroute/open-sse/utils/usageTracking.ts");
    applyBuffer = (n) => {
      if (typeof n === "number" && n >= 0) loaded.setBufferTokensCache(n);
      else loaded.invalidateBufferTokensCache();
    };
  }
  // Direct set so the first request after a settings save gets the correct
  // count synchronously — no race window back to DEFAULT (2000).
  applyBuffer(newBuffer);
}

async function applyThoughtSignatureSection(mode: string) {
  const { setGeminiThoughtSignatureMode } =
    await import("@omniroute/open-sse/services/geminiThoughtSignatureStore.ts");
  setGeminiThoughtSignatureMode(mode);
}

async function applyCorsOriginsSection(corsOrigins: string) {
  const { setRuntimeAllowedOrigins } = await import("@/server/cors/origins");
  setRuntimeAllowedOrigins(corsOrigins);
}

/**
 * Legacy alias for the v2 systemTransforms config. The `ccBridgeTransforms`
 * settings field carried the single-provider shape `{ enabled, pipeline }`
 * during Phase 2 (commit e3e962db, pre-release). v2 unifies everything under
 * `systemTransforms.providers[*]`. We migrate the legacy shape into the v2
 * registry on every reload so users with persisted Phase-2 data keep working.
 *
 * `setSystemTransformsConfig` accepts both shapes and routes legacy into
 * `providers[PROVIDER_CC_BRIDGE]`.
 */
async function applyCcBridgeTransformsSection(ccBridgeTransforms: unknown) {
  const { setSystemTransformsConfig } =
    await import("@omniroute/open-sse/services/systemTransforms.ts");
  if (ccBridgeTransforms && typeof ccBridgeTransforms === "object") {
    setSystemTransformsConfig(ccBridgeTransforms);
  }
}

/**
 * Swap the in-process bypass policy. Synchronous, O(1), no I/O — the SLA
 * (<50 ms hot-reload) is structurally satisfied by this shape.
 */
function applyAuthzBypassSection(snapshot: AuthzBypassSnapshot) {
  setCurrentAuthzBypass({ enabled: snapshot.enabled, prefixes: [...snapshot.prefixes] });
}

async function applySystemTransformsSection(systemTransforms: unknown) {
  const { setSystemTransformsConfig, resetSystemTransformsConfig } =
    await import("@omniroute/open-sse/services/systemTransforms.ts");

  if (
    systemTransforms === null ||
    systemTransforms === undefined ||
    typeof systemTransforms !== "object"
  ) {
    resetSystemTransformsConfig();
    return;
  }

  setSystemTransformsConfig(systemTransforms);
}

async function applySystemPromptSection(systemPrompt: unknown) {
  const { setSystemPromptConfig } = await import("@omniroute/open-sse/services/systemPrompt.ts");

  if (systemPrompt && typeof systemPrompt === "object") {
    setSystemPromptConfig(systemPrompt as Record<string, unknown>);
  } else {
    setSystemPromptConfig({
      enabled: false,
      prefixPrompt: "",
      suffixPrompt: "",
      prompt: "",
    });
  }
}

type ModelsDevSyncModule = {
  startPeriodicSync: (intervalMs?: number) => void;
  stopPeriodicSync: () => void;
  isModelsDevSyncEnvDisabled: () => boolean;
  isModelsDevSyncEnvForcedOn: () => boolean;
};

async function applyModelsDevSyncSectionWithLoaded(
  previousSnapshot: RuntimeSettingsSnapshot,
  currentSnapshot: RuntimeSettingsSnapshot,
  force: boolean,
  loaded: ModelsDevSyncModule
): Promise<void> {
  const {
    startPeriodicSync,
    stopPeriodicSync,
    isModelsDevSyncEnvDisabled,
    isModelsDevSyncEnvForcedOn,
  } = loaded;
  const skipBackgroundSyncInTests =
    (isAutomatedTestProcess() && process.env.OMNIROUTE_ENABLE_RUNTIME_BACKGROUND_TASKS !== "1") ||
    isTruthyEnvFlag(process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES);
  if (skipBackgroundSyncInTests || isModelsDevSyncEnvDisabled()) {
    stopPeriodicSync();
    return;
  }
  const wasEnabled = previousSnapshot.modelsDevSyncEnabled === true;
  const isEnabled = isModelsDevSyncEnvForcedOn() || currentSnapshot.modelsDevSyncEnabled === true;
  const intervalChanged =
    previousSnapshot.modelsDevSyncInterval !== currentSnapshot.modelsDevSyncInterval;
  if (!isEnabled) {
    if (wasEnabled || force) stopPeriodicSync();
    return;
  }
  if (force) {
    stopPeriodicSync();
    startPeriodicSync(currentSnapshot.modelsDevSyncInterval || undefined);
    return;
  }
  if (!wasEnabled) {
    startPeriodicSync(currentSnapshot.modelsDevSyncInterval || undefined);
    return;
  }
  if (intervalChanged) {
    stopPeriodicSync();
    startPeriodicSync(currentSnapshot.modelsDevSyncInterval || undefined);
  }
}

async function applyModelsDevSyncSection(
  previousSnapshot: RuntimeSettingsSnapshot,
  currentSnapshot: RuntimeSettingsSnapshot,
  force: boolean
) {
  let applyModelsDev = getModelsDevSyncApplier();
  if (!applyModelsDev) {
    const loaded = await import("@/lib/modelsDevSync");
    applyModelsDev = (args) =>
      applyModelsDevSyncSectionWithLoaded(
        args.previousSnapshot as unknown as RuntimeSettingsSnapshot,
        args.currentSnapshot as unknown as RuntimeSettingsSnapshot,
        args.force,
        loaded
      );
  }
  await applyModelsDev({
    previousSnapshot: previousSnapshot as unknown as Record<string, unknown>,
    currentSnapshot: currentSnapshot as unknown as Record<string, unknown>,
    force,
  });
  return;
}

function applyAntigravityCreditsSection(
  settings: JsonRecord,
  currentMode: CreditsMode | null,
  previousMode: CreditsMode | null,
  force: boolean,
  markChanged: (section: RuntimeReloadSection) => void
): void {
  // Full DB snapshots provide null for inherited mode. A partial reload that
  // omits the field must not clear an existing override.
  if (settings.antigravityCreditsMode === undefined) return;
  setAntigravityCreditsMode(currentMode);
  if (force || currentMode !== previousMode) markChanged("antigravityCredits");
}

export async function applyRuntimeSettings(
  settings: Record<string, unknown>,
  options: { force?: boolean; source?: string } = {}
): Promise<RuntimeReloadChange[]> {
  const source = options.source || "runtime";
  const force = options.force === true;
  const hasBootstrappedSnapshot = lastAppliedSnapshot !== null;
  const currentSnapshot = buildRuntimeSettingsSnapshot(settings);
  const previousSnapshot = getPreviousSnapshot();
  const changes: RuntimeReloadChange[] = [];

  const markChanged = (section: RuntimeReloadSection) => {
    changes.push({ section, source });
  };

  const hasChanged = <T>(currentValue: T, previousValue: T) =>
    stableSerialize(currentValue) !== stableSerialize(previousValue);

  // For values kept on globalThis, which every bundled copy of this module shares. The snapshot is
  // per copy, so on its first apply a copy cannot tell that startup already filled them from
  // another one: write them even when they equal the defaults, or clearing one would be skipped.
  const writeShared = force || !hasBootstrappedSnapshot;

  applyAntigravityCreditsSection(
    settings,
    currentSnapshot.antigravityCreditsMode,
    previousSnapshot.antigravityCreditsMode,
    force,
    markChanged
  );

  if (force || hasChanged(currentSnapshot.payloadRules, previousSnapshot.payloadRules)) {
    await applyPayloadRulesSection(currentSnapshot.payloadRules);
    markChanged("payloadRules");
  }

  if (force || hasChanged(currentSnapshot.modelAliases, previousSnapshot.modelAliases)) {
    await applyModelAliasesSection(currentSnapshot.modelAliases);
    markChanged("modelAliases");
  }

  if (
    force ||
    hasChanged(currentSnapshot.backgroundDegradation, previousSnapshot.backgroundDegradation)
  ) {
    await applyBackgroundDegradationSection(currentSnapshot.backgroundDegradation);
    markChanged("backgroundDegradation");
  }

  if (
    writeShared ||
    hasChanged(currentSnapshot.cliCompatProviders, previousSnapshot.cliCompatProviders)
  ) {
    await applyCliCompatProvidersSection(currentSnapshot.cliCompatProviders);
    markChanged("cliCompatProviders");
  }

  if (
    force ||
    hasChanged(
      currentSnapshot.alwaysPreserveClientCache,
      previousSnapshot.alwaysPreserveClientCache
    )
  ) {
    await applyCacheControlSection();
    markChanged("cacheControl");
  }

  if (force || hasChanged(currentSnapshot.usageTokenBuffer, previousSnapshot.usageTokenBuffer)) {
    const newBuffer =
      typeof currentSnapshot.usageTokenBuffer === "number"
        ? currentSnapshot.usageTokenBuffer
        : null;
    await applyUsageTrackingSection(newBuffer);
    markChanged("usageTracking");
  }

  if (force || currentSnapshot.hideHealthCheckLogs !== previousSnapshot.hideHealthCheckLogs) {
    clearHealthCheckLogCache();
    markChanged("healthCheckLogs");
  }

  if (
    force ||
    hasChanged(
      currentSnapshot.antigravitySignatureCacheMode,
      previousSnapshot.antigravitySignatureCacheMode
    )
  ) {
    await applyThoughtSignatureSection(currentSnapshot.antigravitySignatureCacheMode);
    markChanged("thoughtSignature");
  }

  if (
    force ||
    (hasBootstrappedSnapshot &&
      (currentSnapshot.modelsDevSyncEnabled !== previousSnapshot.modelsDevSyncEnabled ||
        currentSnapshot.modelsDevSyncInterval !== previousSnapshot.modelsDevSyncInterval))
  ) {
    await applyModelsDevSyncSection(previousSnapshot, currentSnapshot, force);
    markChanged("modelsDevSync");
  }

  if (force || hasChanged(currentSnapshot.corsOrigins, previousSnapshot.corsOrigins)) {
    await applyCorsOriginsSection(currentSnapshot.corsOrigins);
    markChanged("corsOrigins");
  }

  if (
    force ||
    hasChanged(currentSnapshot.ccBridgeTransforms, previousSnapshot.ccBridgeTransforms)
  ) {
    await applyCcBridgeTransformsSection(currentSnapshot.ccBridgeTransforms);
    markChanged("ccBridgeTransforms");
  }

  if (force || hasChanged(currentSnapshot.systemTransforms, previousSnapshot.systemTransforms)) {
    await applySystemTransformsSection(currentSnapshot.systemTransforms);
    markChanged("systemTransforms");
  }

  if (force || hasChanged(currentSnapshot.systemPrompt, previousSnapshot.systemPrompt)) {
    await applySystemPromptSection(currentSnapshot.systemPrompt);
    markChanged("systemPrompt");
  }

  if (force || hasChanged(currentSnapshot.authzBypass, previousSnapshot.authzBypass)) {
    applyAuthzBypassSection(currentSnapshot.authzBypass);
    markChanged("authzBypass");
  }

  if (
    writeShared ||
    hasChanged(currentSnapshot.customBannedSignals, previousSnapshot.customBannedSignals)
  ) {
    setCustomBannedSignals(currentSnapshot.customBannedSignals);
    markChanged("bannedSignals");
  }

  if (
    writeShared ||
    hasChanged(currentSnapshot.providerErrorRules, previousSnapshot.providerErrorRules)
  ) {
    setOperatorProviderErrorRules(currentSnapshot.providerErrorRules ?? undefined);
  }

  if (force || hasChanged(currentSnapshot.opencodeServerUrl, previousSnapshot.opencodeServerUrl)) {
    setOpencodeServerSettings({ url: currentSnapshot.opencodeServerUrl });
    markChanged("opencodeServer");
  }

  if (
    writeShared ||
    hasChanged(currentSnapshot.providerErrorDefaults, previousSnapshot.providerErrorDefaults)
  ) {
    setOperatorProviderErrorDefaults(currentSnapshot.providerErrorDefaults ?? undefined);
  }

  // CLI client-version overrides: swap the shared leaf store the Claude Code /
  // Codex identity presets read on every request. Cheap and idempotent, so it is
  // safe on every settings write (dashboard edit, import-json, config restore).
  //
  // An ABSENT field is not the same as an empty one here. Both production
  // callers pass getSettings() output, where the key is always present (default
  // `{}`), but a caller holding a PARTIAL settings object must never be able to
  // silently drop a value that goes onto the wire as a client fingerprint —
  // unlike the visible toggles above, this one failing is invisible.
  if (
    settings.cliVersionOverrides !== undefined &&
    (force || hasChanged(currentSnapshot.cliVersionOverrides, previousSnapshot.cliVersionOverrides))
  ) {
    setCliVersionOverrides(currentSnapshot.cliVersionOverrides);
    markChanged("cliVersionOverrides");
  }

  lastAppliedSnapshot = currentSnapshot;
  return changes;
}

import { registerSettingsReloadApplier } from "@/lib/db/settingsReload";
import {
  getCacheControlInvalidator,
  getModelsDevSyncApplier,
  getPayloadRulesApplier,
  getUsageBufferApplier,
} from "./runtimeSectionBridge";
registerSettingsReloadApplier(async (settings, opts) => {
  await applyRuntimeSettings(settings, opts);
});

export function resetRuntimeSettingsStateForTests() {
  lastAppliedSnapshot = null;
  setCurrentAuthzBypass(DEFAULT_AUTHZ_BYPASS_SNAPSHOT);
  setAntigravityCreditsMode(null);
}
