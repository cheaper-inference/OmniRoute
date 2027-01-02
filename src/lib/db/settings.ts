import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
/**
 * db/settings.js — Settings, pricing, and proxy config.
 */

import { getDbInstance } from "./core";
import { backupDbFile, backupDbFileAwaited } from "./backup";
import {
  getProxyRefusalSeq,
  hasProxyRefusals,
  proxyEgressKey,
  proxySetAsideSeq,
} from "@omniroute/open-sse/utils/proxyRefusalMemory.ts";
import { isProxySkipRecentlyFailedEnabled } from "@/shared/utils/featureFlags";
import { invalidateDbCache, registerDbReadCacheLoaders } from "./cacheInvalidation";
import { applyRegisteredSettingsReload } from "./settingsReload";
import { encrypt, decrypt } from "./encryption";
import { decryptSecretColumn } from "./secretColumns";
import {
  getProxyRegistryGeneration,
  hasBlockingProxyAssignment,
  resolveProxyForScopeFromRegistry,
} from "./proxies";
import {
  clearOidcSessionGrants,
  revokeLapsedOidcSessions,
  type OidcIntervalTransition,
} from "./dashboardSessions";
import {
  OIDC_REVALIDATION_SETTING,
  OIDC_SESSIONS_VALID_AFTER_SETTING,
  oidcRevalidationIntervalMs,
} from "@/shared/utils/oidcSession";
import { syncRotatingEgressExemptions } from "./proxies/rotatingEgress";
import { isProxyRegistryStatusAlive } from "./proxies/guards";
import { isEgressBucketedLockScope } from "@omniroute/open-sse/config/providerErrorRules.ts";
import { comboCoversProvider } from "./proxies/comboScope";
import {
  normalizeRequestBodyLimitMb,
  requestBodyLimitMbFromEnv,
} from "@/shared/constants/bodySize";
import { DEFAULT_RESPONSES_PREVIOUS_RESPONSE_ID_MODE } from "@/shared/constants/responsesPreviousResponseId";
import { resolveUnsavedRetrySettings } from "@/lib/resilience/settings/cooldownWaitEnv";
import { decodeUserinfo } from "@/shared/utils/decodeUserinfo";
import { isInsecureDefaultPassword } from "@/shared/constants/insecureDefaultPasswords";
import { type JsonRecord, toRecord } from "./settings/shared";
import {
  bumpProxyConfigGeneration,
  cacheProxyResolution,
  getCachedProxyResolution,
  getProxyConfigGeneration,
  type ProxyResolutionStamp,
} from "./settings/proxyResolutionState";

// Re-exported so existing `settings.bumpProxyConfigGeneration` importers keep working.
export { bumpProxyConfigGeneration } from "./settings/proxyResolutionState";
import { SETTINGS_REVISION_KEY, readSettingsRevision } from "./settings/revision";
import { resolveNoAuthSharedProviderProxy } from "./settings/noAuthProxyFallback";
import { PROXY_BULK_IMPORT_LIMIT_DEFAULT } from "@/shared/constants/proxyBulkImport";
import { createBankedResetAutoApplyDefaults } from "@/shared/constants/bankedResetAutoApply";
import { DEFAULT_NEW_CONNECTION_PROXY_ENABLED } from "@/shared/constants/newConnectionProxy.mjs";

/**
 * Settings values stored encrypted at rest (AES-256-GCM via ./encryption).
 * Read and write must stay in sync — a key that is encrypted on write but not
 * decrypted on read hands ciphertext to the consumer, which fails as a silent
 * auth error rather than a visible one. Both paths derive from this set.
 */
const ENCRYPTED_SETTING_KEYS: ReadonlySet<string> = new Set([
  "oidcClientSecret",
  "entraGraphClientSecret",
  "qdrantApiKey",
  "skillsmpApiKey",
  "cliproxyapi_api_key",
  "ngrokAuthToken",
  // Operator exact-value denylist for the credential masker: secrets, so encrypted at rest.
  "credentialExactValues",
]);

type ProxyValue = JsonRecord | string | null;
type ProxyResolutionResult = {
  proxy: ProxyValue;
  level: string;
  levelId: string | null;
  source?: string;
  // Set when "direct" is a decision rather than the absence of a proxy, so a
  // consumer that has a fallback scope knows not to override the decision.
  directBy?: "global-disabled" | "connection-disabled";
  // Present only when a pool's `session` strategy chose the member from a session key.
  rotationStrategy?: "session";
};
type ProxyResolutionCacheEntry =
  import("./settings/proxyResolutionState").ProxyResolutionCacheEntry<ProxyResolutionResult>;

function isTruthyEnvFlag(value: string | undefined): boolean {
  return typeof value === "string" && /^(1|true|yes|on)$/i.test(value.trim());
}

type ProxyMap = Record<string, ProxyValue>;

interface ProxyConfig {
  global: ProxyValue;
  providers: ProxyMap;
  combos: ProxyMap;
  keys: ProxyMap;
  [key: string]: unknown;
}

function toProxyMap(value: unknown): ProxyMap {
  return value && typeof value === "object" ? (value as ProxyMap) : {};
}

function toProxyValue(value: unknown): ProxyValue {
  if (value === null || typeof value === "string") return value as string | null;
  if (value && typeof value === "object") return value as JsonRecord;
  return null;
}

// Legacy proxyConfig store (key_value namespace 'proxyConfig') predates the
// IPv6-only `family` directive, so its object configs have no family field.
// Default to "auto" so the family marker rides along the cascade end-to-end
// (consumed by proxyConfigToUrl). String configs are returned unchanged.
function withFamilyDefault(value: ProxyValue): ProxyValue {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const record = value as JsonRecord;
    if (typeof record.family === "string") return record;
    return { ...record, family: "auto" };
  }
  return value;
}

// ──────────────── Settings ────────────────

export { SETTINGS_REVISION_KEY };

export class SettingsRevisionConflictError extends Error {
  readonly code = "SETTINGS_REVISION_CONFLICT" as const;

  constructor(public readonly currentRevision: number) {
    super("Settings revision mismatch");
    this.name = "SettingsRevisionConflictError";
  }
}

export async function getSettingsRevision(): Promise<number> {
  return readSettingsRevision(getDbInstance());
}

/**
 * #7274: read-fallback for the codexSessionAffinityTtlMs -> sessionAffinityTtlMs
 * rename. Migration 124 already backfills the new key from any pre-existing
 * old-key row for the common case, but this covers callers reading settings
 * before that migration has had a chance to run (or any drift between the
 * two). Only applies when the generic key was never explicitly persisted —
 * an operator-set `sessionAffinityTtlMs` (including an explicit 0) always wins.
 * Extracted to a leaf helper so `getSettings()` stays under the max-lines-per-
 * function ratchet.
 */
function applySessionAffinityLegacyFallback(settings: Record<string, unknown>): void {
  if (settings.sessionAffinityTtlMs === undefined) {
    settings.sessionAffinityTtlMs =
      typeof settings.codexSessionAffinityTtlMs === "number"
        ? settings.codexSessionAffinityTtlMs
        : 0;
  }
}

/**
 * Merge stored rows over the defaults. `databaseSettings` rows go first and only fill keys the
 * defaults already know (#20191), so a `settings` row for the same key always wins.
 */
function applyStoredSettingRows(settings: Record<string, unknown>, rows: unknown[]): void {
  const isFallbackRow = (row: unknown) => toRecord(row).namespace === "databaseSettings";
  const ordered = [...rows.filter(isFallbackRow), ...rows.filter((row) => !isFallbackRow(row))];
  for (const row of ordered) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null || key.startsWith("_")) continue;
    if (isFallbackRow(row) && !(key in settings)) continue;
    try {
      settings[key] = JSON.parse(rawValue);
    } catch {
      settings[key] = rawValue;
    }
  }
}

export async function getSettings() {
  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT namespace, key, value FROM key_value WHERE namespace IN ('settings', 'databaseSettings')"
    )
    .all() as Array<{ namespace?: string; key?: string; value?: string }>;
  const settings: Record<string, unknown> = {
    cloudEnabled: false,
    tailscaleEnabled: false,
    tailscaleUrl: "",
    stickyRoundRobinLimit: 3,
    disableSessionStickiness: false,
    // Global connection-aware expansion fallback for group-B combo strategies is opt-in.
    connectionAwareExpansion: false,
    promptCacheAffinityEnabled: true,
    geminiPromptCacheMode: "off",
    comboStrategy: "fallback",
    comboStickyRoundRobinLimit: null, // null = inherit stickyRoundRobinLimit (a literal default here shadows the documented batched-rotation default of 3 — #6678 regression caught by the v3.8.47 release CI)
    providerStrategies: {},
    // Per-operator quota row visibility (dashboard usage tab). Keyed by
    // provider id → { hidden: [<quota visibility key>] }. Independent of the
    // model catalog's isHidden flag (collectHiddenQuotaModelIds in
    // ProviderLimits/utils.tsx) — this is a personal view preference, not an
    // admin model-catalog edit. Ported from upstream decolua/9router#2371.
    quotaVisibility: {},
    // Per-operator Quota Tracker provider group order (drag-to-reorder), written
    // through by ProviderLimits/useProviderOrder. Empty = no server order (the
    // dashboard keeps its localStorage order, else the built-in PROVIDER_ORDER).
    // Display-only; never touches connection priority.
    quotaProviderOrder: [],
    // #13917: operator-configurable ceiling for POST /api/settings/proxies/bulk-import.
    // Resolved through resolveProxyBulkImportLimit at both enforcement points.
    proxyBulkImportLimit: PROXY_BULK_IMPORT_LIMIT_DEFAULT,
    ...resolveUnsavedRetrySettings(), // requestRetry, maxRetryIntervalSec
    antigravitySignatureCacheMode: "enabled",
    // Null means inherit ANTIGRAVITY_CREDITS. Keep it distinct from a saved "off".
    antigravityCreditsMode: null,
    requireLogin: true,
    // Passkey sign-in is opt-in. "off" leaves password login exactly as it is.
    passkeyMode: "off",
    oidcEnabled: false,
    oidcDisablePasswordLogin: false,
    oidcIssuer: "",
    oidcClientId: "",
    oidcClientSecret: "",
    oidcScopes: ["openid", "profile", "email"],
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: [], // optional sub or email whitelist
    oidcAdmissionClaim: null, // optional ID-token role/group admission policy
    oidcSessionRevalidationMinutes: 0, // 0 = off; otherwise minutes between provider checks
    // Entra ID SSO for /v1/* (see docs/security/ENTRA_SSO.md). Off by default:
    // enabling it only ADDS a way to authenticate — static API keys keep working.
    entraSsoEnabled: false,
    entraAuthorityHost: "",
    entraTenantId: "",
    entraClientId: "",
    entraApiAudience: "",
    entraGroupMappings: [],
    entraDefaultKeyGroupId: null, // null = users matching no mapping are denied
    entraGraphFallbackEnabled: false,
    entraGraphClientSecret: "",
    // Generic OIDC inference auth for /v1/* (see
    // src/server/authz/oidcInference/). Off by default: enabling only ADDS a
    // way to authenticate — static API keys keep working.
    oidcInferenceEnabled: false,
    oidcInferenceIssuer: "",
    oidcInferenceAudience: "",
    oidcInferenceAllowedAzp: [],
    oidcInferenceRoleMappings: [],
    oidcInferenceDefaultKeyGroupId: null, // null = users with no mapped role are denied
    mcpEnabled: false,
    a2aEnabled: false,
    hiddenSidebarItems: [],
    hiddenSidebarGroupLabels: [],
    sidebarSectionOrder: [],
    sidebarItemOrder: {},
    sidebarActivePreset: null,
    hideEndpointCloudflaredTunnel: false,
    hideEndpointTailscaleFunnel: false,
    hideEndpointNgrokTunnel: false,
    preferClaudeCodeForUnprefixedClaudeModels: isTruthyEnvFlag(
      process.env.OMNIROUTE_PREFER_CLAUDE_CODE_FOR_UNPREFIXED_CLAUDE_MODELS
    ),
    // Opt-in (default "off"): short-circuits Claude Code's `--permission-mode auto`
    // internal security-classifier request with a synthetic `<block>no</block>` ALLOW
    // response, without calling the upstream provider. See
    // open-sse/handlers/chatCore/claudeClassifierCompat.ts for the detector + builder.
    claudeClassifierCompat: "off",
    autoRefreshProviderQuota: false,
    credentialRedactionEnabled: false,
    autoRefreshProviderQuotaInterval: 180,
    comboConfigMode: "guided",
    comboAutoPromoteEnabled: false,
    codexServiceTier: { enabled: false },
    claudeFastMode: {
      enabled: false,
      supportedModels: [
        "claude-fable-5",
        "claude-opus-5-5",
        "claude-opus-5",
        "claude-opus-4-8",
        "claude-opus-4-7",
        "claude-opus-4-6",
      ],
    },
    // #7274: renamed from codexSessionAffinityTtlMs — session affinity now
    // applies to any provider, not just Codex. No default here on purpose:
    // the read-fallback below only kicks in while `sessionAffinityTtlMs` has
    // never been explicitly persisted, so it can tell "never configured"
    // apart from "operator explicitly set 0" on the new key.
    responsesPreviousResponseIdMode: DEFAULT_RESPONSES_PREVIOUS_RESPONSE_ID_MODE,
    alwaysPreserveClientCache: "auto",
    idempotencyWindowMs: 5000,
    wsAuth: false,
    maxBodySizeMb: requestBodyLimitMbFromEnv(process.env.MAX_BODY_SIZE_BYTES),
    // #10312: opt-in only — a fresh install (or one missing the persisted key)
    // must not run in debug mode; installs that persisted `true` keep it.
    debugMode: false,
    // Opt-in diagnostic: when true, the chat handler emits a `log.debug("TOOLS", …)`
    // line per request summarizing tool count + MCP/hosted/client source breakdown.
    logToolSources: false,
    // Global call-log payload retention switch. Default `true` preserves the
    // existing behaviour (log payloads); `false` withholds request/response
    // message content on EVERY request (metadata — timestamp, model, provider,
    // status, duration, token counts, sanitized error — is still recorded).
    // Read by isGlobalNoLogEnabled (open-sse/handlers/chatCore/headers.ts) for chat and by
    // isCallLogContentOff (callLogContentSwitch.ts) for every other route.
    loggingEnabled: true,
    // LOCAL_ONLY manage-scope bypass policy defaults (T-011 / spec §Data Model).
    // Preserves PR #2473 behaviour on migration — the bypass starts ENABLED
    // for `/api/mcp/` so existing manage-scope Bearer clients keep working.
    // Operators flip the kill-switch to false (or drop the prefix) via the
    // Settings UI; the change hot-reloads through `applyRuntimeSettings` →
    // `applyAuthzBypassSection` → `getAuthzBypassSnapshot()`.
    // `/api/resilience/connections` is read-only JSON (no spawn): bypassable by
    // default so Resilience > Connections loads on a remote dashboard. An install
    // that already stored its own list keeps that list.
    localOnlyManageScopeBypassEnabled: true,
    localOnlyManageScopeBypassPrefixes: ["/api/mcp/", "/api/resilience/connections"],
    customBannedSignals: [],
    autoDisableBannedScope: "all",
    proxyEnabled: true,
    perKeyProxyEnabled: false,
    defaultNewConnectionProxyEnabled: DEFAULT_NEW_CONNECTION_PROXY_ENABLED,
    customSystemPromptEnabled: false,
    customSystemPrompt: "",
    // #6316: Opt-in filter that hides paid-only models from the /v1/models catalog.
    // Uses isFreeModel() from src/shared/utils/freeModels.ts to detect free entries
    // (`:free` suffix, zero-price pricing, or FREE_MODEL_BUDGETS membership). Default
    // false preserves prior behaviour; opt-in only.
    hidePaidModels: false,
    // Opt-in, default off: leave the Codex models with a fixed reasoning level
    // (`<model>-high`) out of the lists when the model without the level is listed too.
    codexHideForcedReasoningModels: false,
    // Opt-in, default off: same shape as hidePaidModels above, but requires a
    // live hard-stop-guaranteed quota check for non-keyless free candidates.
    // See open-sse/services/autoCombo/strictZeroCostFilter.ts.
    freeAccessPolicy: "off",
    // #15059: ON by default — providers whose curated verdict is `tos: "avoid"` (e.g. Antigravity)
    // must not receive `auto` traffic on a fresh install. Opt out with PATCH /api/settings.
    excludeTosAvoid: true,
    // #9418: Opt-in filter that hides auto/* virtual combos from the /v1/models catalog.
    // User-defined combos are unaffected; routing still works for hidden ids sent explicitly.
    hideAutoCombos: false,
    // #9418: Opt-in filter that hides no-think/* gateway variants from the /v1/models catalog.
    // Routing still works for hidden ids sent explicitly.
    hideNoThinkVariants: false,
    // Opt-in: the public /v1/models listing advertises only combos (user combos +
    // auto/*). Catalog-only — explicit provider/model ids still route.
    exposeCombosOnly: false,
    // Opt-in "lean catalog" (#9418): one switch that applies hideAutoCombos +
    // hideNoThinkVariants + no effort-suffix variants + canonical-only prefixes to
    // /v1/models. Catalog-only — hidden ids still route when sent explicitly.
    leanCatalog: false,
    // Opt-in: end every provider row's `name` with " · <Provider>" in /v1/models so
    // name-only clients show which route a row uses. Default off = output unchanged.
    catalogProviderInName: false,
    // #11481: Opt-in explicit model exposure allow/deny list, mirrored into the
    // auto/* combo candidate pool (open-sse/services/autoCombo/modelExposureFilter.ts)
    // so a denied model can't sneak back in via combo routing — the same trap
    // #6512 already fixed once for hidePaidModels. See
    // src/shared/utils/modelExposureList.ts for the matching predicate. Empty
    // arrays preserve prior behaviour; opt-in only.
    modelVisibilityAllowlist: [],
    modelVisibilityDenylist: [],
    // #6977: Opt-in per-connection auto-ping that warms a Codex OAuth connection's
    // quota window right after it resets, so the first real request doesn't land in
    // a cold window. `connections` maps connection id -> enabled. Default empty map
    // (nobody opted in) — the scheduler is a no-op until an operator flips a
    // connection on, since pinging burns a small amount of real quota (Hard Rule #20
    // spirit: never mutate/consume on the operator's behalf by default).
    codexAutoPing: { connections: {} },
    antigravityAutoPing: { connections: {} },
    // Opt-in auto-apply of banked resets (Codex credits, Claude grants, Claude weekly
    // session reset). OFF and dry-run by default — never redeems on the operator's behalf
    // until enabled. Stored values are merged with these defaults by
    // mergeBankedResetAutoApplySettings (src/lib/usage/bankedResetPolicy.ts).
    bankedResetAutoApply: createBankedResetAutoApplyDefaults(),
    // Opt-in auto-spend of Codex reset credits that are about to expire. Spending a
    // credit mutates upstream account state, so this is off by default (Hard Rule #20
    // spirit: never consume on the operator's behalf until they opt in).
    // `enabled` is the master switch; `connections` narrows it to specific ids
    // (absent = every eligible Codex connection; `{}` = nobody). `maxPerDay` is a
    // per-connection ceiling and `horizonHours` how close to expiry a credit must be.
    codexSpendExpiringResetCredits: {
      enabled: false,
      horizonHours: 24,
      maxPerDay: 1,
    },
    // #8848: opt-in per-connection Claude proactive warmup (empty = off for everyone).
    claudeWarmup: { connections: {} },
    // Opt-in dashboard toasts for low quota windows and reset credits about to expire.
    // Consumes nothing: while on, the Usage page lists a Codex account's banked credits
    // hourly (a read) for their expiry. Off by default so nobody gets paged until they ask.
    codexQuotaAlerts: { enabled: false },
    // Operator-set CLI client-version overrides for the Claude Code / Codex
    // identity presets (open-sse/config/cliVersions.ts). Empty record = no
    // override: resolution falls back to the env var, then the captured pin.
    cliVersionOverrides: {},
  };
  applyStoredSettingRows(settings, rows);

  for (const encryptedKey of ENCRYPTED_SETTING_KEYS) {
    if (typeof settings[encryptedKey] === "string") {
      settings[encryptedKey] = decrypt(settings[encryptedKey] as string) ?? "";
    }
  }
  applySessionAffinityLegacyFallback(settings);

  // Auto-complete onboarding for pre-configured deployments (Docker/VM)
  // If INITIAL_PASSWORD is set via env, this is a headless deploy — skip the wizard.
  // The well-known default password (CHANGEME) is not an operator's choice, so it keeps login
  // required but leaves the first-run wizard in place to replace it and connect a provider.
  const initialPassword = process.env.INITIAL_PASSWORD;
  if (!settings.setupComplete && initialPassword) {
    const isPlaceholder = isInsecureDefaultPassword(initialPassword);
    if (!isPlaceholder) {
      settings.setupComplete = true;
      db.prepare(
        "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'setupComplete', 'true')"
      ).run();
    }
    settings.requireLogin = true;
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'requireLogin', 'true')"
    ).run();
  }

  return settings;
}

/**
 * The `maxBodySizeMb` an operator saved, or null if they never did. getSettings() cannot tell these
 * apart because it fills the key with the default.
 */
export function getSavedRequestBodyLimitMb(): number | null {
  const row = getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'maxBodySizeMb'")
    .get();
  const rawValue = toRecord(row).value;
  if (typeof rawValue !== "string") return null;
  try {
    return normalizeRequestBodyLimitMb(JSON.parse(rawValue));
  } catch {
    return null;
  }
}

async function auditOidcIntervalTransition(transition: OidcIntervalTransition): Promise<void> {
  if (transition.endedCount <= 0) return;
  try {
    const { logAuditEvent } = await import("@/lib/compliance");
    logAuditEvent({
      action: "auth.oidc.session_ended",
      actor: "system",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "success",
      metadata: {
        reason: transition.startedRevalidation ? "revalidation_enabled" : "provider_unavailable",
        count: transition.endedCount,
      },
    });
  } catch {
    // Audit failure must never break a committed settings update.
  }
}

function writeSettingsTransaction(
  db: ReturnType<typeof getDbInstance>,
  updates: Record<string, unknown>,
  expectedRevision?: number
): OidcIntervalTransition {
  const insert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  );
  let oidcTransition: OidcIntervalTransition = { startedRevalidation: false, endedCount: 0 };
  db.transaction(() => {
    const currentRevision = readSettingsRevision(db);
    if (expectedRevision !== undefined && expectedRevision !== currentRevision) {
      throw new SettingsRevisionConflictError(currentRevision);
    }
    if (updates[OIDC_REVALIDATION_SETTING] !== undefined) {
      oidcTransition = revokeLapsedOidcSessions(db, oidcRevalidationIntervalMs(updates));
    }
    for (const [key, value] of Object.entries(updates)) {
      const toStore = ENCRYPTED_SETTING_KEYS.has(key) ? encrypt(value as string) : value;
      insert.run(key, JSON.stringify(toStore));
    }
    if (oidcTransition.startedRevalidation) {
      insert.run(OIDC_SESSIONS_VALID_AFTER_SETTING, JSON.stringify(Math.floor(Date.now() / 1000)));
    }
    const endsRevalidation =
      updates[OIDC_REVALIDATION_SETTING] !== undefined && oidcRevalidationIntervalMs(updates) === 0;
    if (endsRevalidation || updates.sessionsValidAfter !== undefined) clearOidcSessionGrants(db);
    if (updates.semanticCacheEnabled !== undefined) {
      db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
        "databaseSettings",
        "cache.semanticCacheEnabled",
        JSON.stringify(Boolean(updates.semanticCacheEnabled))
      );
    }
    insert.run(SETTINGS_REVISION_KEY, JSON.stringify(currentRevision + 1));
  })();
  return oidcTransition;
}

export async function updateSettings(
  updates: Record<string, unknown>,
  options?: { expectedRevision?: number }
) {
  // Detect first-time setup completion before we overwrite settings.
  let setupJustCompleted = false;
  if (updates.setupComplete === true) {
    try {
      const prev = await getSettings();
      setupJustCompleted = prev.setupComplete !== true;
    } catch {
      setupJustCompleted = true;
    }
  }

  // Snapshot the state BEFORE the write, and wait for it: a snapshot started after the
  // commit holds the new value, so it could not roll this change back. A failed routine
  // snapshot is logged and must not block the settings write.
  await backupDbFileAwaited("pre-write").catch((error: unknown) => {
    console.error("[DB] Pre-write backup failed:", error instanceof Error ? error.message : error);
  });

  const oidcTransition = writeSettingsTransaction(
    getDbInstance(),
    updates,
    options?.expectedRevision
  );
  await auditOidcIntervalTransition(oidcTransition);
  if (updates.semanticCacheEnabled !== undefined) {
    const { clearSemanticCacheFlagCache } = await import("./databaseSettings");
    clearSemanticCacheFlagCache();
    // Same as PUT /api/settings/cache-config: drop the in-memory manager so the next request
    // rebuilds it from the freshly-persisted master flag instead of a stale disabled config.
    const { resetSemanticCacheManager } =
      await import("@omniroute/open-sse/services/cache/semanticCacheManager.ts");
    resetSemanticCacheManager();
  }
  // learnedRateLimits is runtime-only (no catalog reader): keep the /v1/models cache for it.
  const updateKeys = Object.keys(updates);
  const skipModelCatalog =
    updateKeys.length > 0 && updateKeys.every((k) => k === "learnedRateLimits");
  invalidateDbCache("settings", undefined, { skipModelCatalog }); // Bust the read cache immediately

  // Bust proxy resolution cache when proxy toggle settings change
  const PROXY_TOGGLE_KEYS = ["proxyEnabled", "perKeyProxyEnabled"];
  if (Object.keys(updates).some((k) => PROXY_TOGGLE_KEYS.includes(k))) {
    bumpProxyConfigGeneration();
  }

  const nextSettings = await getSettings();

  try {
    await applyRegisteredSettingsReload(nextSettings, { source: "settings:update" });
  } catch (error) {
    console.warn(
      "[HOT_RELOAD] Failed to apply runtime settings after update:",
      error instanceof Error ? error.message : error
    );
  }

  // Onboarding / setup finished → one-shot Codex catalog revalidation (init case).
  if (setupJustCompleted) {
    void (async () => {
      const { notifyCodexCatalogRevalidationAfterInit } =
        await import("@/shared/services/modelSyncBridge");
      if (!notifyCodexCatalogRevalidationAfterInit()) {
        // Fallback: if the codex module was not loaded/registered when we notified,
        // load it (registers on init) and schedule the one-shot init revalidation.
        const loaded = await import("@/shared/services/codexCatalogRevalidation");
        loaded.scheduleCodexCatalogRevalidationAfterInit();
      }
    })().catch(() => {
      // non-fatal
    });
  }

  return nextSettings;
}

export async function isCloudEnabled() {
  const settings = await getSettings();
  return settings.cloudEnabled === true;
}

// ──────────────── Proxy Config ────────────────

const DEFAULT_PROXY_CONFIG: ProxyConfig = { global: null, providers: {}, combos: {}, keys: {} };

function migrateProxyEntry(value: unknown): JsonRecord | null {
  if (!value) return null;
  if (typeof value === "object") {
    const record = toRecord(value);
    if (record.type) return record;
  }
  if (typeof value !== "string") return null;

  try {
    const url = new URL(value);
    return {
      type: url.protocol.replace(":", "") || "http",
      host: url.hostname,
      port:
        url.port ||
        (url.protocol === "socks5:" ? "1080" : url.protocol === "https:" ? "443" : "8080"),
      username: url.username ? decodeUserinfo(url.username) : "",
      password: url.password ? decodeUserinfo(url.password) : "",
    };
  } catch {
    const parts = value.split(":");
    return {
      type: "http",
      host: parts[0] || value,
      port: parts[1] || "8080",
      username: "",
      password: "",
    };
  }
}

export async function getProxyConfig() {
  const db = getDbInstance();
  const rows = db.prepare("SELECT key, value FROM key_value WHERE namespace = 'proxyConfig'").all();

  const raw: ProxyConfig = { ...DEFAULT_PROXY_CONFIG };
  for (const row of rows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;
    raw[key] = JSON.parse(rawValue);
  }

  let migrated = false;
  if (raw.global && typeof raw.global === "string") {
    raw.global = migrateProxyEntry(raw.global);
    migrated = true;
  }
  for (const map of [raw.providers, raw.keys]) {
    for (const [k, v] of Object.entries(toProxyMap(map))) {
      if (typeof v === "string") {
        map[k] = migrateProxyEntry(v);
        migrated = true;
      }
    }
  }

  if (migrated) {
    const insert = db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('proxyConfig', ?, ?)"
    );
    if (raw.global !== undefined) insert.run("global", JSON.stringify(raw.global));
    if (raw.providers) insert.run("providers", JSON.stringify(raw.providers));
    if (raw.keys) insert.run("keys", JSON.stringify(raw.keys));
  }

  return raw;
}

export async function getProxyForLevel(level: string, id?: string | null) {
  const config = await getProxyConfig();
  if (level === "global") return config.global || null;
  const map = toProxyMap(config[level + "s"] || config[level] || {});
  return (id ? map[id] : null) || null;
}

export async function setProxyForLevel(level: string, id: string | null, proxy: ProxyValue) {
  const db = getDbInstance();
  const config = await getProxyConfig();

  if (level === "global") {
    config.global = proxy || null;
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('proxyConfig', 'global', ?)"
    ).run(JSON.stringify(config.global));
  } else {
    const mapKey = level + "s";
    const map = toProxyMap(config[mapKey] || {});
    if (proxy && id) {
      map[id] = proxy;
    } else {
      if (id) delete map[id];
    }
    config[mapKey] = map;
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('proxyConfig', ?, ?)"
    ).run(mapKey, JSON.stringify(map));
  }

  backupDbFile("pre-write");
  bumpProxyConfigGeneration();
  return config;
}

export async function deleteProxyForLevel(level: string, id: string | null) {
  return setProxyForLevel(level, id, null);
}

// With PROXY_SKIP_RECENTLY_FAILED on, a pool member set aside AFTER its resolution started is
// not re-served from the cache: the cascade runs again so the pool can pick another member.
// Once per set-aside event: the new entry records the sequence it started from, so a member
// the pool hands back anyway (every member set aside) is then served from the cache instead
// of costing a DB cascade on every request. Legacy single-proxy levels have no alternative
// and stay cached, like a result without a proxy. The flag is read last, only on a real hit.
function isCachedPoolMemberSetAside(entry: ProxyResolutionCacheEntry): boolean {
  const { result } = entry;
  if (!hasProxyRefusals() || result.source !== "registry" || result.proxy == null) return false;
  const setAsideSeq = proxySetAsideSeq(proxyEgressKey(result.proxy));
  if (setAsideSeq === null || setAsideSeq <= entry.refusalSeq) return false;
  return isProxySkipRecentlyFailedEnabled();
}

// Providers that need a STABLE egress across requests, never rotated under them by this
// cache-invalidation path (#13575): opencode's free-tier quota is bucketed by egress IP
// (EGRESS_BUCKETED_LOCK_PROVIDERS — rotating would fragment one connection's quota across
// several IPs), and grok-web's cf_clearance cookie is pinned to the IP/User-Agent/TLS
// fingerprint that earned it (src/shared/providers/webSessionCredentials.ts "grok-web" —
// rotating the egress would turn every subsequent request into a Cloudflare 403).
function requiresStableEgress(provider: string | null): boolean {
  if (!provider) return false;
  return isEgressBucketedLockScope(provider) || provider.toLowerCase() === "grok-web";
}

// The chat-path cache (below) exists so a hot connection does not pay the full resolution
// cascade on every request, but it must not FREEZE a rotating pool's choice: the registry
// resolver (resolveProxyForScopeFromRegistry, called directly by every #6365 rotation test)
// re-runs its strategy on every call and rotates correctly, while the cache here returned
// the same first-resolved member forever (#13575). A cached member is stale whenever it came
// from a live scope pool (source: "registry") and the connection is not in the two populations
// above that need a pinned egress instead: the caller then falls through to the full cascade,
// which re-invokes resolveProxyForScopeFromRegistry and applies the pool's own selection
// strategy (round-robin advances, sticky holds until its window elapses, random reshuffles) —
// no new strategy is introduced here.
// One exception for an egress-bucketed provider: when its pool runs the `session` strategy
// and the request carries a session key, each conversation already gets one stable member,
// so the cascade re-runs to hash this key. grok-web stays pinned whatever the strategy.
function isCachedPoolMemberDue(
  entry: ProxyResolutionCacheEntry,
  db: ReturnType<typeof getDbInstance>,
  connectionId: string,
  sessionKey?: string | null
): boolean {
  const { result } = entry;
  if (result.source !== "registry" || result.proxy == null) return false;
  const row = db
    .prepare("SELECT provider FROM provider_connections WHERE id = ?")
    .get(connectionId) as { provider?: string } | undefined;
  const provider = typeof row?.provider === "string" ? row.provider : null;
  if (!requiresStableEgress(provider)) return true;
  return (
    Boolean(sessionKey) &&
    result.rotationStrategy === "session" &&
    isEgressBucketedLockScope(provider)
  );
}

export type AssignedProxyDecision = Pick<ProxyResolutionResult, "proxy" | "directBy">;

/** Preserve explicit direct policy as distinct from the absence of an assigned proxy. */
export async function resolveAssignedConnectionProxyDecision(
  connectionId: string,
  apiKeyId?: string,
  comboId?: string | null
): Promise<AssignedProxyDecision> {
  const strict = comboId !== undefined || Boolean(apiKeyId);
  const resolution = await resolveProxyForConnection(connectionId, apiKeyId, undefined, {
    strictPerKeyProxy: strict,
    comboId,
  });
  const { proxy } = resolution;
  const directBy =
    "directBy" in resolution &&
    (resolution.directBy === "global-disabled" || resolution.directBy === "connection-disabled")
      ? resolution.directBy
      : undefined;
  if (
    !proxy &&
    (!strict || !directBy) &&
    hasBlockingProxyAssignment(connectionId, undefined, comboId, strict)
  ) {
    throw new Error("The assigned proxy is unavailable");
  }
  return { proxy, directBy };
}

/** Keep the existing proxy-only API for callers that don't need the egress decision. */
export async function resolveAssignedConnectionProxy(
  connectionId: string,
  apiKeyId?: string,
  comboId?: string | null
): Promise<ProxyValue> {
  return (await resolveAssignedConnectionProxyDecision(connectionId, apiKeyId, comboId)).proxy;
}

/** In strict assigned-proxy mode, an enabled key binding is required, not a preference. */
function resolveApiKeyProxy(
  db: ReturnType<typeof getDbInstance>,
  apiKeyId: string,
  strict: boolean
): ProxyResolutionResult | null {
  try {
    const apiKeyRow = db.prepare("SELECT proxy_id FROM api_keys WHERE id = ?").get(apiKeyId) as
      { proxy_id?: string | null } | undefined;
    if (strict && !apiKeyRow) throw new Error("Missing API key");
    if (!apiKeyRow?.proxy_id) return null;
    const proxyRow = db
      .prepare(
        "SELECT p.type, p.host, p.port, p.username, p.password, p.family, p.status FROM proxy_registry p WHERE p.id = ?"
      )
      .get(apiKeyRow.proxy_id) as
      | {
          type: string;
          host: string;
          port: number;
          username: string;
          password: string;
          family?: string;
          status?: string | null;
        }
      | undefined;
    if (strict && (!proxyRow || !isProxyRegistryStatusAlive(proxyRow.status))) {
      throw new Error("Unavailable API key proxy");
    }
    if (!proxyRow) return null;
    return {
      proxy: {
        type: proxyRow.type,
        host: proxyRow.host,
        port: proxyRow.port,
        username: proxyRow.username,
        password: decryptSecretColumn(proxyRow.password) ?? "",
        family: typeof proxyRow.family === "string" ? proxyRow.family : "auto",
      },
      level: "apiKey",
      levelId: apiKeyId,
      source: "api_key",
    };
  } catch {
    if (strict) throw new Error("The assigned API key proxy is unavailable");
    return null;
  }
}

/** Strictly selected registry tiers cannot degrade to a lower-priority egress. */
async function resolveScopedRegistryProxy(
  db: ReturnType<typeof getDbInstance>,
  scope: "account" | "provider" | "combo" | "global",
  scopeId: string | null,
  sessionKey: string | null,
  strict: boolean
) {
  const registry = await resolveProxyForScopeFromRegistry(scope, scopeId, { sessionKey });
  if (registry?.proxy || !strict) return registry;
  const assignment = db
    .prepare(
      "SELECT 1 FROM proxy_assignments WHERE scope = ? AND (? = 'global' OR scope_id = ?) LIMIT 1"
    )
    .get(scope, scope, scopeId);
  if (assignment) throw new Error("The assigned proxy pool is unavailable");
  return registry;
}

/** Resolve a selected combo's registry/legacy egress without degrading a dead assignment. */
async function resolveRequestedComboProxy(
  db: ReturnType<typeof getDbInstance>,
  comboId: string,
  combos: ProxyConfig["combos"],
  sessionKey: string | null
): Promise<ProxyResolutionResult | null> {
  const registry = await resolveScopedRegistryProxy(db, "combo", comboId, sessionKey, true);
  if (registry?.proxy) return registry;
  if (combos?.[comboId]) {
    return { proxy: withFamilyDefault(combos[comboId]), level: "combo", levelId: comboId };
  }
  return null;
}

export async function resolveProxyForConnection(
  connectionId: string,
  apiKeyId?: string,
  providerId?: string,
  options?: { sessionKey?: string | null; strictPerKeyProxy?: boolean; comboId?: string | null }
) {
  const sessionKey = options?.sessionKey ?? null;
  const strictAssigned = options?.strictPerKeyProxy === true;
  const strictPerKeyProxy = Boolean(apiKeyId) && strictAssigned;
  const scopedCombo = options?.comboId !== undefined;
  const legacyCacheKey = providerId
    ? `${connectionId}:${apiKeyId || ""}:${providerId}`
    : apiKeyId
      ? `${connectionId}:${apiKeyId}`
      : connectionId;
  const cacheKey = scopedCombo
    ? JSON.stringify(["scoped-combo", connectionId, apiKeyId, providerId, options?.comboId])
    : legacyCacheKey;
  const stamp: ProxyResolutionStamp = {
    generation: getProxyConfigGeneration(),
    registryGeneration: getProxyRegistryGeneration(),
    refusalSeq: getProxyRefusalSeq(),
  };
  const db = getDbInstance();
  syncRotatingEgressExemptions();
  // Required key bindings must be read fresh after a key edit.
  const cached =
    strictAssigned || scopedCombo
      ? undefined
      : getCachedProxyResolution<ProxyResolutionResult>(cacheKey, stamp);
  if (
    cached &&
    cached.generation === stamp.generation &&
    cached.registryGeneration === stamp.registryGeneration &&
    !isCachedPoolMemberSetAside(cached) &&
    !isCachedPoolMemberDue(cached, db, connectionId, sessionKey)
  ) {
    return cached.result;
  }

  // Step 1: Check global proxyEnabled setting
  // Read only the proxyEnabled key for performance instead of loading all settings.
  let globalProxyEnabled = true;
  try {
    const proxyEnabledRow = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'proxyEnabled'")
      .get() as { value?: string } | undefined;
    if (proxyEnabledRow?.value) {
      globalProxyEnabled = JSON.parse(proxyEnabledRow.value) !== false;
    }
  } catch {
    if (strictAssigned) throw new Error("The global proxy policy is unavailable");
    // Default to true on read error for legacy callers.
  }

  if (!globalProxyEnabled) {
    const result: ProxyResolutionResult = {
      proxy: null,
      level: "direct",
      levelId: null,
      directBy: "global-disabled",
    };
    // Do not cache the "direct" result when global toggle is off so that
    // toggling it back on takes effect immediately without a generation bump.
    return result;
  }

  let connectionRecord: JsonRecord | null = null;
  let connectionProvider: string | null = null;
  let connectionProxyEnabled = true;
  let connectionPerKeyProxyEnabled = false;

  const row = db
    .prepare(
      "SELECT provider, proxy_enabled, per_key_proxy_enabled FROM provider_connections WHERE id = ?"
    )
    .get(connectionId);
  if (!row && strictAssigned) throw new Error("The connection proxy policy is unavailable");
  if (row) {
    connectionRecord = toRecord(row);
    connectionProvider =
      typeof connectionRecord.provider === "string"
        ? canonicalKimiProvider(connectionRecord.provider)
        : null;
    connectionProxyEnabled = connectionRecord.proxy_enabled !== 0;
    connectionPerKeyProxyEnabled = connectionRecord.per_key_proxy_enabled === 1;
  }

  // A connection-level Proxy Off is explicit: it must bypass every stored proxy
  // source for this connection, including account, provider, global, and automatic
  // fallback candidates from the proxy pool.
  if (connectionRecord && !connectionProxyEnabled) {
    const result: ProxyResolutionResult = {
      proxy: null,
      level: "direct",
      levelId: null,
      directBy: "connection-disabled",
    };
    cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
    return result;
  }

  // Step 1.5: Check global perKeyProxyEnabled setting
  let globalPerKeyProxyEnabled = false;
  try {
    const perKeyRow = db
      .prepare(
        "SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'perKeyProxyEnabled'"
      )
      .get() as { value?: string } | undefined;
    if (perKeyRow?.value) {
      globalPerKeyProxyEnabled = JSON.parse(perKeyRow.value) !== false;
    }
  } catch {
    if (strictPerKeyProxy && connectionPerKeyProxyEnabled) {
      throw new Error("The API key proxy policy is unavailable");
    }
    // Default to false on read error for legacy callers.
  }

  const config = await getProxyConfig();

  // Step 2: API key-level proxy (only if per-key proxy is enabled globally or per-connection)
  if (apiKeyId) {
    // Check if per-key proxy is allowed: the global toggle is a true override —
    // when it is off, no connection's per-key assignment may apply, regardless
    // of that connection's own per_key_proxy_enabled flag (#8385).
    const perKeyEnabled = globalPerKeyProxyEnabled && connectionPerKeyProxyEnabled;

    if (perKeyEnabled) {
      const result = resolveApiKeyProxy(db, apiKeyId, strictPerKeyProxy);
      if (result) {
        cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
        return result;
      }
    }
  }

  // Step 3: Account-level registry
  const registryAccount = await resolveScopedRegistryProxy(
    db,
    "account",
    connectionId,
    sessionKey,
    strictAssigned
  );
  if (registryAccount?.proxy) {
    cacheProxyResolution(cacheKey, stamp, registryAccount, getProxyRegistryGeneration());
    return registryAccount;
  }

  // Step 4: Legacy key-level
  if (connectionId && config.keys?.[connectionId]) {
    const result = {
      proxy: withFamilyDefault(config.keys[connectionId]),
      level: "key",
      levelId: connectionId,
    };
    cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
    return result;
  }

  // Step 5: Use the connection's provider for provider/combo scoped proxies.
  if (connectionRecord) {
    // Step 6: Provider-level registry (only if proxy_enabled)
    if (connectionProvider && connectionProxyEnabled) {
      const registryProvider = await resolveScopedRegistryProxy(
        db,
        "provider",
        connectionProvider,
        sessionKey,
        strictAssigned
      );
      if (registryProvider?.proxy) {
        cacheProxyResolution(cacheKey, stamp, registryProvider, getProxyRegistryGeneration());
        return registryProvider;
      }
    }

    // Step 7: Combo-level (only if proxy_enabled). For every combo whose model
    // list references this connection's provider, check the modern registry
    // (proxy_assignments, scope='combo') first — this is the assignment the
    // dashboard's Combo "Set Proxy" modal actually writes to (#7149, where the
    // registry write path and this read path had diverged, leaving combo-level
    // proxy assignment completely inert). Fall back to the legacy in-memory
    // combos map for any pre-existing legacy data.
    if (scopedCombo) {
      const requested = options?.comboId
        ? await resolveRequestedComboProxy(db, options.comboId, config.combos, sessionKey)
        : null;
      if (requested) {
        cacheProxyResolution(cacheKey, stamp, requested, getProxyRegistryGeneration());
        return requested;
      }
    }
    if (connectionProvider && connectionProxyEnabled) {
      const combos = db.prepare("SELECT id, data FROM combos").all();
      for (const comboRow of combos) {
        const comboRecord = toRecord(comboRow);
        const comboId = typeof comboRecord.id === "string" ? comboRecord.id : null;
        if (!comboId) continue;
        try {
          if (!comboCoversProvider(comboRecord.data, connectionProvider)) continue;

          const registryCombo = await resolveScopedRegistryProxy(
            db,
            "combo",
            comboId,
            sessionKey,
            strictAssigned
          );
          if (registryCombo?.proxy) {
            cacheProxyResolution(cacheKey, stamp, registryCombo, getProxyRegistryGeneration());
            return registryCombo;
          }

          if (config.combos?.[comboId]) {
            const result = {
              proxy: withFamilyDefault(config.combos[comboId]),
              level: "combo",
              levelId: comboId,
            };
            cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
            return result;
          }
        } catch (error) {
          if (strictAssigned) throw error;
          // Ignore malformed combo records during legacy proxy resolution.
        }
      }
    }

    // Step 8: Legacy provider-level (only if proxy_enabled)
    if (connectionProvider && connectionProxyEnabled && config.providers?.[connectionProvider]) {
      const result = {
        proxy: withFamilyDefault(config.providers[connectionProvider]),
        level: "provider",
        levelId: connectionProvider,
      };
      cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
      return result;
    }
  }

  // Step 8.5 (#6272): no-auth providers share a single
  // synthetic connectionId that never matches a `provider_connections` row, so
  // `connectionRecord` above is null and Steps 5-8 (which require it) never run for
  // them — a provider-level proxy assigned to a no-auth provider was silently
  // ignored. Best-effort fallback: scan the known no-auth provider ids directly.
  if (!connectionRecord) {
    const noAuthFallback = await resolveNoAuthSharedProviderProxy(config.providers, providerId);
    if (noAuthFallback) {
      cacheProxyResolution(cacheKey, stamp, noAuthFallback, getProxyRegistryGeneration());
      return noAuthFallback;
    }
  }

  // Step 9: Global registry
  const registryGlobal = await resolveScopedRegistryProxy(
    db,
    "global",
    null,
    sessionKey,
    strictAssigned
  );
  if (registryGlobal?.proxy) {
    cacheProxyResolution(cacheKey, stamp, registryGlobal, getProxyRegistryGeneration());
    return registryGlobal;
  }

  // Step 10: Legacy global
  if (config.global) {
    const result = { proxy: withFamilyDefault(config.global), level: "global", levelId: null };
    cacheProxyResolution(cacheKey, stamp, result, getProxyRegistryGeneration());
    return result;
  }

  // Strict assigned scopes never discover an unrelated registry/marketplace proxy.
  if (strictAssigned) return { proxy: null, level: "direct", levelId: null };

  // Step 11: Auto-selection fallback (only when global proxy is enabled)
  try {
    const { selectWorkingProxyFallback } = await import("@omniroute/open-sse/utils/proxyFallback");
    const fallback = await selectWorkingProxyFallback(connectionId);
    if (fallback) {
      // Auto-selected proxies are probed via a URL roundtrip that drops any
      // per-registry family policy, so default the family marker to "auto"
      // (no IPv6-only enforcement) when the fallback object omits it.
      const normalizedFallback =
        fallback.proxy && typeof fallback.proxy === "object"
          ? { ...fallback, proxy: withFamilyDefault(fallback.proxy as ProxyValue) }
          : fallback;
      cacheProxyResolution(
        cacheKey,
        stamp,
        normalizedFallback as ProxyResolutionResult,
        getProxyRegistryGeneration()
      );
      return normalizedFallback;
    }
  } catch (err) {
    console.warn({ err, connectionId }, "Proxy fallback auto-selection failed");
  }

  // Step 12: Return direct
  return { proxy: null, level: "direct", levelId: null };
}

export async function setProxyConfig(config: Record<string, unknown>) {
  if (config.level !== undefined) {
    const level = typeof config.level === "string" ? config.level : "global";
    const id = typeof config.id === "string" ? config.id : null;
    const proxy = (config.proxy as ProxyValue) || null;
    return setProxyForLevel(level, id, proxy);
  }

  const db = getDbInstance();
  const current = await getProxyConfig();
  const insert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('proxyConfig', ?, ?)"
  );

  const tx = db.transaction(() => {
    if (config.global !== undefined) {
      current.global = toProxyValue(config.global);
      insert.run("global", JSON.stringify(current.global));
    }
    for (const mapKey of ["providers", "combos", "keys"]) {
      if (config[mapKey]) {
        const merged = { ...toProxyMap(current[mapKey]), ...toProxyMap(config[mapKey]) };
        for (const [k, v] of Object.entries(merged)) {
          if (!v) delete merged[k];
        }
        current[mapKey] = merged;
        insert.run(mapKey, JSON.stringify(merged));
      }
    }
  });
  tx();

  backupDbFile("pre-write");
  bumpProxyConfigGeneration();
  return current;
}

// ──────────────── Re-exports from leaf modules ────────────────

export {
  type PricingSource,
  type PricingSourceMap,
  getPricing,
  getPricingWithSources,
  getUpstreamPricing,
  getPricingForModel,
  updatePricing,
  resetPricing,
  resetAllPricing,
} from "./settings/pricing";

export {
  type LKGPRecord,
  getLKGP,
  setLKGP,
  clearAllLKGP,
  clearLKGP,
  deleteLKGPByComboName,
  deleteLKGPRowsByComboName,
  deleteLKGPByConnectionIds,
} from "./settings/lkgp";

export {
  type CacheTrendPoint,
  getCacheMetrics,
  updateCacheMetrics,
  getCacheTrend,
  resetCacheMetrics,
} from "./settings/cacheMetrics";
// Cached settings reader lives in readCache.ts; register loaders here so
// readCache never dynamically imports this barrel (mega-SCC).
registerDbReadCacheLoaders({
  getSettings: () => getSettings(),
  getSavedRequestBodyLimitMb: () => getSavedRequestBodyLimitMb(),
  getProxyForLevel: (level, id) => getProxyForLevel(level, id),
});

/**
 * Cached settings via readCache's registered reader (compat re-export:
 * routes/tests import getCachedSettings from this barrel). Delegates through
 * the loader registry so this module never imports readCache.
 */
export async function getCachedSettings(): Promise<Record<string, unknown>> {
  const { getCachedSettings: readCached } = await import("./readCache");
  return readCached();
}
