import {
  agenticOrchestrationSchema,
  OrchestrationConfigError,
  resolveOrchestrationRoleTargets,
  type OrchestrationRoleTargets,
} from "./orchestrationRoles.ts";
import { ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS } from "../../config/antigravityModelAliases.ts";
import { abortable } from "../../utils/abortable.ts";
import { errorResponse } from "../../utils/error.ts";
import { handleAgenticPipelineChat } from "../agenticPipeline.ts";
import type { resolveComboSetupConfig } from "../comboConfig.ts";
import { getResolvedModelCapabilities } from "../modelCapabilities.ts";
import {
  handleVersionTwoOrchestration,
  orchestrationRuntimeError,
  type OrchestrationTarget,
} from "../orchestration/runtime.ts";
import { runWithOrchestrationRequest } from "../orchestrationRequest.ts";
import type { PipelineStep } from "../pipeline.ts";
import {
  filterTargetsByRequestCompatibility,
  getComboFromData,
  normalizeComboModels,
  resolveComboRuntimeUnits,
  type ComboStep,
  resolveComboTargets,
} from "./comboStructure.ts";
import { expandTargetsForAllStrategies } from "./connectionAwareExpansion.ts";
import {
  incompatibleRoleTargetResponse,
  projectOrchestrationReferences,
  type OrchestrationReference,
} from "./orchestrationReferenceSelection.ts";
import { findOpenCircuitBreaker } from "./executeTargetGates.ts";
import { executeComboRefUnit } from "./runtimeUnits.ts";
import type {
  ComboLike,
  ComboNestingContext,
  HandleComboChatOptions,
  HandleSingleModel,
  ResolvedComboRefTarget,
  ResolvedComboTarget,
  SingleModelTarget,
} from "./types.ts";

type BaseOptions = Omit<HandleComboChatOptions, "handleSingleModel"> & {
  handleSingleModel?: HandleSingleModel;
};

export type OrchestrationDispatchOptions = BaseOptions & {
  config: ReturnType<typeof resolveComboSetupConfig>;
  strategy: string;
  handleSingleModelWithTimeout: HandleSingleModel;
  runCombo?: (options: HandleComboChatOptions) => Promise<Response>;
};

function configError(message: string): Response {
  return errorResponse(400, message, { code: "orchestration_invalid_configuration" });
}

function nativeOrchestrator(model: string): boolean {
  const slash = model.indexOf("/");
  if (slash < 0) return false;
  const provider = model.slice(0, slash).toLowerCase();
  const id = model.slice(slash + 1).toLowerCase();
  return (
    ["agy", "agy-acp", "antigravity"].includes(provider) &&
    ANTIGRAVITY_CLIENT_ONLY_MODEL_IDS.has(id)
  );
}

function validateModelTarget(target: ResolvedComboTarget): void {
  if (nativeOrchestrator(target.modelStr)) {
    throw new OrchestrationConfigError("Native Orchestrator cannot run inside a universal role");
  }
  const output = getResolvedModelCapabilities(target.modelStr).modalitiesOutput;
  if (output.length > 0 && !output.includes("text")) {
    throw new OrchestrationConfigError(
      "Every orchestration role requires a Chat-compatible target"
    );
  }
}

function collectReferenceLeaves(
  combo: ComboLike,
  options: OrchestrationDispatchOptions,
  path: string[],
  maxDepth: number,
  references: Map<string, OrchestrationReference>
): ResolvedComboTarget[] {
  if (path.length > maxDepth || path.includes(combo.name))
    throw new OrchestrationConfigError(
      "An orchestration role contains a circular or overly deep Combo reference"
    );
  const orchestration = combo.config?.agenticOrchestration;
  if (
    orchestration &&
    typeof orchestration === "object" &&
    "enabled" in orchestration &&
    orchestration.enabled === true
  )
    throw new OrchestrationConfigError(
      "An orchestration role cannot reference another enabled Orchestrator"
    );
  const nextPath = [...path, combo.name];
  const units = resolveComboRuntimeUnits(
    combo,
    options.allCombos,
    "execute",
    maxDepth,
    options.hiddenModelsByProvider
  );
  const members = units.flatMap((unit) => {
    if (unit.kind === "model") {
      validateModelTarget(unit);
      return [unit];
    }
    const child = getComboFromData(unit.comboName, options.allCombos);
    if (!child) throw new OrchestrationConfigError("A referenced role Combo is unavailable");
    return collectReferenceLeaves(child, options, nextPath, maxDepth, references);
  });
  references.set(combo.name, { combo, units, members });
  return members;
}

function referenceTarget(
  unit: ResolvedComboRefTarget,
  options: OrchestrationDispatchOptions,
  nesting: ComboNestingContext
): OrchestrationTarget {
  const child = getComboFromData(unit.comboName, options.allCombos);
  if (!child) throw new OrchestrationConfigError("A referenced role Combo is unavailable");
  const references = new Map<string, OrchestrationReference>();
  const members = collectReferenceLeaves(
    child,
    options,
    nesting.visitedComboNames,
    nesting.maxDepth,
    references
  );
  return { unit, members, references };
}

async function expand(targets: ResolvedComboTarget[], options: OrchestrationDispatchOptions) {
  return expandTargetsForAllStrategies({
    strategy: options.strategy,
    targets,
    comboName: options.combo.name,
    config: options.combo.config,
    settings: options.settings,
    log: options.log,
    apiKeyAllowedConnectionIds: options.apiKeyAllowedConnections ?? null,
  });
}

type RoleIndex = Map<string, OrchestrationTarget[]>;

function indexing(targets: OrchestrationTarget[]): RoleIndex {
  const byStep: RoleIndex = new Map();
  for (const target of targets) {
    const found = byStep.get(target.unit.stepId);
    if (found) found.push(target);
    else byStep.set(target.unit.stepId, [target]);
  }
  return byStep;
}

async function resolveVersionTwoRoles(
  bindings: OrchestrationRoleTargets<ComboStep>,
  args: OrchestrationDispatchOptions,
  nesting: ComboNestingContext
): Promise<OrchestrationRoleTargets<OrchestrationTarget>> {
  for (const role of [bindings.planner, bindings.executor, bindings.reviewer]) {
    for (const step of role?.targets ?? []) {
      if (step.kind === "combo-ref" && !getComboFromData(step.comboName, args.allCombos))
        throw new OrchestrationConfigError("A referenced role Combo is unavailable");
    }
  }
  const candidates = resolveComboRuntimeUnits(
    args.combo,
    args.allCombos,
    "execute",
    nesting.maxDepth,
    args.hiddenModelsByProvider
  );
  const ref = candidates.flatMap((candidate) =>
    candidate.kind === "combo-ref" ? [referenceTarget(candidate, args, nesting)] : []
  );
  const models = candidates.filter(
    (candidate): candidate is ResolvedComboTarget => candidate.kind === "model"
  );
  for (const target of models) validateModelTarget(target);
  const expanded = await expand(models, args);
  const index = indexing([...ref, ...expanded.map((unit) => ({ unit, members: [unit] }))]);
  const bind = (role: OrchestrationRoleTargets<ComboStep>["planner"]) => ({
    ...role,
    targets: role.targets.flatMap((target) => index.get(target.id) ?? []),
  });
  return {
    planner: bind(bindings.planner),
    executor: bind(bindings.executor),
    ...(bindings.reviewer ? { reviewer: bind(bindings.reviewer) } : {}),
  };
}

function legacySteps(targets: ResolvedComboTarget[]): PipelineStep[] {
  const seen = new Set<string>();
  const steps: PipelineStep[] = [];
  for (const target of targets) {
    if (seen.has(target.stepId)) continue;
    seen.add(target.stepId);
    steps.push({ target, prompt: target.prompt });
  }
  return steps;
}

async function runLegacyAgenticPipeline(
  binding: OrchestrationRoleTargets<ComboStep>,
  args: OrchestrationDispatchOptions,
  nesting: ComboNestingContext,
  config: NonNullable<ReturnType<typeof agenticOrchestrationSchema.parse>>
): Promise<Response> {
  const resolve = async (models: ComboStep[]) =>
    legacySteps(
      await expand(
        resolveComboTargets(
          { ...args.combo, models },
          args.allCombos,
          nesting.maxDepth,
          args.hiddenModelsByProvider
        ),
        args
      )
    );

  // A legacy reference expands to a sequence. Only its first leaf is the planner.
  const [planner, ...remaining] = await resolve(binding.planner.targets);
  const executors = await resolve(binding.executor.targets);
  // A filtered planner cannot promote an executor to the planning role.
  if (!planner) return errorResponse(503, "The configured agentic planner is unavailable");
  return handleAgenticPipelineChat({
    body: args.body,
    steps: [planner, ...remaining, ...executors],
    handleSingleModel: args.handleSingleModelWithTimeout,
    log: args.log,
    comboName: args.combo.name,
    config,
  });
}

function baseOptions(
  args: OrchestrationDispatchOptions,
  signal: AbortSignal
): HandleComboChatOptions {
  const {
    config: _config,
    strategy: _strategy,
    runCombo: _runCombo,
    handleSingleModelWithTimeout,
    handleSingleModel,
    ...rest
  } = args;
  return { ...rest, handleSingleModel: handleSingleModel ?? handleSingleModelWithTimeout, signal };
}

function unavailable(reason: string): Response {
  return errorResponse(503, reason, { code: "orchestration_target_unavailable" });
}

function roleReferenceOptions(
  args: OrchestrationDispatchOptions,
  target: OrchestrationTarget,
  unit: ResolvedComboRefTarget,
  permitted: ResolvedComboTarget[],
  request: Record<string, unknown>,
  signal: AbortSignal
): HandleComboChatOptions | Response {
  if (!target.references) return unavailable("Nested role dispatch is unavailable");
  const permittedModels = new Set(permitted.map((member) => member.modelStr));
  const projection = projectOrchestrationReferences({
    references: target.references,
    allCombos: args.allCombos,
    body: request,
    permittedModels,
    settings: args.settings,
  });
  if (projection.excludedFanoutCombos.has(unit.comboName)) return incompatibleRoleTargetResponse();
  const original = target.references.get(unit.comboName)?.members ?? [];
  const originalModels = new Set(original.map((member) => member.modelStr));
  const options = baseOptions(args, signal);
  const allowModel = (
    body: Record<string, unknown>,
    model: string,
    selected?: SingleModelTarget
  ) => {
    if (originalModels.has(model) && !permittedModels.has(model)) return false;
    if (target.acceptsModel?.(model) === false || nativeOrchestrator(model)) return false;
    const candidates =
      selected && "kind" in selected
        ? [selected]
        : resolveComboTargets(
            { name: unit.comboName, models: [model] },
            null,
            0,
            args.hiddenModelsByProvider
          );
    return (
      filterTargetsByRequestCompatibility(candidates, body, args.log, unit.comboName).length > 0
    );
  };
  return {
    ...options,
    allCombos: projection.allCombos,
    excludedOrchestrationFanoutCombos: projection.excludedFanoutCombos,
    isModelAvailable: (model, selected) =>
      allowModel(request, model, selected)
        ? (options.isModelAvailable?.(model, selected) ?? true)
        : false,
    handleSingleModel: (body, model, selected) =>
      allowModel(body, model, selected)
        ? options.handleSingleModel(body, model, selected)
        : Promise.resolve(incompatibleRoleTargetResponse()),
  };
}

async function dispatchOrchestrationTarget(
  args: OrchestrationDispatchOptions,
  nesting: ComboNestingContext,
  signal: AbortSignal,
  request: Record<string, unknown>,
  target: OrchestrationTarget
): Promise<Response> {
  signal.throwIfAborted();
  const { unit, members } = target;
  const permitted = filterTargetsByRequestCompatibility(
    members,
    request,
    args.log,
    args.combo.name
  );
  if (permitted.length === 0) return incompatibleRoleTargetResponse();
  const nested =
    unit.kind === "combo-ref"
      ? roleReferenceOptions(args, target, unit, permitted, request, signal)
      : null;
  if (nested instanceof Response) return nested;
  const modelStr = unit.kind === "model" ? unit.modelStr : unit.comboName;
  if (
    args.perTargetAdmission &&
    !(await args.perTargetAdmission({ modelStr, executionKey: unit.executionKey, body: request }))
  )
    return unavailable("The orchestration target's admission lane is full");
  if (unit.kind === "combo-ref") {
    if (!args.runCombo || !nested) return unavailable("Nested role dispatch is unavailable");
    return executeComboRefUnit({
      body: request,
      unit,
      allCombos: nested.allCombos,
      runCombo: args.runCombo,
      baseOptions: nested,
      nesting,
    });
  }
  if (findOpenCircuitBreaker(unit.provider, unit.connectionId))
    return unavailable("The orchestration target's circuit is open");
  const availability = await args.isModelAvailable?.(unit.modelStr, unit);
  if (availability === "agent_guard_refused")
    return errorResponse(403, "The orchestration target was refused by the request policy");
  if (args.isModelAvailable && availability !== true)
    return unavailable("The orchestration model or its pinned account is unavailable");
  return args.handleSingleModelWithTimeout(request, unit.modelStr, {
    ...unit,
    modelAbortSignal: signal,
    effectiveComboStrategy: args.strategy,
  });
}

export async function dispatchConfiguredOrchestration(
  args: OrchestrationDispatchOptions,
  nesting: ComboNestingContext,
  rawConfig: unknown
): Promise<Response> {
  const parsed = agenticOrchestrationSchema.safeParse(rawConfig);
  if (!parsed.success) return configError("Invalid agentic orchestration configuration");
  if (Array.isArray(args.apiKeyAllowedConnections) && args.apiKeyAllowedConnections.length === 0)
    return errorResponse(403, "No connections are authorized for this Orchestrator");
  const config = parsed.data;
  try {
    const bindings = resolveOrchestrationRoleTargets(
      config,
      normalizeComboModels(args.combo.models, {
        comboName: args.combo.name,
        allCombos: Array.isArray(args.allCombos) ? args.allCombos : args.allCombos?.combos,
      })
    );
    if (config.version !== 2) return runLegacyAgenticPipeline(bindings, args, nesting, config);
    return runWithOrchestrationRequest(
      config.limits,
      args.signal,
      async (signal) => {
        try {
          signal.throwIfAborted();
          const roles = await abortable(resolveVersionTwoRoles(bindings, args, nesting), signal);
          return await abortable(
            handleVersionTwoOrchestration({
              body: args.body,
              orchestrationToolHistory: args.orchestrationToolHistory,
              roles,
              config,
              signal,
              sourceFormat: args.sourceFormat,
              log: args.log,
              dispatch: (request, target) =>
                dispatchOrchestrationTarget(args, nesting, signal, request, target),
            }),
            signal
          );
        } catch (error) {
          if (error instanceof OrchestrationConfigError) return configError(error.message);
          return orchestrationRuntimeError(error, signal);
        }
      },
      {
        invocationId: args.invocationId,
        configIdentity: JSON.stringify({
          combo: args.combo.id ?? args.combo.name,
          models: args.combo.models,
          config,
          tools: args.body.tools,
        }),
      }
    );
  } catch (error) {
    if (error instanceof OrchestrationConfigError) return configError(error.message);
    return configError("The configured role targets could not be resolved");
  }
}
