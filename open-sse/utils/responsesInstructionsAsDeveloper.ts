import { FORMATS } from "../translator/formats.ts";
import { getResponsesSubpath } from "../executors/codex/responsesSubpath.ts";

/**
 * GPT-6.2 never caches a Responses request's top-level `instructions`; the same text as the leading
 * developer message of `input` caches. The Chat/Messages translator and this pass share one target
 * test. Two providers do their own move and are not here: codex (restoreHoistedInstructionsToInput)
 * and openai (the default executor's hoistOpenAIResponsesInstructionsToInput, which also covers
 * `/responses/compact`). One implementation per provider: this pass serves the two Copilot routes.
 */
const PROVIDERS = new Set(["github", "ghe-copilot"]);

type Body = Record<string, unknown>;

export function sendsInstructionsAsDeveloper(provider: unknown, model: unknown): boolean {
  if (typeof provider !== "string" || !PROVIDERS.has(provider)) return false;
  // A provider-prefixed id ("ghe-copilot/gpt-6.1-sol") is still the same model.
  return typeof model === "string" && /^gpt-/i.test(model.slice(model.lastIndexOf("/") + 1).trim());
}

function inputItems(input: unknown): unknown[] {
  if (Array.isArray(input)) return [...input];
  if (typeof input !== "string" || !input) return [];
  return [{ type: "message", role: "user", content: [{ type: "input_text", text: input }] }];
}

// shortcut: only a leading run of additional_tools stays first; upgrade if upstream asks for more.
function insertAfterLeadingTools(items: unknown[], item: unknown): void {
  let at = 0;
  while ((items[at] as Body | undefined)?.type === "additional_tools") at += 1;
  items.splice(at, 0, item);
}

/**
 * Move the top-level `instructions` of an OpenAI-Responses body to a leading developer message in
 * `input`. Runs after the global system prompt wrapped `instructions`, so prefix/suffix travel with it.
 * Left alone: other targets, `/responses/compact` (and any other Responses subpath), a chain that
 * carries `previous_response_id` (the stored history would gain one developer item per turn),
 * empty instructions and a body with no `input` to cache.
 */
export function moveResponsesInstructionsToDeveloper<T>(
  body: T,
  opts: { provider?: unknown; model?: unknown; targetFormat?: unknown; endpoint?: unknown }
): T {
  const record = body as Body | null;
  const applies =
    opts.targetFormat === FORMATS.OPENAI_RESPONSES &&
    sendsInstructionsAsDeveloper(opts.provider, opts.model) &&
    !!record &&
    typeof record === "object" &&
    !Array.isArray(record) &&
    typeof record.instructions === "string" &&
    record.instructions.trim() !== "" &&
    !record.previous_response_id &&
    !getResponsesSubpath(opts.endpoint);
  if (!applies) return body;
  const items = inputItems(record.input);
  if (items.length === 0) return body;
  insertAfterLeadingTools(items, {
    type: "message",
    role: "developer",
    content: [{ type: "input_text", text: record.instructions }],
    status: "completed",
  });
  // Same key order as the client's body: `input` keeps its slot, `instructions` leaves.
  const out: Body = {};
  for (const [key, value] of Object.entries(record)) {
    if (key !== "instructions") out[key] = key === "input" ? items : value;
  }
  return out as T;
}
