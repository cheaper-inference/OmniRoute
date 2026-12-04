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

type SchemaNode = Record<string, unknown>;

function isSchemaNode(value: unknown): value is SchemaNode {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Whether OpenAI strict structured outputs accept this schema: every object closes
 * `additionalProperties` and lists all of its properties in `required`. Anthropic
 * allows optional properties, so a schema that is valid there can still be a 400 on
 * an OpenAI strict request; those are sent non-strict instead.
 */
export function isOpenAIStrictCompatibleSchema(schema: unknown, depth = 0): boolean {
  if (depth > 64) return false;
  if (Array.isArray(schema))
    return schema.every((s) => isOpenAIStrictCompatibleSchema(s, depth + 1));
  if (!isSchemaNode(schema)) return true;
  const properties = isSchemaNode(schema.properties) ? schema.properties : undefined;
  if (schema.type === "object" || properties) {
    if (schema.additionalProperties !== false) return false;
    const required = Array.isArray(schema.required) ? schema.required : [];
    if (properties && Object.keys(properties).some((key) => !required.includes(key))) {
      return false;
    }
  }
  const children: unknown[] = [];
  if (properties) children.push(...Object.values(properties));
  for (const key of ["items", "anyOf", "oneOf", "allOf", "prefixItems"]) {
    if (schema[key] !== undefined) children.push(schema[key]);
  }
  for (const key of ["$defs", "definitions"]) {
    if (isSchemaNode(schema[key])) children.push(...Object.values(schema[key] as SchemaNode));
  }
  return children.every((child) => isOpenAIStrictCompatibleSchema(child, depth + 1));
}
