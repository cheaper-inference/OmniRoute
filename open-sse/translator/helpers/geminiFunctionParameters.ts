import { OBJECT_VALUED_SCHEMA_KEYWORDS } from "./geminiToolsSanitizer.ts";

// Gemini `FunctionDeclaration` carries its argument schema in one of two fields:
//   - `parameters`           — the OpenAPI-subset `Schema` object (original field)
//   - `parametersJsonSchema` — plain JSON Schema (newer field; sent e.g. by Antigravity CLI)
// The API treats them as mutually exclusive. Translators that only read `parameters` turn a
// `parametersJsonSchema`-only declaration into an empty schema, so the model never sees the
// arguments and fills them wrongly.
//
// When both are present `parameters` wins: it is what these translators always used, so
// existing clients keep exactly the same output. `parametersJsonSchema` is returned as-is
// (same reference, never mutated) — it is already standard JSON Schema, which is what OpenAI
// function `parameters` expect, so `$defs`, `anyOf`, `additionalProperties` etc. survive.
//
// https://ai.google.dev/api/caching#FunctionDeclaration
//
// `parameters` is the OpenAPI-subset `Schema`: upper-case types (`OBJECT`, `STRING`, …),
// `nullable` and `propertyOrdering` are legal there but rejected by OpenAI/Anthropic tool
// schemas, so it is normalized to JSON Schema on the way out (a fresh object; the input is
// never mutated). An empty or type-less root becomes a valid `object` schema.
export function geminiFunctionParameters(declaration: unknown): unknown {
  if (!declaration || typeof declaration !== "object") return undefined;
  const { parameters, parametersJsonSchema } = declaration as {
    parameters?: unknown;
    parametersJsonSchema?: unknown;
  };
  if (parameters !== undefined && parameters !== null) {
    return normalizeGeminiRootSchema(parameters);
  }
  return parametersJsonSchema ?? undefined;
}

type JsonSchema = Record<string, unknown>;

const SCHEMA_MAP_KEYS = new Set(["properties", "$defs", "definitions"]);
const SUBSCHEMA_KEYS = new Set(["items", "prefixItems", "anyOf", "oneOf", "allOf", "not"]);

function isPlainObject(value: unknown): value is JsonSchema {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function lowerType(type: unknown): unknown {
  if (typeof type === "string") return type.toLowerCase();
  if (Array.isArray(type)) return type.map((t) => (typeof t === "string" ? t.toLowerCase() : t));
  return type;
}

function withNull(type: unknown): unknown {
  if (typeof type === "string") return type === "null" ? type : [type, "null"];
  if (Array.isArray(type)) return type.includes("null") ? type : [...type, "null"];
  return type;
}

function normalizeSchemaEntry(key: string, value: unknown): unknown {
  if (key === "type") return lowerType(value);
  if (SCHEMA_MAP_KEYS.has(key) && isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([name, sub]) => [name, normalizeGeminiSchema(sub)])
    );
  }
  if (SUBSCHEMA_KEYS.has(key) || (key === "additionalProperties" && isPlainObject(value))) {
    return normalizeGeminiSchema(value);
  }
  return Array.isArray(value) ? value.slice() : value;
}

/** OpenAPI-subset Gemini schema -> JSON Schema, recursively. Property names are kept. */
export function normalizeGeminiSchema(schema: unknown): unknown {
  if (Array.isArray(schema)) return schema.map(normalizeGeminiSchema);
  if (!isPlainObject(schema)) return schema;
  const out: JsonSchema = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === "propertyOrdering" || key === "nullable") continue;
    out[key] = normalizeSchemaEntry(key, value);
  }
  if (schema.nullable === true && out.type !== undefined) out.type = withNull(out.type);
  return out;
}

/**
 * A typeless root without `properties` may be a bare property map (`{ action: {...} }`).
 * Move every object-valued key that is not a JSON Schema keyword under `properties`, the
 * same recovery toGeminiParametersSchema applies, before the root defaults are added.
 */
function liftBarePropertyMap(root: JsonSchema): JsonSchema {
  if (root.type !== undefined || root.properties !== undefined) return root;
  if (root.anyOf !== undefined || root.oneOf !== undefined || root.allOf !== undefined) return root;
  const schema: JsonSchema = {};
  const properties: JsonSchema = {};
  for (const [key, value] of Object.entries(root)) {
    if (isPlainObject(value) && !OBJECT_VALUED_SCHEMA_KEYWORDS.has(key) && !key.startsWith("x-")) {
      properties[key] = value;
    } else {
      schema[key] = value;
    }
  }
  return Object.keys(properties).length > 0 ? { ...schema, type: "object", properties } : root;
}

function normalizeGeminiRootSchema(parameters: unknown): unknown {
  if (!isPlainObject(parameters)) return parameters;
  const root = normalizeGeminiSchema(liftBarePropertyMap(parameters)) as JsonSchema;
  if (Object.keys(root).length === 0) return { type: "object", properties: {} };
  if (!root.type && !root.anyOf && !root.oneOf && !root.allOf) root.type = "object";
  if (root.type === "object" && !root.properties) root.properties = {};
  return root;
}

// Same split for structured output: `generationConfig.responseSchema` (OpenAPI-subset) vs
// `generationConfig.responseJsonSchema` (plain JSON Schema). Same precedence and reasoning.
//
// https://ai.google.dev/api/generate-content#generationconfig
export function geminiResponseSchema(generationConfig: unknown): unknown {
  if (!generationConfig || typeof generationConfig !== "object") return undefined;
  const { responseSchema, responseJsonSchema } = generationConfig as {
    responseSchema?: unknown;
    responseJsonSchema?: unknown;
  };
  return responseSchema ?? responseJsonSchema ?? undefined;
}
