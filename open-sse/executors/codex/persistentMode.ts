/**
 * Typed Persistent-mode contract and eligibility evaluation for Codex app-server
 * (`openai/codex >= 0.178.0`) and documented public OpenAI Responses API.
 *
 * Keeps ordinary requests untouched, prevents silently stripping Persistent mode
 * parameters on unsupported transports, and enforces strict separation between
 * Codex OAuth subscriptions, official `codex-app-server`, and public API-key
 * Responses connections.
 */
import { buildErrorBody } from "../../utils/error.ts";

export const PERSISTENT_DEADLINE_SUPPORTED = "24h" as const;
export const CODEX_APP_SERVER_MIN_PERSISTENT_VERSION = "0.178.0" as const;
export const PERSISTENT_REASONING_EFFORT = "persistent" as const;
export const PERSISTENT_CAPABILITY_DEFAULT_TTL_MS = 5 * 60 * 1000;

export const PUBLIC_PERSISTENT_RESPONSES_PROVIDERS: ReadonlySet<string> = new Set([
  "openai",
  "openai-responses",
]);

export type PersistentModeFailureCode =
  | "persistent_not_offered"
  | "persistent_unsupported_transport"
  | "persistent_stale_discovery"
  | "persistent_version_mismatch"
  | "persistent_access_revoked"
  | "persistent_invalid_deadline"
  | "persistent_effort_conflict"
  | "persistent_incompatible_parameter"
  | "persistent_steering_unsupported";

export type PersistentIntentSource =
  "public_experimental" | "explicit_flag" | "effort_alias" | "none";

export interface PersistentModeIntent {
  active: boolean;
  source: PersistentIntentSource;
  deadline?: string;
  hasExplicitExperimental: boolean;
  hasClockTool: boolean;
  hasFixedEffort: boolean;
  fixedEffortValue?: string;
  hasTruncation: boolean;
  hasConversation: boolean;
  background: boolean;
  hasConfigurationUpdateRenewal: boolean;
}

export interface PersistentValidationResult {
  ok: true;
  intent: PersistentModeIntent;
}

export interface PersistentValidationFailure {
  ok: false;
  status: number;
  code: PersistentModeFailureCode;
  message: string;
}

/** Narrowing helper compatible with non-strict `strictNullChecks: false` workspaces. */
export function asPersistentValidationFailure(
  result: PersistentValidationResult | PersistentValidationFailure
): PersistentValidationFailure | null {
  return result.ok ? null : (result as PersistentValidationFailure);
}

export interface CodexAppServerPersistentCapability {
  authState: "authenticated" | "logged_out" | "unknown";
  cliVersion: string | null;
  models: Map<string, { supportedEfforts: string[]; showInPicker?: boolean }>;
  discoveredAtMs: number;
  url: string;
  reason?: string;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function readPersistentBlock(
  reasoning: Record<string, unknown> | null
): Record<string, unknown> | null {
  const experimental = asRecord(reasoning?.experimental);
  return asRecord(experimental?.persistent);
}

function readDeadlineString(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  return typeof value === "string" ? value.trim() : String(value);
}

function findConfigurationUpdateRenewal(input: unknown): {
  hasRenewal: boolean;
  renewalDeadline?: string;
} {
  if (!Array.isArray(input)) return { hasRenewal: false };
  for (const item of input) {
    const itemRec = asRecord(item);
    if (itemRec?.type !== "configuration_update") continue;
    const itemPersistent = readPersistentBlock(asRecord(itemRec.reasoning));
    if (!itemPersistent) continue;
    return {
      hasRenewal: true,
      renewalDeadline: readDeadlineString(itemPersistent.deadline),
    };
  }
  return { hasRenewal: false };
}

function extractEffortStatus(
  record: Record<string, unknown>,
  reasoning: Record<string, unknown> | null
): { hasFixedEffort: boolean; fixedEffortValue?: string; effortIsPersistent: boolean } {
  const raw =
    typeof reasoning?.effort === "string"
      ? reasoning.effort
      : typeof record.reasoning_effort === "string"
        ? record.reasoning_effort
        : "";
  const normalized = raw.trim().toLowerCase();
  if (!normalized) {
    return { hasFixedEffort: false, effortIsPersistent: false };
  }
  if (normalized === PERSISTENT_REASONING_EFFORT) {
    return { hasFixedEffort: false, effortIsPersistent: true };
  }
  return {
    hasFixedEffort: true,
    fixedEffortValue: normalized,
    effortIsPersistent: false,
  };
}

function resolveIntentSource(flags: {
  hasExplicitExperimental: boolean;
  hasRenewal: boolean;
  explicitFlag: boolean;
  effortIsPersistent: boolean;
}): PersistentIntentSource {
  if (flags.hasExplicitExperimental || flags.hasRenewal) return "public_experimental";
  if (flags.explicitFlag) return "explicit_flag";
  if (flags.effortIsPersistent) return "effort_alias";
  return "none";
}

function hasClockToolDeclaration(tools: unknown): boolean {
  return Array.isArray(tools) && tools.some((tool) => asRecord(tool)?.type === "clock");
}

function hasValue(value: unknown): boolean {
  return value !== undefined && value !== null;
}

const EMPTY_INTENT: PersistentModeIntent = {
  active: false,
  source: "none",
  hasExplicitExperimental: false,
  hasClockTool: false,
  hasFixedEffort: false,
  hasTruncation: false,
  hasConversation: false,
  background: false,
  hasConfigurationUpdateRenewal: false,
};

/** Parse explicit Persistent-mode intent and conflicting parameters from a request body. */
export function parsePersistentModeIntent(body: unknown): PersistentModeIntent {
  const record = asRecord(body);
  if (!record) return EMPTY_INTENT;

  const reasoning = asRecord(record.reasoning);
  const persistentBlock = readPersistentBlock(reasoning);
  const { hasRenewal, renewalDeadline } = findConfigurationUpdateRenewal(record.input);
  const effortStatus = extractEffortStatus(record, reasoning);

  const hasExplicitExperimental = persistentBlock !== null;
  const deadline = readDeadlineString(persistentBlock?.deadline) ?? renewalDeadline;
  const source = resolveIntentSource({
    hasExplicitExperimental,
    hasRenewal,
    explicitFlag: record.persistent_mode === true,
    effortIsPersistent: effortStatus.effortIsPersistent,
  });

  return {
    active: source !== "none",
    source,
    ...(deadline !== undefined ? { deadline } : {}),
    hasExplicitExperimental,
    hasClockTool: hasClockToolDeclaration(record.tools),
    hasFixedEffort: effortStatus.hasFixedEffort,
    ...(effortStatus.fixedEffortValue ? { fixedEffortValue: effortStatus.fixedEffortValue } : {}),
    hasTruncation: hasValue(record.truncation),
    hasConversation: hasValue(record.conversation),
    background: record.background === true,
    hasConfigurationUpdateRenewal: hasRenewal,
  };
}

/** Validate shared Persistent parameter invariants before transport dispatch. */
export function validateSharedPersistentInvariants(
  intent: PersistentModeIntent
): PersistentValidationFailure | null {
  if (!intent.active) return null;

  if (intent.deadline !== undefined && intent.deadline !== PERSISTENT_DEADLINE_SUPPORTED) {
    return {
      ok: false,
      status: 400,
      code: "persistent_invalid_deadline",
      message: `Persistent mode only supports deadline "${PERSISTENT_DEADLINE_SUPPORTED}", received "${intent.deadline || "(empty)"}".`,
    };
  }

  if (intent.hasFixedEffort) {
    return {
      ok: false,
      status: 400,
      code: "persistent_effort_conflict",
      message: `Fixed reasoning.effort ("${intent.fixedEffortValue}") cannot be combined with Persistent mode.`,
    };
  }

  if (intent.hasTruncation || intent.hasConversation) {
    return {
      ok: false,
      status: 400,
      code: "persistent_incompatible_parameter",
      message:
        "Persistent reasoning cannot be combined with Responses truncation or the Conversations parameter.",
    };
  }

  return null;
}

/** Validate Persistent-mode requests routed through `DefaultExecutor` (public Responses or unsupported). */
export function validatePublicResponsesPersistentRequest(
  body: unknown,
  providerId: string
): PersistentValidationResult | PersistentValidationFailure {
  const intent = parsePersistentModeIntent(body);
  if (!intent.active) return { ok: true, intent };

  const sharedFailure = validateSharedPersistentInvariants(intent);
  if (sharedFailure) return sharedFailure;

  const normalizedProvider = (providerId || "").trim().toLowerCase();
  if (!PUBLIC_PERSISTENT_RESPONSES_PROVIDERS.has(normalizedProvider)) {
    return {
      ok: false,
      status: 400,
      code: "persistent_unsupported_transport",
      message: `Provider "${providerId || "unknown"}" does not support documented Responses Persistent mode; use an eligible OpenAI Responses connection or codex-app-server >= ${CODEX_APP_SERVER_MIN_PERSISTENT_VERSION}.`,
    };
  }

  if (intent.source === "effort_alias" && !intent.hasExplicitExperimental) {
    return {
      ok: false,
      status: 400,
      code: "persistent_unsupported_transport",
      message:
        'Public OpenAI Responses API requires reasoning.experimental.persistent.deadline ("24h") rather than reasoning.effort="persistent".',
    };
  }

  return { ok: true, intent };
}

/** Validate Persistent-mode requests routed through `CodexAppServerExecutor`. */
export function validateCodexAppServerPersistentRequest(
  body: unknown
): PersistentValidationResult | PersistentValidationFailure {
  const intent = parsePersistentModeIntent(body);
  if (!intent.active) return { ok: true, intent };

  const sharedFailure = validateSharedPersistentInvariants(intent);
  if (sharedFailure) return sharedFailure;

  return { ok: true, intent };
}

/** Normalize request body copy on public OpenAI Responses for explicit `persistent_mode: true`. */
export function materializePublicPersistentBody(
  body: Record<string, unknown>,
  intent: PersistentModeIntent
): Record<string, unknown> {
  if (!intent.active || intent.source !== "explicit_flag" || intent.hasExplicitExperimental) {
    return body;
  }

  const next: Record<string, unknown> = { ...body };
  delete next.persistent_mode;

  const existingReasoning = asRecord(next.reasoning) ?? {};
  const existingExp = asRecord(existingReasoning.experimental) ?? {};
  const nextReasoning: Record<string, unknown> = {
    ...existingReasoning,
    experimental: {
      ...existingExp,
      persistent: {
        deadline: intent.deadline ?? PERSISTENT_DEADLINE_SUPPORTED,
      },
    },
  };
  if (
    typeof nextReasoning.effort === "string" &&
    nextReasoning.effort.trim().toLowerCase() === PERSISTENT_REASONING_EFFORT
  ) {
    delete nextReasoning.effort;
  }
  next.reasoning = nextReasoning;

  if (!intent.hasClockTool) {
    const existingTools = Array.isArray(next.tools) ? [...next.tools] : [];
    existingTools.push({ type: "clock" });
    next.tools = existingTools;
  }
  return next;
}

/** Prepare public OpenAI Responses execution or return an immediate 400 error response. */
export function preparePublicPersistentExecution<
  T extends {
    body: unknown;
    credentials: { providerSpecificData?: Record<string, unknown> | null } | null;
  },
>(input: T, providerId: string): { errorResponse?: Response; input: T } {
  const validation = validatePublicResponsesPersistentRequest(input.body, providerId);
  const failure = asPersistentValidationFailure(validation);
  if (failure) {
    return {
      input,
      errorResponse: Response.json(
        buildErrorBody(failure.status, failure.message, undefined, { code: failure.code }),
        { status: failure.status }
      ),
    };
  }
  if (!validation.ok || !validation.intent.active) {
    return { input };
  }
  const rawBody = asRecord(input.body) ?? {};
  const nextBody = materializePublicPersistentBody(rawBody, validation.intent);
  const nextCredentials = input.credentials
    ? {
        ...input.credentials,
        providerSpecificData: {
          ...(input.credentials.providerSpecificData || {}),
          _omnirouteForceResponsesUpstream: true,
        },
      }
    : input.credentials;
  return { input: { ...input, body: nextBody, credentials: nextCredentials } };
}

/** Extract numeric `MAJOR.MINOR.PATCH` semver from a Codex CLI version or User-Agent header. */
export function extractCodexCliVersion(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const match = input.match(/\b(\d+\.\d+\.\d+)\b/);
  return match ? match[1] : null;
}

/** Compare two `MAJOR.MINOR.PATCH` version strings (-1, 0, 1). */
export function compareSemver(a: string, b: string): number {
  const pa = a.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const da = pa[i] ?? 0;
    const db = pb[i] ?? 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

export type AppServerPersistentEligibilityFailure = {
  eligible: false;
  status: number;
  code: PersistentModeFailureCode;
  message: string;
};

export type AppServerPersistentEligibilityResult =
  | { eligible: true; model: string; capabilitySnapshot: CodexAppServerPersistentCapability }
  | AppServerPersistentEligibilityFailure;

/** Narrowing helper compatible with non-strict `strictNullChecks: false` workspaces. */
export function asAppServerEligibilityFailure(
  result: AppServerPersistentEligibilityResult
): AppServerPersistentEligibilityFailure | null {
  return result.eligible ? null : (result as AppServerPersistentEligibilityFailure);
}

function checkSnapshotAuthAndVersion(
  snapshot: CodexAppServerPersistentCapability | null,
  nowMs: number,
  maxAgeMs: number
): AppServerPersistentEligibilityFailure | null {
  if (!snapshot || nowMs - snapshot.discoveredAtMs > maxAgeMs) {
    return {
      eligible: false,
      status: 503,
      code: "persistent_stale_discovery",
      message: snapshot
        ? "Codex app-server Persistent capability discovery snapshot is stale."
        : "Codex app-server Persistent capability discovery has not completed.",
    };
  }
  if (snapshot.authState === "logged_out") {
    return {
      eligible: false,
      status: 401,
      code: "persistent_access_revoked",
      message: snapshot.reason || "Codex app-server session is signed out or access was revoked.",
    };
  }
  if (snapshot.authState !== "authenticated") {
    return {
      eligible: false,
      status: 503,
      code: "persistent_stale_discovery",
      message: snapshot.reason || "Unable to verify authenticated Codex app-server session.",
    };
  }
  if (
    !snapshot.cliVersion ||
    compareSemver(snapshot.cliVersion, CODEX_APP_SERVER_MIN_PERSISTENT_VERSION) < 0
  ) {
    return {
      eligible: false,
      status: 400,
      code: "persistent_version_mismatch",
      message: `Persistent mode requires official codex CLI >= ${CODEX_APP_SERVER_MIN_PERSISTENT_VERSION} (detected: ${snapshot.cliVersion ?? "unknown"}).`,
    };
  }
  return null;
}

function checkModelPersistentSupport(
  model: string,
  snapshot: CodexAppServerPersistentCapability
): AppServerPersistentEligibilityFailure | null {
  const normalizedModel = (model || "").trim();
  if (!normalizedModel || normalizedModel.toLowerCase() === "gpt-reserve") {
    return {
      eligible: false,
      status: 400,
      code: "persistent_not_offered",
      message: `Model "${normalizedModel || "unknown"}" does not offer Persistent mode.`,
    };
  }
  const modelCap = snapshot.models.get(normalizedModel);
  if (!modelCap) {
    return {
      eligible: false,
      status: 400,
      code: "persistent_not_offered",
      message: `Model "${normalizedModel}" was not advertised in Codex app-server model/list discovery.`,
    };
  }
  const offersPersistent = modelCap.supportedEfforts.some(
    (eff) => eff.trim().toLowerCase() === PERSISTENT_REASONING_EFFORT
  );
  if (!offersPersistent || modelCap.showInPicker === false) {
    return {
      eligible: false,
      status: 400,
      code: "persistent_not_offered",
      message: `Model "${normalizedModel}" on this Codex app-server connection does not offer Persistent reasoning.`,
    };
  }
  return null;
}

/**
 * Evaluate runtime eligibility for Persistent mode against discovered `codex-app-server`
 * authentication state, client version (`>= 0.178.0`), and live `model/list` efforts.
 */
export function evaluateCodexAppServerPersistentEligibility(params: {
  model: string;
  capabilitySnapshot: CodexAppServerPersistentCapability | null;
  nowMs?: number;
  maxAgeMs?: number;
}): AppServerPersistentEligibilityResult {
  const {
    model,
    capabilitySnapshot,
    nowMs = Date.now(),
    maxAgeMs = PERSISTENT_CAPABILITY_DEFAULT_TTL_MS,
  } = params;

  const authFailure = checkSnapshotAuthAndVersion(capabilitySnapshot, nowMs, maxAgeMs);
  if (authFailure) return authFailure;

  const verifiedSnapshot = capabilitySnapshot as CodexAppServerPersistentCapability;
  const modelFailure = checkModelPersistentSupport(model, verifiedSnapshot);
  if (modelFailure) return modelFailure;

  return { eligible: true, model: (model || "").trim(), capabilitySnapshot: verifiedSnapshot };
}
