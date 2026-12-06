import { applyReasoningRuleDirective } from "@/lib/reasoningRouting/policy";
import { GEMINI_WEB_UNSUPPORTED_CONTROL_CODE } from "../../executors/gemini-web/capabilities.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { FORMATS } from "../../translator/formats.ts";
import { hoistSystemDirectiveEffort } from "../../translator/request/claude-to-openai.ts";
import { createErrorResult } from "../../utils/error.ts";
import { checkLifecycle } from "./modelLifecyclePolicy.ts";
import type { ToolCallingRequiredCheckResult } from "./toolCallingRequiredCheck.ts";
import { TRANSLATION_FAILURE_CODE } from "./translationFailure.ts";

type EffortRequest = {
  reasoning_effort?: unknown;
  reasoning?: { effort?: unknown };
  output_config?: { effort?: unknown };
} | null;

function isGeminiWeb(provider: string): boolean {
  return provider === "gemini-web" || provider === "gweb";
}

function isUnavailableEffort(effort: unknown): boolean {
  return typeof effort === "string" && ["xhigh", "max"].includes(effort.trim().toLowerCase());
}

function requestedEffort(body: unknown, sourceFormat: string): unknown {
  const request = body as EffortRequest;
  const openAIEffort = request?.reasoning_effort ?? request?.reasoning?.effort;
  return sourceFormat === FORMATS.CLAUDE
    ? (request?.output_config?.effort ?? openAIEffort)
    : openAIEffort;
}

function geminiWebEffortError() {
  return {
    ...createErrorResult(
      400,
      'Gemini Web cannot honor reasoning_effort "xhigh" or "max". Omit the effort or choose a provider that supports it.',
      null,
      GEMINI_WEB_UNSUPPORTED_CONTROL_CODE,
      "invalid_request_error"
    ),
    // This local request failure must not cool down the selected account.
    errorCode: TRANSLATION_FAILURE_CODE,
  };
}

function validateExplicitGeminiWebEffort(provider: string, body: unknown, sourceFormat: string) {
  if (!isGeminiWeb(provider)) return null;
  const { mode } = getThinkingBudgetConfig();
  // These modes can replace the request's effort. Check their actual translated result below.
  if (mode === ThinkingMode.AUTO || mode === ThinkingMode.CUSTOM) return null;

  const explicitBody = sourceFormat === FORMATS.CLAUDE ? hoistSystemDirectiveEffort(body) : body;
  if (!isUnavailableEffort(requestedEffort(explicitBody, sourceFormat))) return null;
  const effectiveBody = applyReasoningRuleDirective(explicitBody);
  return isUnavailableEffort(requestedEffort(effectiveBody, sourceFormat))
    ? geminiWebEffortError()
    : null;
}

export function validateRequestedModel(
  provider: string,
  model: string,
  body: unknown,
  sourceFormat: string,
  log?: Parameters<typeof checkLifecycle>[2]
) {
  return (
    checkLifecycle(provider, model, log) ??
    validateExplicitGeminiWebEffort(provider, body, sourceFormat)
  );
}

/** Validate controls after thinking-budget and routing rules have produced the provider body. */
export function validateTranslatedModelControls(
  provider: string,
  translatedBody: Record<string, unknown>,
  toolCallingCheck: ToolCallingRequiredCheckResult
) {
  if (toolCallingCheck.blocked) {
    return createErrorResult(400, toolCallingCheck.message!, null, "tool_calling_not_supported");
  }
  return isGeminiWeb(provider) && isUnavailableEffort(translatedBody.reasoning_effort)
    ? geminiWebEffortError()
    : null;
}
