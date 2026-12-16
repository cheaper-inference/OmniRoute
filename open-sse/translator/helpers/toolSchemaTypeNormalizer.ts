/**
 * Lowercase JSON Schema `type` values (including array-form entries) in tool
 * parameter schemas before they reach strict OpenAI-compatible validators.
 *
 * Operates copy-on-write: frozen caller-owned schemas are replaced with fresh
 * objects instead of mutating the input in place.
 */
export function normalizeToolSchemaTypes<T extends Record<string, unknown>>(body: T): T {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  if (!Array.isArray(body.tools)) return body;

  let changed = false;
  const tools = body.tools.map((tool) => {
    const nextTool = normalizeTool(tool);
    if (nextTool !== tool) changed = true;
    return nextTool;
  });
  if (!changed) return body;
  return { ...body, tools };
}

function normalizeTool(tool: unknown): unknown {
  if (!tool || typeof tool !== "object" || Array.isArray(tool)) return tool;
  const entry = tool as Record<string, unknown>;
  let changed = false;
  const next: Record<string, unknown> = { ...entry };

  if (entry.function && typeof entry.function === "object" && !Array.isArray(entry.function)) {
    const fn = entry.function as Record<string, unknown>;
    const parameters = normalizeSchema(fn.parameters, 0);
    if (parameters.changed) {
      next.function = { ...fn, parameters: parameters.value };
      changed = true;
    }
  }

  const flat = normalizeSchema(entry.parameters, 0);
  if (flat.changed) {
    next.parameters = flat.value;
    changed = true;
  }

  if (Array.isArray(entry.functionDeclarations)) {
    let declarationsChanged = false;
    const declarations = entry.functionDeclarations.map((declaration) => {
      if (!declaration || typeof declaration !== "object" || Array.isArray(declaration)) {
        return declaration;
      }
      const decl = declaration as Record<string, unknown>;
      const parameters = normalizeSchema(decl.parameters, 0);
      if (!parameters.changed) return declaration;
      declarationsChanged = true;
      return { ...decl, parameters: parameters.value };
    });
    if (declarationsChanged) {
      next.functionDeclarations = declarations;
      changed = true;
    }
  }

  return changed ? next : tool;
}

function normalizeSchema(node: unknown, depth: number): { value: unknown; changed: boolean } {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return { value: node, changed: false };
  }
  const record = node as Record<string, unknown>;
  if (depth > 32) return { value: node, changed: false };

  let changed = false;
  let type = record.type;

  if (typeof type === "string") {
    const lowered = type.toLowerCase();
    if (lowered !== type) {
      type = lowered;
      changed = true;
    }
  } else if (Array.isArray(type)) {
    const lowered = type.map((entry) =>
      typeof entry === "string" ? entry.toLowerCase() : entry
    );
    if (lowered.some((entry, index) => entry !== (type as unknown[])[index])) {
      type = lowered;
      changed = true;
    }
  }

  const normalizeChild = (value: unknown) => normalizeSchema(value, depth + 1);
  const normalizeMap = (value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    const source = value as Record<string, unknown>;
    let mapChanged = false;
    const nextMap: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(source)) {
      const result = normalizeChild(entry);
      nextMap[key] = result.value;
      if (result.changed) mapChanged = true;
    }
    return mapChanged ? nextMap : value;
  };
  const normalizeList = (value: unknown) => {
    if (!Array.isArray(value)) return value;
    let listChanged = false;
    const nextList = value.map((entry) => {
      const result = normalizeChild(entry);
      if (result.changed) listChanged = true;
      return result.value;
    });
    return listChanged ? nextList : value;
  };

  const next: Record<string, unknown> = changed ? { ...record, type } : { ...record };

  const properties = normalizeMap(record.properties);
  if (properties !== record.properties) {
    next.properties = properties;
    changed = true;
  }
  const patternProperties = normalizeMap(record.patternProperties);
  if (patternProperties !== record.patternProperties) {
    next.patternProperties = patternProperties;
    changed = true;
  }
  if (record.additionalProperties && typeof record.additionalProperties === "object" && !Array.isArray(record.additionalProperties)) {
    const result = normalizeChild(record.additionalProperties);
    if (result.changed) {
      next.additionalProperties = result.value;
      changed = true;
    }
  }
  const items = Array.isArray(record.items)
    ? normalizeList(record.items)
    : record.items && typeof record.items === "object"
      ? normalizeChild(record.items)
      : { value: record.items, changed: false };
  if (items.changed) {
    next.items = items.value;
    changed = true;
  }
  const prefixItems = normalizeList(record.prefixItems);
  if (prefixItems !== record.prefixItems) {
    next.prefixItems = prefixItems;
    changed = true;
  }
  const listKeys = ["anyOf", "oneOf", "allOf"] as const;
  for (const key of listKeys) {
    const value = normalizeList(record[key]);
    if (value !== record[key]) {
      next[key] = value;
      changed = true;
    }
  }
  const singleKeys = [
    "contains",
    "not",
    "if",
    "then",
    "else",
    "unevaluatedItems",
    "unevaluatedProperties",
  ] as const;
  for (const key of singleKeys) {
    const result = normalizeChild(record[key]);
    if (result.changed) {
      next[key] = result.value;
      changed = true;
    }
  }
  const mapKeys = ["$defs", "definitions", "dependentSchemas"] as const;
  for (const key of mapKeys) {
    const value = normalizeMap(record[key]);
    if (value !== record[key]) {
      next[key] = value;
      changed = true;
    }
  }

  return changed ? { value: next, changed: true } : { value: node, changed: false };
}
