// Pure message/tool helpers for the OpenAI -> Kiro request translator.
// Extracted verbatim from openai-to-kiro.ts (no host imports).

export function parseToolInput(value: unknown) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value;
  }
  if (typeof value !== "string") {
    return {};
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return {};
  }

  try {
    const parsed = JSON.parse(trimmed);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function isSchemaObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeSchemaValue(key: string, value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => (isSchemaObject(item) ? normalizeKiroToolSchema(item) : item));
  }
  if (!isSchemaObject(value)) return value;
  if (key !== "properties") return normalizeKiroToolSchema(value);

  const properties: Record<string, unknown> = {};
  for (const [name, child] of Object.entries(value)) {
    properties[name] = normalizeKiroToolSchema(child);
  }
  return properties;
}

/**
 * Recursively sanitize JSON Schema for Kiro API.
 * Kiro returns 400 "Improperly formed request" if:
 * - `required` is an empty array []
 * - `additionalProperties` is present anywhere
 */
export function normalizeKiroToolSchema(schema: unknown): Record<string, unknown> {
  if (!isSchemaObject(schema)) {
    return { type: "object", properties: {} };
  }

  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(schema)) {
    // Skip empty required arrays — Kiro rejects them
    if (key === "required" && Array.isArray(value) && value.length === 0) {
      continue;
    }
    // Skip additionalProperties — Kiro doesn't support it
    if (key === "additionalProperties") {
      continue;
    }
    result[key] = normalizeSchemaValue(key, value);
  }

  return result;
}

/**
 * claude-to-openai marks a failed tool run (`tool_result.is_error`) with this line at the
 * start of the tool message, because the OpenAI tool role has no error flag.
 */
const CLAUDE_TOOL_ERROR_MARKER = /^\[tool_error: true\](?:\r?\n|$)/;

/** Split the marker off a tool message so Kiro gets `status: "error"` and the plain text. */
export function splitToolErrorMarker(content: unknown): { isError: boolean; content: unknown } {
  if (typeof content !== "string" || !CLAUDE_TOOL_ERROR_MARKER.test(content)) {
    return { isError: false, content };
  }
  return { isError: true, content: content.replace(CLAUDE_TOOL_ERROR_MARKER, "") };
}

function serializeToolBlock(block: Record<string, unknown>): string | undefined {
  if (block.type === "text" && typeof block.text === "string") return block.text;
  if (block.type === "image" || block.type === "image_url") {
    const src = block.source as Record<string, unknown> | undefined;
    const mediaType = src?.media_type ?? block.media_type ?? "image";
    return `[image: ${mediaType}]`;
  }
  try {
    const str = JSON.stringify(block);
    return str === "{}" ? undefined : str;
  } catch {
    return undefined;
  }
}

export function serializeToolResultContent(content: unknown): string {
  if (typeof content === "string") {
    return content || "(no output)";
  }
  if (!Array.isArray(content)) {
    if (content !== null && content !== undefined) {
      try {
        return JSON.stringify(content);
      } catch {
        return "(no output)";
      }
    }
    return "(no output)";
  }
  const parts: string[] = [];
  for (const block of content as Array<Record<string, unknown>>) {
    if (!block || typeof block !== "object") continue;
    const part = serializeToolBlock(block);
    if (part) parts.push(part);
  }
  return parts.join("\n") || "(no output)";
}
