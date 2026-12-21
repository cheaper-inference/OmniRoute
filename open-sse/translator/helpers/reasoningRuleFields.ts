type JsonRecord = Record<string, unknown>;

function record(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Remove routing-rule effort carriers after conversion to Chat Completions. */
export function stripRuleEffortFieldsForChat(input: JsonRecord): JsonRecord {
  const body = { ...input };
  if (record(body.output_config)) {
    const output = { ...body.output_config };
    delete output.effort;
    if (Object.keys(output).length) body.output_config = output;
    else delete body.output_config;
  }
  // Preserve other reasoning options already supported by compatible providers.
  if (record(body.reasoning) && Object.keys(body.reasoning).every((key) => key === "effort")) {
    delete body.reasoning;
  }
  return body;
}
