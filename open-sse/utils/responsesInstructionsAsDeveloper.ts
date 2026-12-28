import { FORMATS } from "../translator/formats.ts";
import { getResponsesSubpath } from "../executors/codex/responsesSubpath.ts";

/**
 * GPT-6.2 never caches a Responses request's top-level `instructions`; the same text as the leading
 * developer message of `input` caches. The Chat/Messages translator and this pass share one target
 * test. Three providers do their own move and are not here: codex (restoreHoistedInstructionsToInput),
 * openai (the default executor's hoistOpenAIResponsesInstructionsToInput, which also covers
 * `/responses/compact`) and chatgpt (its executor calls that same hoist and keeps the tools first).
 * This pass serves only the two Copilot routes.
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

// The developer items the Chat/Messages translator made from the client's system prompt. Payload
// rules are written against `instructions`, so prepareUpstreamBody puts that prompt back there while
// the rules run and moves the result into `input` again afterwards. Tracked by the identity of the
// item's `content` array (the item itself is shallow-copied on the way): nothing is added to the
// body, and content rebuilt on the way is not found (the rules then see the body as it is).
const translatedSystemContent = new WeakSet<object>();

export function systemPromptDeveloperItem(text: string): Body {
  const item = {
    type: "message",
    role: "developer",
    content: [{ type: "input_text", text }],
    status: "completed",
  };
  translatedSystemContent.add(item.content);
  return item;
}

const itemText = (item: unknown): unknown =>
  ((item as Body | undefined)?.content as Body[] | undefined)?.[0]?.text;

/** The system-prompt item taken out of `input` for the payload rules. */
export type LiftedSystemPrompt = { at: number; item: unknown; text: string };

/**
 * Put the translator's system-prompt item of `body.input` back into `instructions` for the payload
 * rules. `translated` is the translator's own body (`body` may be a copy of it). `lifted` is null
 * when there is nothing to put back.
 */
export function liftTranslatedSystemPrompt(
  body: Body,
  translated: unknown
): { body: Body; lifted: LiftedSystemPrompt | null } {
  const source = (translated as Body | null)?.input;
  const at = Array.isArray(source)
    ? source.findIndex((item) =>
        translatedSystemContent.has((item as Body | null)?.content as object)
      )
    : -1;
  const input = body.input;
  if (at < 0 || !Array.isArray(input) || "instructions" in body) return { body, lifted: null };
  const text = itemText(input[at]);
  if (typeof text !== "string" || text !== itemText((source as unknown[])[at])) {
    return { body, lifted: null };
  }
  return {
    body: { ...body, input: input.filter((_, i) => i !== at), instructions: text },
    lifted: { at, item: input[at], text },
  };
}

/**
 * After the payload rules: a non-empty `instructions` goes back to where the item was. Text the
 * rules left alone goes back as the very item that was taken out.
 */
export function restoreTranslatedSystemPrompt(body: Body, lifted: LiftedSystemPrompt | null): Body {
  const text = body.instructions;
  if (!lifted || typeof text !== "string" || text === "" || !Array.isArray(body.input)) return body;
  const items = [...body.input];
  const item = text === lifted.text ? lifted.item : systemPromptDeveloperItem(text);
  items.splice(Math.min(lifted.at, items.length), 0, item);
  const out: Body = {};
  for (const [key, value] of Object.entries(body)) {
    if (key !== "instructions") out[key] = key === "input" ? items : value;
  }
  return out;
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
