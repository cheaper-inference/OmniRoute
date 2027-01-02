/**
 * DashScope (Alibaba Model Studio / Qwen Cloud) request shaping for the OpenAI-compatible
 * endpoint, following Qwen Code 0.29.4 (`provider/dashscope.ts`, `pipeline.ts`). Qwen models only:
 *  - a request that asks for reasoning gets top-level `enable_thinking: true`; DashScope returns
 *    no `reasoning_content` without it;
 *  - `tool_choice` "required" or an object is dropped while thinking is on; DashScope answers
 *    400 to that pair.
 * The Token Plan also loses the fields that some of its models refuse, over every protocol.
 */

const TOKEN_PLAN = "qwen-cloud-token-plan";
const DASHSCOPE_PROVIDERS = new Set(["alibaba", "alibaba-cn", "qwen-cloud", TOKEN_PLAN]);

/** Token Plan models that answer 400 to disabled thinking, listed in the catalog or not. */
const ALWAYS_REASONING_MODELS = new Set(["glm-5.4", "glm-5.3"]);

type Body = Record<string, unknown>;
type CredentialsLike = { providerSpecificData?: unknown } | null | undefined;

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

/** Whether this request goes out over a protocol other than Chat Completions. */
function usesOtherProtocol(credentials: CredentialsLike): boolean {
  const data = credentials?.providerSpecificData;
  return isRecord(data) && !!data.targetFormat && data.targetFormat !== "openai";
}

/**
 * Drop what a Token Plan model answers with 400 (checked with a key on 2027-01-02): `auto` takes no
 * `tool_choice` and no thinking budget, and the GLM models that always reason cannot turn it off.
 */
function withoutTokenPlanRejections(model: string, body: Body): Body {
  const wireModel = String(body.model ?? model ?? "");
  const out: Body = { ...body };
  const thinking = isRecord(out.thinking) ? out.thinking : null;
  if (wireModel === "auto") {
    delete out.tool_choice;
    if (thinking && "budget_tokens" in thinking) out.thinking = { type: thinking.type };
  }
  if (thinking?.type === "disabled" && ALWAYS_REASONING_MODELS.has(wireModel)) delete out.thinking;
  return out;
}

/** The switch and the limits of Chat Completions for a Qwen model. */
function shapeQwenChat(model: string, body: Body): Body {
  const out: Body = { ...body };
  // A tiered model takes reasoning_effort on its own; the on/off switch is for the others.
  const effort = requestedEffort(out);
  if (out.enable_thinking === undefined && !isTieredEffortModel(model) && effort !== null) {
    if (effort !== "none") out.enable_thinking = true;
  }
  const toolChoice = out.tool_choice;
  if (thinkingIsOn(out) && (toolChoice === "required" || isRecord(toolChoice))) {
    delete out.tool_choice;
  }
  return out;
}

export function applyDashScopeRequestShape(
  provider: string,
  model: string,
  body: unknown,
  credentials?: CredentialsLike
): unknown {
  if (!DASHSCOPE_PROVIDERS.has(provider) || !isRecord(body)) return body;
  const isTokenPlan = provider === TOKEN_PLAN;
  const accepted = isTokenPlan ? withoutTokenPlanRejections(model, body) : body;
  // The rest is for Chat Completions. The Token Plan also speaks Responses and Anthropic.
  if (isTokenPlan && usesOtherProtocol(credentials)) return accepted;
  const wireModel = String(accepted.model ?? model ?? "").toLowerCase();
  return wireModel.startsWith("qwen") ? shapeQwenChat(wireModel, accepted) : accepted;
}
