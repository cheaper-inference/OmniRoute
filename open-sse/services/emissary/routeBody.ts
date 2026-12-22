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

/** Block types that carry an image, a file, audio or video (matched in any casing). */
const MEDIA_TYPES = new Set([
  "image",
  "image_url",
  "input_image",
  "image_generation_call",
  "computer_screenshot",
  "document",
  "file",
  "file_url",
  "input_file",
  "audio",
  "audio_url",
  "audio_source",
  "input_audio",
  "video",
  "video_url",
  "video_source",
  "input_video",
]);

/** Keys that hold media even on an object with no media `type`. */
const MEDIA_KEYS = new Set([
  "image",
  "images",
  "image_url",
  "input_image",
  "input_video",
  "video_url",
  "audio",
  "audio_url",
  "input_audio",
  "inline_data",
  "inlineData",
  "fileData",
  "file_data",
  "file_url",
]);

/** As above, but only when the value is an object. */
const MEDIA_OBJECT_KEYS = new Set(["file", "document"]);

/** The only strings kept inside a media block: they describe the payload and can't hold it. */
const DESCRIPTIVE_KEYS = new Set([
  "type",
  "id",
  "file_id",
  "call_id",
  "tool_use_id",
  "media_type",
  "mime_type",
  "mimeType",
  "filename",
  "name",
  "title",
  "format",
  "detail",
  "status",
  "cache_control",
  "ttl",
  "role",
]);

/** Block types whose `input` is the model's tool-call arguments. */
const TOOL_CALL_TYPES = new Set(["tool_use", "server_tool_use", "mcp_tool_use"]);

const OMITTED = "[omitted]";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mapEntries(
  obj: Record<string, unknown>,
  map: (key: string, value: unknown) => unknown
): Record<string, unknown> {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => [key, map(key, value)]));
}

function lower(value: unknown): string {
  return typeof value === "string" ? value.toLowerCase() : "";
}

function mimeOf(obj: Record<string, unknown>): string {
  return lower(obj.media_type ?? obj.mime_type ?? obj.mimeType);
}

/** A document `source` that carries text (or content blocks), not bytes. */
function isTextSource(source: Record<string, unknown>): boolean {
  return ["text", "content"].includes(lower(source.type)) && /^(text\/|$)/.test(mimeOf(source));
}

function isMediaSource(source: Record<string, unknown>): boolean {
  return mimeOf(source) !== "" || ["base64", "url"].includes(lower(source.type));
}

/** Keeps a text source's text; media nested in its content blocks is still stripped. */
function stripTextSource(source: Record<string, unknown>): Record<string, unknown> {
  return mapEntries(source, (key, value) => {
    if (key === "content") return stripMedia(value);
    return key === "data" && typeof value === "string" ? value : redact(value, key);
  });
}

/** Inside media: every string that isn't descriptive is replaced, at any depth. */
function redact(value: unknown, key = ""): unknown {
  if (typeof value === "string") return DESCRIPTIVE_KEYS.has(key) ? value : OMITTED;
  if (Array.isArray(value)) return value.map((item) => redact(item));
  if (!isRecord(value)) return value;
  const isFile = key === "file" || lower(value.type) === "file";
  return mapEntries(value, (childKey, child) => {
    if (childKey === "source" && isRecord(child) && isTextSource(child)) {
      return stripTextSource(child);
    }
    // Text already extracted from a file is ordinary text.
    if (isFile && (childKey === "content" || childKey === "text")) return stripMedia(child);
    return redact(child, childKey);
  });
}

/** Finds media at any depth (tool results nest it). Text and tool arguments stay as they were. */
function stripMedia(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripMedia);
  if (!isRecord(value)) return value;
  const type = lower(value.type);
  const mime = mimeOf(value);
  const bareBytes = typeof value.data === "string" && mime !== "" && !mime.startsWith("text/");
  if (MEDIA_TYPES.has(type) || bareBytes) return redact(value);
  return mapEntries(value, (key, child) => {
    if (key === "arguments" || (key === "input" && TOOL_CALL_TYPES.has(type))) return child;
    if (key === "source" && isRecord(child)) {
      if (isTextSource(child)) return stripTextSource(child);
      if (isMediaSource(child)) return redact(child, key);
    }
    if (MEDIA_KEYS.has(key) || (MEDIA_OBJECT_KEYS.has(key) && isRecord(child))) {
      return redact(child, key);
    }
    return stripMedia(child);
  });
}

function trimTools(tools: unknown): Record<string, unknown>[] {
  if (!Array.isArray(tools)) return [];
  return tools.map((tool) =>
    Object.fromEntries(
      Object.entries(isRecord(tool) ? tool : {})
        .filter(([key]) => TOOL_FIELDS.has(key))
        .map(([key, value]) => [key, key === "tools" ? trimTools(value) : value])
    )
  );
}

/** Responses `input` items and messages can declare tools of their own. */
function trimItemTools(item: unknown): unknown {
  return isRecord(item) && "tools" in item ? { ...item, tools: trimTools(item.tools) } : item;
}

export function buildRouteBody(body: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of ROUTED_PARAMS) {
    if (body[key] !== undefined) out[key] = body[key];
  }
  if ("tools" in out) out.tools = trimTools(out.tools);
  for (const key of ["messages", "input"]) {
    const value = out[key];
    if (value !== undefined) {
      out[key] = Array.isArray(value) ? value.map(trimItemTools) : trimItemTools(value);
    }
  }
  for (const key of ["messages", "input", "system", "instructions"]) {
    if (key in out) out[key] = stripMedia(out[key]);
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
