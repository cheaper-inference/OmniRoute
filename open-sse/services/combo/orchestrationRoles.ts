import { z } from "zod";

export const ORCHESTRATION_ROLES = ["planner", "executor", "reviewer"] as const;
export type OrchestrationRole = (typeof ORCHESTRATION_ROLES)[number];

const configKey = "agenticOrchestration";
const configPath = ["config", configKey];
const inheritReasoning = { mode: "inherit" } as const;

const reasoningSchema = z.discriminatedUnion("mode", [
  z.strictObject({ mode: z.literal("inherit") }),
  z.strictObject({ mode: z.literal("provider-default") }),
  z.strictObject({
    mode: z.literal("explicit"),
    effort: z.string().trim().min(1).max(64),
  }),
]);

export type OrchestrationReasoning = z.infer<typeof reasoningSchema>;

export const comboStepIdSchema = z.string().trim().min(1).max(200);

const roleSchema = z.strictObject({
  targetStepIds: z
    .array(comboStepIdSchema)
    .min(1)
    .max(16)
    .refine((ids) => new Set(ids).size === ids.length, "A role cannot reference a step twice"),
  reasoning: reasoningSchema.optional(),
});

export const agenticOrchestrationSchema = z
  .strictObject({
    version: z.literal(2).optional(),
    enabled: z.boolean().optional(),
    maxToolRounds: z.coerce.number().int().min(1).max(32).optional(),
    contextCompaction: z
      .strictObject({
        enabled: z.boolean().optional(),
        defaultMaxChars: z.coerce.number().int().min(10_000).max(4_000_000).optional(),
        targetRatio: z.coerce.number().min(0.25).max(0.95).optional(),
        toolResultMaxChars: z.coerce.number().int().min(1_000).max(500_000).optional(),
        modelMaxChars: z
          .record(
            z.string().trim().min(1).max(200),
            z.coerce.number().int().min(10_000).max(4_000_000)
          )
          .optional(),
      })
      .optional(),
    roles: z
      .strictObject({
        planner: roleSchema.optional(),
        executor: roleSchema.optional(),
        reviewer: roleSchema.optional(),
      })
      .optional(),
    review: z.strictObject({ maxRevisions: z.number().int().min(0).max(2).optional() }).optional(),
    limits: z
      .strictObject({
        maxUpstreamCalls: z.number().int().min(1).max(128).optional(),
        maxDurationMs: z.number().int().min(1000).max(600_000).optional(),
        maxEstimatedCostUsd: z.number().positive().finite().optional(),
      })
      .optional(),
  })
  .superRefine((config, ctx) => {
    if (config.version === undefined) {
      if (config.roles || config.review || config.limits) {
        ctx.addIssue({
          code: "custom",
          path: ["version"],
          message: "Explicit role, review, and limit settings require orchestration version 2",
        });
      }
      return;
    }
    if (!config.enabled) return;
    for (const role of ["planner", "executor"] as const) {
      if (!config.roles?.[role]) {
        ctx.addIssue({
          code: "custom",
          path: ["roles", role],
          message: `An enabled orchestrator requires a ${role}`,
        });
      }
    }
    if (config.review && !config.roles?.reviewer) {
      ctx.addIssue({
        code: "custom",
        path: ["review"],
        message: "Review settings require a reviewer",
      });
    }
  });

export type AgenticOrchestrationConfig = z.infer<typeof agenticOrchestrationSchema>;

type OrchestrationPlan = { models?: unknown; strategy?: unknown; config?: unknown };
type PlanIssue = { path: (string | number)[]; message: string };

export class OrchestrationConfigError extends Error {
  constructor(
    message: string,
    readonly path: (string | number)[] = configPath
  ) {
    super(message);
    this.name = "OrchestrationConfigError";
  }
}

function getConfiguredOrchestration(config: unknown): unknown {
  return typeof config === "object" && config !== null && configKey in config
    ? config[configKey]
    : undefined;
}

export function hasExplicitOrchestration(config: unknown): boolean {
  const block = getConfiguredOrchestration(config);
  return typeof block === "object" && block !== null && "version" in block && block.version === 2;
}

export function getOrchestrationStepId(step: unknown): string | undefined {
  if (typeof step !== "object" || step === null || !("id" in step)) return undefined;
  return typeof step.id === "string" ? step.id.trim() || undefined : undefined;
}

function collectOrchestrationStepIds(models: readonly unknown[], enabled?: boolean): Set<string> {
  const ids = new Set<string>();
  for (const [index, model] of models.entries()) {
    const id = getOrchestrationStepId(model);
    if (!id && enabled) {
      throw new OrchestrationConfigError("An orchestrator step requires an ID", [
        "models",
        index,
        "id",
      ]);
    }
    if (id && ids.has(id)) {
      throw new OrchestrationConfigError("Orchestrator step IDs must be unique", [
        "models",
        index,
        "id",
      ]);
    }
    if (id) ids.add(id);
  }
  return ids;
}

function checkRoleBindings(config: AgenticOrchestrationConfig, models: readonly unknown[]): void {
  const ids = collectOrchestrationStepIds(models, config.enabled);
  const assigned = new Set<string>();
  for (const role of ORCHESTRATION_ROLES) {
    const binding = config.roles?.[role];
    if (!binding) continue;
    const path = [...configPath, "roles", role, "targetStepIds"];
    if (new Set(binding.targetStepIds).size !== binding.targetStepIds.length) {
      throw new OrchestrationConfigError("A role cannot reference a step twice", path);
    }
    for (const id of binding.targetStepIds) {
      if (!ids.has(id)) {
        throw new OrchestrationConfigError(`The ${role} references a missing step`, path);
      }
      assigned.add(id);
    }
  }
  if (config.enabled && assigned.size !== ids.size) {
    throw new OrchestrationConfigError("Every orchestrator step must be assigned to a role", [
      ...configPath,
      "roles",
    ]);
  }
}

export function getOrchestrationPlanIssue(plan: OrchestrationPlan): PlanIssue | null {
  const input = getConfiguredOrchestration(plan.config);
  if (input === undefined) return null;
  const parsed = agenticOrchestrationSchema.safeParse(input);
  if (parsed.success === false) {
    const issue = parsed.error.issues[0];
    return { path: [...configPath, ...issue.path.map(String)], message: issue.message };
  }
  const config = parsed.data;
  if (config.enabled && plan.strategy !== "pipeline") {
    return { path: ["strategy"], message: "Orchestration requires a Chat pipeline" };
  }
  if (config.version !== 2) return null;
  try {
    checkRoleBindings(config, Array.isArray(plan.models) ? plan.models : []);
    return null;
  } catch (error) {
    if (error instanceof OrchestrationConfigError) {
      return { path: error.path, message: error.message };
    }
    throw error;
  }
}

type ResolvedRole<T> = { targets: T[]; reasoning: OrchestrationReasoning };

export type OrchestrationRoleTargets<T> = {
  planner: ResolvedRole<T>;
  executor: ResolvedRole<T>;
  reviewer?: ResolvedRole<T>;
};

/** Bind configured logical steps before route expansion or eligibility filtering. */
export function resolveOrchestrationRoleTargets<T extends { id: string }>(
  config: AgenticOrchestrationConfig,
  steps: readonly T[]
): OrchestrationRoleTargets<T> {
  if (config.version !== 2) {
    return {
      planner: { targets: steps.slice(0, 1), reasoning: inheritReasoning },
      executor: { targets: steps.slice(1), reasoning: inheritReasoning },
    };
  }
  if (!config.roles?.planner || !config.roles.executor) {
    throw new OrchestrationConfigError("An enabled orchestrator requires a planner and executor");
  }
  checkRoleBindings(config, steps);
  const byId = new Map(steps.map((step) => [step.id, step]));
  const resolve = (binding: z.infer<typeof roleSchema>): ResolvedRole<T> => ({
    targets: binding.targetStepIds.map((id) => {
      const step = byId.get(id);
      if (!step) throw new OrchestrationConfigError("A role references a missing step");
      return step;
    }),
    reasoning: binding.reasoning ?? inheritReasoning,
  });
  return {
    planner: resolve(config.roles.planner),
    executor: resolve(config.roles.executor),
    ...(config.roles.reviewer ? { reviewer: resolve(config.roles.reviewer) } : {}),
  };
}

/** Remap references as one operation so a partial mapping can never be saved. */
export function remapOrchestrationRoleIds(
  config: AgenticOrchestrationConfig,
  ids: ReadonlyMap<string, string>
): AgenticOrchestrationConfig {
  if (!config.roles) return config;
  const roles: NonNullable<AgenticOrchestrationConfig["roles"]> = {};
  for (const role of ORCHESTRATION_ROLES) {
    const binding = config.roles[role];
    if (!binding) continue;
    roles[role] = {
      ...binding,
      targetStepIds: binding.targetStepIds.map((id) => {
        const replacement = ids.get(id);
        if (!replacement)
          throw new OrchestrationConfigError(`The ${role} references a missing step`);
        return replacement;
      }),
    };
  }
  return { ...config, roles };
}

export function orchestrationRoutingIdentity(config: unknown): string | undefined {
  const value = getConfiguredOrchestration(config);
  if (value === undefined) return undefined;
  const parsed = agenticOrchestrationSchema.safeParse(value);
  return parsed.success && parsed.data.enabled ? JSON.stringify(parsed.data) : undefined;
}
