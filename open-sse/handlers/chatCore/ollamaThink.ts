import { getModelCompatOverrides } from "@/lib/db/models";

import { getRegistryThinkingEfforts } from "../../config/providerRegistry.ts";
import { acceptsThinkingDisabled } from "../../config/thinkingDisabledProviders.ts";
import {
  hasExplicitReasoningField,
  withInferredReasoningEffort,
} from "../../services/adaptiveEffort.ts";
import { rejectsThinkingDisabled } from "../../services/claudeAdaptiveThinking.ts";
import { foldReasoningForOpenAIChat } from "../../services/gpt5SamplingGuard.ts";
import { getResolvedModelCapabilities } from "../../services/modelCapabilities.ts";
import { describeModelRequestDefaults } from "../../services/modelRequestDefaults.ts";
import { isOllamaChatEndpoint } from "../../services/provider.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { FORMATS } from "../../translator/formats.ts";
import { hasCompetingReasoningControl } from "../../utils/reasoningControlFields.ts";

type Body = Record<string, unknown>;
type Target = {
  provider: string;
  model: string;
  targetFormat: string;
  /** The effort that the model id names, as in `deepseek-v4-pro-high`. */
  resolvedThinkingEffort?: string | null;
};

/** Controls that hasCompetingReasoningControl does not list. A reasoning rule sets the last one. */
const OTHER_CONTROLS = [
  "effort",
  "enable_thinking",
  "generation_config",
  "_omnirouteReasoningRule",
];

/**
 * Whether the project knows that the target can turn thinking off. Some models cannot, and a
 * provider that ignored `think` can refuse the effort "none".
 */
function canTurnThinkingOff({ provider, model, targetFormat }: Target): boolean {
  const capabilities = getResolvedModelCapabilities({ provider, model });
  const efforts =
    capabilities.supportedThinkingEfforts ?? getRegistryThinkingEfforts(provider, model) ?? [];
  if (efforts.includes("none")) return true;
  // A list that the operator has set is complete: without "none" the model does not take it.
  if (capabilities.reasoningEffortsOverride) return false;
  const { thinkingModes } = describeModelRequestDefaults(provider, model, targetFormat, {
    supportsThinking: capabilities.supportsThinking === true,
    rejectsThinkingDisabled: rejectsThinkingDisabled(model),
  });
  // The saved defaults offer "disabled" for every gpt-5.x, but the Codex models start at "low".
  return thinkingModes.includes("disabled") && !/-codex\b/i.test(model);
}

/**
 * Whether the thinking mode that the operator has set leaves the effort "none" in a request. The
 * mode auto keeps it only for some providers, and the modes custom and adaptive set a budget.
 */
function modeKeepsNone({ provider }: Target): boolean {
  const { mode } = getThinkingBudgetConfig();
  if (mode === ThinkingMode.AUTO) return acceptsThinkingDisabled(provider);
  return mode === ThinkingMode.PASSTHROUGH;
}

/** Whether the operator has saved how this model thinks. */
function hasSavedThinking({ provider, model }: Target): boolean {
  return getModelCompatOverrides(provider).some(
    ({ id, requestDefaults }) => id === model && requestDefaults?.thinking !== undefined
  );
}

/**
 * Turns the Ollama option `think: false` into the effort "none" for a target that is known to take
 * it. This needs the target: a combo or an alias is not resolved yet where the other Ollama fields
 * are translated.
 * @param body - The request of any endpoint.
 * @param endpointPath - The endpoint that the client called.
 * @param target - The provider and model that the request goes to.
 * @returns The request with the effort in place of `think`. It stays as it is for any other target,
 * or if the thinking mode, a saved default, a reasoning rule, the model id or another field of the
 * request says how much to think. Every other value of `think` stays too: new-api and LiteLLM pass
 * it on to an Ollama server.
 */
export function applyOllamaThink(body: Body, endpointPath: string, target: Target): Body {
  if (
    body.think !== false ||
    !isOllamaChatEndpoint(endpointPath) ||
    target.resolvedThinkingEffort ||
    OTHER_CONTROLS.some((name) => body[name] !== undefined) ||
    hasExplicitReasoningField(body) ||
    hasCompetingReasoningControl(body, {}) ||
    !modeKeepsNone(target) ||
    hasSavedThinking(target) ||
    !canTurnThinkingOff(target)
  ) {
    return body;
  }
  const { think: _think, ...request } = body;
  // The Claude and Gemini translators do not read an effort inside `reasoning`.
  if (target.targetFormat === FORMATS.CLAUDE || target.targetFormat === FORMATS.GEMINI) {
    return { ...request, reasoning_effort: "none" };
  }
  // LiteLLM does not either, but it passes `think` on to Ollama, so `think` stays. It is removed
  // where foldReasoningForOpenAIChat moves the effort to the top level: these APIs refuse unknown
  // fields.
  const foldsReasoning =
    foldReasoningForOpenAIChat(body, target.provider, target.targetFormat) !== body;
  const keepsThink = body.reasoning && !foldsReasoning;
  return withInferredReasoningEffort(keepsThink ? body : request, "none");
}
