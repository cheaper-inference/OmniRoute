import {
  MODEL_THINKING_MODES,
  type ModelRequestDefaults,
  type ModelRequestDefaultsCapabilities,
  type ModelRequestDefaultsProfile,
  type ModelRequestParameter,
  type ModelThinkingMode,
} from "../config/modelRequestDefaults.ts";
import { acceptsThinkingDisabled } from "../config/thinkingDisabledProviders.ts";
import { FORMATS } from "../translator/formats.ts";
import {
  getRegistryModelThinkingEfforts,
  getUnsupportedParams,
} from "../config/providerRegistry.ts";
import { getProviderModel } from "../config/providerModels.ts";
import { claudeThinkingFromOpenAIRequest } from "../translator/request/openai-to-claude/thinkingConfig.ts";
import { isGithubTemperatureUnsupportedModel } from "../translator/paramSupport.ts";
import { buildGeminiThinkingConfig } from "../translator/helpers/geminiHelper.ts";
import {
  disableManualThinkingWithoutFinalBlock,
  dropClearThinkingEdits,
} from "../translator/helpers/claudeHelper.ts";
import { normalizeThinkingConfig } from "./provider.ts";
import { stripGpt5SamplingWhenReasoning } from "./gpt5SamplingGuard.ts";

type Body = Record<string, unknown>;
type Target = { provider: string; format: string; outputLimit: number };

const PARAMETER_NAMES = {
  [FORMATS.OPENAI]: {
    temperature: "temperature",
    topP: "top_p",
    maxTokens: "max_tokens",
    seed: "seed",
    stop: "stop",
  },
  [FORMATS.OPENAI_RESPONSES]: {
    temperature: "temperature",
    topP: "top_p",
    maxTokens: "max_output_tokens",
  },
  [FORMATS.CLAUDE]: {
    temperature: "temperature",
    topP: "top_p",
    topK: "top_k",
    maxTokens: "max_tokens",
    stop: "stop_sequences",
  },
  [FORMATS.GEMINI]: {
    temperature: "temperature",
    topP: "topP",
    topK: "topK",
    maxTokens: "maxOutputTokens",
    stop: "stopSequences",
  },
} satisfies Record<string, Partial<Record<ModelRequestParameter, string>>>;

const CLIENT_NAMES: Record<ModelRequestParameter, string[]> = {
  temperature: ["temperature"],
  topP: ["top_p", "topP"],
  topK: ["top_k", "topK"],
  maxTokens: ["max_tokens", "max_completion_tokens", "max_output_tokens", "maxOutputTokens"],
  seed: ["seed"],
  stop: ["stop", "stop_sequences", "stopSequences"],
};

function asRecord(value: unknown): Body {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Body) : {};
}

function openAIThinkingEfforts(
  provider: string,
  model: string
): Partial<Record<ModelThinkingMode, string>> {
  if (!["openai", "codex", "deepseek"].includes(provider)) return {};
  const declared = getRegistryModelThinkingEfforts(provider, model);
  if (declared) {
    const enabled = ["medium", "low", "high"].find((effort) => declared.includes(effort));
    const deep = ["high", "xhigh", "max"].find(
      (effort) => effort !== enabled && declared.includes(effort)
    );
    return { disabled: declared.includes("none") ? "none" : undefined, enabled, deep };
  }
  if (provider === "deepseek" || !/^gpt-5\.(?:[1-9]|\d{2,})(?:[.-]|$)/i.test(model)) return {};
  if (/\bchat\b/i.test(model)) return {};
  return {
    disabled: /(?:^|-)pro(?:-|$)/i.test(model) ? undefined : "none",
    enabled: "medium",
    deep: "high",
  };
}

function getThinkingModes(
  provider: string,
  model: string,
  format: string,
  spec?: ModelRequestDefaultsCapabilities
): ModelThinkingMode[] {
  if (format === FORMATS.GEMINI) return getGeminiThinkingModes(model, spec);
  if (format === FORMATS.OPENAI || format === FORMATS.OPENAI_RESPONSES) {
    const key = format === FORMATS.OPENAI ? "reasoning_effort" : "reasoning";
    if (getUnsupportedParams(provider, model).includes(key)) return [];
    const efforts = openAIThinkingEfforts(provider, model);
    return MODEL_THINKING_MODES.filter((mode) => efforts[mode] !== undefined);
  }
  if (
    format === FORMATS.CLAUDE &&
    spec?.supportsThinking === true &&
    (["anthropic", "claude"].includes(provider) || provider.startsWith("anthropic-compatible-"))
  ) {
    return MODEL_THINKING_MODES.filter(
      (mode) => mode !== "disabled" || !spec.rejectsThinkingDisabled
    );
  }
  return [];
}

function geminiAcceptsThinkingBudget(model: string): boolean {
  return /^gemini-2\.5-flash(?:-preview(?:-[\d-]+)?)?$/i.test(model);
}

function getGeminiThinkingModes(
  model: string,
  spec?: ModelRequestDefaultsCapabilities
): ModelThinkingMode[] {
  if (geminiAcceptsThinkingBudget(model)) return [...MODEL_THINKING_MODES];
  const levels = spec?.geminiThinkingLevels;
  return levels?.includes("medium") && levels.includes("high") ? ["enabled", "deep"] : [];
}

function openAIParameters(
  provider: string,
  model: string,
  format: string
): ModelRequestParameter[] {
  if (provider === "codex") return [];
  const mandatoryReasoning =
    provider === "openai" && /^(?:o\d|gpt-5(?:-|$))/i.test(model) && !/\bchat\b/i.test(model);
  if (mandatoryReasoning) return ["maxTokens"];
  const classicChat =
    format === FORMATS.OPENAI && provider === "openai" && /^gpt-(?:3\.5|4)(?:[o.-]|$)/i.test(model);
  return classicChat
    ? ["temperature", "topP", "maxTokens", "seed", "stop"]
    : ["temperature", "topP", "maxTokens"];
}

function modelParameters(provider: string, model: string, format: string): ModelRequestParameter[] {
  switch (format) {
    case FORMATS.OPENAI:
    case FORMATS.OPENAI_RESPONSES:
      return openAIParameters(provider, model, format);
    case FORMATS.CLAUDE:
      return ["temperature", "topP", "topK", "maxTokens", "stop"];
    case FORMATS.GEMINI:
      if (/gemini-4(?:$|[-.])/i.test(model)) return ["maxTokens"];
      return model.includes("gemini") ? ["temperature", "topP", "topK", "maxTokens", "stop"] : [];
    default:
      return [];
  }
}

export function describeModelRequestDefaults(
  provider: string,
  model: string,
  format: string,
  spec?: ModelRequestDefaultsCapabilities,
  requestDefaults: ModelRequestDefaults | null = null
): ModelRequestDefaultsProfile {
  const names: Partial<Record<ModelRequestParameter, string>> = PARAMETER_NAMES[format] ?? {};
  const unsupported = getUnsupportedParams(provider, model);
  const parameters = modelParameters(provider, model, format).filter((parameter) => {
    if (unsupported.includes(names[parameter])) return false;
    if (parameter !== "temperature") return true;
    if (/claude-opus-4/i.test(model)) return false;
    return (
      !["github", "ghe-copilot"].includes(provider) || !isGithubTemperatureUnsupportedModel(model)
    );
  });

  return {
    parameters,
    thinkingModes: getThinkingModes(provider, model, format, spec),
    requestDefaults,
  };
}

function hasClientReasoning(body: Body): boolean {
  const output = asRecord(body.output_config);
  const reasoning = asRecord(body.reasoning);
  const generation = asRecord(body.generationConfig ?? body.generation_config);
  const template = asRecord(body.chat_template_kwargs);
  return [
    body.thinking,
    typeof body.reasoning === "boolean" ? body.reasoning : undefined,
    reasoning.effort,
    reasoning.enabled,
    reasoning.max_tokens,
    reasoning.budget_tokens,
    reasoning.budgetTokens,
    body.effort,
    body.reasoning_effort,
    body.reasoningEffort,
    body.thinkingLevel,
    body.thinking_level,
    body.thinking_budget,
    body.thinkingBudget,
    body._omnirouteReasoningRule,
    output.effort,
    generation.thinkingConfig,
    generation.thinking_config,
    template.thinking,
    template.enable_thinking,
  ].some((value) => value !== undefined);
}

function hasIncompatibleClientSampling(
  source: Body,
  provider: string,
  model: string,
  format: string
): boolean {
  if (format === FORMATS.CLAUDE) {
    return ["temperature", "top_p", "top_k"].some((key) => source[key] !== undefined);
  }
  const reasoning = { ...source, reasoning_effort: "high" };
  return stripGpt5SamplingWhenReasoning(reasoning, provider, model) !== reasoning;
}

function applyClaudeThinkingMode(
  body: Body,
  model: string,
  mode: ModelThinkingMode,
  spec?: ModelRequestDefaultsCapabilities
): void {
  if (mode === "disabled") {
    body.thinking = { type: "disabled" };
    return;
  }
  const toolChoice = asRecord(body.tool_choice).type;
  if (toolChoice === "any" || toolChoice === "tool") return;
  const effort = mode === "deep" ? "high" : spec?.adaptiveThinkingOnly ? "medium" : "low";
  const config = claudeThinkingFromOpenAIRequest({ reasoning_effort: effort }, model);
  if (!config.thinking) return;
  const budget = Number(config.thinking.budget_tokens);
  if (budget > 0) {
    const fitted = Math.min(
      budget,
      Number(body.max_tokens) - 1024,
      spec?.thinkingBudgetCap ?? Infinity
    );
    if (!Number.isFinite(fitted) || fitted < 1024) return;
    body.thinking = { ...config.thinking, budget_tokens: fitted };
  } else {
    body.thinking = config.thinking;
  }
  normalizeThinkingConfig(body);
  disableManualThinkingWithoutFinalBlock(
    body as Parameters<typeof disableManualThinkingWithoutFinalBlock>[0]
  );
  if (body.thinking && config.effort) {
    body.output_config = { ...asRecord(body.output_config), effort: config.effort };
  }
}

function applyGeminiThinkingMode(body: Body, model: string, mode: ModelThinkingMode): void {
  const generationConfig = asRecord(body.generationConfig);
  const thinkingConfig = geminiAcceptsThinkingBudget(model)
    ? buildGeminiThinkingConfig(
        model,
        { disabled: 0, enabled: 1024, deep: 8192 }[mode],
        mode !== "disabled"
      )
    : { thinkingLevel: mode === "deep" ? "HIGH" : "MEDIUM", includeThoughts: true };
  body.generationConfig = { ...generationConfig, thinkingConfig };
}

function applyThinkingMode(
  body: Body,
  provider: string,
  model: string,
  format: string,
  mode: ModelThinkingMode,
  spec?: ModelRequestDefaultsCapabilities
): void {
  const effort = openAIThinkingEfforts(provider, model)[mode];
  if (format === FORMATS.OPENAI) {
    body.reasoning_effort = effort;
  } else if (format === FORMATS.OPENAI_RESPONSES) {
    body.reasoning = { ...asRecord(body.reasoning), effort };
  } else if (format === FORMATS.CLAUDE) {
    applyClaudeThinkingMode(body, model, mode, spec);
  } else if (format === FORMATS.GEMINI) {
    applyGeminiThinkingMode(body, model, mode);
  }
}

/**
 * A saved output limit covers the thinking and the answer. The thinking budget was sized for the
 * larger translated limit, so it shrinks until half of the saved limit is left for the answer.
 * Anthropic refuses a budget below 1024: when half of the limit is less than that, the request
 * goes out with thinking off. Without the disabled object the Claude executor would turn adaptive
 * thinking on for a Claude Code client; a provider not known to accept it gets no field.
 */
function fitThinkingToSavedLimit(wire: Body, maxTokens: number, provider: string): void {
  const thinking = asRecord(wire.thinking);
  const budget = Math.floor(maxTokens / 2);
  if (!(Number(thinking.budget_tokens) > budget)) return;
  if (budget >= 1024) {
    wire.thinking = { ...thinking, budget_tokens: budget };
    return;
  }
  if (acceptsThinkingDisabled(provider)) wire.thinking = { type: "disabled" };
  else delete wire.thinking;
  dropClearThinkingEdits(wire as Parameters<typeof dropClearThinkingEdits>[0]);
}

function setSavedOutputLimit(wire: Body, key: string, value: number, target: Target): void {
  const maxTokens = Math.min(value, target.outputLimit);
  if (target.format === FORMATS.CLAUDE) {
    wire[key] = maxTokens;
    fitThinkingToSavedLimit(wire, maxTokens, target.provider);
  } else if (!(Number(asRecord(wire.thinking).budget_tokens) >= maxTokens)) {
    wire[key] = maxTokens;
  }
}

function setWireDefault(
  wire: Body,
  key: string,
  parameter: ModelRequestParameter,
  value: number | string[],
  target: Target
): void {
  if (parameter === "maxTokens" && typeof value === "number") {
    setSavedOutputLimit(wire, key, value, target);
  } else if (wire[key] === undefined) {
    wire[key] = Array.isArray(value) ? [...value] : value;
  }
}

function applyParameters(
  body: Body,
  source: Body,
  profile: ModelRequestDefaultsProfile,
  target: Target
): void {
  const { format } = target;
  const names: Partial<Record<ModelRequestParameter, string>> = PARAMETER_NAMES[format] ?? {};
  const isGemini = format === FORMATS.GEMINI;
  const wire = isGemini ? { ...asRecord(body.generationConfig) } : body;
  const explicit = { ...asRecord(source.generationConfig ?? source.generation_config), ...source };
  for (const parameter of profile.parameters) {
    const value = profile.requestDefaults?.[parameter];
    const aliases = CLIENT_NAMES[parameter];
    if (value === undefined || aliases.some((key) => explicit[key] !== undefined)) continue;
    const key = aliases.find((name) => wire[name] !== undefined) ?? names[parameter];
    setWireDefault(wire, key, parameter, value, target);
  }
  if (isGemini && Object.keys(wire).length > 0) body.generationConfig = wire;
}

function stripClaudeSamplingDefaults(body: Body, before: Body): void {
  const thinking = asRecord(body.thinking).type;
  if (thinking === "adaptive" || thinking === "enabled") {
    for (const key of ["temperature", "top_p", "top_k"]) {
      if (before[key] === undefined) delete body[key];
    }
  } else if (body.temperature !== undefined && before.top_p === undefined) {
    delete body.top_p;
  } else if (before.top_p !== undefined && before.temperature === undefined) {
    delete body.temperature;
  }
}

export function applyModelRequestDefaults(
  body: Body,
  options: {
    source?: Body;
    provider: string;
    model: string;
    format: string;
    defaults: ModelRequestDefaults;
    spec?: ModelRequestDefaultsCapabilities;
    outputLimit?: number;
    hasForcedReasoning?: boolean;
  }
): Body {
  const {
    source = body,
    provider,
    model,
    format,
    defaults,
    spec,
    hasForcedReasoning,
    outputLimit,
  } = options;
  const profile = describeModelRequestDefaults(provider, model, format, spec, defaults);
  const next = { ...body };
  const catalogLimit = getProviderModel(provider, model)?.maxOutputTokens ?? spec?.maxOutputTokens;
  applyParameters(next, source, profile, {
    provider,
    format,
    outputLimit: Math.min(outputLimit ?? Infinity, catalogLimit ?? Infinity),
  });
  if (
    defaults.thinking &&
    profile.thinkingModes.includes(defaults.thinking) &&
    !hasForcedReasoning &&
    !hasClientReasoning(source) &&
    (defaults.thinking === "disabled" ||
      !hasIncompatibleClientSampling(source, provider, model, format))
  ) {
    applyThinkingMode(next, provider, model, format, defaults.thinking, spec);
  }
  if (format === FORMATS.CLAUDE) stripClaudeSamplingDefaults(next, body);
  return next;
}
