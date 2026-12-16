import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

/**
 * DashScope (Alibaba Model Studio / Qwen Cloud) request shaping for the OpenAI-compatible
 * endpoint, following Qwen Code 0.29.4 (`provider/dashscope.ts`, `pipeline.ts`).
 *
 * Always on (a plain correctness fix, qwen models only):
 *  - a request that asks for reasoning gets top-level `enable_thinking: true`; DashScope returns
 *    no `reasoning_content` without it;
 *  - `tool_choice` "required" or an object is dropped while thinking is on; DashScope answers
 *    400 to that pair.
 *
 * Behind DASHSCOPE_REQUEST_EXTRAS_ENABLED (default off): cache breakpoints plus the cache
 * header, `tool_stream` for the listed families, and `preserve_thinking`.
 */

export const DASHSCOPE_EXTRAS_FLAG = "DASHSCOPE_REQUEST_EXTRAS_ENABLED";

const DASHSCOPE_PROVIDERS = new Set([
  "alibaba",
  "alibaba-cn",
  "qwen-cloud",
  "qwen-cloud-token-plan",
]);
const TOOL_STREAM_FAMILIES = ["qwen4-max", "qwen3.8-max", "qwen3.8-flash", "qwen3.7-plus"];

type Body = Record<string, unknown>;

export const isDashScopeProvider = (provider: string): boolean => DASHSCOPE_PROVIDERS.has(provider);

export const dashScopeExtrasEnabled = (): boolean =>
  isRegisteredFeatureFlagEnabled(DASHSCOPE_EXTRAS_FLAG);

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

function hasCacheMarker(messages: unknown[]): boolean {
  return JSON.stringify(messages).includes('"cache_control"');
}

function withCacheMarker(message: Body): Body {
  const content = message.content;
  if (content === null || content === undefined) return message;
  const parts: unknown[] =
    typeof content === "string" ? [{ type: "text", text: content }] : [...(content as unknown[])];
  if (parts.length === 0 || !isRecord(parts[parts.length - 1])) return message;
  parts[parts.length - 1] = {
    ...(parts[parts.length - 1] as Body),
    cache_control: { type: "ephemeral" },
  };
  return { ...message, content: parts };
}

/** Cache breakpoints: the system message always, the latest message too when streaming. */
function addCacheBreakpoints(body: Body, stream: boolean): Body {
  if (!Array.isArray(body.messages) || body.messages.length === 0) return body;
  if (hasCacheMarker(body.messages)) return body;
  const last = body.messages.length - 1;
  const firstSystem = body.messages.findIndex((m) => isRecord(m) && m.role === "system");
  const messages = body.messages.map((m, i) =>
    isRecord(m) && (i === firstSystem || (stream && i === last)) ? withCacheMarker(m) : m
  );
  return { ...body, messages };
}

/** Correctness fixes, always on for qwen models: top-level enable_thinking, no forced tool_choice. */
function applyThinkingFixes(out: Body, wireModel: string): void {
  // A tiered model takes reasoning_effort on its own; the on/off switch is for the others.
  const effort = requestedEffort(out);
  if (out.enable_thinking === undefined && !isTieredEffortModel(wireModel) && effort !== null) {
    if (effort !== "none") out.enable_thinking = true;
  }
  const toolChoice = out.tool_choice;
  if (thinkingIsOn(out) && (toolChoice === "required" || isRecord(toolChoice))) {
    delete out.tool_choice;
  }
}

function wantsToolStream(out: Body, stream: boolean, wireModel: string): boolean {
  return (
    stream &&
    out.tool_stream === undefined &&
    Array.isArray(out.tools) &&
    out.tools.length > 0 &&
    TOOL_STREAM_FAMILIES.some((f) => wireModel === f || wireModel.startsWith(`${f}-`))
  );
}

export function applyDashScopeRequestShape(
  provider: string,
  model: string,
  body: unknown,
  stream: boolean
): unknown {
  if (!isDashScopeProvider(provider) || !isRecord(body)) return body;
  const wireModel = String(body.model ?? model ?? "").toLowerCase();
  if (!wireModel.startsWith("qwen")) return body;

  let out: Body = { ...body };
  applyThinkingFixes(out, wireModel);
  if (!dashScopeExtrasEnabled()) return out;

  out = addCacheBreakpoints(out, stream);
  if (wantsToolStream(out, stream, wireModel)) out.tool_stream = true;
  if (out.preserve_thinking === undefined && thinkingIsOn(out)) out.preserve_thinking = true;
  return out;
}

/** The cache header goes only with the extras flag, on the DashScope providers. */
export function dashScopeCacheHeaders(provider: string): Record<string, string> {
  return isDashScopeProvider(provider) && dashScopeExtrasEnabled()
    ? { "X-DashScope-CacheControl": "enable" }
    : {};
}
