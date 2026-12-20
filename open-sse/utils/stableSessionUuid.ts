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
import { generateSessionId } from "../services/sessionManager.ts";
import { opaqueTokenFingerprint } from "./opaqueTokenFingerprint.ts";
import { resolveOpencodeSessionIdentity } from "./opencodeSessionIdentity.ts";

export function stableSessionUuid(
  scope: string,
  body: unknown,
  clientHeaders: Record<string, string> | null | undefined
): string | null {
  const explicit = resolveOpencodeSessionIdentity(clientHeaders, body);
  // The model is left out: a fallback to another model must not start a new session.
  const fingerprint = explicit
    ? null
    : generateSessionId({ ...(body as Record<string, unknown>), model: undefined });
  const identity = explicit
    ? `session:${explicit}`
    : fingerprint
      ? `fingerprint:${fingerprint}`
      : "";
  if (!identity) return null;
  const h = opaqueTokenFingerprint(`${scope}:${identity}`);
  // RFC 4122 layout with version 4 / variant bits so the upstream sees a normal UUID.
  const variant = ((parseInt(h[16], 16) & 0x3) | 0x8).toString(16);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-${variant}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}
