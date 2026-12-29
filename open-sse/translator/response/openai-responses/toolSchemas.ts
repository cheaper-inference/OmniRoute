// Pure, stateless helper: build a Map<toolName, parametersSchema> from a request body's
// `tools[]` (Chat Completions `{type:"function",function:{name,parameters}}` shape or
// Responses API `{type:"function",name,parameters}` shape). Used to thread each tool's
// JSON Schema into response-side normalization (#6951 — stripEmptyOptionalToolArgs) so
// it can be schema-aware instead of allowlist-only. No stream state, no host import.

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function asRecord(value: unknown): JsonRecord | null {
  return isRecord(value) ? value : null;
}

export function extractToolSchemaMap(body: unknown): Map<string, JsonRecord> | null {
  if (!isRecord(body)) return null;
  const rawTools = body.tools;
  if (!Array.isArray(rawTools)) return null;
  const tools: unknown[] = rawTools;

  const map = new Map<string, JsonRecord>();
  for (const tool of tools) {
    if (!isRecord(tool)) continue;
    const fn = asRecord(tool.function);
    const name = (
      typeof fn?.name === "string" ? fn.name : typeof tool.name === "string" ? tool.name : ""
    ).trim();
    if (!name) continue;
    const schema = asRecord(fn?.parameters ?? tool.parameters ?? tool.input_schema);
    if (schema) map.set(name, schema);
  }
  return map.size > 0 ? map : null;
}
