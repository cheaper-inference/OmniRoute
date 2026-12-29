import { decrypt, looksEncrypted } from "../encryption";
import type { ProxyPayload, ProxyRegistryRecord } from "./types";

type Metadata = Record<string, unknown>;
type RelayCredential =
  | { state: "plaintext" | "encrypted"; value: string }
  | { state: "missing" | "invalid" | "undecryptable"; value?: undefined };

const relayTypes = new Set(["cloudflare", "deno", "vercel"]);
export function isRelayProxyType(type: unknown): boolean {
  return typeof type === "string" && relayTypes.has(type);
}

function metadata(notes: unknown): Metadata | null {
  if (typeof notes !== "string") return null;
  try {
    const value: unknown = JSON.parse(notes);
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Metadata) : null;
  } catch {
    // Operator notes can be plain text.
    return null;
  }
}

function masked(value: string) {
  return /^(?:[*•●]+|\[?redacted\]?|<redacted>)$/i.test(value);
}

export function usableRelayToken(value: unknown): value is string {
  // Headers normalize surrounding whitespace. Never change an opaque token to make it fit.
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.trim() === value &&
    !masked(value) &&
    !looksEncrypted(value) &&
    /^[ -~]+$/.test(value)
  );
}

export function relayCredential(notes: unknown): RelayCredential {
  const parsed = metadata(notes);
  if (!parsed) return { state: notes ? "invalid" : "missing" };
  const { relayAuth, relayAuthEnc } = parsed;
  const encrypted = typeof relayAuthEnc === "string" && looksEncrypted(relayAuthEnc);
  const value = encrypted ? decrypt(relayAuthEnc, { quiet: true }) : undefined;
  if (usableRelayToken(value)) return { state: "encrypted", value };
  if (usableRelayToken(relayAuth)) return { state: "plaintext", value: relayAuth };
  // Older installations could store passthrough plaintext under the encrypted field.
  if (!encrypted && usableRelayToken(relayAuthEnc))
    return { state: "plaintext", value: relayAuthEnc };
  if (encrypted && value == null) return { state: "undecryptable" };
  return { state: "relayAuth" in parsed || "relayAuthEnc" in parsed ? "invalid" : "missing" };
}

export function extractRelayAuth(notes: unknown) {
  return relayCredential(notes).value;
}

export function isRelayAuthMissing(notes: unknown, type: unknown) {
  return isRelayProxyType(type) && !extractRelayAuth(notes);
}

type RelayRepairMode = "noop" | "redeploy" | null;
export function relayRepairMode(notes: unknown, type: unknown): RelayRepairMode {
  if (!isRelayProxyType(type)) return null;
  return extractRelayAuth(notes) ? "noop" : "redeploy";
}

export class RelayMetadataError extends Error {
  readonly status = 400;
}

function invalid(message: string): never {
  throw new RelayMetadataError(message);
}

function privateFields(value: Metadata) {
  return "relayAuth" in value || "relayAuthEnc" in value;
}

function containsCredential(notes: string) {
  const parsed = metadata(notes);
  return (parsed && privateFields(parsed)) || /["']?relayAuth(?:Enc)?["']?\s*:/i.test(notes);
}

// Public creation and import accept operator text only. Managed deployments
// pass their private fields directly to the server-side registry functions.
function validatePublicProxyNotes(notes?: string | null) {
  if (notes && containsCredential(notes))
    invalid("Use the relay deployment dialog to configure credentials.");
}

// A JSON object typed by an operator is still text. Never interpret its
// keys as server metadata or hide them on the next read.
export function preparePublicProxyNotes({ type, notes }: Pick<ProxyPayload, "type" | "notes">) {
  validatePublicProxyNotes(notes);
  return isRelayProxyType(type) && metadata(notes) ? serialize({ userNotes: notes }) : notes;
}

// Managed deployers supply their own metadata. Validate each credential at
// insertion even if a second, usable field would otherwise mask bad input.
export function validateNewProxyNotes({ type, notes }: ProxyPayload) {
  if (!notes || !containsCredential(notes)) return;
  const fields = metadata(notes);
  if (!isRelayProxyType(type) || !fields || !privateFields(fields))
    invalid("Invalid private relay metadata.");
  for (const key of ["relayAuth", "relayAuthEnc"]) {
    if (key in fields && !extractRelayAuth(JSON.stringify({ [key]: fields[key] })))
      invalid("Invalid relay credential.");
  }
  serialize(fields);
}

export function relayUserNotes(notes: string | null): string {
  if (!notes) return "";
  const parsed = metadata(notes);
  if (parsed) return typeof parsed.userNotes === "string" ? parsed.userNotes : "";
  return containsCredential(notes) ? "" : notes;
}

/** Public state has no proof of remote acceptance until a probe succeeds. */
export function describeRelay({ type, notes }: ProxyRegistryRecord) {
  const isRelay = isRelayProxyType(type);
  const credential = isRelay ? relayCredential(notes) : null;
  return {
    isRelay,
    authMissing: isRelay && !credential?.value,
    repairMode: isRelay ? (credential?.value ? "noop" : "redeploy") : null,
    authState: credential?.state,
    userNotes: isRelay ? relayUserNotes(notes) : undefined,
  };
}

export function publicProxyNotes(proxy: ProxyRegistryRecord) {
  if (!proxy.notes) return proxy.notes;
  const parsed = metadata(proxy.notes);
  if (!parsed || !isRelayProxyType(proxy.type)) {
    return containsCredential(proxy.notes) ? null : proxy.notes;
  }
  // Return only the legacy display masks and the operator's own text.
  return JSON.stringify({
    ...("relayAuth" in parsed ? { relayAuth: "***" } : {}),
    ...("relayAuthEnc" in parsed ? { relayAuthEnc: "***" } : {}),
    ...(typeof parsed.userNotes === "string" ? { userNotes: parsed.userNotes } : {}),
  });
}

function serialize(fields: Metadata) {
  const notes = JSON.stringify(fields);
  if (notes.length > 1000)
    invalid("Relay notes exceed 1000 characters with private metadata. Shorten the note.");
  return notes;
}

export function mergeProxyNotes(existing: ProxyRegistryRecord, changes: Partial<ProxyPayload>) {
  const type = changes.type ?? existing.type;
  if (type !== existing.type && (isRelayProxyType(type) || isRelayProxyType(existing.type))) {
    invalid("Create a separate proxy to change the relay backend.");
  }
  const next = changes.notes;
  if (next === undefined || next === existing.notes) return existing.notes;
  if (!isRelayProxyType(type)) {
    validatePublicProxyNotes(next);
    return next;
  }
  return mergeRelayUserNotes(existing, next);
}

function mergeRelayUserNotes(existing: ProxyRegistryRecord, next: string | null) {
  if (next && (masked(next) || next === publicProxyNotes(existing))) return existing.notes;
  const submitted = metadata(next);
  // Old clients send back the redacted object, even for a host-only PATCH.
  if (submitted && privateFields(submitted)) return existing.notes;
  validatePublicProxyNotes(next);
  const fields = metadata(existing.notes);
  if (!fields) {
    if (existing.notes && containsCredential(existing.notes))
      invalid("Recover the damaged relay before editing its notes.");
    return next ? serialize({ userNotes: next }) : null;
  }
  if (next) fields.userNotes = next;
  else delete fields.userNotes;
  return serialize(fields);
}
