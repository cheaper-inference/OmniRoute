/**
 * Opt-in switch for the Gemini Web thinking levels (#22415). The rows and labels of the
 * level menu (open-sse/executors/gemini-web/modeSelection.ts) have not been checked against
 * a live Gemini Web account yet, and a level that cannot be confirmed is refused. With the
 * switch off, the requested effort is handled as before.
 */
export const GEMINI_WEB_THINKING_LEVELS_ENV = "OMNIROUTE_GEMINI_WEB_THINKING_LEVELS_ENABLED";

export function isGeminiWebThinkingLevelsEnabled(): boolean {
  const raw =
    typeof process === "undefined" ? undefined : process.env?.[GEMINI_WEB_THINKING_LEVELS_ENV];
  return ["1", "true", "yes"].includes(raw?.trim().toLowerCase() ?? "");
}
