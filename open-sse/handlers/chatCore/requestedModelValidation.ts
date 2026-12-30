import {
  readBodyReasoningEffort,
  writeBodyReasoningEffort,
} from "../../executors/base/reasoningEffort.ts";
import type { AppliedPayloadRule } from "../../services/payloadRules.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { FORMATS } from "../../translator/formats.ts";
import { hoistSystemDirectiveEffort } from "../../translator/request/claude-to-openai.ts";

export function hasGeminiWebEffortPolicy(provider: string | null | undefined): boolean {
  return provider === "gemini-web" || provider === "gweb";
}

function unavailableEffort(effort: unknown): "xhigh" | "max" | null {
  const normalized = typeof effort === "string" ? effort.trim().toLowerCase() : null;
  return normalized === "xhigh" || normalized === "max" ? normalized : null;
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

/** Remember an explicit unavailable effort if generic capability stripping loses the field. */
export function captureGeminiWebEffortIntent(
  provider: string | null | undefined,
  body: unknown,
  sourceFormat: string,
  applyReasoningRuleDirective: (body: unknown) => unknown
): "xhigh" | "max" | null {
  if (!hasGeminiWebEffortPolicy(provider)) return null;
  const { mode } = getThinkingBudgetConfig();
  // These modes intentionally replace the request's effort.
  if (mode === ThinkingMode.AUTO || mode === ThinkingMode.CUSTOM) return null;

  const explicitBody = sourceFormat === FORMATS.CLAUDE ? hoistSystemDirectiveEffort(body) : body;
  if (!unavailableEffort(requestedEffort(explicitBody, sourceFormat))) return null;
  const effectiveBody = applyReasoningRuleDirective(explicitBody);
  return unavailableEffort(requestedEffort(effectiveBody, sourceFormat));
}

const filteredEffortPaths = new Set([
  "reasoning_effort",
  "reasoningEffort",
  "reasoning",
  "reasoning.effort",
  "output_config",
  "output_config.effort",
]);

export function mapPreparedGeminiWebEffort(
  outboundBody: Record<string, unknown>,
  bodyAfterPayloadRules: unknown,
  translatedBody: unknown,
  requestedUnavailableEffort: boolean,
  appliedPayloadRules: AppliedPayloadRule[]
): Record<string, unknown> {
  // A rule may supply a supported effort or intentionally remove an effort. Preserve
  // the earlier intent only when the generic translation or sanitation lost the field.
  const effectiveEffort =
    readBodyReasoningEffort(outboundBody) ?? readBodyReasoningEffort(bodyAfterPayloadRules);
  if (effectiveEffort !== null) {
    return unavailableEffort(effectiveEffort)
      ? withGeminiWebHighEffort(outboundBody)
      : outboundBody;
  }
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
  if (explicitlyFiltered) return outboundBody;
  if (requestedUnavailableEffort || unavailableEffort(readBodyReasoningEffort(translatedBody))) {
    return withGeminiWebHighEffort(outboundBody);
  }
  return outboundBody;
}

function withGeminiWebHighEffort(body: Record<string, unknown>): Record<string, unknown> {
  // The Gemini Web executor reads the OpenAI Chat effort carrier.
  return {
    ...(writeBodyReasoningEffort(body, "high") as Record<string, unknown>),
    reasoning_effort: "high",
  };
}
