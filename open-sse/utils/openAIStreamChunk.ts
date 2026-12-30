import { restoreOpenAIToolNames } from "../translator/helpers/toolCallHelper.ts";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function normalizeDeltaToolCallIds(choice: unknown): boolean {
  if (!isRecord(choice)) return false;
  const { delta } = choice;
  if (!isRecord(delta) || !isList(delta.tool_calls)) return false;
  let changed = false;
  for (const toolCall of delta.tool_calls) {
    if (isRecord(toolCall) && toolCall.id != null && typeof toolCall.id !== "string") {
      toolCall.id = String(toolCall.id);
      changed = true;
    }
  }
  return changed;
}

export function normalizeFinalOpenAIStreamChunk(
  parsed: JsonRecord,
  toolNameMap: unknown
): { changed: boolean; hasFinishReason: boolean } {
  let changed = false;
  if (parsed.id != null && typeof parsed.id !== "string") {
    parsed.id = String(parsed.id);
    changed = true;
  }

  const choices: readonly unknown[] = isList(parsed.choices) ? parsed.choices : [];
  for (const choice of choices) {
    changed = normalizeDeltaToolCallIds(choice) || changed;
  }

  changed = restoreOpenAIToolNames(parsed, toolNameMap) || changed;
  const firstChoice = choices[0];
  return { changed, hasFinishReason: isRecord(firstChoice) && Boolean(firstChoice.finish_reason) };
}
