/**
 * One upstream session id per conversation, for executors that used to send a fresh random UUID
 * on every request (GLM Anthropic transport, ZCode native gateway). A provider that groups calls
 * or caches by session never saw two calls of one conversation as one session.
 *
 * Same identity sources as the Cursor conversation id: the client's own session id (headers or
 * metadata), then the conversation fingerprint (system prompt, first user message, tools). The id
 * is a hash scoped to the upstream account, so the client's raw identifier never leaves OmniRoute
 * and two accounts never share a session. Nothing to go on -> null, and the caller keeps its
 * random id.
 */
import { createHash } from "node:crypto";
import { generateSessionId } from "../services/sessionManager.ts";
import { resolveOpencodeSessionIdentity } from "./opencodeSessionIdentity.ts";

type FingerprintBody = Record<string, unknown>;

/**
 * The body the conversation fingerprint reads. The shared fingerprint knows `messages` and a
 * list `input`; a Responses body can also carry a plain string `input` (one user turn) and
 * `instructions` (its system prompt), and without them two different conversations would share
 * one fingerprint. Both are folded into the shape the fingerprint reads.
 */
function fingerprintBody(body: unknown): FingerprintBody {
  const source = (body && typeof body === "object" ? body : {}) as FingerprintBody;
  const next: FingerprintBody = { ...source, model: undefined };
  if (typeof source.input === "string" && source.input.trim()) {
    next.input = [{ role: "user", content: source.input }];
  }
  if (
    typeof source.instructions === "string" &&
    source.instructions.trim() &&
    next.system === undefined
  ) {
    next.system = source.instructions;
  }
  return next;
}

export function stableSessionUuid(
  scope: string,
  body: unknown,
  clientHeaders: Record<string, string> | null | undefined
): string | null {
  const explicit = resolveOpencodeSessionIdentity(clientHeaders, body);
  // The model is left out: a fallback to another model must not start a new session.
  const fingerprint = explicit ? null : generateSessionId(fingerprintBody(body));
  const identity = explicit
    ? `session:${explicit}`
    : fingerprint
      ? `fingerprint:${fingerprint}`
      : "";
  if (!identity) return null;
  const h = createHash("sha256").update(`${scope}:${identity}`).digest("hex");
  // RFC 4122 layout with version 4 / variant bits so the upstream sees a normal UUID.
  const variant = ((parseInt(h[16], 16) & 0x3) | 0x8).toString(16);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-${variant}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}
