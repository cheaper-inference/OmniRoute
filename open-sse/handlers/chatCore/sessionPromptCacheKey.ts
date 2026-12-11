import { createHash } from "node:crypto";

type Body = Record<string, unknown>;

/** Prefix of the key OmniRoute synthesizes; never a session the client presented. */
export const SESSION_PROMPT_CACHE_KEY_PREFIX = "omni-session-";

/**
 * True for a prompt_cache_key OmniRoute synthesized from an authenticated session.
 * Executors must not treat it as a client session (it must not mint session/thread headers).
 */
export function isSynthesizedSessionPromptCacheKey(value: unknown): boolean {
  return typeof value === "string" && value.startsWith(SESSION_PROMPT_CACHE_KEY_PREFIX);
}
const SESSION_HEADERS = [
  "x-omniroute-session-id",
  "session-id",
  "session_id",
  "x-opencode-session-id",
  "x-session-affinity",
  "x-session-id",
  "x-claude-code-session-id",
  "x-opencode-session",
];

/** Reject malformed identities rather than truncating two different sessions into one key. */
function sessionId(value: unknown): string | null {
  return typeof value === "string" && /^[A-Za-z0-9._:-]{1,128}$/.test(value) ? value : null;
}

/** Session hints identify a conversation, never an authenticated principal. */
export function originalCacheSession(headers: unknown, body?: Body): string | null {
  for (const name of SESSION_HEADERS) {
    const value = sessionId(readHeader(headers, name));
    if (value) return value;
  }
  return sessionId(body?.session_id) || sessionId(body?.conversation_id) || metadataSession(body);
}

/** Read a lower-case header name from Fetch Headers or a case-insensitive plain object. */
function readHeader(headers: unknown, name: string): unknown {
  if (headers instanceof Headers) return headers.get(name);
  if (!headers || typeof headers !== "object") return null;
  return Object.entries(headers).find(([key]) => key.toLowerCase() === name)?.[1];
}

/** Read direct session metadata before inspecting bounded JSON in Claude metadata.user_id. */
function metadataSession(body?: Body): string | null {
  const metadata = body?.metadata;
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return null;
  const fields = metadata as Body;
  const direct = sessionId(fields.session_id) || sessionId(fields.sessionId);
  if (direct) return direct;

  const userId = fields.user_id;
  if (typeof userId !== "string" || userId.length > 8192) return null;
  try {
    const parsed: unknown = JSON.parse(userId);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const user = parsed as Body;
    return sessionId(user.session_id) || sessionId(user.sessionId);
  } catch {
    return null;
  }
}

/** Explicit keys win; only synthesize before any internal prefix/workspace fallback exists. */
export function applySessionPromptCacheKey(
  body: Body,
  context: {
    rawBody?: Body;
    headers?: unknown;
    principalId?: string | null;
    provider?: string | null;
    connectionId?: unknown;
    model: string;
  }
): Body {
  if (typeof body.prompt_cache_key === "string" && body.prompt_cache_key.trim()) return body;
  const explicit = context.rawBody?.prompt_cache_key;
  if (typeof explicit === "string" && explicit.trim())
    return { ...body, prompt_cache_key: explicit };
  if (!context.principalId) return body;
  const session = originalCacheSession(context.headers, context.rawBody);
  if (!session) return body;
  // Keep the full digest while fitting the provider's 64-character wire limit.
  const digest = createHash("sha256")
    .update(
      JSON.stringify([
        "omniroute-session-v1",
        context.principalId,
        context.provider,
        context.connectionId ?? null,
        context.model,
        session,
      ])
    )
    .digest("base64url");
  return { ...body, prompt_cache_key: `${SESSION_PROMPT_CACHE_KEY_PREFIX}${digest}` };
}
