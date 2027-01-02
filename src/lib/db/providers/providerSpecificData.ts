import { normalizeProviderSpecificData } from "@/lib/providers/requestDefaults";
import { WEB_COOKIE_PROVIDERS } from "@/shared/constants/providers";
import { getDisabledMediaKinds, type ConnectionMediaKind } from "@/shared/constants/serviceKinds";
import { withDerivedCookieExpiry } from "@/shared/utils/webCookieExpiry";
import { ensureCodexFingerprintSeed } from "@omniroute/open-sse/config/codexIdentity.ts";
import { isValidCliUserID } from "@omniroute/open-sse/executors/claudeIdentity.ts";

type Metadata = Record<string, unknown>;

function isMetadata(value: unknown): value is Metadata {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export type MediaServiceChange = { kind: ConnectionMediaKind; enabled: boolean };

/** Apply operator media settings to the current row, even if other metadata came from an older snapshot. */
export function applyConnectionMediaSettings(
  metadata: Metadata,
  existing: unknown,
  replacement?: ConnectionMediaKind[],
  change?: MediaServiceChange
): void {
  if (
    !change &&
    !replacement &&
    !Object.hasOwn(metadata, "disabledKinds") &&
    !(isMetadata(existing) && Object.hasOwn(existing, "disabledKinds"))
  )
    return;

  const disabled = new Set(replacement ?? getDisabledMediaKinds(existing));
  if (change?.enabled === true) disabled.delete(change.kind);
  if (change?.enabled === false) disabled.add(change.kind);
  metadata.disabledKinds = [...disabled];
}

/**
 * Operator-set controls a fresh OAuth payload never carries (#20620): the quota controls
 * every provider honours, plus the Claude opt-ins edited in the connection modal.
 * A key is kept only when the incoming payload lacks it, so an explicit write still wins.
 */
const OPERATOR_CONTROL_KEYS = [
  "limitPolicy",
  "quotaPreflightEnabled",
  "allowPaidCredits",
  "blockExtraUsage",
  "lowPriorityMode",
  "autoLimitReset",
  "keepMidConversationSystem",
  "peakHourProtection",
] as const;

/**
 * Connection settings an operator edits (dashboard or PUT /api/providers/{id}) that no
 * sign-in or token payload ever carries: request shaping, client identity and routing.
 * Unlike OPERATOR_CONTROL_KEYS these are carried over on a re-login only. A connection
 * edit clears several of them by omission (the PUT route deletes an explicit `null`
 * before the write), so carrying them on every write would undo that clear.
 */
const RELOGIN_KEPT_SETTING_KEYS = [
  "customUserAgent",
  "customHeaders",
  "codexFingerprintMode",
  "codex_fingerprint_mode",
  "codexPromptCacheKeyScope",
  "codexLimitPolicy",
  "requestDefaults",
  "openaiStoreEnabled",
  "preserveEncryptedReasoning",
  "blockClientTierFields",
  "disableCooling",
  "strictChatHistory",
  "githubCreditLimit",
  "tag",
  "tags",
  "excludedModels",
  "excluded_models",
  // Mistral Vibe: the transport decides which Mistral budget pays.
  "transportMode",
  "httpCallSourceAttribution",
  "acpBinary",
  "vibeHome",
  // Codex and Qoder: how the connection reaches its upstream. The app-server choice needs its
  // address, token and policy, so they are kept as a group.
  "codexTransport",
  "codexAppServerUrl",
  "codexAppServerToken",
  "codexAppServerTokenFile",
  "codexAppServerCwd",
  "codexAppServerApprovalPolicy",
  "codexAppServerSandbox",
  "codexAppServerAutoApprove",
  "codexAppServerAllowCommands",
  "qoderCliTransport",
  // Bedrock: chat requests go out unfiltered without the guardrail.
  "guardrailIdentifier",
  "guardrailVersion",
  "guardrailTrace",
] as const;

export type ConnectionProviderSpecificDataOptions = {
  /**
   * The payload is a fresh sign-in, token import or create-upsert for an account that
   * already has a connection, not an edit of that connection: also keep the
   * RELOGIN_KEPT_SETTING_KEYS it does not supply.
   */
  relogin?: boolean;
};

function carryMissingKeys(
  target: Metadata,
  incoming: Metadata,
  existing: Metadata,
  keys: readonly string[]
): void {
  for (const key of keys) {
    if (!Object.hasOwn(incoming, key) && Object.hasOwn(existing, key)) {
      target[key] = existing[key];
    }
  }
}

/** A version number belongs to one Bedrock guardrail, so a new identifier does not inherit it. */
function dropVersionOfAnotherGuardrail(
  target: Metadata,
  incoming: Metadata,
  existing: Metadata
): void {
  if (Object.hasOwn(incoming, "guardrailVersion")) return;
  if (target.guardrailIdentifier !== existing.guardrailIdentifier) delete target.guardrailVersion;
}

/** OAuth refreshes cannot reset operator controls they do not supply. */
export function normalizeConnectionProviderSpecificData(
  provider: string | null,
  providerSpecificData: unknown,
  credentials: { accessToken?: unknown; refreshToken?: unknown },
  existingProviderSpecificData?: unknown,
  options?: ConnectionProviderSpecificDataOptions
) {
  const normalized = normalizeProviderSpecificData(provider, providerSpecificData);
  const withExpiry = withDerivedCookieExpiryForProvider(provider, normalized, credentials);
  if (
    !Object.hasOwn(withExpiry, "disabledKinds") &&
    isMetadata(existingProviderSpecificData) &&
    Object.hasOwn(existingProviderSpecificData, "disabledKinds")
  ) {
    withExpiry.disabledKinds = existingProviderSpecificData.disabledKinds;
  }

  // `null` / a non-object payload is an explicit clear, so no operator control is carried over.
  if (isMetadata(providerSpecificData) && isMetadata(existingProviderSpecificData)) {
    carryMissingKeys(
      withExpiry,
      providerSpecificData,
      existingProviderSpecificData,
      OPERATOR_CONTROL_KEYS
    );
    // Before the Codex seed below: it reads codexFingerprintMode to decide whether a
    // fresh seed is needed, so it must see the operator's mode, not the default.
    if (options?.relogin === true) {
      carryMissingKeys(
        withExpiry,
        providerSpecificData,
        existingProviderSpecificData,
        RELOGIN_KEPT_SETTING_KEYS
      );
      dropVersionOfAnotherGuardrail(withExpiry, providerSpecificData, existingProviderSpecificData);
    }
    // A fresh Claude login always mints a new device id; keep the one already in use.
    if (provider === "claude" && isValidCliUserID(existingProviderSpecificData.cliUserID)) {
      withExpiry.cliUserID = existingProviderSpecificData.cliUserID;
    }
  }
  if (provider !== "codex") return withExpiry;

  return ensureCodexFingerprintSeed(
    withExpiry,
    credentials,
    (existingProviderSpecificData as Metadata | null) ?? null
  );
}

function withDerivedCookieExpiryForProvider(
  provider: string | null,
  providerSpecificData: unknown,
  credentials: unknown
): Metadata {
  const key = String(provider || "").toLowerCase();
  if (!(WEB_COOKIE_PROVIDERS as Metadata)[key]) {
    return (providerSpecificData ?? {}) as Metadata;
  }
  const source = credentials as Metadata | null;
  const credential =
    source && typeof source === "object"
      ? (typeof source.apiKey === "string" && source.apiKey) ||
        (typeof source.cookie === "string" && source.cookie) ||
        null
      : null;
  return withDerivedCookieExpiry(providerSpecificData, credential);
}
