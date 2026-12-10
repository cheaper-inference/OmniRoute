import { normalizeRoutingStrategy } from "../../../src/shared/constants/routingStrategies.ts";
import { errorResponse } from "../../utils/error.ts";
import { parseAutoPrefix } from "../autoCombo/autoPrefix.ts";
import { resolveComboSetupConfig } from "../comboConfig.ts";
import { parseAutoConfig } from "./autoConfig.ts";
import {
  deriveRequestCompatibilityRequirements,
  isVisionIncompatibleTarget,
  normalizeComboModels,
  type ComboStep,
} from "./comboStructure.ts";
import { hasMediaRequirements } from "./mediaCompatibility.ts";
import { getStrategyTraits } from "./strategyRegistry.ts";
import type {
  ComboCollectionLike,
  ComboInput,
  ComboLike,
  ResolvedComboTarget,
  ResolvedComboUnit,
} from "./types.ts";

export type OrchestrationReference = {
  combo: ComboLike;
  units: ResolvedComboUnit[];
  members: ResolvedComboTarget[];
};

export function incompatibleRoleTargetResponse(): Response {
  const response = errorResponse(
    413,
    "A role target does not fit the request's capability or context requirements",
    { code: "orchestration_target_compatibility" }
  );
  response.headers.set("x-omniroute-orchestration-incompatible", "1");
  return response;
}

function fanoutMembers(
  reference: OrchestrationReference,
  settings: Record<string, unknown> | null | undefined,
  requirements: ReturnType<typeof deriveRequestCompatibilityRequirements>
): ResolvedComboTarget[] | null {
  const strategy = normalizeRoutingStrategy(reference.combo.strategy);
  const traits = getStrategyTraits(strategy);
  if (traits.dispatchPrelude === "pipeline") return reference.members;
  if (traits.dispatchPrelude === "fusion") {
    return hasMediaRequirements(requirements)
      ? reference.members.filter((member) => !isVisionIncompatibleTarget(member, requirements))
      : reference.members;
  }
  if (
    traits.smartPipeline &&
    Object.keys(parseAutoConfig(reference.combo, []).accountPreferences).length > 0
  ) {
    return null;
  }
  const config = resolveComboSetupConfig(reference.combo, settings);
  const { chaos } = config as Record<string, unknown>;
  if (chaos && typeof chaos === "object" && "enabled" in chaos && chaos.enabled) {
    return reference.members;
  }
  if (!traits.smartPipeline) return null;
  const auto = parseAutoPrefix(reference.combo.name);
  return config.pipeline_enabled || (auto.valid && auto.variant === "smart")
    ? reference.members
    : null;
}

function projectReference(
  reference: OrchestrationReference,
  collection: ComboInput[],
  permittedModels: ReadonlySet<string>
): ComboLike {
  const eligibleSteps = new Set(
    reference.units.flatMap((unit) =>
      unit.kind === "model" && permittedModels.has(unit.modelStr) ? [unit.stepId] : []
    )
  );
  const allowStep = (step: ComboStep) => step.kind !== "model" || eligibleSteps.has(step.id);
  const models = normalizeComboModels(reference.combo.models, {
    comboName: reference.combo.name,
    allCombos: collection,
  }).filter(allowStep);
  return { ...reference.combo, models };
}

export function projectOrchestrationReferences(args: {
  references: ReadonlyMap<string, OrchestrationReference>;
  allCombos: ComboCollectionLike;
  body: Record<string, unknown>;
  permittedModels: ReadonlySet<string>;
  settings?: Record<string, unknown> | null;
}) {
  const { references, allCombos, body, permittedModels, settings } = args;
  const collection = Array.isArray(allCombos) ? allCombos : (allCombos?.combos ?? []);
  const requirements = deriveRequestCompatibilityRequirements(body);
  const excludedFanoutCombos = new Set<string>();
  const projected = new Map<string, ComboLike>();
  for (const [name, reference] of references) {
    const required = fanoutMembers(reference, settings, requirements);
    if (required?.some((member) => !permittedModels.has(member.modelStr))) {
      excludedFanoutCombos.add(name);
    }
    projected.set(name, projectReference(reference, collection, permittedModels));
  }
  return {
    allCombos: collection.map((combo) => projected.get(String(combo.name)) ?? combo),
    excludedFanoutCombos,
  };
}
