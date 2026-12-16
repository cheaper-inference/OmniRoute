import { getProviderModels } from "../../config/providerModels.ts";
import { splitCodexReasoningSuffix } from "../../executors/codex/reasoningSuffix.ts";
import { resolveClaudeEffortVariantBase } from "../../handlers/chatCore/claudeEffortVariant.ts";
import { FORMATS } from "../../translator/formats.ts";
import { isAntigravityProvider } from "../../utils/antigravityLiteralModelIds.ts";
import { splitKimiCodingEffortVariant } from "../../utils/kimiCodingEffortVariant.ts";
import { parseModelServiceTier } from "../../utils/modelServiceTier.ts";
import type { OrchestrationReasoning } from "../combo/orchestrationRoles.ts";
import { resolveProviderModelAlias } from "../modelCanonicalization.ts";
import { OrchestrationLimitError } from "../orchestrationLimitError.ts";
import { getNativeGeminiThinkingSpec, getResolvedModelCapabilities } from "../modelCapabilities.ts";
import {
  effortRecord,
  readAntigravityLiteralTier,
  readSerializedProfileEffort,
  type SerializedProfileEffort,
} from "./profileEffortWire.ts";

export type { SerializedProfileEffort } from "./profileEffortWire.ts";
export { readSerializedProfileEffort } from "./profileEffortWire.ts";

type ModelTarget = {
  provider?: string | null;
  model: string;
  resolvedThinkingEffort?: string | null;
  modelServiceTierEffort?: string | null;
  defaultThinkingEffort?: string | null;
};

type EffortSource = "role" | "caller" | "target-preset" | "provider-default" | "unknown";

export type ProfileEffortResolution = Readonly<{
  callerEffort: string | null;
  roleMode: OrchestrationReasoning["mode"] | null;
  requestedEffort: string | null;
  effectiveEffort: string | null;
  effortSource: EffortSource;
  encodedInTarget: boolean;
  preserveNativeThinkingDisabled: boolean;
  policyAdjustment: Readonly<{
    requested: string | null;
    effective: string;
    reason: "server_reasoning_rule";
  }> | null;
}>;

const EFFORT = /^(?:none|minimal|low|medium|high|xhigh|max|ultra|auto|adaptive)$/;

function normalizeEffort(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  return EFFORT.test(normalized) ? normalized : null;
}

function modelParts(target: ModelTarget) {
  const configured = parseModelServiceTier(target.model);
  const model = configured?.model ?? target.model;
  const separator = model.indexOf("/");
  if (!target.provider && separator > 0)
    return {
      provider: model.slice(0, separator),
      model: model.slice(separator + 1),
      suffix: configured?.selection?.effort,
    };
  return { provider: target.provider ?? "", model, suffix: configured?.selection?.effort };
}

function modelReasoningProvenance(provider: string, model: string) {
  const claude = resolveClaudeEffortVariantBase(provider, model);
  const kimi = splitKimiCodingEffortVariant(provider, model);
  const codex = provider === "codex" ? splitCodexReasoningSuffix(model) : null;
  return {
    canonicalModel: claude?.baseModel ?? kimi?.wireModel ?? codex?.baseModel ?? model,
    efforts: [claude?.effort, kimi?.effort, codex?.effort],
  };
}

function declaredModelEfforts(provider: string, model: string): readonly string[] | null {
  const { supportedThinkingEfforts } = getResolvedModelCapabilities({ provider, model });
  if (supportedThinkingEfforts !== null) return supportedThinkingEfforts;
  // Some API registries advertise an alias distinct from the canonical wire ID.
  return (
    getProviderModels(provider).find(({ id }) => resolveProviderModelAlias(provider, id) === model)
      ?.supportedThinkingEfforts ?? null
  );
}

function targetCapability(target: ModelTarget) {
  const { provider, model, suffix } = modelParts(target);
  const nativeGemini = getNativeGeminiThinkingSpec(model);
  const antigravityLiteral = readAntigravityLiteralTier(provider, model);
  const literal = antigravityLiteral ?? nativeGemini.fixedTier;
  const { canonicalModel, efforts } = modelReasoningProvenance(provider, model);
  const presets = new Set(
    [
      target.modelServiceTierEffort,
      suffix,
      target.resolvedThinkingEffort,
      literal,
      ...efforts,
    ].flatMap((value) => normalizeEffort(value) ?? [])
  );
  const preset = presets.values().next().value ?? null;

  const conflictingPreset = presets.size > 1;
  const undeclaredAntigravityClaude =
    isAntigravityProvider(provider) && model.toLowerCase().includes("claude") && !literal;
  const declared = preset ? [preset] : declaredModelEfforts(provider, canonicalModel);
  const nativeLevels = nativeGemini.levels.length ? nativeGemini.levels : null;
  return {
    supported: conflictingPreset || undeclaredAntigravityClaude ? [] : (declared ?? nativeLevels),
    preset,
    defaultEffort:
      preset ?? normalizeEffort(target.defaultThinkingEffort ?? nativeGemini.defaultLevel),
    conflictingPreset,
    encodedInTarget: antigravityLiteral !== null,
  };
}

/** Resolve one actual leaf. A referenced Combo can advertise only the intersection of its leaves. */
export function profileModelEffortCapabilities(target: ModelTarget): {
  supported: readonly string[] | null;
  preset: string | null;
  defaultEffort: string | null;
} {
  const { supported, preset, defaultEffort } = targetCapability(target);
  return { supported, preset, defaultEffort };
}

export class ProfileEffortConflict extends OrchestrationLimitError {
  readonly statusCode = 422;
  readonly errorType = "invalid_request_error";

  constructor(message: string) {
    super(422, "orchestration_unsupported_effort", message);
    this.name = "ProfileEffortConflict";
  }
}

export function readProfileCallerReasoning(body: unknown) {
  const value = effortRecord(body);
  const wire = readSerializedProfileEffort("", "", value);
  const scalar = wire?.parameter === "thinking.type" ? undefined : wire?.value;
  return {
    effort:
      normalizeEffort(scalar ?? value.reasoningEffort ?? value.thinkingLevel) ??
      (effortRecord(value.thinking).type === "disabled" || value.thinking === false
        ? "none"
        : null),
    nativeThinkingDisabled: wire?.parameter === "thinking.type" && wire.value === "disabled",
  };
}

export function readProfileCallerEffort(body: unknown): string | null {
  return readProfileCallerReasoning(body).effort;
}

function profileEffortIntent(role: OrchestrationReasoning | null, callerEffort: string | null) {
  if (role?.mode === "explicit") {
    const requestedEffort = normalizeEffort(role.effort);
    if (!requestedEffort)
      throw new ProfileEffortConflict("The configured role effort is unsupported.");
    return { requestedEffort, preference: requestedEffort };
  }
  return {
    requestedEffort: null,
    preference: role?.mode === "provider-default" ? null : callerEffort,
  };
}

function requireSupportedEffort(
  effort: string,
  supported: readonly string[] | null,
  message: string
) {
  if (!supported?.includes(effort)) throw new ProfileEffortConflict(message);
}

function validateProfileEffort(
  capability: ReturnType<typeof targetCapability>,
  intent: ReturnType<typeof profileEffortIntent>,
  policy: string | null
) {
  const { requestedEffort, preference } = intent;
  if (
    capability.conflictingPreset ||
    (preference && capability.preset && capability.preset !== preference)
  )
    throw new ProfileEffortConflict(
      "The requested effort conflicts with the selected model preset."
    );

  if (requestedEffort)
    requireSupportedEffort(
      requestedEffort,
      capability.supported,
      "The selected model and transport do not support the configured role effort."
    );

  const selected = preference ?? capability.defaultEffort;
  const effective = policy ?? selected;
  if (effective && (preference || policy || capability.preset))
    requireSupportedEffort(
      effective,
      capability.supported,
      "The selected model and transport do not support this effort."
    );
  return { selected, effective };
}

function profileEffortSource(
  intent: ReturnType<typeof profileEffortIntent>,
  preset: string | null,
  selected: string | null
): EffortSource {
  if (intent.requestedEffort) return "role";
  if (intent.preference) return "caller";
  if (preset) return "target-preset";
  return selected ? "provider-default" : "unknown";
}

export function resolveProfileEffort(
  target: ModelTarget,
  role: OrchestrationReasoning | null,
  callerEffort: string | null,
  policyEffort?: unknown,
  nativeThinkingDisabled = false
): ProfileEffortResolution {
  const capability = targetCapability(target);
  const scalarCallerEffort = nativeThinkingDisabled ? null : callerEffort;
  const intent = profileEffortIntent(role, scalarCallerEffort);
  const policy = normalizeEffort(policyEffort);
  const preserveNativeThinkingDisabled =
    nativeThinkingDisabled && !policy && (role?.mode ?? "inherit") === "inherit";
  const effectiveCapability = preserveNativeThinkingDisabled
    ? { ...capability, defaultEffort: capability.preset }
    : capability;
  const { selected, effective } = validateProfileEffort(effectiveCapability, intent, policy);
  const policyAdjustment =
    policy && policy !== selected
      ? { requested: selected, effective: policy, reason: "server_reasoning_rule" as const }
      : null;
  return Object.freeze({
    callerEffort: scalarCallerEffort,
    roleMode: role?.mode ?? null,
    requestedEffort: intent.requestedEffort,
    effectiveEffort: effective,
    effortSource: profileEffortSource(intent, capability.preset, selected),
    encodedInTarget: capability.encodedInTarget,
    preserveNativeThinkingDisabled,
    policyAdjustment,
  });
}

function omitEffort(value: unknown): Record<string, unknown> {
  const { effort: _effort, ...rest } = effortRecord(value);
  return rest;
}

function removeSystemEffortDirectives(messages: unknown[]): unknown[] {
  return messages.flatMap((value) => {
    const message = effortRecord(value);
    if (message.role !== "system" || !Object.hasOwn(effortRecord(message.output_config), "effort"))
      return [value];
    const { output_config: _output, ...rest } = message;
    const output = omitEffort(message.output_config);
    if (Object.keys(output).length) return [{ ...rest, output_config: output }];
    return rest.content === "" || (Array.isArray(rest.content) && !rest.content.length)
      ? []
      : [rest];
  });
}

function withoutProfileReasoning(source: Record<string, unknown>): Record<string, unknown> {
  const body = { ...source };
  for (const field of [
    "reasoning_effort",
    "reasoningEffort",
    "reasoning",
    "thinking",
    "thinkingBudget",
    "thinking_budget",
    "thinkingConfig",
    "thinking_config",
    "thinkingLevel",
    "thinking_level",
  ])
    delete body[field];
  const output = omitEffort(body.output_config);
  if (Object.keys(output).length) body.output_config = output;
  else delete body.output_config;
  for (const field of ["generationConfig", "generation_config"]) {
    if (!(field in body)) continue;
    const {
      thinkingConfig: _thinking,
      thinking_config: _snake,
      ...generation
    } = effortRecord(body[field]);
    body[field] = generation;
  }
  if (Array.isArray(body.messages)) body.messages = removeSystemEffortDirectives(body.messages);

  return body;
}

function writeClaudeProfileEffort(
  body: Record<string, unknown>,
  source: Record<string, unknown>,
  effort: string,
  preserveNativeThinkingDisabled: boolean
) {
  return {
    ...body,
    ...(preserveNativeThinkingDisabled ? { thinking: source.thinking } : {}),
    output_config: { ...effortRecord(body.output_config), effort },
  };
}

/** Apply a resolved preference exactly once using the caller protocol's own reasoning carrier. */
export function applyProfileEffort(
  source: Record<string, unknown>,
  resolution: ProfileEffortResolution,
  format: string
): Record<string, unknown> {
  const inheritCaller =
    resolution.effortSource === "caller" && resolution.policyAdjustment === null;
  // Native callers are authoritative. Preserve their numeric budget and protocol markers
  // when they did not request a scalar effort handled by this profile.
  if (
    (inheritCaller && !resolution.encodedInTarget) ||
    (resolution.roleMode !== "provider-default" && !resolution.effectiveEffort)
  )
    return source;

  const body = withoutProfileReasoning(source);
  const effort = resolution.effectiveEffort;
  if (
    !effort ||
    resolution.encodedInTarget ||
    (resolution.roleMode === "provider-default" &&
      resolution.effortSource !== "target-preset" &&
      !resolution.policyAdjustment)
  )
    return body;
  if (format === FORMATS.CLAUDE)
    return writeClaudeProfileEffort(
      body,
      source,
      effort,
      resolution.preserveNativeThinkingDisabled
    );
  if (format === FORMATS.OPENAI_RESPONSES) return { ...body, reasoning: { effort } };
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY) {
    return {
      ...body,
      generationConfig: {
        ...effortRecord(body.generationConfig),
        thinkingConfig: { thinkingLevel: effort.toUpperCase() },
      },
    };
  }
  return { ...body, reasoning_effort: effort };
}

/** Reject a changed fallback capability or a contradictory final scalar. Numeric transport
 * budgets remain separate wire evidence and are never converted back to effort levels. */
export function assertProfilePreparedEffort(
  resolution: ProfileEffortResolution,
  target: ModelTarget,
  body: unknown,
  originModel?: string
): void {
  const expected = resolution.effectiveEffort;
  if (!expected || (resolution.effortSource === "provider-default" && !resolution.policyAdjustment))
    return;

  if (target.model !== originModel) {
    const capability = targetCapability(target);
    if (!capability.supported?.includes(expected))
      throw new ProfileEffortConflict(
        "The final routed model does not support the resolved effort."
      );
  }
  assertProfileWireEffort(
    resolution,
    target.provider ?? "",
    readSerializedProfileEffort(target.provider ?? "", target.model, body),
    false
  );
}

const SCALAR_EFFORT_TRANSPORTS = new Set(["anthropic", "claude", "openai", "codex", "gemini"]);

function observedEffort(provider: string, wire: SerializedProfileEffort | null | undefined) {
  if (wire?.parameter === "model") return readAntigravityLiteralTier(provider, String(wire.value));
  if (wire?.parameter === "thinking.type") return wire.value === "disabled" ? "none" : null;
  return normalizeEffort(wire?.value);
}

/** A final observed wire body on supported lanes must carry the resolution. A numeric budget
 * remains recorded as its actual parameter, without guessing the provider's reasoning level. */
export function assertProfileWireEffort(
  resolution: ProfileEffortResolution,
  provider: string,
  wire: SerializedProfileEffort | null | undefined,
  terminal = true
): void {
  const expected = resolution.effectiveEffort;
  if (!expected || (resolution.effortSource === "provider-default" && !resolution.policyAdjustment))
    return;
  const actual = observedEffort(provider, wire);
  if (actual && actual !== expected)
    throw new ProfileEffortConflict(
      "The final provider request conflicts with the resolved effort."
    );
  if (!terminal || actual) return;
  const scalarMissing = SCALAR_EFFORT_TRANSPORTS.has(provider) && typeof wire?.value !== "number";
  if (resolution.encodedInTarget || scalarMissing)
    throw new ProfileEffortConflict("The final provider request omitted the resolved effort.");
}
