type JsonRecord = Record<string, unknown>;

// OpenAI accepts at most 4 stop sequences; Gemini accepts 5.
const OPENAI_MAX_STOP = 4;

/** The stop list a Gemini-format translator already filtered, cut to what OpenAI accepts. */
export function capOpenAiStop(stop: string[]): string[] {
  return stop.slice(0, OPENAI_MAX_STOP);
}

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

/** Gemini `functionCallingConfig` to an OpenAI `tool_choice`. `AUTO`/`VALIDATED` are the OpenAI default. */
function geminiToolChoice(toolConfig: unknown): unknown {
  const config = asRecord(asRecord(toolConfig)?.functionCallingConfig);
  const mode = typeof config?.mode === "string" ? config.mode.toUpperCase() : "";
  if (mode === "NONE") return "none";
  if (mode !== "ANY") return undefined;
  const names = Array.isArray(config?.allowedFunctionNames) ? config.allowedFunctionNames : [];
  // shortcut: OpenAI names one function; a longer allow-list becomes "required", upgrade to allowed_tools if needed.
  return names.length === 1 && typeof names[0] === "string"
    ? { type: "function", function: { name: names[0] } }
    : "required";
}

/**
 * Forward `toolConfig` as `tool_choice` onto an OpenAI request. Only set when the request has
 * tools. `ANY` with several allowed names also narrows `tools` to those names, as the /v1beta
 * converter does; when none of the names is declared, the tools stay and no `tool_choice` is set.
 */
export function applyGeminiToolChoice(
  result: JsonRecord & { tools?: unknown[] },
  toolConfig: unknown
): void {
  if (!result.tools?.length) return;
  const choice = geminiToolChoice(toolConfig);
  if (choice === undefined) return;
  if (choice === "required") {
    const config = asRecord(asRecord(toolConfig)?.functionCallingConfig);
    const names = Array.isArray(config?.allowedFunctionNames) ? config.allowedFunctionNames : [];
    if (names.length > 1) {
      const allowed = result.tools.filter((tool) =>
        names.includes((tool as { function?: { name?: unknown } }).function?.name)
      );
      if (allowed.length === 0) return;
      result.tools = allowed;
    }
  }
  result.tool_choice = choice;
}
