// #24233: these OpenRouter models accept chat-shaped requests but return only tool
// calls, never a final text answer. They remain directly addressable; automatic
// candidate discovery must not select them for an open-ended agent turn.
// Sources: https://openrouter.ai/scaledown/toolcall%3Afree and
// https://openrouter.ai/scaledown/toolcall-fast%3Afree
const OPENROUTER_TOOL_CALL_ONLY_MODELS = new Set([
  "scaledown/toolcall:free",
  "scaledown/toolcall-20261201:free",
  "scaledown/toolcall-fast",
  "scaledown/toolcall-fast:free",
]);
// Kilo Code lists the same model. Its docs do not describe it; the model's maker does:
// https://docs.scaledown.ai/api-reference/toolcall
const KILOCODE_TOOL_CALL_ONLY_MODELS = new Set(["scaledown/toolcall:free"]);

export function isKnownToolCallOnlyModel(providerId: string, modelId: string): boolean {
  if (providerId === "kilocode") return KILOCODE_TOOL_CALL_ONLY_MODELS.has(modelId);
  return providerId === "openrouter" && OPENROUTER_TOOL_CALL_ONLY_MODELS.has(modelId);
}
