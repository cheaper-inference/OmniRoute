import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";

/**
 * Kiro client identity: the one place that decides which Kiro IDE OmniRoute presents itself
 * as. Every Kiro request (inference, model catalog, usage, profile discovery, OAuth, the
 * API-key import probe) builds its User-Agent here, so a Kiro version-floor bump is a one-line
 * change, or `KIRO_IDE_VERSION` in the environment without a release.
 *
 * Kiro's version gate (since 2026-11-09, kirodotdev/Kiro#11335) reads the User-Agent only and
 * answers "This version of Kiro is no longer supported" (403 until 2026-11-12, 400 since).
 */

/** Kiro IDE release OmniRoute identifies as. Bump when Kiro raises its floor. */
export const KIRO_IDE_VERSION_PIN = "1.6.42";

/** Message Kiro answers to a client below its version floor. */
export const KIRO_VERSION_GATE_TEXT = "This version of Kiro is no longer supported";

const KIRO_SDK_VERSION = "1.0.0";
const KIRO_SDK_CLIENTS = { runtime: "N,E", streaming: "E" } as const;
const DOTTED_TRIPLE = /^\d+\.\d+\.\d+$/;
const KIRO_IDE_TAG = /KiroIDE-(\d+\.\d+\.\d+)/;

type KiroIdentityCredentials = {
  apiKey?: string;
  accessToken?: string | null;
  providerSpecificData?: Record<string, unknown>;
};

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

function compareTriples(left: string, right: string): number {
  const l = left.split(".").map(Number);
  const r = right.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (l[i] !== r[i]) return l[i] - r[i];
  }
  return 0;
}

/**
 * The Kiro IDE version to advertise. `KIRO_IDE_VERSION` wins only when it is a dotted triple
 * newer than the pin: Kiro only ever raises its floor, so an older value is a stale `.env`
 * entry that would pin a rejected identity. Read on every call, so a restart is enough.
 */
export function getKiroIdeVersion(): string {
  const raw = process.env.KIRO_IDE_VERSION?.trim();
  if (raw && DOTTED_TRIPLE.test(raw) && compareTriples(raw, KIRO_IDE_VERSION_PIN) > 0) {
    return raw;
  }
  return KIRO_IDE_VERSION_PIN;
}

/** Use the catalog's stable account identifier across Kiro requests. */
export function buildKiroIdentityHeaders(
  { apiKey, accessToken, providerSpecificData }: KiroIdentityCredentials,
  client: keyof typeof KIRO_SDK_CLIENTS = "runtime"
): Record<string, string> {
  // Imported API keys can be stored as accessToken and acquire a profile later.
  const key = apiKey || (providerSpecificData?.authMethod === "api_key" ? accessToken : null);
  const seed =
    nonEmptyString(key) ||
    nonEmptyString(providerSpecificData?.clientId) ||
    nonEmptyString(providerSpecificData?.profileArn) ||
    nonEmptyString(accessToken) ||
    "kiro-anonymous";
  const machineId = opaqueTokenFingerprint(seed);
  const identity = `KiroIDE-${getKiroIdeVersion()}-${machineId}`;
  const sdk = `aws-sdk-js/${KIRO_SDK_VERSION}`;
  return {
    "User-Agent":
      `${sdk} ua/2.1 os/windows#10.0.26200 lang/js md/nodejs#22.21.1 ` +
      `api/codewhisperer${client}#${KIRO_SDK_VERSION} m/${KIRO_SDK_CLIENTS[client]} ${identity}`,
    "x-amz-user-agent": `${sdk} ${identity}`,
  };
}

/** The `KiroIDE-<x.y.z>` version a User-Agent carries, if any. */
export function kiroUserAgentIdeVersion(userAgent: unknown): string | null {
  return String(userAgent ?? "").match(KIRO_IDE_TAG)?.[1] ?? null;
}

/**
 * A `<PROVIDER>_USER_AGENT` override for Kiro, or null when it must not be used. Honored only
 * when it carries a `KiroIDE-<version>` newer than the pin. `.env.example` shipped
 * `KIRO_USER_AGENT` uncommented (`kiro-ide/1.0.0`), so existing `.env` files carry identities
 * the version gate rejects.
 */
export function resolveKiroUserAgentOverride(envValue: string | undefined): string | null {
  const ua = envValue?.trim();
  if (!ua) return null;
  const version = kiroUserAgentIdeVersion(ua);
  if (!version || compareTriples(version, KIRO_IDE_VERSION_PIN) <= 0) return null;
  return ua;
}

/** Log line for a version-gate rejection: what was sent and how to recover. */
export function kiroVersionGateHint(userAgent: unknown): string {
  const sent = kiroUserAgentIdeVersion(userAgent);
  return (
    `Kiro rejected the client identity ${sent ? `KiroIDE-${sent}` : "(no KiroIDE version)"} ` +
    `("${KIRO_VERSION_GATE_TEXT}"). Set KIRO_IDE_VERSION to the current Kiro IDE ` +
    "release (https://kiro.dev/changelog/ide) and restart, or upgrade OmniRoute."
  );
}
