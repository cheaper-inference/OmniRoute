import { applyReasoningRuleDirective } from "@/lib/reasoningRouting/policy";
import { GEMINI_WEB_UNSUPPORTED_CONTROL_CODE } from "../../executors/gemini-web/capabilities.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { createErrorResult } from "../../utils/error.ts";
import { checkLifecycle } from "./modelLifecyclePolicy.ts";
import { TRANSLATION_FAILURE_CODE } from "./translationFailure.ts";

function requestsUnavailableEffort(body: unknown): boolean {
  const request = body as { reasoning_effort?: unknown; reasoning?: { effort?: unknown } } | null;
  const effort = request?.reasoning_effort ?? request?.reasoning?.effort;
  if (typeof effort !== "string") return false;
  return ["xhigh", "max"].includes(effort.trim().toLowerCase());
}

function geminiWebEffortError(provider: string, body: unknown) {
  if (provider !== "gemini-web" && provider !== "gweb") return null;
  if (!requestsUnavailableEffort(body)) return null;

  const { mode } = getThinkingBudgetConfig();
  if (mode === ThinkingMode.AUTO || mode === ThinkingMode.CUSTOM) return null;
  // An operator rule can replace the explicit client effort before translation.
  if (!requestsUnavailableEffort(applyReasoningRuleDirective(body))) return null;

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

export function validateRequestedModel(
  provider: string,
  model: string,
  body: unknown,
  log?: Parameters<typeof checkLifecycle>[2]
) {
  return checkLifecycle(provider, model, log) ?? geminiWebEffortError(provider, body);
}
