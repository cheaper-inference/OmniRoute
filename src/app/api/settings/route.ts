import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveAntigravityCreditsMode } from "@omniroute/open-sse/services/antigravityCredits.ts";
import { stripTrailingSlashes } from "@omniroute/open-sse/utils/urlSanitize.ts";
import {
  getSettings,
  getSettingsRevision,
  updateSettings,
  SettingsRevisionConflictError,
} from "@/lib/db/settings";
import { countRemotePasskeys } from "@/lib/db/passkeys";
import { PASSKEY_ONLY_REQUIRES_REMOTE } from "@/lib/auth/passkeyMode";
import { isOidcPasswordLoginDisabled } from "@/lib/auth/oidcPasswordGate";
import { getRuntimePorts } from "@/lib/runtime/ports";
import { updateSettingsSchema } from "@/shared/validation/settingsSchemas";
import { oidcAdmissionClaimSchema } from "@/shared/utils/oidcAdmissionClaim";
import { OIDC_SESSION_CLAIM, oidcRevalidationIntervalMs } from "@/shared/utils/oidcSession";
import { isEncryptionEnabled } from "@/lib/db/encryption";
import {
  DASHBOARD_SESSION_STATE_SETTINGS_KEYS,
  SECURITY_IMPACTING_SETTINGS_KEYS,
} from "@/shared/constants/securityImpactingSettings";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { resolveModelLockoutSettings } from "@/lib/resilience/modelLockoutSettings";
import {
  validateProxyUrl,
  upsertUpstreamProxyConfig,
  getUpstreamProxyConfig,
} from "@/lib/db/upstreamProxy";
import { getProviderConnections } from "@/lib/db/providers";
import { clearCliproxyapiUrlCache } from "@omniroute/open-sse/executors/cliproxyapi.ts";
import {
  ensurePersistentManagementPasswordHash,
  getStoredManagementPassword,
  hasManagementPasswordConfigured,
  hashManagementPassword,
  verifyManagementPassword,
} from "@/lib/auth/managementPassword";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { maskSecretSettings, unchangedSecretSettingKeys } from "@/lib/api/settingsSecrets";
import { requireOperatorCredential } from "@/lib/api/operatorCredential";
import { isPaidModelTarget } from "@/shared/utils/freeModels";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { deriveSettingsAuditActor, emitSettingsFailureAudit } from "@/lib/api/settingsAudit";
import { isAuthRequired } from "@/shared/utils/apiAuth";
import {
  DASHBOARD_SESSION_COOKIE,
  OIDC_SESSIONS_VALID_AFTER_SETTING,
  REVOKED_SESSIONS_SETTING,
  SESSIONS_VALID_AFTER_SETTING,
  dashboardSessionMaxAgeSeconds,
  getDashboardJwtSecret,
  mintDashboardSessionToken,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { getRadarAdminUrl } from "@/lib/radar/links";
import {
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_PEER_LOCALITY,
} from "@/server/authz/headers";

/**
 * Force this route to run dynamically per-request and never be cached/prerendered.
 * Combined with the `Cache-Control: no-store` response header below, this keeps
 * persisted settings (e.g. dashboard preferences, debugMode, hidden sidebar
 * items) visible immediately after refresh or restart instead of falling back
 * to stale Next.js fetch cache. Ported from upstream decolua/9router#951.
 */
export const dynamic = "force-dynamic";
export const revalidate = 0;

/** Response headers applied to every successful GET/PATCH on /api/settings. */
const SETTINGS_RESPONSE_HEADERS = { "Cache-Control": "no-store" } as const;

function settingsResponseHeaders(settingsRevision: number): Record<string, string> {
  return {
    ...SETTINGS_RESPONSE_HEADERS,
    ETag: String(settingsRevision),
  };
}

const RadarAdminOwnerSubjectSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("dashboard_session"), id: z.literal("dashboard") }).strict(),
  z.object({ kind: z.literal("anonymous"), id: z.literal("anonymous") }).strict(),
]);

export async function resolveOwnerRadarAdminUrl(request: Request): Promise<string | null> {
  const subject = RadarAdminOwnerSubjectSchema.safeParse({
    kind: request.headers.get(AUTHZ_HEADER_AUTH_KIND),
    id: request.headers.get(AUTHZ_HEADER_AUTH_ID),
  });
  if (!subject.success) return null;
  if (subject.data.kind === "dashboard_session") return getRadarAdminUrl();

  // Fresh local installs can intentionally run without login. In that mode,
  // only the pipeline's non-forgeable loopback verdict represents the owner;
  // CLI/internal/manage-scope credentials must not receive the private URL.
  if (request.headers.get(AUTHZ_HEADER_PEER_LOCALITY) !== "loopback") return null;
  if (await isAuthRequired(request)) return null;
  return getRadarAdminUrl();
}

/** Parse opt-in CAS token from If-Match (preferred) or PATCH body. */
function parseExpectedRevision(
  request: Request,
  body: Record<string, unknown>
): number | undefined {
  const ifMatch = request.headers.get("If-Match");
  if (ifMatch !== null) {
    const trimmed = ifMatch.replace(/^W\/"/, "").replace(/"$/, "").trim();
    const parsed = Number(trimmed);
    if (Number.isInteger(parsed) && parsed >= 0) return parsed;
  }
  const fromBody = body.expectedRevision;
  if (typeof fromBody === "number" && Number.isInteger(fromBody) && fromBody >= 0) {
    return fromBody;
  }
  return undefined;
}

/** Deep-equality for diff detection. JSON round-trip handles plain settings. */
function isDeepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a === null || b === null) return false;
  if (typeof a !== "object" || typeof b !== "object") return false;
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
}

/** Build per-key `{before, after}` diff for changed keys (top-level only). */
function computeSettingsDiff(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
  candidateKeys: string[]
): Record<string, { before: unknown; after: unknown }> {
  const diff: Record<string, { before: unknown; after: unknown }> = {};
  for (const key of candidateKeys) {
    if (!isDeepEqual(before[key], after[key])) {
      diff[key] = { before: before[key], after: after[key] };
    }
  }
  return diff;
}

/** 403 for API keys of any scope and `oma_` access tokens that touch a security-policy key. */
const SECURITY_POLICY_FORBIDDEN_MESSAGE =
  "Changing security-policy settings (login, OIDC, Entra SSO, CORS origins, brute-force protection) requires a signed-in dashboard session or the local CLI; API keys and access tokens cannot change them.";

/**
 * Settings that decide who reaches the dashboard: the re-auth-gated keys, every `oidc*` key
 * and the server-written session state. Only the instance operator may change them — a
 * delegated machine credential (manage-scoped API key, `oma_` token) is refused even when it
 * knows the password, on top of the password re-auth below.
 */
const OPERATOR_ONLY_SETTINGS_KEYS = new Set<string>([
  ...SECURITY_IMPACTING_SETTINGS_KEYS,
  ...DASHBOARD_SESSION_STATE_SETTINGS_KEYS,
]);

function touchesOperatorOnlySettings(body: Record<string, unknown>): boolean {
  return Object.keys(body).some(
    (key) => OPERATOR_ONLY_SETTINGS_KEYS.has(key) || key.startsWith("oidc")
  );
}

/** 403 (audited as OPERATOR_REQUIRED) when a machine credential touches security policy. */
async function rejectMachineSecurityPolicyWrite(
  request: Request,
  body: Record<string, unknown>,
  actor: string,
  attemptedKeys: string[]
): Promise<Response | null> {
  if (!touchesOperatorOnlySettings(body)) return null;
  const verdict = await requireOperatorCredential(request, {
    forbiddenMessage: SECURITY_POLICY_FORBIDDEN_MESSAGE,
  });
  if (verdict.ok === false) {
    emitSettingsFailureAudit(request, actor, "OPERATOR_REQUIRED", attemptedKeys);
    return verdict.response;
  }
  return null;
}

/** List of top-level body keys the operator attempted to change (audit context). */
function attemptedKeysOf(body: Record<string, unknown> | null | undefined): string[] {
  if (!body || typeof body !== "object") return [];
  return Object.keys(body).filter(
    (k) =>
      k !== "currentPassword" && k !== "newPassword" && k !== "password" && k !== "expectedRevision"
  );
}

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const settings = await getSettings();
    const settingsRevision = await getSettingsRevision();
    const {
      password,
      [SESSIONS_VALID_AFTER_SETTING]: _sessionsValidAfter,
      [OIDC_SESSIONS_VALID_AFTER_SETTING]: _oidcSessionsValidAfter,
      [REVOKED_SESSIONS_SETTING]: _revokedSessions,
      credentialExactValues: _exactValues,
      ...safeSettings
    } = settings;

    const runtimePorts = getRuntimePorts();
    const { CLOUD_URL } = await import("@/lib/cloudSync");
    const cloudUrl = CLOUD_URL || null;
    const machineId = await getConsistentMachineId();

    // Include cliproxyapi_model_mapping from upstream_proxy_config table
    let cliproxyapiModelMapping: Record<string, string> | null = null;
    try {
      const proxyConfig = await getUpstreamProxyConfig("cliproxyapi");
      if (proxyConfig?.cliproxyapiModelMapping) {
        cliproxyapiModelMapping = proxyConfig.cliproxyapiModelMapping as Record<string, string>;
      }
    } catch {
      // best effort — don't fail GET /api/settings if this lookup fails
    }

    return NextResponse.json(
      {
        ...maskSecretSettings(safeSettings),
        antigravityCreditsMode: resolveAntigravityCreditsMode(settings.antigravityCreditsMode),
        settingsRevision,
        hasPassword: hasManagementPasswordConfigured(settings),
        runtimePorts,
        apiPort: runtimePorts.apiPort,
        dashboardPort: runtimePorts.dashboardPort,
        cloudConfigured: Boolean(cloudUrl),
        cloudUrl,
        machineId,
        // Sidebar.tsx has no server-side feature-flag access (client component);
        // this piggy-backs the RADAR_ENABLED gate onto the settings payload the
        // sidebar already fetches on mount, so the "radar" item can hide itself
        // without a dedicated round trip. See sidebarVisibility.ts's
        // `isSidebarItemVisibleForFlags()`.
        radarEnabled: isFeatureFlagEnabled("RADAR_ENABLED"),
        // Owner-only operational link. This route is management-authenticated;
        // the URL has no public default and is omitted from static client code.
        radarAdminUrl: await resolveOwnerRadarAdminUrl(request),
        ...(cliproxyapiModelMapping !== null
          ? { cliproxyapi_model_mapping: cliproxyapiModelMapping }
          : {}),
      },
      { headers: settingsResponseHeaders(settingsRevision) }
    );
  } catch (error) {
    console.log("Error getting settings:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

function readCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get("cookie") || "").split(";")) {
    const separator = part.indexOf("=");
    if (separator > 0 && part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim() || null;
    }
  }
  return null;
}

type OidcPolicyError = { code: string; message: string };

function validateOidcRevalidationLockout(
  body: Record<string, unknown>,
  current: Record<string, unknown>
): OidcPolicyError | null {
  const merged = { ...current, ...body };
  if (oidcRevalidationIntervalMs(merged) === 0 || !isOidcPasswordLoginDisabled(merged)) return null;
  // Turning revalidation on (or enabling OIDC with revalidation already on) while password sign-in
  // is disabled can lock every operator out: existing OIDC sessions end at once, and a provider
  // that returns no refresh token stops the next sign-in. Passkeys cannot bypass the IdP.
  const turnsOnRevalidation =
    (oidcRevalidationIntervalMs(body) > 0 && oidcRevalidationIntervalMs(current) === 0) ||
    (current.oidcEnabled !== true && body.oidcEnabled === true);
  if (!turnsOnRevalidation) return null;
  return {
    code: "OIDC_REVALIDATION_REQUIRES_PASSWORD_LOGIN",
    message:
      "OIDC session revalidation needs password sign-in as a fallback; enable password sign-in before turning it on",
  };
}

function validateOidcAdmissionPolicy(
  body: Record<string, unknown>,
  current: Record<string, unknown>
): OidcPolicyError | null {
  const enabled = (body.oidcEnabled as boolean | undefined) ?? current.oidcEnabled === true;
  if (!enabled) return null;
  const subjects = Array.isArray(body.oidcAllowedSubjects)
    ? (body.oidcAllowedSubjects as unknown[])
    : ((current.oidcAllowedSubjects as unknown[] | undefined) ?? []);
  const hasAtLeastOne = subjects.some((s) => typeof s === "string" && s.trim().length > 0);
  const admissionClaim =
    body.oidcAdmissionClaim === undefined ? current.oidcAdmissionClaim : body.oidcAdmissionClaim;
  if (admissionClaim != null && !oidcAdmissionClaimSchema.safeParse(admissionClaim).success) {
    return {
      code: "OIDC_ADMISSION_CLAIM_INVALID",
      message: "Invalid OIDC admission claim policy",
    };
  }
  if (!hasAtLeastOne && !admissionClaim) {
    return {
      code: "OIDC_ALLOWED_SUBJECTS_REQUIRED",
      message: "OIDC requires at least one allowed subject/email or an admission claim policy",
    };
  }
  return null;
}

/**
 * Cross-field OIDC admission rules for a settings PATCH: when OIDC is (or becomes) enabled the
 * admission claim policy must be well-formed, and at least one admission rule (an allowed
 * subject/email or a claim policy) must exist. Returns the error body, or null when valid.
 */
async function validateOidcPolicyPatch(
  body: Record<string, unknown>
): Promise<OidcPolicyError | null> {
  const revalidationEnabled = oidcRevalidationIntervalMs(body) > 0;
  if (revalidationEnabled && !isEncryptionEnabled()) {
    return {
      code: "OIDC_REVALIDATION_ENCRYPTION_REQUIRED",
      message: "OIDC session revalidation stores refresh tokens and needs STORAGE_ENCRYPTION_KEY",
    };
  }
  const touchesOidcPolicy =
    body.oidcEnabled !== undefined ||
    body.oidcAllowedSubjects !== undefined ||
    body.oidcAdmissionClaim !== undefined;
  if (!revalidationEnabled && !touchesOidcPolicy) return null;
  const current = (await getSettings()) as Record<string, unknown>;
  const lockoutError = validateOidcRevalidationLockout(body, current);
  if (lockoutError) return lockoutError;
  return touchesOidcPolicy ? validateOidcAdmissionPolicy(body, current) : null;
}

/** The key-group ids an Entra SSO config points at (mapping targets + the default group). */
function collectEntraKeyGroupIds(mappings: unknown, defaultKeyGroupId: string): string[] {
  const ids = Array.isArray(mappings)
    ? mappings
        .map((entry) =>
          entry && typeof entry === "object"
            ? String((entry as Record<string, unknown>).keyGroupId ?? "").trim()
            : ""
        )
        .filter((id) => id.length > 0)
    : [];
  if (defaultKeyGroupId) ids.push(defaultKeyGroupId);
  return ids;
}

/**
 * Refuse an Entra config that cannot authenticate anyone: without tenant + audience no token
 * verifies, and with neither a group mapping nor a default key group every user resolves to no
 * group and gets a 403. Both present as "SSO is broken" rather than "SSO is misconfigured".
 * Every referenced key group must also exist and be active: a typo'd id would otherwise leave
 * SSO users in zero groups, which checkKeyModelAccess reads as "no restrictions" — the
 * misconfiguration would widen access. Returns the error body, or null when valid.
 */
async function validateEntraSsoPatch(
  body: Record<string, unknown>
): Promise<OidcPolicyError | null> {
  if (body.entraSsoEnabled !== true) return null;
  const current = (await getSettings()) as Record<string, unknown>;
  const pick = (key: string): unknown => (key in body ? body[key] : current[key]);

  const tenantId = String(pick("entraTenantId") ?? "").trim();
  const audience = String(pick("entraApiAudience") ?? "").trim();
  if (!tenantId || !audience) {
    return {
      code: "ENTRA_SSO_INCOMPLETE",
      message: "entraTenantId and entraApiAudience are required when entraSsoEnabled is true",
    };
  }

  const mappings = pick("entraGroupMappings");
  const defaultKeyGroupId = String(pick("entraDefaultKeyGroupId") ?? "").trim();
  const referenced = collectEntraKeyGroupIds(mappings, defaultKeyGroupId);
  if (referenced.length > 0) {
    const { filterExistingActiveKeyGroupIds } = await import("@/lib/db/apiKeyGroups");
    const live = new Set(filterExistingActiveKeyGroupIds(referenced));
    const unknown = [...new Set(referenced)].filter((id) => !live.has(id));
    if (unknown.length > 0) {
      return {
        code: "ENTRA_SSO_UNKNOWN_KEY_GROUP",
        message:
          "entraGroupMappings/entraDefaultKeyGroupId reference key groups that do not " +
          `exist or are inactive: ${unknown.join(", ")}`,
      };
    }
  }

  const hasMapping = Array.isArray(mappings) && mappings.length > 0;
  if (!hasMapping && !defaultKeyGroupId) {
    return {
      code: "ENTRA_SSO_NO_GROUP_POLICY",
      message:
        "Configure at least one entraGroupMappings entry or an entraDefaultKeyGroupId " +
        "when entraSsoEnabled is true, otherwise every SSO user is denied",
    };
  }
  return null;
}

/**
 * Same fail-closed contract as validateEntraSsoPatch, for the generic OIDC
 * inference block: issuer+audience required, every referenced key group must
 * exist and be active (a typo'd id would otherwise leave users in zero
 * groups, which downstream reads as "no restrictions"), and at least one
 * role mapping (or an explicit default group) is required.
 */
async function validateOidcInferencePatch(
  body: Record<string, unknown>
): Promise<OidcPolicyError | null> {
  const inferenceKeys = [
    "oidcInferenceEnabled",
    "oidcInferenceIssuer",
    "oidcInferenceAudience",
    "oidcInferenceAllowedAzp",
    "oidcInferenceRoleMappings",
    "oidcInferenceDefaultKeyGroupId",
  ];
  if (!inferenceKeys.some((key) => key in body)) return null;
  const current = (await getSettings()) as Record<string, unknown>;
  const pick = (key: string): unknown => (key in body ? body[key] : current[key]);
  // Keep unrelated PATCHes and explicit disablement available, but validate
  // every partial update that leaves inference auth enabled.
  if (pick("oidcInferenceEnabled") !== true) return null;

  const issuer = stripTrailingSlashes(String(pick("oidcInferenceIssuer") ?? "").trim());
  const audience = String(pick("oidcInferenceAudience") ?? "").trim();
  if (!issuer.startsWith("https://") || !audience) {
    return {
      code: "OIDC_INFERENCE_INCOMPLETE",
      message:
        "oidcInferenceIssuer (https URL) and oidcInferenceAudience are required " +
        "when oidcInferenceEnabled is true",
    };
  }

  const mappings = pick("oidcInferenceRoleMappings");
  const defaultKeyGroupId = String(pick("oidcInferenceDefaultKeyGroupId") ?? "").trim();
  const referenced = collectEntraKeyGroupIds(mappings, defaultKeyGroupId);
  if (referenced.length > 0) {
    const { filterExistingActiveKeyGroupIds } = await import("@/lib/db/apiKeyGroups");
    const live = new Set(filterExistingActiveKeyGroupIds(referenced));
    const unknown = [...new Set(referenced)].filter((id) => !live.has(id));
    if (unknown.length > 0) {
      return {
        code: "OIDC_INFERENCE_UNKNOWN_KEY_GROUP",
        message:
          "oidcInferenceRoleMappings/oidcInferenceDefaultKeyGroupId reference key groups " +
          `that do not exist or are inactive: ${unknown.join(", ")}`,
      };
    }
  }

  const hasMapping = Array.isArray(mappings) && mappings.length > 0;
  if (!hasMapping && !defaultKeyGroupId) {
    return {
      code: "OIDC_INFERENCE_NO_ROLE_POLICY",
      message:
        "Configure at least one oidcInferenceRoleMappings entry or an " +
        "oidcInferenceDefaultKeyGroupId when oidcInferenceEnabled is true, " +
        "otherwise every SSO user is denied",
    };
  }
  return null;
}

export async function PATCH(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  // Derive actor + raw body once so the rejection paths can audit consistently.
  const actor = await deriveSettingsAuditActor(request);
  let rawBody: Record<string, unknown> = {};
  try {
    rawBody = (await request.json()) as Record<string, unknown>;
  } catch {
    // Malformed JSON — surface a zod-style failure path so the rejection
    // is auditable like every other 400.
    emitSettingsFailureAudit(request, actor, "INVALID_JSON", []);
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Request body is not valid JSON" } },
      { status: 400 }
    );
  }
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    // Valid JSON that is not an object (`null`, a string, a number): nothing to read keys from.
    emitSettingsFailureAudit(request, actor, "INVALID_BODY", []);
    return NextResponse.json(
      { error: { code: "INVALID_BODY", message: "Request body must be a JSON object" } },
      { status: 400 }
    );
  }
  const attemptedKeys = attemptedKeysOf(rawBody);
  const expectedRevision = parseExpectedRevision(request, rawBody);

  try {
    // Zod validation
    const validation = validateBody(updateSettingsSchema, rawBody);
    if (isValidationFailure(validation)) {
      // Detect spawn-capable prefix rejection (spec AC-8) so the audit row
      // names the correct error code; otherwise fall back to the generic
      // validation-failure label.
      const isBypassPrefixRejection = (validation.error.details || []).some(
        (d) => typeof d.message === "string" && d.message.includes("BYPASS_PREFIX_NOT_ALLOWED")
      );
      emitSettingsFailureAudit(
        request,
        actor,
        isBypassPrefixRejection ? "BYPASS_PREFIX_NOT_ALLOWED" : "VALIDATION_FAILED",
        attemptedKeys
      );
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const body: typeof validation.data & { password?: string } = { ...validation.data };
    // The schema strips keys it does not know. Name them in the 200 body so a typo or a stale
    // client never looks like a saved setting.
    const ignoredKeys = Object.keys(rawBody).filter((key) => !Object.hasOwn(validation.data, key));
    // GET returns stored secrets masked; a client that sends the mask back keeps the stored value.
    for (const key of unchangedSecretSettingKeys(validation.data)) {
      delete (validation.data as Record<string, unknown>)[key];
      delete (body as Record<string, unknown>)[key];
    }

    const operatorOnly = await rejectMachineSecurityPolicyWrite(
      request,
      validation.data as Record<string, unknown>,
      actor,
      attemptedKeys
    );
    if (operatorOnly) return operatorOnly;

    // Sanitize model lockout settings: clamp values to valid bounds.
    if (body.modelLockout) {
      body.modelLockout = resolveModelLockoutSettings({
        modelLockout: body.modelLockout as Record<string, unknown>,
      }) as typeof body.modelLockout;
    }

    const oidcPolicyError = await validateOidcPolicyPatch(body);
    if (oidcPolicyError) {
      emitSettingsFailureAudit(request, actor, oidcPolicyError.code, attemptedKeys);
      return NextResponse.json({ error: oidcPolicyError }, { status: 400 });
    }

    const entraPolicyError = await validateEntraSsoPatch(body);
    if (entraPolicyError) {
      emitSettingsFailureAudit(request, actor, entraPolicyError.code, attemptedKeys);
      return NextResponse.json({ error: entraPolicyError }, { status: 400 });
    }

    const oidcInferenceError = await validateOidcInferencePatch(body);
    if (oidcInferenceError) {
      emitSettingsFailureAudit(request, actor, oidcInferenceError.code, attemptedKeys);
      return NextResponse.json({ error: oidcInferenceError }, { status: 400 });
    }

    // VALIDATED body so we never trip on stray unknown keys. If any security
    // key is present, require currentPassword + verify against the stored
    // bcrypt hash. Dedupes with the previous inline newPassword reauth — the
    // password is verified at most once per PATCH.
    const touchedSecurityKeys = SECURITY_IMPACTING_SETTINGS_KEYS.filter(
      (k) => k in validation.data
    );
    if (touchedSecurityKeys.length > 0) {
      const settings = await getSettings();
      // Lazy-hash any plaintext INITIAL_PASSWORD migration BEFORE we read the
      // stored hash, so the gate works on fresh deploys too.
      const passwordState = await ensurePersistentManagementPasswordHash({
        settings,
        source: "settings.security_impacting_update",
      });
      const storedPasswordHash = getStoredManagementPassword(passwordState.settings);
      // Cold-boot exception: same condition the existing newPassword path
      // honoured before T-011 — when no password is configured yet AND login
      // is currently disabled, allow the first write to set policy (incl.
      // the password itself). Once a hash exists the gate always fires.
      // #8950: also treat the request as cold boot when newPassword is present
      // without a stored hash, so the Security tab's two-step flow (enable
      // requireLogin first, then set password) does not deadlock.
      const isColdBoot =
        !storedPasswordHash &&
        (passwordState.settings.requireLogin === false || Boolean(body.newPassword));
      if (!isColdBoot) {
        if (!body.currentPassword) {
          emitSettingsFailureAudit(request, actor, "PASSWORD_REQUIRED", attemptedKeys);
          return NextResponse.json(
            {
              error: {
                code: "PASSWORD_REQUIRED",
                message: "currentPassword required for security-impacting setting changes",
                keys: touchedSecurityKeys,
              },
            },
            { status: 400 }
          );
        }
        const isValid = await verifyManagementPassword(body.currentPassword, storedPasswordHash);
        if (!isValid) {
          emitSettingsFailureAudit(request, actor, "PASSWORD_MISMATCH", attemptedKeys);
          return NextResponse.json(
            {
              error: {
                code: "PASSWORD_MISMATCH",
                message: "Invalid current password",
              },
            },
            { status: 401 }
          );
        }
      }
    }

    // Passkey-only with nothing registered on a real domain would lock out a
    // remote operator. Localhost passkeys do not satisfy this.
    if (body.passkeyMode === "only" && countRemotePasskeys() === 0) {
      emitSettingsFailureAudit(request, actor, "PASSKEY_REQUIRED", attemptedKeys);
      return NextResponse.json(
        { error: { code: "PASSKEY_REQUIRED", message: PASSKEY_ONLY_REQUIRES_REMOTE } },
        { status: 409 }
      );
    }

    // #6540: reject a paid-only webSearchRouteModel target when hidePaidModels
    // is on. Business-rule check (needs an async DB read), so it runs after
    // Zod shape validation rather than as a Zod .refine(). Fails open on
    // "unknown" (aliases/combo names) — only a positively-identified paid
    // catalog entry is blocked.
    if (typeof body.webSearchRouteModel === "string" && body.webSearchRouteModel.trim() !== "") {
      const currentSettings = await getSettings();
      if ((currentSettings as Record<string, unknown>)?.hidePaidModels === true) {
        if (isPaidModelTarget(body.webSearchRouteModel) === "paid") {
          emitSettingsFailureAudit(request, actor, "PAID_MODEL_TARGET_BLOCKED", attemptedKeys);
          return NextResponse.json(
            {
              error: {
                code: "PAID_MODEL_TARGET_BLOCKED",
                message:
                  "This field cannot target a paid-only model while 'Hide paid models' is enabled.",
              },
            },
            { status: 400 }
          );
        }
      }
    }

    // The opencode server URL is checked BEFORE the write: the saved value reaches
    // the executor through applyRuntimeSettings() (run by updateSettings), so a
    // rejected URL must never be persisted, nor any other key of the same request.
    // Clearing it back to the default applies at once. Only the URL is a setting;
    // the CLI binary is env-only (see services/opencodeServerSettings.ts).
    const ocsUrl = rawBody.opencode_server_url as string | undefined;
    if (typeof ocsUrl === "string" && ocsUrl.trim() !== "") {
      const urlValidation = validateProxyUrl(ocsUrl.trim());
      if (urlValidation.valid === false) {
        emitSettingsFailureAudit(request, actor, "OPENCODE_SERVER_URL_INVALID", attemptedKeys);
        return NextResponse.json(
          { error: `Invalid opencode server URL: ${urlValidation.error}` },
          { status: 400 }
        );
      }
    }

    // Password rotation: hash the new value AFTER the gate has accepted the
    // currentPassword (or the cold-boot exception fired). The gate already
    // included `newPassword` in SECURITY_IMPACTING_SETTINGS_KEYS, so no separate
    // verify happens here — strictly hashing + body rewriting.
    // A password change also ends every dashboard session issued before it, so a copy of the
    // old cookie cannot outlive the password it was issued under.
    const passwordChanged = Boolean(body.newPassword);
    if (body.newPassword) {
      body.password = await hashManagementPassword(body.newPassword);
      body[SESSIONS_VALID_AFTER_SETTING] = Math.floor(Date.now() / 1000);
      delete body.newPassword;
    }
    const callerSession = passwordChanged
      ? await verifyDashboardSessionToken(readCookie(request, DASHBOARD_SESSION_COOKIE))
      : null;
    delete body.currentPassword;
    delete body.expectedRevision;

    // Snapshot BEFORE the write so the success row can record a real diff.
    const beforeSnapshot = (await getSettings()) as Record<string, unknown>;
    let settings: Awaited<ReturnType<typeof getSettings>>;
    try {
      settings = await updateSettings(body, { expectedRevision });
    } catch (error) {
      if (error instanceof SettingsRevisionConflictError) {
        emitSettingsFailureAudit(request, actor, "SETTINGS_REVISION_CONFLICT", attemptedKeys);
        return NextResponse.json(
          {
            error: {
              code: "SETTINGS_REVISION_CONFLICT",
              message: "Settings changed since this snapshot; refresh and retry",
              currentRevision: error.currentRevision,
            },
          },
          { status: 409, headers: settingsResponseHeaders(error.currentRevision) }
        );
      }
      throw error;
    }

    // Sync CLIProxyAPI settings to upstream_proxy_config table
    const cpaUrl = rawBody.cliproxyapi_url as string | undefined;
    const cpaFallback = rawBody.cliproxyapi_fallback_enabled as boolean | undefined;
    if (cpaUrl && typeof cpaUrl === "string") {
      const urlValidation = validateProxyUrl(cpaUrl);
      if (urlValidation.valid === false) {
        emitSettingsFailureAudit(request, actor, "CLIPROXY_URL_INVALID", attemptedKeys);
        return NextResponse.json(
          { error: `Invalid CLIProxyAPI URL: ${urlValidation.error}` },
          { status: 400 }
        );
      }
      // Invalidate the executor's URL cache so it picks up the new URL immediately
      clearCliproxyapiUrlCache();
    }

    const cpaModelMapping = rawBody.cliproxyapi_model_mapping as Record<string, string> | undefined;

    if (cpaFallback !== undefined || cpaUrl !== undefined || cpaModelMapping !== undefined) {
      const enabled =
        cpaFallback ?? (settings as Record<string, unknown>).cliproxyapi_fallback_enabled;
      const mode = enabled ? "fallback" : "native";

      // Get all distinct active provider IDs so each one gets its own
      // upstream_proxy_config row. chatCore reads per-provider config
      // (e.g. getUpstreamProxyConfig("anthropic")), not a single global row.
      // Embedded service IDs are not real routing targets and must be skipped.
      const EMBEDDED_SERVICE_IDS = new Set(["cliproxyapi", "9router"]);
      const activeConnections = await getProviderConnections({ isActive: true });
      const activeProviderIds = [
        ...new Set(
          activeConnections
            .map((c: Record<string, unknown>) => c.provider as string)
            .filter((id: string) => !EMBEDDED_SERVICE_IDS.has(id))
        ),
      ];

      for (const providerId of activeProviderIds) {
        await upsertUpstreamProxyConfig({
          providerId,
          mode,
          enabled: !!enabled,
          ...(cpaModelMapping !== undefined ? { cliproxyapiModelMapping: cpaModelMapping } : {}),
        });
      }

      // Update the "cliproxyapi" sentinel row used by GET /api/settings to
      // retrieve cliproxyapi_model_mapping. This row is NOT used for routing
      // (chatCore reads per-real-provider rows above); it exists solely as
      // storage for the global model-mapping blob.
      await upsertUpstreamProxyConfig({
        providerId: "cliproxyapi",
        mode,
        enabled: !!enabled,
        ...(cpaModelMapping !== undefined ? { cliproxyapiModelMapping: cpaModelMapping } : {}),
      });
    }

    // Audit success — diff of changed keys only. Idempotent PATCH (no diff)
    // intentionally writes NO row (spec §Observability + AC-9/AC-11).
    try {
      const afterSnapshot = settings as Record<string, unknown>;
      const candidateKeys = Object.keys(body);
      const diff = computeSettingsDiff(beforeSnapshot, afterSnapshot, candidateKeys);
      if (Object.keys(diff).length > 0) {
        const { ipAddress, requestId } = getAuditRequestContext(request);
        logAuditEvent({
          action: "settings.update",
          actor,
          target: "settings",
          resourceType: "settings",
          status: "success",
          ipAddress: ipAddress || undefined,
          requestId: requestId || undefined,
          details: { diff },
        });
      }
    } catch {
      // Audit failure must never break the write — swallow.
    }

    const {
      password,
      [SESSIONS_VALID_AFTER_SETTING]: _sessionsValidAfter,
      [OIDC_SESSIONS_VALID_AFTER_SETTING]: _oidcSessionsValidAfter,
      [REVOKED_SESSIONS_SETTING]: _revokedSessions,
      // A JSON import can store an unknown setting named `ignoredKeys`. Only this request's
      // dropped keys may fill the response field.
      ignoredKeys: _storedIgnoredKeys,
      credentialExactValues: _exactValues,
      ...safeSettings
    } = settings;
    const settingsRevision = await getSettingsRevision();
    const response = NextResponse.json(
      {
        ...maskSecretSettings(safeSettings),
        antigravityCreditsMode: resolveAntigravityCreditsMode(settings.antigravityCreditsMode),
        settingsRevision,
        ...(ignoredKeys.length > 0 ? { ignoredKeys } : {}),
      },
      { headers: settingsResponseHeaders(settingsRevision) }
    );
    // The browser that changed the password keeps its own session: swap its cookie for one issued
    // after the cutoff instead of signing the operator out of the page they are on.
    // An OIDC session under revalidation is the exception: the change deleted its refresh token, so
    // a new cookie could not be checked and this browser signs in through the provider again.
    const secret = getDashboardJwtSecret();
    const oidc = callerSession?.[OIDC_SESSION_CLAIM];
    const needsProviderSignIn = oidc === true && oidcRevalidationIntervalMs(settings) > 0;
    if (callerSession && secret && !needsProviderSignIn) {
      const forwardedProto = (request.headers.get("x-forwarded-proto") || "")
        .split(",")[0]
        .trim()
        .toLowerCase();
      response.cookies.set(
        DASHBOARD_SESSION_COOKIE,
        await mintDashboardSessionToken(secret, { oidc }),
        {
          httpOnly: true,
          secure:
            process.env.AUTH_COOKIE_SECURE === "true" ||
            forwardedProto === "https" ||
            new URL(request.url).protocol === "https:",
          sameSite: "lax",
          path: "/",
          // Same lifetime as the minted JWT: 30 d unless
          // DASHBOARD_SESSION_MAX_AGE_HOURS shortens the session.
          maxAge: dashboardSessionMaxAgeSeconds(),
        }
      );
    }
    return response;
  } catch (error) {
    console.log("Error updating settings:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  return PATCH(request);
}
