import { createHash } from "node:crypto";
import {
  buildCorrelationHeaders,
  createOperationContext,
  createRootContext,
  type AgentPurpose,
  type CodeBuddyOperationContext,
} from "../codebuddy-intl/context.ts";

/**
 * Deterministic RFC-4122-v5-shaped UUID derived from a session key, mirroring
 * the official client's per-conversation id (uuid5 over the session key).
 */
export function stableUuidFrom(key: string): string {
  const hash = createHash("sha1").update(key).digest("hex");
  const timeHigh = ((parseInt(hash.slice(12, 16), 16) & 0x0fff) | 0x5000)
    .toString(16)
    .padStart(4, "0");
  const clockSeq = ((parseInt(hash.slice(16, 20), 16) & 0x3fff) | 0x8000)
    .toString(16)
    .padStart(4, "0");
  return [hash.slice(0, 8), hash.slice(8, 12), timeHigh, clockSeq, hash.slice(20, 32)].join("-");
}

function readHeader(headers: Record<string, string> | Headers | unknown, name: string): string {
  if (typeof (headers as Headers)?.get === "function") {
    const value = (headers as Headers).get(name);
    return typeof value === "string" ? value.trim() : "";
  }
  if (!headers || typeof headers !== "object") return "";
  const obj = headers as Record<string, string>;
  const key = Object.keys(obj).find((k) => k.toLowerCase() === name.toLowerCase());
  const value = key ? obj[key] : undefined;
  return typeof value === "string" ? value.trim() : "";
}

export function writeHeader(
  headers: Record<string, string> | Headers | unknown,
  name: string,
  value: string
): void {
  if (typeof (headers as Headers)?.set === "function") {
    (headers as Headers).set(name, value);
    return;
  }
  if (!headers || typeof headers !== "object") return;
  const obj = headers as Record<string, string>;
  const key = Object.keys(obj).find((k) => k.toLowerCase() === name.toLowerCase());
  obj[key || name] = value;
}

const CONVERSATION_HEADERS = [
  "X-Conversation-ID",
  "X-Conversation-Request-ID",
  "X-Conversation-Message-ID",
] as const;

/** Headers carrying the caller's own session id (generic, Claude Code, opencode, Codex). */
const CLIENT_SESSION_HEADERS = [
  "x-session-id",
  "x-claude-code-session-id",
  "x-opencode-session",
  "session_id",
] as const;

export interface ConversationHeaderOptions {
  /** The inbound client request headers; their non-empty `X-Conversation-*` ids are kept. */
  clientHeaders?: Record<string, string> | Headers | null;
  /** The upstream account the request goes to; scopes session-derived conversation ids. */
  connectionId?: string | null;
}

/**
 * The caller's explicit session identity: a session header, else a body session field.
 * Message text is deliberately NOT an identity — two unrelated chats that open with the
 * same user message are different conversations.
 */
function clientSessionKey(clientHeaders: unknown, body: unknown): string | null {
  for (const name of CLIENT_SESSION_HEADERS) {
    const value = readHeader(clientHeaders, name);
    if (value) return value;
  }
  const b = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const metadata = b?.metadata as { session_id?: unknown } | undefined;
  for (const value of [
    b?.session_id,
    b?.prompt_cache_key,
    b?.conversation_id,
    metadata?.session_id,
  ]) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

/**
 * Attach the conversation-correlation family the gateway's channel verification
 * demands (HTTP 400 code 11128 "conversation id missing" without it). Values
 * that already exist and are non-empty are preserved, so a caller tracking its
 * own conversation keeps it; blank values count as absent. Non-empty ids the
 * client sent on the inbound request (`opts.clientHeaders`) are forwarded too.
 *
 * Without a client conversation id, the id is derived only from the client's
 * explicit session identity, scoped to the upstream account (`opts.connectionId`);
 * with none, every request gets a fresh id.
 *
 * All three of `X-Conversation-ID`, `X-Conversation-Request-ID` and
 * `X-Conversation-Message-ID` are required — verified A/B against the live
 * gateway, where any two of them are still answered 11128. `X-Request-ID` is
 * NOT part of the requirement; it is mirrored from the message id because the
 * official client sends it.
 *
 * Kept as the legacy entry point (tests and callers import it); new code goes
 * through `applyCliProfile`, which additionally derives the trace family and
 * the per-purpose header policy from the CLI captures.
 */
export function withConversationHeaders<T extends Record<string, string> | Headers>(
  headers: T,
  body: unknown = null,
  opts: ConversationHeaderOptions = {}
): T {
  adoptClientConversationHeaders(headers, opts.clientHeaders);
  return applyCorrelationHeaders(
    headers,
    resolveCorrelationContext(headers, body, "conversation", opts)
  );
}

export function applyCorrelationHeaders<T extends Record<string, string> | Headers>(
  headers: T,
  op: CodeBuddyOperationContext
): T {
  for (const [name, value] of Object.entries(buildCorrelationHeaders(op))) {
    writeHeader(headers, name, value);
  }
  return headers;
}

/** Forward the non-empty `X-Conversation-*` ids the client sent, unless already set. */
export function adoptClientConversationHeaders(
  headers: Record<string, string> | Headers | unknown,
  clientHeaders: unknown
): void {
  for (const name of CONVERSATION_HEADERS) {
    const supplied = readHeader(clientHeaders, name);
    if (supplied && !readHeader(headers, name)) writeHeader(headers, name, supplied);
  }
}

/**
 * Resolve (or adopt) the correlation context for one upstream call.
 *
 * Header values already present win, so an upstream caller that tracks its own
 * conversation keeps it; the per-purpose policy then fills in what is missing
 * and never overwrites the families it does not own.
 */
export function resolveCorrelationContext(
  headers: Record<string, string> | Headers | unknown,
  body: unknown = null,
  purpose: AgentPurpose = "conversation",
  opts: ConversationHeaderOptions = {}
): CodeBuddyOperationContext {
  const suppliedConversationId = readHeader(headers, "X-Conversation-ID");
  const root = createRootContext({
    conversationId: suppliedConversationId || sessionConversationId(body, opts),
  });

  const op = createOperationContext(root, purpose, {
    conversationRequestId: readHeader(headers, "X-Conversation-Request-ID") || null,
    messageId:
      readHeader(headers, "X-Conversation-Message-ID") ||
      readHeader(headers, "X-Request-ID") ||
      null,
  });

  // A caller that tracks its own conversation always wins over the purpose
  // default (which gives `summary` a conversation of its own).
  if (suppliedConversationId) op.conversationId = suppliedConversationId;

  return op;
}

/**
 * Stable conversation id derived from the client's explicit session identity, scoped to the
 * upstream account. Without one it is null and the root context mints a fresh id, so two
 * unrelated chats that open with the same message never share a conversation.
 */
function sessionConversationId(body: unknown, opts: ConversationHeaderOptions): string | null {
  const sessionKey = clientSessionKey(opts.clientHeaders, body);
  if (!sessionKey) return null;
  return stableUuidFrom(opts.connectionId ? `${opts.connectionId}:${sessionKey}` : sessionKey);
}
