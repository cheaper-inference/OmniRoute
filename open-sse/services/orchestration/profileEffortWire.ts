import { isAntigravityLiteralTierModelId } from "../../utils/antigravityLiteralModelIds.ts";

export type SerializedProfileEffort = Readonly<{
  parameter: string;
  value: string | number;
}>;

export function effortRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function readAntigravityLiteralTier(provider: string, model: string): string | null {
  if (
    !isAntigravityLiteralTierModelId(provider, model) &&
    !(
      ["antigravity", "agy", "ag"].includes(provider) &&
      /^(?:gemini-4-(?:argon|carbon|hydrogen|neon)|gemini-3\.8-flash|gpt-oss-120b)-(?:tiered-)?(?:low|medium|high|xhigh)$/.test(
        model
      )
    )
  )
    return null;
  return model.slice(model.lastIndexOf("-") + 1);
}

function effortParameter(parameter: string, value: unknown): SerializedProfileEffort | null {
  if (typeof value === "string" && /^[a-z0-9_-]{1,48}$/i.test(value)) return { parameter, value };
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= -1)
    return { parameter, value };
  return null;
}

function readSystemDirectiveEffort(messages: unknown): SerializedProfileEffort | null {
  if (!Array.isArray(messages)) return null;
  for (const raw of [...messages].reverse()) {
    const message = effortRecord(raw);
    if (message.role !== "system") continue;
    const field = effortParameter(
      "messages[].output_config.effort",
      effortRecord(message.output_config).effort
    );
    if (field) return field;
  }
  return null;
}

/** Read only serialized reasoning controls, with no inference about the provider's execution. */
export function readSerializedProfileEffort(
  provider: string,
  model: string,
  value: unknown
): SerializedProfileEffort | null {
  const body = effortRecord(value);
  const request = effortRecord(body.request);
  const wrapped = Object.keys(request).length > 0;
  const wire = wrapped ? request : body;
  const generation = effortRecord(wire.generationConfig ?? wire.generation_config);
  const thinking = effortRecord(generation.thinkingConfig ?? generation.thinking_config);
  const prefix = wrapped ? "request." : "";
  const wireModel = typeof body.model === "string" ? body.model : model;
  const literal = readAntigravityLiteralTier(provider, wireModel);
  if (literal) return effortParameter("model", wireModel);
  const claudeThinking = effortRecord(wire.thinking);
  return (
    readSystemDirectiveEffort(wire.messages) ??
    effortParameter("output_config.effort", effortRecord(wire.output_config).effort) ??
    effortParameter("reasoning.effort", effortRecord(wire.reasoning).effort) ??
    effortParameter("reasoning_effort", wire.reasoning_effort) ??
    effortParameter(
      `${prefix}generationConfig.thinkingConfig.thinkingLevel`,
      thinking.thinkingLevel
    ) ??
    effortParameter(
      `${prefix}generationConfig.thinkingConfig.thinkingBudget`,
      thinking.thinkingBudget
    ) ??
    effortParameter("thinking.budget_tokens", claudeThinking.budget_tokens) ??
    effortParameter("thinking.type", claudeThinking.type)
  );
}
