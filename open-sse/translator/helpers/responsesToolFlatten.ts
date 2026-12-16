export function flattenResponsesFunctionTools(tools: unknown): unknown {
  if (!Array.isArray(tools)) return tools;
  const flattened = [];
  for (const value of tools) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const tool = value as Record<string, unknown>;
    if (tool.type !== "function") {
      flattened.push(tool);
      continue;
    }
    const name = typeof tool.name === "string" ? tool.name.trim() : "";
    if (name) {
      flattened.push(tool);
      continue;
    }
    const nested = tool.function;
    const nestedName =
      nested && typeof nested === "object" && !Array.isArray(nested)
        ? (nested as Record<string, unknown>).name
        : undefined;
    const resolvedName = typeof nestedName === "string" ? nestedName.trim() : "";
    if (!resolvedName || !nested || typeof nested !== "object" || Array.isArray(nested)) continue;
    const nestedRecord = nested as Record<string, unknown>;
    const flat: Record<string, unknown> = { ...tool, type: "function", name: resolvedName };
    delete flat.function;
    if (flat.description === undefined && typeof nestedRecord.description === "string") {
      flat.description = nestedRecord.description;
    }
    if (flat.parameters === undefined && nestedRecord.parameters !== undefined) {
      flat.parameters = nestedRecord.parameters;
    }
    if (flat.strict === undefined && nestedRecord.strict !== undefined) {
      flat.strict = nestedRecord.strict;
    }
    flattened.push(flat);
  }
  return flattened;
}
