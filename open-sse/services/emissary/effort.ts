/** Puts Emissary's effort into a client body, in place of the client's own. */
import type { EmissaryEffort } from "./client.ts";

function record(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** The same body when there is no effort, else a changed copy. */
export function applyEmissaryEffort(
  body: Record<string, unknown>,
  effort: EmissaryEffort | null,
  sourceFormat: string | null,
  targetFormat: string
): Record<string, unknown> {
  if (!effort) return body;
  const next = { ...body };
  // The client's effort under another name would compete with this one.
  for (const field of ["effort", "reasoning_effort", "reasoningEffort"]) delete next[field];
  if (sourceFormat === "openai-responses" || record(next.reasoning)?.effort !== undefined) {
    next.reasoning = { ...record(next.reasoning), effort };
  }
  if (sourceFormat === "openai-responses") return next;
  if (sourceFormat !== "claude") return { ...next, reasoning_effort: effort };

  next.output_config = { ...record(next.output_config), effort };
  // Claude takes a budget and an effort together. Elsewhere the budget would win.
  if (targetFormat !== "claude" && record(next.thinking)?.budget_tokens !== undefined) {
    next.thinking = { type: "adaptive" };
  }
  return next;
}
