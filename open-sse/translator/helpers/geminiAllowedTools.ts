type ToolRecord = Record<string, unknown>;

function toolName(value: unknown): string {
  if (!value || typeof value !== "object") return "";
  const record = value as ToolRecord;
  const fn = record.function as ToolRecord | null | undefined;
  const name = fn?.name ?? record.name;
  return typeof name === "string" ? name.trim() : "";
}

function allowedToolsSpec(choice: unknown): ToolRecord | null {
  if (!choice || typeof choice !== "object") return null;
  const record = choice as ToolRecord;
  if (record.type !== "allowed_tools") return null;
  return record.allowed_tools && typeof record.allowed_tools === "object"
    ? (record.allowed_tools as ToolRecord)
    : record;
}

/** `mode` of an OpenAI `allowed_tools` choice (nested or flat), or null for any other choice. */
export function allowedToolsMode(choice: unknown): string | null {
  const spec = allowedToolsSpec(choice);
  return spec ? String(spec.mode ?? "auto") : null;
}

/**
 * Narrow the client tools to the ones an `allowed_tools` choice permits. A choice that
 * matches no declared tool leaves the list unchanged, as in openai-to-claude.ts.
 */
export function filterAllowedTools<T>(tools: T, choice: unknown): T {
  const spec = allowedToolsSpec(choice);
  if (!spec || !Array.isArray(spec.tools) || !Array.isArray(tools)) return tools;
  const names = new Set(spec.tools.map(toolName));
  names.delete("");
  if (!tools.some((tool) => names.has(toolName(tool)))) return tools;
  return tools.filter((tool) => !toolName(tool) || names.has(toolName(tool))) as T;
}
