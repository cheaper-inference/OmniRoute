/**
 * One upstream session id per conversation, for executors that used to send a fresh random UUID
 * on every request (GLM Anthropic transport, ZCode native gateway). A provider that groups calls
 * or caches by session never saw two calls of one conversation as one session.
 *
 * Same identity sources as the Cursor conversation id: the client's own session id (headers or
 * metadata), then the conversation fingerprint (system prompt, first user message and, unless the
 * caller leaves them out, the tools). The id
 * is a hash scoped to the upstream account, so the client's raw identifier never leaves OmniRoute
 * and two accounts never share a session. Nothing to go on -> null, and the caller keeps its
 * random id.
 */
import { generateSessionId } from "../services/sessionManager.ts";
import { opaqueTokenFingerprint } from "./opaqueTokenFingerprint.ts";
import { resolveOpencodeSessionIdentity } from "./opencodeSessionIdentity.ts";

type FingerprintBody = Record<string, unknown>;

/**
 * The body the conversation fingerprint reads. The shared fingerprint knows `messages` and a
 * list `input`; a Responses body can also carry a plain string `input` (one user turn), and its
 * system prompt sits in `instructions` and in the leading system/developer `input` items.
 * Without them two different conversations would share one fingerprint, so they are folded into
 * the shape the fingerprint reads.
 *
 * `leaveToolsOut` drops the tools, like the model: tool disclosure can send another subset of the
 * client's tools on each turn, and a client can load more tools as the conversation goes on, so for
 * that caller a tool list that changes between turns must not start a new conversation.
 */
function fingerprintBody(body: unknown, leaveToolsOut: boolean): FingerprintBody {
  const source = (body && typeof body === "object" ? body : {}) as FingerprintBody;
  const next: FingerprintBody = { ...source, model: undefined };
  if (leaveToolsOut) next.tools = undefined;
  if (typeof source.input === "string" && source.input.trim()) {
    next.input = [{ role: "user", content: source.input }];
  }
  const systemParts = responsesSystemParts(source);
  if (systemParts.length > 0 && next.system === undefined) {
    next.system =
      systemParts.length === 1 && typeof systemParts[0] === "string" ? systemParts[0] : systemParts;
  }
  return next;
}

/**
 * A Responses system prompt: `instructions`, then the system/developer items that open a list
 * `input` (the same prefix the prompt-cache key reads in chatCore/upstreamBody.ts). A developer
 * item after the first user turn is not part of it, so a later turn that adds one stays in the
 * conversation.
 */
function responsesSystemParts(source: FingerprintBody): unknown[] {
  const parts: unknown[] = [];
  if (typeof source.instructions === "string" && source.instructions.trim()) {
    parts.push(source.instructions);
  }
  if (!Array.isArray(source.input)) return parts;
  for (const item of source.input) {
    const record = item && typeof item === "object" ? (item as FingerprintBody) : null;
    if (record?.role !== "system" && record?.role !== "developer") break;
    parts.push(record.content ?? "");
  }
  return parts;
}

export interface StableSessionUuidOptions {
  /**
   * Leave the tools out of the conversation fingerprint (the xAI and Grok Build conversation key).
   * Two conversations with the same system prompt and first user message then share one id even
   * when their tools differ: the id groups calls for upstream cache affinity within one account,
   * it does not isolate conversations.
   */
  leaveToolsOut?: boolean;
}

export function stableSessionUuid(
  scope: string,
  body: unknown,
  clientHeaders: Record<string, string> | null | undefined,
  options: StableSessionUuidOptions = {}
): string | null {
  const explicit = resolveOpencodeSessionIdentity(clientHeaders, body);
  // The model is left out: a fallback to another model must not start a new session.
  const fingerprint = explicit
    ? null
    : generateSessionId(fingerprintBody(body, options.leaveToolsOut === true));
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
