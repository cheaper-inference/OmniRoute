import { z } from "zod";
import { comboStepIdSchema } from "../../services/combo/orchestrationRoles.ts";
import type { McpToolDefinition } from "./toolDefinition.ts";

const opaqueId = z
  .string()
  .min(1)
  .max(256)
  .regex(/^[!-~]+$/);
const alias = z.string().trim().min(1).max(200);
const revision = z.number().int().min(1).max(Number.MAX_SAFE_INTEGER);
const role = z.strictObject({
  primaryStepId: comboStepIdSchema,
  fallbackStepIds: z.array(comboStepIdSchema).max(15),
  reasoningMode: z.enum(["inherit", "provider-default", "explicit"]),
  reasoningEffort: z.string().trim().min(1).max(64).optional(),
});
const roles = z.strictObject({
  planner: role.optional(),
  executor: role.optional(),
  reviewer: role.optional(),
});
const nativeRoleAliases = z.strictObject({
  planner: alias.optional(),
  executor: alias.optional(),
  reviewer: alias.optional(),
});
const childRouting = z.discriminatedUnion("mode", [
  z.strictObject({ mode: z.literal("inherit-requested-route") }),
  z.strictObject({ mode: z.literal("configured-leaf"), alias }),
  z.strictObject({ mode: z.literal("explicit-role-aliases") }),
]);
const budget = z.discriminatedUnion("mode", [
  z.strictObject({ mode: z.literal("off") }),
  z.strictObject({ mode: z.literal("observe") }),
  z.strictObject({
    mode: z.literal("native-prompt-enforcement"),
    maxUpstreamCalls: z.number().int().min(1).max(4096).optional(),
    maxDurationMs: z.number().int().min(1000).max(86_400_000).optional(),
    maxConcurrentAttempts: z.number().int().min(1).max(64).optional(),
    maxEstimatedCostUsd: z.number().positive().max(100_000).optional(),
    unattributed: z.literal("reject").optional(),
  }),
]);

export const orchestrationGetProfileInput = z.strictObject({
  profileId: opaqueId.optional(),
  baseComboId: opaqueId.optional(),
});

export const orchestrationPatchProfileInput = z.strictObject({
  profileId: opaqueId.optional(),
  expectedRevision: revision.or(z.literal(0)),
  patch: z.strictObject({
    ownerMode: z.enum(["native", "gateway"]).optional(),
    baseComboId: opaqueId.optional(),
    roles: roles.extend({ reviewer: role.nullable().optional() }).optional(),
    nativeRoleAliases: nativeRoleAliases
      .extend({ reviewer: alias.nullable().optional() })
      .optional(),
    childRouting: childRouting.optional(),
    budget: budget.optional(),
  }),
});

export const orchestrationBindSessionInput = z.strictObject({
  profileId: opaqueId,
  sessionId: opaqueId,
});
export const orchestrationGetActivityInput = z.strictObject({
  bindingId: opaqueId.optional(),
  sessionId: opaqueId.optional(),
  requestId: opaqueId.optional(),
  limit: z.number().int().min(1).max(100).optional(),
  cursor: opaqueId.optional(),
});
export const orchestrationCancelScopeInput = z.strictObject({ bindingId: opaqueId });
const profileSummary = z.strictObject({
  profileId: opaqueId,
  revision,
  ownerMode: z.enum(["native", "gateway"]),
  baseComboId: opaqueId,
});
const profile = profileSummary.extend({
  baseComboRevision: opaqueId,
  roles,
  nativeRoleAliases,
  childRouting,
  budget,
});
const roleCapabilities = z.strictObject({
  efforts: z.array(z.string()),
  reasoningModes: z.array(z.enum(["inherit", "provider-default", "explicit"])),
  targets: z.array(
    z.strictObject({
      stepId: comboStepIdSchema,
      route: z.string(),
      resolvedModelId: z.string().min(1).max(300).nullable(),
      efforts: z.array(z.string()),
      connectionIds: z.array(opaqueId),
    })
  ),
});
export const orchestrationProfileCapabilitiesOutput = z.strictObject({
  profile: profile.optional(),
  profiles: z.array(profileSummary).optional(),
  capabilities: z.strictObject({
    transport: z.literal("authenticated-http"),
    availability: z.enum(["available", "unavailable", "not-selected"]),
    unavailableReason: z.string().optional(),
    modes: z.array(z.enum(["native", "gateway"])),
    budgetModes: z.array(z.enum(["off", "observe", "native-prompt-enforcement"])),
    sameInferenceCredentialRequired: z.literal(true),
    roles: z.strictObject({
      planner: roleCapabilities.optional(),
      executor: roleCapabilities.optional(),
      reviewer: roleCapabilities.optional(),
    }),
  }),
});
export const orchestrationPatchProfileOutput = z.strictObject({ profile });
export const orchestrationBindSessionOutput = z.strictObject({
  profileId: opaqueId,
  status: z.enum(["pending", "observed"]),
});
export const orchestrationActivityOutput = z.record(z.string(), z.unknown());
export const orchestrationCancelScopeOutput = z.record(z.string(), z.unknown());

const fromMcp = {
  sourceEndpoints: ["/api/mcp/stream", "/api/mcp/sse"],
  phase: 2,
  auditLevel: "basic",
} as const;

export const orchestrationGetProfileTool = {
  ...fromMcp,
  name: "omniroute_orchestration_get_profile",
  description:
    "Read a profile you own and the reasoning choices available for its authorized targets.",
  inputSchema: orchestrationGetProfileInput,
  outputSchema: orchestrationProfileCapabilitiesOutput,
  scopes: ["read:orchestration-profile"],
} as const satisfies McpToolDefinition<
  typeof orchestrationGetProfileInput,
  typeof orchestrationProfileCapabilitiesOutput
>;

export const orchestrationPatchProfileTool = {
  ...fromMcp,
  name: "omniroute_orchestration_patch_profile",
  description:
    "Save a new version of your orchestration profile. Provide the expected revision, or zero to create a profile.",
  inputSchema: orchestrationPatchProfileInput,
  outputSchema: orchestrationPatchProfileOutput,
  scopes: ["write:orchestration-profile"],
} as const satisfies McpToolDefinition<
  typeof orchestrationPatchProfileInput,
  typeof orchestrationPatchProfileOutput
>;

export const orchestrationBindSessionTool = {
  ...fromMcp,
  name: "omniroute_orchestration_bind_session",
  description:
    "Select a profile for future prompts in your native session. The association stays pending until the gateway observes the exact session ID.",
  inputSchema: orchestrationBindSessionInput,
  outputSchema: orchestrationBindSessionOutput,
  scopes: ["write:orchestration-profile"],
} as const satisfies McpToolDefinition<
  typeof orchestrationBindSessionInput,
  typeof orchestrationBindSessionOutput
>;

export const orchestrationGetActivityTool = {
  ...fromMcp,
  name: "omniroute_orchestration_get_activity",
  description:
    "Read your observed session bindings or the activity for an exact binding or request.",
  inputSchema: orchestrationGetActivityInput,
  outputSchema: orchestrationActivityOutput,
  scopes: ["read:orchestration-trace"],
} as const satisfies McpToolDefinition<
  typeof orchestrationGetActivityInput,
  typeof orchestrationActivityOutput
>;

export const orchestrationCancelScopeTool = {
  ...fromMcp,
  name: "omniroute_orchestration_cancel_scope",
  description: "Cancel an active orchestration scope you own by its exact binding ID.",
  inputSchema: orchestrationCancelScopeInput,
  outputSchema: orchestrationCancelScopeOutput,
  scopes: ["cancel:orchestration-scope"],
} as const satisfies McpToolDefinition<
  typeof orchestrationCancelScopeInput,
  typeof orchestrationCancelScopeOutput
>;

export const ORCHESTRATION_PROFILE_MCP_TOOLS = [
  orchestrationGetProfileTool,
  orchestrationPatchProfileTool,
  orchestrationBindSessionTool,
  orchestrationGetActivityTool,
  orchestrationCancelScopeTool,
] as const;

export type McpOrchestrationProfile = z.infer<typeof profile>;
export type McpOrchestrationRoleCapabilities = z.infer<typeof roleCapabilities>;
