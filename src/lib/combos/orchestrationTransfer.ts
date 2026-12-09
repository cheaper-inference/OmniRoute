import {
  agenticOrchestrationSchema,
  getOrchestrationStepId,
  OrchestrationConfigError,
  remapOrchestrationRoleIds,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";

type JsonRecord = Record<string, unknown>;

/** Give a copied Chat plan new step IDs without dropping its ordered role bindings. */
export function remapOrchestrationPlan(
  models: unknown,
  config: JsonRecord,
  makeStepId: (index: number, previousId: string) => string
) {
  const parsed = agenticOrchestrationSchema.safeParse(config.agenticOrchestration);
  if (!parsed.success || parsed.data.version !== 2 || !Array.isArray(models)) {
    throw new OrchestrationConfigError("Cannot remap an invalid orchestration plan");
  }
  const ids = new Map<string, string>();
  const steps = models.map((step: unknown, index) => {
    const id = getOrchestrationStepId(step);
    if (!id || ids.has(id) || typeof step !== "object" || step === null) {
      throw new OrchestrationConfigError("Orchestrator steps must have distinct IDs");
    }
    const replacement = makeStepId(index, id);
    ids.set(id, replacement);
    return { ...step, id: replacement };
  });
  return {
    models: steps,
    config: {
      ...config,
      agenticOrchestration: remapOrchestrationRoleIds(parsed.data, ids),
    },
  };
}
