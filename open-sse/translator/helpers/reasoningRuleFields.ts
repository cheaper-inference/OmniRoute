type JsonRecord = Record<string, unknown>;

function record(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Their converters build a new body from `generationConfig` and drop the top-level effort. */
const REBUILT_FORMATS = new Set(["gemini", "antigravity"]);
const CLIENT_THINKING_KEYS = [
  "thinkingLevel",
  "thinking_level",
  "thinkingBudget",
  "thinking_budget",
];

/** True when the client, or the alias override, made its own choice. Turning thinking off counts. */
function choseEffort(source: JsonRecord): boolean {
  if (source.reasoningEffortOverride !== undefined) return true;
  const request = record(source.request) ? source.request : source;
  const config = record(request.generationConfig) && request.generationConfig.thinkingConfig;
  return record(config) && CLIENT_THINKING_KEYS.some((key) => config[key] !== undefined);
}

/**
 * Put a reasoning rule's effort back on a converted Gemini or Antigravity body. A forced effort
 * replaces the client's. A default one fills in only for a client that made no choice.
 */
export function keepRuleEffort(
  converted: JsonRecord,
  source: JsonRecord,
  sourceFormat: string,
  rule: JsonRecord | undefined
): JsonRecord {
  if (!REBUILT_FORMATS.has(sourceFormat) || !rule?.id || !rule.targetEffort) return converted;
  if (rule.effortMode === "force" || (rule.effortMode === "default" && !choseEffort(source))) {
    converted.reasoning_effort = rule.targetEffort;
  }
  return converted;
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
