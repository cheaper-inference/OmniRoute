import { applyReasoningRuleDirective } from "@/lib/reasoningRouting/policy";
import { readBodyReasoningEffort } from "../../executors/base/reasoningEffort.ts";
import { GEMINI_WEB_UNSUPPORTED_CONTROL_CODE } from "../../executors/gemini-web/capabilities.ts";
import type { AppliedPayloadRule } from "../../services/payloadRules.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { FORMATS } from "../../translator/formats.ts";
import { hoistSystemDirectiveEffort } from "../../translator/request/claude-to-openai.ts";
import { createErrorResult } from "../../utils/error.ts";
import { TRANSLATION_FAILURE_CODE } from "./translationFailure.ts";

export function hasGeminiWebEffortPolicy(provider: string | null | undefined): boolean {
  return provider === "gemini-web" || provider === "gweb";
}

function isUnavailableEffort(effort: unknown): boolean {
  return typeof effort === "string" && ["xhigh", "max"].includes(effort.trim().toLowerCase());
}

function requestedEffort(body: unknown, sourceFormat: string): unknown {
  const request = body as {
    reasoning_effort?: unknown;
    reasoning?: { effort?: unknown };
    output_config?: { effort?: unknown };
  } | null;
  const openAIEffort = request?.reasoning_effort ?? request?.reasoning?.effort;
  return sourceFormat === FORMATS.CLAUDE
    ? (request?.output_config?.effort ?? openAIEffort)
    : openAIEffort;
}

export class GeminiWebEffortError extends Error {
  constructor() {
    super(
      'Gemini Web cannot honor reasoning_effort "xhigh" or "max". Omit the effort or choose a provider that supports it.'
    );
    this.name = "GeminiWebEffortError";
  }

  toResult() {
    return {
      ...createErrorResult(
        400,
        this.message,
        null,
        GEMINI_WEB_UNSUPPORTED_CONTROL_CODE,
        "invalid_request_error"
      ),
      // A local request failure must not cool down the selected account.
      errorCode: TRANSLATION_FAILURE_CODE,
    };
  }
}

/** Remember an explicit unavailable effort if generic capability stripping loses the field. */
export function captureGeminiWebEffortIntent(
  provider: string | null | undefined,
  body: unknown,
  sourceFormat: string
): boolean {
  if (!hasGeminiWebEffortPolicy(provider)) return false;
  const { mode } = getThinkingBudgetConfig();
  // These modes intentionally replace the request's effort.
  if (mode === ThinkingMode.AUTO || mode === ThinkingMode.CUSTOM) return false;

  const explicitBody = sourceFormat === FORMATS.CLAUDE ? hoistSystemDirectiveEffort(body) : body;
  if (!isUnavailableEffort(requestedEffort(explicitBody, sourceFormat))) return false;
  const effectiveBody = applyReasoningRuleDirective(explicitBody);
  return isUnavailableEffort(requestedEffort(effectiveBody, sourceFormat));
}

const filteredEffortPaths = new Set([
  "reasoning_effort",
  "reasoningEffort",
  "reasoning",
  "reasoning.effort",
  "output_config",
  "output_config.effort",
]);

export function validatePreparedGeminiWebEffort(
  outboundBody: unknown,
  bodyAfterPayloadRules: unknown,
  translatedBody: unknown,
  requestedUnavailableEffort: boolean,
  appliedPayloadRules: AppliedPayloadRule[]
): void {
  // A rule may supply a supported effort or intentionally remove an effort. Preserve
  // the earlier intent only when the generic translation or sanitation lost the field.
  const effectiveEffort =
    readBodyReasoningEffort(outboundBody) ?? readBodyReasoningEffort(bodyAfterPayloadRules);
  if (isUnavailableEffort(effectiveEffort)) throw new GeminiWebEffortError();
  if (effectiveEffort !== null) return;
  const explicitlyFiltered = appliedPayloadRules.some(
    ({ type, path }) =>
      type === "filter" &&
      filteredEffortPaths.has(
        path
          .split(".")
          .map((part) => part.trim())
          .join(".")
      )
  );
  if (explicitlyFiltered) return;
  if (requestedUnavailableEffort || isUnavailableEffort(readBodyReasoningEffort(translatedBody))) {
    throw new GeminiWebEffortError();
  }
}
