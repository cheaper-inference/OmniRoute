import {
  agenticOrchestrationSchema,
  getOrchestrationStepId,
  OrchestrationConfigError,
  remapOrchestrationRoleIds,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function remapCompositeTierSteps(config: JsonRecord, ids: ReadonlyMap<string, string>): JsonRecord {
  const composite = config.compositeTiers;
  if (composite === undefined || composite === null) return config;
  if (!isRecord(composite) || !isRecord(composite.tiers)) {
    throw new OrchestrationConfigError("Cannot remap invalid composite tiers", [
      "config",
      "compositeTiers",
    ]);
  }
  const tiers = Object.fromEntries(
    Object.entries(composite.tiers).map(([name, tier]) => {
      const entry = isRecord(tier) ? tier : {};
      const stepId = typeof entry.stepId === "string" ? ids.get(entry.stepId.trim()) : undefined;
      if (!stepId) {
        throw new OrchestrationConfigError("A composite tier references a missing step", [
          "config",
          "compositeTiers",
          "tiers",
          name,
          "stepId",
        ]);
      }
      return [name, { ...entry, stepId }];
    })
  );
  return { ...config, compositeTiers: { ...composite, tiers } };
}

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
      ...remapCompositeTierSteps(config, ids),
      agenticOrchestration: remapOrchestrationRoleIds(parsed.data, ids),
    },
  };
}
