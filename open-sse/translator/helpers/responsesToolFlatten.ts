type ToolRecord = Record<string, unknown>;

function asRecord(value: unknown): ToolRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as ToolRecord) : null;
}

function trimmedName(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Copy description, parameters and strict from the nested function when the tool lacks them. */
function copyMissingNestedFields(flat: ToolRecord, nested: ToolRecord): void {
  if (flat.description === undefined && typeof nested.description === "string") {
    flat.description = nested.description;
  }
  for (const key of ["parameters", "strict"] as const) {
    if (flat[key] === undefined && nested[key] !== undefined) flat[key] = nested[key];
  }
}

/**
 * Flatten one Chat-nested function tool (`{ type, function: { name, ... } }`) into the Responses
 * shape. Anything it cannot flatten — a non-object entry, a non-function tool, a tool already
 * named at the top level, or a function tool with no name at either level — passes through
 * unchanged, so the upstream still reports a bad tool instead of it vanishing silently.
 */
function flattenFunctionTool(value: unknown): unknown {
  const tool = asRecord(value);
  if (!tool || tool.type !== "function" || trimmedName(tool.name)) return value;
  const nested = asRecord(tool.function);
  const resolvedName = trimmedName(nested?.name);
  if (!nested || !resolvedName) return value;
  const flat: ToolRecord = { ...tool, type: "function", name: resolvedName };
  delete flat.function;
  copyMissingNestedFields(flat, nested);
  return flat;
}

export function flattenResponsesFunctionTools(tools: unknown): unknown {
  return Array.isArray(tools) ? tools.map(flattenFunctionTool) : tools;
}

/** Flatten `body.tools` in place, only when the request carries a `tools` key. */
export function flattenRequestToolsInPlace(body: Record<string, unknown>): void {
  if (Object.hasOwn(body, "tools")) body.tools = flattenResponsesFunctionTools(body.tools);
}
