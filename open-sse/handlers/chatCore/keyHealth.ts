/**
 * chatCore per-request API-key health updater (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Byte-identical extraction of the `recordKeyHealthStatus` closure that lived at the top of
 * handleChatCore. Translates an upstream HTTP status into the in-memory key-health state
 * (apiKeyRotator) for the connection's currently-selected key, and persists the change to the
 * provider connection so it survives process restarts:
 *   - genuine 401/403 credential rejection → record a failure (warning, then invalid at the
 *     threshold), always persisted.
 *   - 402 → terminal (insufficient balance) on single-credential providers; mark the
 *           current key invalid immediately (#5239), persisted on the active→invalid
 *           transition. openai-compatible / per-model-quota gateways keep the key —
 *           a 402 there is a per-model billing signal, not a dead credential.
 *   - 429 → per-key cooldown (#14573): cool only the rate-limited key for
 *           Retry-After (or a configurable default), never mark it invalid, so
 *           sibling extra keys keep serving. Skipped on per-model-quota gateways
 *           where a 429 is a per-model signal, mirroring the 402 rule.
 *   - 2xx → record a success, persisted only when recovering from a warning/invalid state.
 * Model availability failures remain model/routing telemetry even when an upstream reports them
 * with 401/403. Any other status only refreshes the tracked extra-key set.
 */

import {
  applyKeyHealthVerdict,
  syncHealthFromDB,
  recordKeyFailure,
  recordKeySuccess,
  recordKeyTerminal,
  recordKeyCooldown,
  DEFAULT_KEY_COOLDOWN_MS,
  trackConnectionExtraKeys,
  type KeyHealth,
} from "../../services/apiKeyRotator.ts";
import { isModelUnavailableError } from "../../services/modelFamilyFallback.ts";
import { hasPerModelQuota } from "../../services/accountFallback.ts";
import { isHetznerModelDenial } from "../../services/accountFallback/modelScopedAccessDenial.ts";
import { getRegisteredConnectionStore } from "../../utils/registeredConnectionStore.ts";
import {
  apiKeyDispatchWatermark,
  bindApiKeyFailureFence,
  noteSettledApiKeyDispatch,
} from "./apiKeyFailureFence.ts";
import { selectedApiKeyMaterial } from "../../utils/selectedApiKeyMaterial.ts";

type KeyHealthLog = {
  warn?: (tag: string, message: string) => void;
  error?: (tag: string, message: string) => void;
} | null;

const CREDENTIAL_FAILURE_PATTERNS = [
  /\b(?:invalid|incorrect|expired|missing|revoked)\s+api[\s_-]?key\b/i,
  /\bapi[\s_-]?key\s+(?:is\s+)?(?:invalid|incorrect|expired|missing|revoked|not\s+valid)\b/i,
  /\bauthentication[\s_-]+(?:failed|error|required)\b/i,
  /\b(?:invalid|expired|missing|revoked)\s+(?:token|credentials?|bearer)\b/i,
  /\bunauthorized\b/i,
  /\bnot\s+authenticated\b/i,
  /\bforbidden\b/i,
  /\baccess\s+denied\b/i,
];

/**
 * Persist this key's health only, never the whole per-request providerSpecificData copy (it carries
 * request-local keys). The patch function runs on the CURRENT stored row inside the merge
 * transaction, so a sibling key's update or any other field saved since the request chose its
 * credentials is kept.
 */
function persistKeyHealth(
  connId: string,
  keyId: string,
  updated: KeyHealth,
  log?: KeyHealthLog
): void {
  const store = getRegisteredConnectionStore();
  if (!store) return;
  store
    .mergeConnectionProviderSpecificData(connId, (current) => ({
      apiKeyHealth: {
        ...((current.apiKeyHealth as Record<string, KeyHealth> | undefined) ?? {}),
        [keyId]: updated,
      },
    }))
    .catch((err: unknown) => {
      log?.error?.(
        "DB",
        `Failed to persist apiKeyHealth: ${err instanceof Error ? err.message : String(err)}`
      );
    });
}

export function isModelCapabilityFailure(status: number, failureDetail: string): boolean {
  if (!failureDetail) return false;
  const normalizedDetail = failureDetail.replace(/[_-]+/g, " ");
  // Model-family fallback already owns these phrases. Use a model-capable status for
  // classification because some aggregators misreport the same model rejection as 401.
  return isModelUnavailableError(status === 401 ? 403 : status, normalizedDetail);
}

/** The upstream refused the model, so the answer says nothing about the key. */
function isModelRefusal(status: number, failureDetail: string, provider: string): boolean {
  return (
    isModelCapabilityFailure(status, failureDetail) ||
    isHetznerModelDenial(provider, status, failureDetail)
  );
}

function isCredentialFailure(status: number, failureDetail: string): boolean {
  if (status !== 401 && status !== 403) return false;
  if (isModelCapabilityFailure(status, failureDetail)) return false;
  if (status === 401) return true;
  return CREDENTIAL_FAILURE_PATTERNS.some((pattern) => pattern.test(failureDetail));
}

export function recordKeyHealthStatus(
  status: number,
  creds: Record<string, unknown> | null | undefined,
  log?: KeyHealthLog,
  transport?: string,
  failureDetail = "",
  retryAfterMs?: number | null
): void {
  // CLIProxyAPI and Dario own a shared external credential pool. Its auth failures cannot be
  // attributed to the native OmniRoute connection selected before proxy dispatch.
  if (transport === "cliproxyapi" || transport === "dario") return;

  const connId = creds?.connectionId as string | undefined;
  if (!connId) return;

  // #9827: a keyless (noauth) connection has no key to fail. Upstream 401s on
  // the anonymous path (e.g. Pollinations premium models that require a key)
  // must not poison the connection's key-health state — doing so flips the whole
  // anonymous pool to "all accounts unavailable". Mirrors the cliproxyapi guard
  // above: there is nothing to record when no key material exists.
  if (!creds?.apiKey && !creds?.accessToken) return;

  const psd = creds.providerSpecificData as Record<string, unknown> | undefined;
  const extraKeys = (psd?.extraApiKeys as string[] | undefined) ?? [];
  const health = psd?.apiKeyHealth as Record<string, KeyHealth> | undefined;
  const currentKeyId = (psd?.selectedKeyId as string | undefined) ?? "primary";

  trackConnectionExtraKeys(connId, extraKeys);

  if (isCredentialFailure(status, failureDetail)) {
    const updatedHealth = recordKeyFailure(connId, currentKeyId);
    log?.warn?.(
      "AUTH",
      `${status} on connection ${connId.slice(0, 8)} - key marked as failed (failure #${updatedHealth.failures})`
    );

    // Persist health status to DB on every failure (not just invalid transitions)
    // This ensures in-memory state survives process restarts
    const prevStatus = health?.[currentKeyId]?.status;
    const prevFailures = health?.[currentKeyId]?.failures ?? 0;
    if (updatedHealth.status !== prevStatus || updatedHealth.failures !== prevFailures) {
      persistKeyHealth(connId, currentKeyId, updatedHealth, log);
    }
  } else if (status === 402) {
    // 402 "Insufficient account balance" is terminal for this key on
    // single-credential providers — the balance won't recover mid-session
    // (#5239). openai-compatible / per-model-quota gateways multiplex many
    // upstreams behind one key: a 402 is a per-model billing signal and must
    // not invalidate the credential used by sibling models.
    const provider =
      typeof creds.provider === "string"
        ? creds.provider
        : typeof connId === "string"
          ? connId
          : null;
    if (hasPerModelQuota(provider)) {
      return;
    }
    const updatedHealth = recordKeyTerminal(connId, currentKeyId);
    log?.error?.(
      "AUTH",
      `402 on connection ${connId.slice(0, 8)} - key ${currentKeyId} marked invalid (insufficient balance)`
    );

    const prevStatus = health?.[currentKeyId]?.status;
    if (updatedHealth.status !== prevStatus) {
      persistKeyHealth(connId, currentKeyId, updatedHealth, log);
    }
  } else if (status === 429) {
    // Per-key cooldown (#14573): a rate limit hits ONE key, not the credential
    // itself. Cool the selected key for Retry-After (or the configured default);
    // the rotator skips it until cooldownUntil passes and sibling keys keep
    // serving. Per-model-quota gateways multiplex upstreams behind one key — a
    // 429 there is a per-model signal, so leave key health alone (mirrors 402).
    const provider429 =
      typeof creds?.provider === "string"
        ? creds.provider
        : typeof connId === "string"
          ? connId
          : null;
    if (hasPerModelQuota(provider429)) {
      return;
    }
    const cooldownMs = retryAfterMs && retryAfterMs > 0 ? retryAfterMs : DEFAULT_KEY_COOLDOWN_MS;
    const updatedHealth = recordKeyCooldown(connId, currentKeyId, cooldownMs);
    log?.warn?.(
      "AUTH",
      `429 on connection ${connId.slice(0, 8)} - key ${currentKeyId} cooling for ${Math.ceil(cooldownMs / 1000)}s`
    );

    const prevCooldown = health?.[currentKeyId]?.cooldownUntil ?? null;
    if (updatedHealth.cooldownUntil !== prevCooldown) {
      persistKeyHealth(connId, currentKeyId, updatedHealth, log);
    }
  } else if (status >= 200 && status < 300) {
    const updatedHealth = recordKeySuccess(connId, currentKeyId);
    const prevStatus = health?.[currentKeyId]?.status;
    if (prevStatus === "warning" || prevStatus === "invalid") {
      persistKeyHealth(connId, currentKeyId, updatedHealth, log);
    }
  }
}

export interface ApiKeyDispatch {
  connectionId: string;
  sequence: number;
  apiKey: unknown;
  extras: unknown[];
}

let nextDispatchSequence = 0;
/** Bind the candidate key material before the executor can refresh or mutate it. */
export function captureApiKeyDispatch(creds: Record<string, unknown>): ApiKeyDispatch | undefined {
  if (creds.authType !== "apikey" || typeof creds.connectionId !== "string") return undefined;
  const psd = creds.providerSpecificData as Record<string, unknown> | undefined;
  return {
    connectionId: creds.connectionId,
    sequence: 0,
    apiKey: creds.apiKey,
    extras: Array.isArray(psd?.extraApiKeys) ? [...psd.extraApiKeys] : [],
  };
}

/** Stamp the first dispatch marker, not an earlier account-queue entry. */
export function markApiKeyDispatch(dispatch: ApiKeyDispatch | undefined): void {
  if (dispatch && dispatch.sequence === 0) dispatch.sequence = ++nextDispatchSequence;
}

// A named endpoint/model limitation is not a verdict against the key itself.
const TARGET_SCOPED_REJECTION =
  /\b(?:for|on)\s+(?:(?:this|the|that)\s+)?(?:[a-z][\w-]*\s+){0,3}(?:endpoint|route|model|scope)\b|\bthe\s+selected\s+(?:endpoint|route|model)\b/i;

const BARE_STATUS_TITLE = /^\W*(?:40[13]\W+)?(?:forbidden|unauthorized|access denied)\W*$/i;

/** Use explicit error wording, never routing hints, request IDs, or structured codes. */
function dispatchScopeWording(detail: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(detail);
  } catch {
    return detail;
  }
  const fields = ["message", "msg", "reason", "description", "error_description"];
  const listed = (value: unknown): unknown[] => (Array.isArray(value) ? value : [value]);
  const read = (value: unknown, field: string): unknown =>
    value && typeof value === "object" ? (value as Record<string, unknown>)[field] : undefined;
  // Error arrays (including Cloudflare envelopes) contain real rejection messages.
  // Do not widen this to arbitrary metadata or structured error codes.
  const root = parsed as Record<string, unknown> | null;
  const errors = Array.isArray(root?.errors) ? root.errors : [];
  const entries = [...listed(parsed), ...listed(root?.error), ...errors];
  // `detail` can be a string, an object or a list of either.
  entries.push(...entries.flatMap((entry) => listed(read(entry, "detail"))));
  const textIn = (values: unknown[]): string[] =>
    values.filter((value): value is string => typeof value === "string" && value.trim() !== "");
  const wording = textIn(
    entries.flatMap((entry) => [entry, ...fields.map((field) => read(entry, field))])
  );
  // A problem+json `title` that only names the status is no verdict once another field explains it.
  const titles = textIn(entries.map((entry) => read(entry, "title"))).filter(
    (title) => wording.length === 0 || !BARE_STATUS_TITLE.test(title)
  );
  return [...wording, ...titles].join("\n");
}

function dispatchedVerdict(
  status: number,
  failureDetail: string,
  provider: string,
  retryAfterMs?: number | null
): Parameters<typeof applyKeyHealthVerdict>[1] | undefined {
  if (status === 401 || status === 403) {
    // Preserve the release model-capability veto, including structured type/code.
    if (isModelRefusal(status, failureDetail, provider)) return undefined;
    const wording = dispatchScopeWording(failureDetail);
    if (!TARGET_SCOPED_REJECTION.test(wording) && isCredentialFailure(status, wording))
      return "failure";
    return undefined;
  }
  if (status >= 200 && status < 300) return "success";
  if (hasPerModelQuota(provider)) return undefined;
  if (status === 402) return "terminal";
  if (status === 429) {
    return {
      cooldownMs: retryAfterMs && retryAfterMs > 0 ? retryAfterMs : DEFAULT_KEY_COOLDOWN_MS,
    };
  }
  return undefined;
}

/** Record only the response belonging to this native API-key dispatch. */
export function bindDispatchedApiKeyFailure(
  response: Response,
  dispatch: ApiKeyDispatch,
  creds: Record<string, unknown>,
  transport?: string,
  selectedApiKeySlot?: string,
  failureDetail = ""
): void {
  if (
    dispatch.sequence === 0 ||
    transport === "cliproxyapi" ||
    transport === "dario" ||
    (response.status !== 401 && response.status !== 403)
  )
    return;
  const psd = creds.providerSpecificData as Record<string, unknown> | undefined;
  const keyId =
    selectedApiKeySlot ?? (typeof psd?.selectedKeyId === "string" ? psd.selectedKeyId : "primary");
  const material = selectedApiKeyMaterial(
    dispatch.apiKey,
    { extraApiKeys: dispatch.extras },
    keyId
  );
  const provider = typeof creds.provider === "string" ? creds.provider : undefined;
  if (material)
    bindApiKeyFailureFence(response, {
      connectionId: dispatch.connectionId,
      provider,
      keyId,
      sequence: dispatch.sequence,
      material,
      rejectsKey: dispatchedVerdict(response.status, failureDetail, provider ?? "") === "failure",
    });
}

export function recordDispatchedKeyHealth(
  dispatch: ApiKeyDispatch,
  status: number,
  creds: Record<string, unknown>,
  log?: KeyHealthLog,
  transport?: string,
  failureDetail = "",
  retryAfterMs?: number | null,
  selectedApiKeySlot?: string
): void {
  if (transport === "cliproxyapi" || transport === "dario") return;
  const { connectionId } = dispatch;
  const provider = typeof creds.provider === "string" ? creds.provider : connectionId;
  const verdict = dispatchedVerdict(status, failureDetail, provider, retryAfterMs);
  if (!verdict) return;
  const psd = creds.providerSpecificData as Record<string, unknown> | undefined;
  const keyId =
    selectedApiKeySlot ?? (typeof psd?.selectedKeyId === "string" ? psd.selectedKeyId : "primary");
  const material = selectedApiKeyMaterial(
    dispatch.apiKey,
    { extraApiKeys: dispatch.extras },
    keyId
  );
  if (!material) return;
  if (dispatch.sequence <= apiKeyDispatchWatermark(connectionId, keyId)) return;

  const staged = settleDispatchedKeyHealth(dispatch, keyId, material, creds.provider, verdict, log);
  if (!staged) return;
  trackConnectionExtraKeys(
    connectionId,
    dispatch.extras.filter((key): key is string => typeof key === "string")
  );
  syncHealthFromDB(connectionId, { [keyId]: staged });
  logDispatchVerdict(log, verdict, status, connectionId, keyId, staged);
}

function settleDispatchedKeyHealth(
  dispatch: ApiKeyDispatch,
  keyId: string,
  material: string,
  provider: unknown,
  verdict: Parameters<typeof applyKeyHealthVerdict>[1],
  log?: KeyHealthLog
): KeyHealth | undefined {
  const { connectionId } = dispatch;
  const mergeDispatchedApiKeyHealth = getRegisteredConnectionStore()?.mergeDispatchedApiKeyHealth;
  if (!mergeDispatchedApiKeyHealth) return undefined;
  let staged: KeyHealth | undefined;
  let mergeResult;
  try {
    mergeResult = mergeDispatchedApiKeyHealth(
      connectionId,
      { keyId, material, provider },
      (current) => {
        const health = (current.apiKeyHealth as Record<string, KeyHealth> | undefined) ?? {};
        const stored = health[keyId];
        staged = applyKeyHealthVerdict(stored, verdict);
        if (
          stored?.status === staged.status &&
          stored?.failures === staged.failures &&
          (stored?.cooldownUntil ?? null) === (staged.cooldownUntil ?? null)
        )
          return null;
        if (!stored && verdict === "success") return null;
        return { apiKeyHealth: { ...health, [keyId]: staged } };
      }
    );
    if (mergeResult === "stale") return;
  } catch (error) {
    log?.error?.(
      "DB",
      `Failed to persist apiKeyHealth: ${error instanceof Error ? error.message : String(error)}`
    );
    return;
  }
  // An unchanged verdict still supersedes older responses in this process.
  // Only the credential match and DB merge are shared across processes.
  noteSettledApiKeyDispatch(connectionId, keyId, dispatch.sequence);
  return mergeResult === "written" ? staged : undefined;
}

function logDispatchVerdict(
  log: KeyHealthLog | undefined,
  verdict: Parameters<typeof applyKeyHealthVerdict>[1],
  status: number,
  connectionId: string,
  keyId: string,
  staged: KeyHealth
): void {
  if (verdict === "failure" || verdict === "terminal") {
    log?.warn?.(
      "AUTH",
      `${status} on connection ${connectionId.slice(0, 8)} - key marked as failed (failure #${staged.failures})`
    );
  } else if (typeof verdict === "object") {
    log?.warn?.(
      "AUTH",
      `${status} on connection ${connectionId.slice(0, 8)} - key ${keyId} cooling for ${Math.ceil(verdict.cooldownMs / 1000)}s`
    );
  }
}
