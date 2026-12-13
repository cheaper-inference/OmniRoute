import {
  agenticOrchestrationSchema,
  getOrchestrationPlanIssue,
  getOrchestrationStepId,
  hasExplicitOrchestration,
  ORCHESTRATION_ROLES,
  type AgenticOrchestrationConfig,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import { isFreeModel, providerHasFreeModels } from "@/shared/utils/freeModels";
import { explicitChatRoute } from "./capabilityRoutes";
import { validateCompositeTiersConfig } from "./compositeTiers";

type ComboPlan = { models?: unknown; strategy?: unknown; config?: unknown };
type ExportCombo = ComboPlan & { name?: unknown; routes?: unknown };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function keepModelStep(step: unknown): boolean {
  if (!isRecord(step) || step.kind === "combo-ref") return true;
  const rawModel = typeof step.model === "string" ? step.model.trim() : "";
  if (!rawModel) return true;
  const provider =
    (typeof step.providerId === "string" && step.providerId.trim()) ||
    (typeof step.provider === "string" && step.provider.trim()) ||
    (rawModel.includes("/") ? rawModel.split("/")[0] : "");
  if (!provider) return true;
  if (!providerHasFreeModels(provider)) return false;
  const modelId = rawModel.startsWith(provider + "/")
    ? rawModel.slice(provider.length + 1)
    : rawModel;
  return isFreeModel(provider, { id: modelId });
}

function pruneRoles(config: AgenticOrchestrationConfig, models: unknown[]) {
  const ids = new Set(models.map(getOrchestrationStepId));
  const roles = { ...config.roles };
  let reviewerRemoved = false;
  for (const role of ORCHESTRATION_ROLES) {
    const binding = roles[role];
    if (!binding) continue;
    const targetStepIds = binding.targetStepIds.filter((id) => ids.has(id));
    if (targetStepIds.length > 0) {
      roles[role] = { ...binding, targetStepIds };
    } else if (role === "reviewer") {
      delete roles.reviewer;
      reviewerRemoved = true;
    } else {
      return { missingRole: role };
    }
  }
  const filtered = { ...config, roles };
  if (reviewerRemoved) delete filtered.review;
  return { filtered, reviewerRemoved };
}

function filterOrchestratedPlan(
  plan: ComboPlan,
  name: string,
  warnings: string[]
): ComboPlan | null {
  if (!Array.isArray(plan.models) || !isRecord(plan.config)) return plan;
  const models = plan.models.filter(keepModelStep);
  if (models.length === plan.models.length) return plan;

  const orchestration = agenticOrchestrationSchema.safeParse(plan.config.agenticOrchestration);
  if (!orchestration.success) {
    warnings.push('Skipped combo "' + name + '" with invalid orchestration settings.');
    return null;
  }

  const pruned = pruneRoles(orchestration.data, models);
  if ("missingRole" in pruned) {
    warnings.push(
      'Skipped combo "' + name + '" because its ' + pruned.missingRole + " has no free targets."
    );
    return null;
  }

  const config = { ...plan.config, agenticOrchestration: pruned.filtered };
  const filtered = { ...plan, models, config };
  // Removing the target of a composite tier can change its default or fallback chain.
  if (
    !validateCompositeTiersConfig({ ...filtered, name }).success ||
    getOrchestrationPlanIssue(filtered)
  ) {
    warnings.push(
      'Skipped combo "' + name + '" because paid filtering made its Chat plan invalid.'
    );
    return null;
  }
  if (pruned.reviewerRemoved) {
    warnings.push(
      'Combo "' + name + '" exports without a reviewer because it has no free targets.'
    );
  }
  return filtered;
}

/** Apply hidePaidModels to exports without leaving dangling Chat role references. */
export function filterPaidComboSteps<T extends ExportCombo>(
  combos: T[],
  warnings: string[] = []
): T[] {
  return combos.flatMap((combo) => {
    const routes = isRecord(combo.routes) ? combo.routes : undefined;
    const chat = explicitChatRoute(routes);
    const plan = hasExplicitOrchestration(chat?.config) && chat ? chat : combo;
    if (!hasExplicitOrchestration(plan.config)) {
      return Array.isArray(combo.models)
        ? [{ ...combo, models: combo.models.filter(keepModelStep) }]
        : [combo];
    }

    const name = typeof combo.name === "string" ? combo.name : "unnamed";
    const filtered = filterOrchestratedPlan(plan, name, warnings);
    if (!filtered) return [];
    if (filtered === plan) return [combo];
    const { models, strategy, config } = filtered;
    const mirror = { models, strategy, config };
    return [
      {
        ...combo,
        ...mirror,
        ...(chat
          ? {
              routes: {
                ...routes,
                chat: { ...chat, ...mirror },
              },
            }
          : {}),
      },
    ];
  });
}
