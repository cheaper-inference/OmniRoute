/**
 * Lowercase JSON Schema `type` values (including array-form entries) in tool
 * parameter schemas before they reach strict OpenAI-compatible validators.
 *
 * Operates copy-on-write: frozen caller-owned schemas are replaced with fresh
 * objects instead of mutating the input in place.
 */
type SchemaRecord = Record<string, unknown>;
type SchemaResult = { value: unknown; changed: boolean };

const LIST_KEYS = ["anyOf", "oneOf", "allOf", "prefixItems"] as const;
const MAP_KEYS = ["properties", "patternProperties", "$defs", "definitions", "dependentSchemas"] as const;
const SINGLE_KEYS = [
  "additionalProperties",
  "contains",
  "not",
  "if",
  "then",
  "else",
  "unevaluatedItems",
  "unevaluatedProperties",
  "propertyNames",
  "additionalItems",
  "contentSchema",
] as const;

function isRecord(value: unknown): value is SchemaRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function lowerType(value: unknown): SchemaResult {
  if (typeof value === "string") {
    const lowered = value.toLowerCase();
    return { value: lowered, changed: lowered !== value };
  }
  if (!Array.isArray(value)) return { value, changed: false };
  const lowered = value.map((entry) => (typeof entry === "string" ? entry.toLowerCase() : entry));
  return { value: lowered, changed: lowered.some((entry, index) => entry !== value[index]) };
}

function normalizeList(value: unknown, depth: number): SchemaResult {
  if (!Array.isArray(value)) return { value, changed: false };
  let changed = false;
  const items = value.map((entry) => {
    const result = normalizeSchema(entry, depth + 1);
    if (result.changed) changed = true;
    return result.value;
  });
  return changed ? { value: items, changed: true } : { value, changed: false };
}

function normalizeMap(value: unknown, depth: number): SchemaResult {
  if (!isRecord(value)) return { value, changed: false };
  let changed = false;
  const result: SchemaRecord = {};
  for (const [key, entry] of Object.entries(value)) {
    const normalized = normalizeSchema(entry, depth + 1);
    result[key] = normalized.value;
    if (normalized.changed) changed = true;
  }
  return changed ? { value: result, changed: true } : { value, changed: false };
}

function normalizeItems(value: unknown, depth: number): SchemaResult {
  if (Array.isArray(value)) return normalizeList(value, depth);
  return normalizeSchema(value, depth + 1);
}

function applyKeyGroup(
  record: SchemaRecord,
  next: SchemaRecord,
  keys: readonly string[],
  normalize: (value: unknown, depth: number) => SchemaResult,
  depth: number,
  step: number
): boolean {
  let changed = false;
  for (const key of keys) {
    if (!(key in record)) continue;
    const result = normalize(record[key], depth + step);
    if (result.changed) {
      next[key] = result.value;
      changed = true;
    }
  }
  return changed;
}

function normalizeChildren(record: SchemaRecord, depth: number): { next: SchemaRecord; changed: boolean } {
  const next: SchemaRecord = { ...record };
  let changed = false;
  if (applyKeyGroup(record, next, LIST_KEYS, normalizeList, depth, 0)) changed = true;
  if (applyKeyGroup(record, next, MAP_KEYS, normalizeMap, depth, 0)) changed = true;
  if (applyKeyGroup(record, next, SINGLE_KEYS, normalizeSchema, depth, 0)) changed = true;
  if ("items" in record) {
    const result = normalizeItems(record.items, depth);
    if (result.changed) {
      next.items = result.value;
      changed = true;
    }
  }
  return { next, changed };
}

function normalizeSchema(node: unknown, depth: number): SchemaResult {
  if (!isRecord(node) || depth > 32) return { value: node, changed: false };
  const type = lowerType(node.type);
  const children = normalizeChildren(node, depth);
  if (!type.changed && !children.changed) return { value: node, changed: false };
  const next = children.changed ? children.next : { ...node };
  if (type.changed) next.type = type.value;
  return { value: next, changed: true };
}

function normalizeDeclaration(declaration: unknown): { value: unknown; changed: boolean } {
  if (!isRecord(declaration)) return { value: declaration, changed: false };
  const result = normalizeSchema(declaration.parameters, 0);
  if (!result.changed) return { value: declaration, changed: false };
  return { value: { ...declaration, parameters: result.value }, changed: true };
}

function normalizeTool(tool: unknown): unknown {
  if (!isRecord(tool)) return tool;
  const next: SchemaRecord = { ...tool };
  let changed = false;
  if (isRecord(tool.function)) {
    const result = normalizeSchema(tool.function.parameters, 0);
    if (result.changed) {
      next.function = { ...tool.function, parameters: result.value };
      changed = true;
    }
  }
  const flat = normalizeSchema(tool.parameters, 0);
  if (flat.changed) {
    next.parameters = flat.value;
    changed = true;
  }
  if (Array.isArray(tool.functionDeclarations)) {
    next.functionDeclarations = tool.functionDeclarations.map((declaration) => {
      const result = normalizeDeclaration(declaration);
      if (result.changed) changed = true;
      return result.value;
    });
  }
  return changed ? next : tool;
}

export function normalizeToolSchemaTypes<T extends Record<string, unknown>>(body: T): T {
  if (!isRecord(body) || !Array.isArray(body.tools)) return body;
  let changed = false;
  const tools = body.tools.map((tool) => {
    const result = normalizeTool(tool);
    if (result !== tool) changed = true;
    return result;
  });
  return changed ? ({ ...body, tools } as T) : body;
}
