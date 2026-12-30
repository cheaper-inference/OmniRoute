/**
 * `response_format.json_schema` for an upstream that cannot take it: the schema goes into the
 * system prompt and the request asks for `json_object`. Used before the send
 * (`DefaultExecutor.applyJsonSchemaFallback`) and by the retry after a refusal.
 */
type JsonRecord = Record<string, unknown>;

/** The name in `X-OmniRoute-Dropped-Fields` when a retry moved the schema into the prompt. */
export const MOVED_SCHEMA_FIELD = "response_format.json_schema";

/** `messages` with the JSON instruction added. The caller's message objects are not changed. */
export function addJsonSchemaPrompt(source: unknown, schema: unknown): JsonRecord[] {
  const schemaJson = schema ? JSON.stringify(schema, null, 2) : null;
  const prompt =
    schemaJson !== null
      ? `You must respond with valid JSON that strictly follows this JSON schema:\n\`\`\`json\n${schemaJson}\n\`\`\`\nRespond ONLY with the JSON object, no other text and no markdown code fences.`
      : "You must respond with valid JSON only (a single JSON object), no other text and no markdown code fences.";

  const messages: JsonRecord[] = Array.isArray(source)
    ? (source as JsonRecord[]).map((m) => ({ ...m }))
    : [];
  const sys = messages.find((m) => m.role === "system");
  if (sys) {
    if (typeof sys.content === "string") {
      sys.content = `${sys.content}\n\n${prompt}`;
    } else if (Array.isArray(sys.content)) {
      sys.content = [...sys.content, { type: "text", text: `\n\n${prompt}` }];
    }
  } else {
    messages.unshift({ role: "system", content: prompt });
  }
  return messages;
}

/** Rewrite a Chat body in place; false when it has no schema and messages to move it into. */
export function moveJsonSchemaToPrompt(record: JsonRecord): boolean {
  const format = record.response_format as
    { type?: unknown; json_schema?: { schema?: unknown } } | undefined;
  const schema = format?.type === "json_schema" ? format.json_schema?.schema : undefined;
  if (!schema || !Array.isArray(record.messages)) return false;
  record.messages = addJsonSchemaPrompt(record.messages, schema);
  record.response_format = { type: "json_object" };
  return true;
}
