type QoderCredentials = {
  apiKey?: unknown;
  accessToken?: unknown;
  refreshToken?: unknown;
  providerSpecificData?: Record<string, unknown> | null;
};

export const QODER_IMAGE_PAT_REQUIRED =
  "Qoder ImageGen requires a Qoder Personal Access Token (pt-...) connection";

/** Cloud Agents accepts the connection's raw PAT, independent of the chat transport. */
export function getQoderImagePat(credentials: QoderCredentials | null | undefined): string | null {
  for (const token of [credentials?.apiKey, credentials?.accessToken]) {
    if (typeof token !== "string") continue;
    const value = token.trim();
    if (value.length > 3 && value.startsWith("pt-")) return value;
  }
  return null;
}

export function canUseQoderImageCredentials(credentials: QoderCredentials): boolean {
  return getQoderImagePat(credentials) !== null;
}

/** Match the executor's credential precedence, including the optional host PAT. */
export function resolveQoderAuthToken(credentials: QoderCredentials): string {
  for (const key of ["apiKey", "accessToken", "refreshToken"] as const) {
    const token = credentials[key];
    if (typeof token === "string" && token.trim()) return token.trim();
  }
  return String(process.env.QODER_PERSONAL_ACCESS_TOKEN || "").trim();
}

export const QODER2API_MODE_FIELD = "qoder2apiMode";
export const QODER2API_MODE_VALUE = "passthrough";

/**
 * True when a Qoder connection opted into the qoder2api gateway backend through
 * `providerSpecificData.qoder2apiMode === "passthrough"` (executors/qoder2api.ts).
 * Any other value, or none, keeps the connection on its native transport.
 */
export function isQoder2apiModeEnabled(
  providerSpecificData?: Record<string, unknown> | null
): boolean {
  return providerSpecificData?.[QODER2API_MODE_FIELD] === QODER2API_MODE_VALUE;
}

/** A PAT connection routed to the qoder2api gateway serves tools and images like HTTP. */
export function qoderSupportsCallerTools(credentials: QoderCredentials): boolean {
  if (isQoder2apiModeEnabled(credentials.providerSpecificData)) return true;
  return !resolveQoderAuthToken(credentials).startsWith("pt-");
}

/**
 * A legacy `functions` request expects a `function_call` reply, which the qoder2api gateway
 * does not produce (it refuses such requests). Keep those requests on connections that can
 * answer them: a DashScope key, not an opted-in PAT.
 */
export function qoderSupportsLegacyFunctions(credentials: QoderCredentials): boolean {
  return (
    qoderSupportsCallerTools(credentials) &&
    !isQoder2apiModeEnabled(credentials.providerSpecificData)
  );
}

/** True when the request still declares legacy `functions` (non-empty). */
export function hasQoderLegacyFunctions(body: unknown): boolean {
  const functions = (body as Record<string, unknown> | null)?.functions;
  return Array.isArray(functions) && functions.length > 0;
}

/** Image parts as the Chat Completions, Responses and Claude-style content arrays name them. */
const QODER_IMAGE_PART_TYPES = new Set(["image_url", "input_image", "image"]);

/** A Claude `tool_result` can carry image blocks in its nested `content` array. */
function isQoderImagePart(part: unknown): boolean {
  const record = part as Record<string, unknown> | null;
  if (QODER_IMAGE_PART_TYPES.has(String(record?.type))) return true;
  return (
    record?.type === "tool_result" &&
    Array.isArray(record.content) &&
    record.content.some(isQoderImagePart)
  );
}

/** The qodercli prompt is text only, so an image part cannot reach the model on a PAT connection. */
export function hasQoderImageParts(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const request = body as Record<string, unknown>;
  return [request.messages, request.input].some(
    (turns) =>
      Array.isArray(turns) &&
      turns.some((turn) => {
        const content = (turn as Record<string, unknown> | null)?.content;
        return Array.isArray(content) && content.some(isQoderImagePart);
      })
  );
}

/** A request only an HTTP connection can serve: caller tools or image input. */
export function requiresQoderHttpTransport(body: unknown): boolean {
  return hasQoderCallerTools(body) || hasQoderImageParts(body);
}

/** Credential-selection options for a request: which Qoder connections are able to serve it. */
export function qoderSelectionRequirements(body: unknown): {
  requireToolCalling: boolean;
  requireLegacyFunctions: boolean;
} {
  return {
    requireToolCalling: requiresQoderHttpTransport(body),
    requireLegacyFunctions: hasQoderLegacyFunctions(body),
  };
}

export function hasQoderCallerTools(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const request = body as Record<string, unknown>;
  return [request.tools, request.functions].some(
    (tools) => Array.isArray(tools) && tools.length > 0
  );
}

type ChatMessage = Record<string, unknown>;

/**
 * Legacy history → tool history: an assistant `function_call` becomes one `tool_calls` entry
 * with a generated id, and the following `role: "function"` result becomes a `role: "tool"`
 * message answering that id (matched by function name, oldest unanswered call first).
 * Used for opted-in qoder2api connections only (translator + executor); other routes keep the
 * shared filter's behaviour.
 */
export function liftLegacyHistory(messages: unknown): unknown {
  if (!Array.isArray(messages)) return messages;
  const pending = new Map<string, string[]>();
  let counter = 0;
  return messages.map((raw) => {
    const message = raw as ChatMessage | null;
    if (!message || typeof message !== "object") return raw;
    const call = message.function_call as { name?: unknown; arguments?: unknown } | undefined;
    if (message.role === "assistant" && call && typeof call.name === "string") {
      const rest = { ...message };
      delete rest.function_call;
      const id = `call_legacy_${counter++}`;
      pending.set(call.name, [...(pending.get(call.name) ?? []), id]);
      const args =
        typeof call.arguments === "string" ? call.arguments : JSON.stringify(call.arguments ?? {});
      const existing = Array.isArray(rest.tool_calls) ? rest.tool_calls : [];
      return {
        ...rest,
        tool_calls: [
          ...existing,
          { id, type: "function", function: { name: call.name, arguments: args } },
        ],
      };
    }
    if (message.role === "function") {
      const { name, ...rest } = message;
      const queue = typeof name === "string" ? pending.get(name) : undefined;
      const id = queue?.shift() ?? `call_legacy_${counter++}`;
      return { ...rest, role: "tool", tool_call_id: id };
    }
    return raw;
  });
}
