import { opaqueTokenFingerprint } from "./opaqueTokenFingerprint.ts";

/** Explicit conversation identity, before the existing fingerprint fallback. */
const HEADER_NAMES = [
  "x-opencode-session",
  "x-session-affinity",
  "x-session-id",
  "x-claude-code-session-id",
  "session_id",
  "session-id",
  "x-session_id",
  "thread_id",
  "thread-id",
  "x-thread-id",
] as const;
const BODY_NAMES = [
  "session_id",
  "sessionId",
  "thread_id",
  "threadId",
  "conversation_id",
  "conversationId",
];

function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function identity(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 256 || /[\u0000-\u001f\u007f]/.test(value))
    return undefined;
  const id = value.trim();
  if (/^(?:null|undefined)$/i.test(id)) return undefined;
  // Node's Headers rejects any code point above U+00FF, which would fail the whole request
  // at header build. Hash such an id: one conversation keeps one stable, header-safe value.
  if (/[^\u0000-\u00ff]/.test(id)) {
    return `sid_${opaqueTokenFingerprint(Buffer.from(id, "utf16le"), { length: 32 })}`;
  }
  return id || undefined;
}

function bodyIdentity(value: unknown): string | undefined {
  const input = record(value);
  if (!input) return undefined;
  for (const key of BODY_NAMES) {
    const id = identity(input[key]);
    if (id) return id;
  }
  return undefined;
}

function claudeIdentity(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 4096) return undefined;
  try {
    return bodyIdentity(JSON.parse(value));
  } catch {
    return undefined;
  }
}

/** Headers win over metadata; an opaque user/account ID is never a session ID. */
export function resolveOpencodeSessionIdentity(
  headers: Record<string, string> | null | undefined,
  body?: unknown
): string | undefined {
  const normalized = new Map(
    Object.entries(headers || {}).map(([key, value]) => [key.toLowerCase(), value])
  );
  for (const name of HEADER_NAMES) {
    const id = identity(normalized.get(name));
    if (id) return id;
  }
  const input = record(body);
  const metadata = record(input?.metadata);
  return bodyIdentity(metadata) || claudeIdentity(metadata?.user_id) || bodyIdentity(input);
}

export function preserveOpencodeSessionIdentity(
  headers: Record<string, string>,
  request?: { provider?: string; body?: unknown }
): void {
  if (request?.provider !== "opencode-go") return;
  const sessionId = resolveOpencodeSessionIdentity(headers, request.body);
  if (sessionId) headers["x-opencode-session"] = sessionId;
}

/** The xAI executors read the conversation key from the translated Responses body, which has no `metadata`. */
const GROK_CONVERSATION_PROVIDERS = new Set(["xai", "xai-oauth", "grok-cli"]);

/**
 * Carry a client session id from the original body (`metadata.session_id`, `metadata.user_id`)
 * into the executor client headers for the Grok executors. The Chat to Responses translation
 * drops `metadata`, so without this the executors fall back to the conversation fingerprint and
 * two requests of one client session get different keys.
 */
export function preserveGrokSessionIdentity(
  headers: Record<string, string>,
  request?: { provider?: string; body?: unknown }
): void {
  if (!request?.provider || !GROK_CONVERSATION_PROVIDERS.has(request.provider)) return;
  const sessionId = resolveOpencodeSessionIdentity(headers, request.body);
  if (sessionId) headers["x-session-id"] = sessionId;
}

export interface OpencodeSessionBody {
  model?: string;
  system?: unknown;
  messages?: Array<{ role?: string; content?: unknown }>;
  input?: Array<{ role?: string; content?: unknown }>;
  tools?: Array<{ name?: string; function?: { name?: string } }>;
  metadata?: unknown;
  session_id?: unknown;
  thread_id?: unknown;
}

/** Keep only fingerprint/identity inputs; never add this projection to an upstream body. */
export function projectOpencodeSessionBody(body: unknown): OpencodeSessionBody | undefined {
  const input = record(body);
  if (!input) return undefined;
  return {
    model: typeof input.model === "string" ? input.model : undefined,
    system: input.system,
    messages: Array.isArray(input.messages) ? input.messages : undefined,
    input: Array.isArray(input.input) ? input.input : undefined,
    tools: Array.isArray(input.tools) ? input.tools : undefined,
    metadata: input.metadata,
    session_id: input.session_id,
    thread_id: input.thread_id,
  };
}
