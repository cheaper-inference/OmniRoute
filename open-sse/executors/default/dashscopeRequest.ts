/**
 * DashScope (Alibaba Model Studio / Qwen Cloud) request shaping for the OpenAI-compatible
 * endpoint, following Qwen Code 0.29.4 (`provider/dashscope.ts`, `pipeline.ts`). Qwen models only:
 *  - a request that asks for reasoning gets top-level `enable_thinking: true`; DashScope returns
 *    no `reasoning_content` without it;
 *  - `tool_choice` "required" or an object is dropped while thinking is on; DashScope answers
 *    400 to that pair.
 */

const DASHSCOPE_PROVIDERS = new Set([
  "alibaba",
  "alibaba-cn",
  "qwen-cloud",
  "qwen-cloud-token-plan",
]);

type Body = Record<string, unknown>;

export const isDashScopeProvider = (provider: string): boolean => DASHSCOPE_PROVIDERS.has(provider);

const isRecord = (v: unknown): v is Body => !!v && typeof v === "object" && !Array.isArray(v);

/** Models that take the tiered `reasoning_effort` field instead of the on/off switch. */
const isTieredEffortModel = (model: string): boolean =>
  model.startsWith("qwen3.8-max") ||
  model.startsWith("qwen-latest-series-invite-") ||
  model.startsWith("qwen4");

function requestedEffort(body: Body): string | null {
  const direct = body.reasoning_effort;
  const nested = isRecord(body.reasoning) ? body.reasoning.effort : undefined;
  const effort = typeof direct === "string" ? direct : typeof nested === "string" ? nested : null;
  return effort ? effort.trim().toLowerCase() : null;
}

function thinkingIsOn(body: Body): boolean {
  if (body.enable_thinking === true) return true;
  if (body.enable_thinking === false) return false;
  const effort = requestedEffort(body);
  return effort !== null && effort !== "none";
}

export function applyDashScopeRequestShape(
  provider: string,
  model: string,
  body: unknown
): unknown {
  if (!isDashScopeProvider(provider) || !isRecord(body)) return body;
  const wireModel = String(body.model ?? model ?? "").toLowerCase();
  if (!wireModel.startsWith("qwen")) return body;

  const out: Body = { ...body };
  // A tiered model takes reasoning_effort on its own; the on/off switch is for the others.
  const effort = requestedEffort(out);
  if (out.enable_thinking === undefined && !isTieredEffortModel(wireModel) && effort !== null) {
    if (effort !== "none") out.enable_thinking = true;
  }
  const toolChoice = out.tool_choice;
  if (thinkingIsOn(out) && (toolChoice === "required" || isRecord(toolChoice))) {
    delete out.tool_choice;
  }
  return out;
}
