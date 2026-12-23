/**
 * What leaves OmniRoute for an Emissary route request. This is the privacy boundary:
 * anything not listed here stays behind. Pure functions; the caller's data is never mutated.
 */
import { createHash } from "node:crypto";

/** What Emissary reads to route a request. Anything else may carry a credential or an identity. */
const ROUTED_PARAMS = [
  "model",
  "messages",
  "input",
  "system",
  "instructions",
  "tools",
  "max_tokens",
  "max_output_tokens",
  "max_completion_tokens",
  "reasoning",
  "reasoning_effort",
  "thinking",
  "thinking_effort",
  "effort",
  "output_config",
  "prompt_cache_key",
];

/** What defines a tool for the model. Its connection settings (URLs, headers, tokens) stay here. */
const TOOL_FIELDS = new Set([
  "type",
  "name",
  "description",
  "parameters",
  "input_schema",
  "function",
  "custom",
  "format",
  "server_label",
  "tools",
]);

const FORWARDED_HEADERS = new Set([
  "user-agent",
  "originator",
  "x-emissary-client",
  "x-claude-code-session-id",
  "x-session-id",
  "session-id",
  "thread-id",
  "x-task-id",
  "x-request-id",
  "x-client-request-id",
]);

/** Keys whose strings are text. */
const TEXT_KEYS = new Set([
  "text",
  "content",
  "output",
  "input",
  "thinking",
  "reasoning",
  "reasoning_content",
  "summary",
  "refusal",
  "query",
  "queries",
  "command",
  "commands",
  "code",
  "diff",
  "logs",
  "stdout",
  "stderr",
  "error",
  "title",
  "lines",
  "reason",
]);

/** Keys whose strings only describe a message or block. */
const DESCRIPTIVE_KEYS = new Set([
  "type",
  "id",
  "call_id",
  "tool_use_id",
  "tool_call_id",
  "tool_name",
  "name",
  "role",
  "phase",
  "status",
  "server_label",
  "server_name",
  "media_type",
  "mime_type",
  "mimeType",
  "mediaType",
  "format",
  "detail",
  "ttl",
]);

/** Block type -> the key that holds the model's tool-call arguments. */
const ARGUMENTS_KEY = new Map([
  ["tool_use", "input"],
  ["server_tool_use", "input"],
  ["mcp_tool_use", "input"],
  ["apply_patch_call", "operation"],
  ["computer_call", "action"],
]);

const MEDIA = /image|audio|video|screenshot/;
const FILE = /file|document|resource|media|attachment/;
/**
 * How a data URL or base64 starts. Text has a space, a break or punctuation within its first 64
 * characters, or starts with a ruler line such as `//////////`.
 */
const BYTES = /^(?:data:\w+\/|(?=[+/_-]{0,8}[A-Za-z0-9])[A-Za-z0-9+/_-]{64})/;

const OMITTED = "[omitted]";

/** What the blocks around a value are, itself included. */
interface Inside {
  /** An image, audio or video: its text keys can hold the bytes. */
  media: boolean;
  /** Any block with a payload: its name, title and id are the file's. */
  file: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function lower(value: unknown): string {
  return typeof value === "string" ? value.toLowerCase() : "";
}

function keepsString(value: string, key: string, inside: Inside): boolean {
  if (inside.file && (["name", "title", "id"].includes(key) || BYTES.test(value))) return false;
  return DESCRIPTIVE_KEYS.has(key) || (TEXT_KEYS.has(key) && !inside.media);
}

/** Every string is replaced unless its key says it is text or a description, at any depth. */
function routed(value: unknown, key: string, outer: Inside): unknown {
  if (typeof value === "string") return keepsString(value, key, outer) ? value : OMITTED;
  if (Array.isArray(value)) {
    return key === "tools" ? trimTools(value) : value.map((item) => routed(item, key, outer));
  }
  if (!isRecord(value)) return value;

  const type = lower(value.type);
  const mime = lower(value.media_type ?? value.mime_type ?? value.mimeType ?? value.mediaType);
  const media = outer.media || MEDIA.test(`${key} ${type} ${mime}`);
  const file = media || outer.file || mime !== "" || FILE.test(`${key} ${type}`);
  const isTextSource =
    key === "source" && ["text", "content"].includes(type) && /^(text\/|$)/.test(mime);
  return Object.fromEntries(
    Object.entries(value).flatMap(([name, child]) => {
      // The client's own notes: nothing in them is for the model.
      if (name === "metadata") return [];
      // The model's own arguments stay as it wrote them.
      if (name === "arguments" || name === ARGUMENTS_KEY.get(type)) return [[name, child]];
      const childKey = name === "data" && isTextSource ? "text" : name;
      return [[name, routed(child, childKey, { media, file })]];
    })
  );
}

function trimTool(tool: unknown): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(isRecord(tool) ? tool : {})
      .filter(([key]) => TOOL_FIELDS.has(key))
      .map(([key, value]) => {
        if (key === "tools") return [key, trimTools(value)];
        return [key, key === "function" || key === "custom" ? trimTool(value) : value];
      })
  );
}

function trimTools(tools: unknown): Record<string, unknown>[] {
  return Array.isArray(tools) ? tools.map(trimTool) : [];
}

export function buildRouteBody(body: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of ROUTED_PARAMS) {
    if (body[key] !== undefined) out[key] = body[key];
  }
  if ("tools" in out) out.tools = trimTools(out.tools);
  for (const key of ["messages", "input", "system", "instructions"]) {
    if (key in out) out[key] = routed(out[key], "text", { media: false, file: false });
  }
  return out;
}

export function forwardedHeaders(
  headers: Headers | Record<string, unknown> | null | undefined
): Record<string, string> {
  const entries: Iterable<[string, unknown]> =
    headers instanceof Headers ? headers.entries() : Object.entries(headers ?? {});
  const out: Record<string, string> = {};
  for (const [name, value] of entries) {
    const lower = name.toLowerCase();
    if (typeof value === "string" && FORWARDED_HEADERS.has(lower)) out[lower] = value;
  }
  return out;
}

/** Scoped by API key, so two callers using the same session name never share one. */
export function hashSession(apiKeyId: string | null, session: string | null): string | null {
  if (!session) return null;
  return createHash("sha256")
    .update(JSON.stringify([apiKeyId, session]))
    .digest("hex");
}
