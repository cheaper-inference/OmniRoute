import { CREDENTIAL_PATTERNS } from "@omniroute/open-sse/utils/credentialPatterns.ts";
import { getSettings } from "@/lib/db/settings";
import { getCredentialPolicy } from "./credentialProtectionScope";
import { exactValueRanges, setCredentialExactValues } from "@/shared/utils/credentialExactValues";
import { exactAndCatalogSpans, maskSpans, mergeSpans } from "../credentialSpans";
import { withoutLogprobs } from "@/lib/responseLogprobs";
import { BaseGuardrail, type GuardrailContext, type GuardrailResult } from "./base";

export { CREDENTIAL_PATTERNS };
export type { CredentialPattern } from "@omniroute/open-sse/utils/credentialPatterns.ts";

/**
 * CredentialMaskerGuardrail — redacts well-known API-key / secret-token patterns
 * from the upstream payload (message content, tool-call arguments, tool results)
 * AND the provider response, so secrets are not leaked to providers or clients.
 *
 * Opt-in: enabled when CREDENTIAL_REDACTION_ENABLED=true (mirrors PII_REDACTION_ENABLED).
 * Patterns are provider-specific + conservative to avoid false positives.
 * Future: per-pipeline / per-provider scoping via GuardrailContext.
 */

export interface CredentialRedactionResult {
  text: string;
  detections: Array<{ type: string; count: number }>;
  modified: boolean;
}

/**
 * Credential redaction switch shared by the pre/post-call hooks and stored session turns.
 *
 * Inside a request scope the policy that request resolved decides, so a setting changed while
 * the request awaited the provider cannot turn its own post-call mask off. Callers with no scope
 * (scripts, stored turns, tests) read the setting.
 */
/**
 * Load the exact-value list for a request whose switch came from the credential protection scope.
 * The scope pins the on/off switch once per request; exact values are data and still come from
 * settings so they mask inside a scoped request the same way an unscoped one masks them.
 */
export async function syncCredentialExactValues(): Promise<void> {
  try {
    const settings = await getSettings();
    setCredentialExactValues(settings.credentialExactValues);
  } catch {}
}

export async function isCredentialRedactionEnabled(): Promise<boolean> {
  const scoped = getCredentialPolicy();
  if (scoped) {
    if (scoped.enabled) await syncCredentialExactValues();
    return scoped.enabled;
  }
  const settings = await getSettings();
  const enabled =
    settings.credentialRedactionEnabled === true ||
    process.env.CREDENTIAL_REDACTION_ENABLED === "true";
  if (enabled) setCredentialExactValues(settings.credentialExactValues);
  return enabled;
}

// Signed or encrypted fields and long base64 blobs must replay byte for byte. Only patterns with a
// long distinctive prefix may rewrite them: the short-prefix ones (hf_, r8_, sk-, gh*_, npm_, AIza)
// hit random base64url about once in 30 blobs of 8 KB and would break the signature.
const OPAQUE_PATTERN_NAMES = new Set([
  "private_key",
  "jwt",
  "aws_access_key",
  "anthropic",
  "anthropic_alt",
  "openai_proj",
  "stripe",
  "sendgrid",
  "slack",
  "connection_string",
]);
const OPAQUE_FIELD_KEYS = new Set([
  "signature",
  "thoughtSignature",
  "thought_signature",
  "encrypted_content",
  "reasoning_encrypted_content",
  "encrypted_index",
]);
const BASE64_BLOB = /^[A-Za-z0-9+/_-]{256,}={0,2}$/;

/**
 * Mask the operator's exact values, at `ranges`, together with what the catalog finds. A value and
 * a credential that cross are one masked stretch, counted once, under the label it shows.
 */
function redactWithExactValues(
  text: string,
  ranges: Array<[number, number]>,
  opaque: boolean
): CredentialRedactionResult {
  const reads = (name: string) => !opaque || OPAQUE_PATTERN_NAMES.has(name);
  const spans = mergeSpans(exactAndCatalogSpans(text, ranges, reads));
  const counts = new Map<string, number>();
  for (const { name, label } of spans) {
    const type = name ?? label;
    counts.set(type, (counts.get(type) ?? 0) + 1);
  }
  const result = maskSpans(text, spans);
  return {
    text: result,
    detections: [...counts].map(([type, count]) => ({ type, count })),
    modified: result !== text,
  };
}

export function redactCredentials(text: string, opaque = false): CredentialRedactionResult {
  if (typeof text !== "string" || !text) return { text, detections: [], modified: false };
  const ranges = exactValueRanges(text);
  if (ranges.length) return redactWithExactValues(text, ranges, opaque);
  let result = text;
  const detections: Array<{ type: string; count: number }> = [];
  for (const p of CREDENTIAL_PATTERNS) {
    if (opaque && !OPAQUE_PATTERN_NAMES.has(p.name)) continue;
    p.regex.lastIndex = 0;
    const matches = result.match(p.regex);
    if (matches && matches.length > 0) {
      result = result.replace(p.regex, p.replacement);
      detections.push({ type: p.name, count: matches.length });
    }
  }
  return { text: result, detections, modified: result !== text };
}

type JsonRecord = Record<string, unknown>;

// Real chat bodies and tool schemas stay far below this. A payload nested deeper cannot
// be checked for credentials, and the registry fails open on a thrown error, so the
// masker refuses it instead (preCall/postCall below).
const MAX_WALK_DEPTH = 64;

class CredentialWalkDepthError extends Error {}

function isSensitiveHeaderKey(key: string): boolean {
  return ["authorization", "x-api-key", "api-key", "apikey"].includes(key.toLowerCase());
}

function redactHeaderValue(value: string): string {
  const schemePrefix = value.match(/^(\s*(?:(?:Bearer|Basic|Token)\s+)?)/i)?.[1] || "";
  return schemePrefix + "[REDACTED:auth_header]";
}

/** Redact values without cloning unchanged branches or non-plain objects. */
function walkValue(
  value: unknown,
  detections: Array<{ type: string; count: number }>,
  seen = new WeakSet<object>(),
  opaque = false,
  depth = 0
): { modified: boolean; value: unknown } {
  if (typeof value === "string") {
    // #13462: Skip redaction for base64-encoded image data URLs — applying
    // credential regexes to binary transport data corrupts valid base64.
    if (isImageDataUrl(value)) return { modified: false, value };
    const r = redactCredentials(value, opaque || BASE64_BLOB.test(value));
    if (r.detections.length) detections.push(...r.detections);
    return { modified: r.modified, value: r.text };
  }
  if (Array.isArray(value)) {
    if (depth > MAX_WALK_DEPTH) throw new CredentialWalkDepthError();
    if (seen.has(value)) return { modified: false, value };
    seen.add(value);
    let next: unknown[] | null = null;
    for (let index = 0; index < value.length; index++) {
      const r = walkValue(value[index], detections, seen, false, depth + 1);
      if (r.modified && !next) next = value.slice(0, index);
      if (next) next[index] = r.value;
    }
    seen.delete(value);
    return { modified: next !== null, value: next ?? value };
  }
  if (value && typeof value === "object") {
    if (depth > MAX_WALK_DEPTH) throw new CredentialWalkDepthError();
    if (seen.has(value)) return { modified: false, value };
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== null && prototype !== Object.prototype) return { modified: false, value };
    seen.add(value);
    const entries = Object.entries(value as JsonRecord);
    let next: JsonRecord | null = null;
    for (let index = 0; index < entries.length; index++) {
      const [key, entryValue] = entries[index];
      const structuredHeader = isSensitiveHeaderKey(key) && typeof entryValue === "string";
      const redactedHeader = structuredHeader ? redactHeaderValue(entryValue) : null;
      const r = structuredHeader
        ? { modified: redactedHeader !== entryValue, value: redactedHeader }
        : walkValue(entryValue, detections, seen, OPAQUE_FIELD_KEYS.has(key), depth + 1);
      if (structuredHeader && r.modified) detections.push({ type: "auth_header", count: 1 });
      if (r.modified && !next) {
        next = Object.create(prototype) as JsonRecord;
        for (let previous = 0; previous < index; previous++) {
          const [previousKey, previousValue] = entries[previous];
          next[previousKey] = previousValue;
        }
      }
      if (next) next[key] = r.value;
    }
    seen.delete(value);
    return { modified: next !== null, value: next ?? value };
  }
  return { modified: false, value };
}

/**
 * Check if a string is a base64-encoded image data URL that should not be
 * subject to text-pattern redaction.  Applying credential regexes to binary
 * transport data causes false-positive corruption of valid base64 content.
 */
function isImageDataUrl(value: string): boolean {
  // Match data URLs with image MIME types (data:image/png;base64,... etc.)
  return /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(value);
}

/** Walk request payloads without changing safe values. */
function redactPayload(
  payload: unknown,
  detections: Array<{ type: string; count: number }>
): { modified: boolean; payload: unknown } {
  const r = walkValue(payload, detections);
  return { modified: r.modified, payload: r.value };
}

/** Walk provider responses and redact credentials. */
function redactResponse(
  response: unknown,
  detections: Array<{ type: string; count: number }>
): { modified: boolean; response: unknown } {
  const r = walkValue(withoutLogprobs(response), detections);
  return { modified: r.value !== response, response: r.value };
}
const TOO_DEEP_BLOCK = {
  block: true,
  message: "Request rejected: nesting too deep to check for credentials",
};

export class CredentialMaskerGuardrail extends BaseGuardrail {
  constructor(options: { enabled?: boolean; priority?: number } = {}) {
    // Below the PII masker (10): its broad phone/card rules rewrite the digit middle of a
    // token and leave the prefix and tail in clear. Above the media bridges (5-7).
    super("credential-masker", { enabled: options.enabled, priority: options.priority ?? 9 });
  }

  async preCall(
    payload: unknown,
    _context: GuardrailContext
  ): Promise<GuardrailResult<unknown> | void> {
    if (!(await isCredentialRedactionEnabled())) return { block: false };
    const detections: Array<{ type: string; count: number }> = [];
    let redacted: ReturnType<typeof redactPayload>;
    try {
      redacted = redactPayload(payload, detections);
    } catch (error) {
      if (error instanceof CredentialWalkDepthError) return TOO_DEEP_BLOCK;
      throw error;
    }
    const { modified, payload: next } = redacted;
    if (!modified) return { block: false };
    return {
      block: false,
      modifiedPayload: next,
      meta: { credentialsRedacted: detections, count: detections.reduce((n, d) => n + d.count, 0) },
    };
  }

  async postCall(
    response: unknown,
    _context: GuardrailContext
  ): Promise<GuardrailResult<unknown> | void> {
    if (!(await isCredentialRedactionEnabled())) return { block: false };
    const detections: Array<{ type: string; count: number }> = [];
    let redacted: ReturnType<typeof redactResponse>;
    try {
      redacted = redactResponse(response, detections);
    } catch (error) {
      if (error instanceof CredentialWalkDepthError) return TOO_DEEP_BLOCK;
      throw error;
    }
    const { modified, response: next } = redacted;
    if (!modified) return { block: false };
    return {
      block: false,
      modifiedResponse: next,
      meta: { credentialsRedacted: detections, count: detections.reduce((n, d) => n + d.count, 0) },
    };
  }
}
