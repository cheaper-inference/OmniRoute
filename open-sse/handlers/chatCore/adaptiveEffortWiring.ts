// Adaptive reasoning-effort wiring (#13448), extracted from chatCore.ts so the
// frozen main file does not grow (file-size gate: chatCore.ts cannot grow).
// Semantics live in open-sse/services/adaptiveEffort.ts; this module only
// adapts the chatCore call-site context (headers, raw body, translated body).
//
// Runs AFTER applyDefaultReasoningEffort so its explicit-value precedence and
// alias-suffix priority are preserved. The translated body identifies the wire
// field and the original messages supply turn-scoped signals when available.
import { getRegistryThinkingEfforts } from "../../config/providerRegistry.ts";
import { isHetznerQwen38Model } from "../../executors/base/reasoningEffort.ts";
import {
  applyAdaptiveEffort,
  hasExplicitReasoningField,
  isAdaptiveEffort,
  resolveAdaptiveEffort,
  type ChatMessageLike,
} from "../../services/adaptiveEffort.ts";
import { clampToLearned } from "../../services/learnedReasoningEffortCaps.ts";
import { FORMATS } from "../../translator/formats.ts";
import { toRecord } from "../../translator/request/openai-responses/helpers.ts";
import { isKimiK31Model } from "../../utils/kimiK31.ts";
import { getHeaderValueCaseInsensitive } from "./headers.ts";

export interface AdaptiveEffortContext {
  /** Raw (pre-translation) request body, for turn-scoped request-shape signals. */
  rawBody: { messages?: ChatMessageLike[] | undefined } | undefined;
  /** Incoming client request, used to read the x-omniroute-effort header. */
  clientRawRequest?: { headers?: unknown } | undefined;
  /** Explicit header value, if already extracted by the caller. */
  headerEffort?: string | null | undefined;
  /** Resolved upstream dispatch format. Native Claude/Gemini controls stay with their translators. */
  targetFormat: string | undefined;
  model?: string | undefined;
  /** Resolved target, used for provider-specific handling of auto. */
  provider?: string | null | undefined;
  codexThinking?: unknown;
}

/** K3.1 can reject literal auto; the Hetzner executor omits it so the endpoint chooses. */
function upstreamOwnsAutoEffort(ctx: AdaptiveEffortContext): boolean {
  return isKimiK31Model(ctx.model) || isHetznerQwen38Model(ctx.provider, ctx.model);
}

function codexCatalogEfforts(ctx: AdaptiveEffortContext): readonly string[] | undefined {
  const codex = toRecord(ctx.codexThinking);
  if (ctx.provider !== "codex" || !ctx.model || codex.model !== ctx.model) return undefined;
  const efforts = codex.supportedThinkingEfforts;
  return Array.isArray(efforts)
    ? efforts.filter((effort): effort is string => typeof effort === "string")
    : undefined;
}

function preservesLiteralAuto(
  ctx: AdaptiveEffortContext,
  catalogEfforts?: readonly string[]
): boolean {
  if (upstreamOwnsAutoEffort(ctx)) return true;
  if (catalogEfforts) return catalogEfforts.includes("auto");
  if (!ctx.provider || !ctx.model) return false;
  return getRegistryThinkingEfforts(ctx.provider, ctx.model)?.includes("auto") === true;
}

function responsesMessages(body: Record<string, unknown>): ChatMessageLike[] {
  const messages: ChatMessageLike[] = [];
  if (typeof body.instructions === "string") {
    messages.push({ role: "system", content: body.instructions });
  }
  const input = Array.isArray(body.input) ? body.input : [body.input];
  for (const item of input) {
    if (typeof item === "string") {
      messages.push({ role: "user", content: item });
      continue;
    }
    const { role, content, type, output } = toRecord(item);
    if (typeof role === "string") messages.push({ role, content });
    else if (type === "function_call") {
      const toolCall = { role: "assistant", tool_calls: true };
      messages.push(toolCall);
    } else if (type === "function_call_output") messages.push({ role: "tool", content: output });
  }
  return messages;
}

function wireResponsesEffort<T extends Record<string, unknown>>(
  body: T,
  ctx: AdaptiveEffortContext
): T {
  const reasoning = toRecord(body.reasoning);
  if (!isAdaptiveEffort(reasoning.effort ?? body.reasoning_effort)) return body;
  const catalogEfforts = codexCatalogEfforts(ctx);
  if (preservesLiteralAuto(ctx, catalogEfforts)) return body;
  const messages = ctx.rawBody?.messages ?? responsesMessages(body);
  const level = resolveAdaptiveEffort(messages);
  const effort = catalogEfforts ? (clampToLearned(level, new Set(catalogEfforts)) ?? level) : level;
  const next = { ...body, reasoning: { ...reasoning, effort } };
  delete next.reasoning_effort;
  return next;
}

function resolveExplicitChatEffort<T extends Record<string, unknown>>(
  body: T,
  ctx: AdaptiveEffortContext,
  reasoning: Record<string, unknown>
): T {
  if (preservesLiteralAuto(ctx)) return body;
  const next = { ...body };
  delete next.reasoning_effort;
  delete next.reasoningEffort;
  const messages = ctx.rawBody?.messages ?? (body.messages as ChatMessageLike[] | undefined);
  if (isAdaptiveEffort(reasoning.effort)) {
    return { ...next, reasoning: { ...reasoning, effort: resolveAdaptiveEffort(messages) } };
  }
  // Preserve the existing precedence of explicit reasoning controls over the flat auto marker.
  if (reasoning.effort !== undefined || body.thinking !== undefined) return next;
  return { ...next, reasoning_effort: resolveAdaptiveEffort(messages) };
}

/**
 * Resolve an explicit automatic effort on OpenAI Chat or Responses dispatch.
 * Chat also supports opt-in through the effort header or the model default.
 */
export function wireAdaptiveEffort<T extends Record<string, unknown>>(
  body: T,
  ctx: AdaptiveEffortContext
): T {
  if (ctx.targetFormat === FORMATS.OPENAI_RESPONSES) return wireResponsesEffort(body, ctx);
  if (ctx.targetFormat !== FORMATS.OPENAI) return body;
  const reasoning = toRecord(body.reasoning);
  const topEffort = body.reasoning_effort ?? body.reasoningEffort;
  if (isAdaptiveEffort(topEffort ?? reasoning.effort)) {
    return resolveExplicitChatEffort(body, ctx, reasoning);
  }
  if (hasExplicitReasoningField(body) || body.reasoningEffort !== undefined) return body;
  const headerEffort =
    ctx.headerEffort !== undefined
      ? ctx.headerEffort
      : getHeaderValueCaseInsensitive(
          ctx.clientRawRequest?.headers as Record<string, unknown> | Headers | null | undefined,
          "x-omniroute-effort"
        );
  return applyAdaptiveEffort(body, {
    messages: ctx.rawBody?.messages,
    headerEffort: headerEffort ?? null,
  });
}
