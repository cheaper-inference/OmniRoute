import {
  ORCHESTRATION_ROLES,
  getOrchestrationStepId,
  type AgenticOrchestrationConfig,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";

/** Keep deleted role bindings reserved so a new step cannot inherit one. */
export function identifyOrchestrationTargets<T extends object>(
  steps: readonly T[],
  config?: AgenticOrchestrationConfig
): Array<T & { id: string }> {
  const reserved = new Set(steps.map(getOrchestrationStepId));
  for (const role of ORCHESTRATION_ROLES) {
    for (const id of config?.roles?.[role]?.targetStepIds ?? []) reserved.add(id);
  }

  let serial = 0;
  return steps.map((step) => {
    let id = getOrchestrationStepId(step);
    if (!id) {
      do {
        id = `orchestrator-step-${++serial}`;
      } while (reserved.has(id));
      reserved.add(id);
    }
    return { ...step, id };
  });
}

export function enableExplicitOrchestration(
  config: AgenticOrchestrationConfig | undefined,
  targets: readonly { id: string }[]
): AgenticOrchestrationConfig {
  return {
    ...config,
    enabled: true,
    version: 2,
    roles: {
      planner: { targetStepIds: targets.slice(0, 1).map(({ id }) => id) },
      executor: { targetStepIds: targets.slice(1).map(({ id }) => id) },
    },
  };
}

export function disableEditorOrchestration(
  config: AgenticOrchestrationConfig
): AgenticOrchestrationConfig {
  const next = { ...config, enabled: false };
  delete next.roles;
  delete next.review;
  return next;
}

export function removeEditorReviewer<T extends object>(
  config: AgenticOrchestrationConfig,
  steps: readonly T[]
): { config: AgenticOrchestrationConfig; steps: T[] } {
  const usedByOtherRoles = new Set([
    ...(config.roles?.planner?.targetStepIds ?? []),
    ...(config.roles?.executor?.targetStepIds ?? []),
  ]);
  const removedIds = new Set(
    config.roles?.reviewer?.targetStepIds.filter((id) => !usedByOtherRoles.has(id))
  );
  const roles = { ...config.roles };
  delete roles.reviewer;
  const next = { ...config, roles };
  delete next.review;
  return {
    config: next,
    steps: steps.filter((step) => {
      const id = getOrchestrationStepId(step);
      return !id || !removedIds.has(id);
    }),
  };
}
