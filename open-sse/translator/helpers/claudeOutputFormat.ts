import { z } from "zod";

const jsonOutputFormat = z.object({
  type: z.literal("json_schema"),
  schema: z.custom<Record<string, unknown>>(
    (value) => value !== null && typeof value === "object" && !Array.isArray(value)
  ),
});

export function readClaudeOutputSchema(body: {
  output_config?: { format?: unknown };
  output_format?: unknown;
}): Record<string, unknown> | undefined {
  const current = body.output_config?.format;
  const format = current === undefined ? body.output_format : current;
  if (format === undefined) return undefined;
  return jsonOutputFormat.safeParse(format).data?.schema;
}

/**
 * The system instruction that asks a Claude model for JSON, for the requests that cannot carry a
 * native output format. Null when the format asks for no JSON.
 */
export function buildClaudeJsonInstruction(type: unknown, schema: unknown): string | null {
  if (type === "json_schema" && schema) {
    const schemaJson = JSON.stringify(schema, null, 2);
    return `You must respond with valid JSON that strictly follows this JSON schema:\n\`\`\`json\n${schemaJson}\n\`\`\`\nRespond ONLY with the JSON object, no other text and no markdown code fences.`;
  }
  if (type === "json_object") {
    return "You must respond with valid JSON. Respond ONLY with a JSON object, no other text and no markdown code fences.";
  }
  return null;
}

type SchemaNode = Record<string, unknown>;

function isSchemaNode(value: unknown): value is SchemaNode {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

const NESTED_SCHEMA_KEYS = ["items", "anyOf", "oneOf", "allOf", "prefixItems"];
const SCHEMA_DEFINITION_KEYS = ["$defs", "definitions"];

function objectPropertiesOf(schema: SchemaNode): SchemaNode | undefined {
  return isSchemaNode(schema.properties) ? schema.properties : undefined;
}

/** An object schema is strict-ready when it is closed and requires every property. */
function isClosedObjectSchema(schema: SchemaNode): boolean {
  const properties = objectPropertiesOf(schema);
  if (schema.type !== "object" && !properties) return true;
  if (schema.additionalProperties !== false) return false;
  const required = Array.isArray(schema.required) ? schema.required : [];
  return Object.keys(properties ?? {}).every((key) => required.includes(key));
}

function childSchemasOf(schema: SchemaNode): unknown[] {
  const children: unknown[] = Object.values(objectPropertiesOf(schema) ?? {});
  for (const key of NESTED_SCHEMA_KEYS) {
    if (schema[key] !== undefined) children.push(schema[key]);
  }
  for (const key of SCHEMA_DEFINITION_KEYS) {
    const defs = schema[key];
    if (isSchemaNode(defs)) children.push(...Object.values(defs));
  }
  return children;
}

/**
 * Whether OpenAI strict structured outputs accept this schema: every object closes
 * `additionalProperties` and lists all of its properties in `required`. Anthropic
 * allows optional properties, so a schema that is valid there can still be a 400 on
 * an OpenAI strict request; those are sent non-strict instead.
 */
export function isOpenAIStrictCompatibleSchema(schema: unknown, depth = 0): boolean {
  if (depth > 64) return false;
  if (Array.isArray(schema)) {
    return schema.every((item) => isOpenAIStrictCompatibleSchema(item, depth + 1));
  }
  if (!isSchemaNode(schema)) return true;
  if (!isClosedObjectSchema(schema)) return false;
  return childSchemasOf(schema).every((child) => isOpenAIStrictCompatibleSchema(child, depth + 1));
}
