import { z } from "zod";
import { comboTargetScheduleSchema } from "@omniroute/open-sse/services/combo/targetSchedule";
import { isReservedComboName } from "@/shared/constants/autoComboNames";
import {
  ACCOUNT_FALLBACK_STRATEGY_VALUES,
  ROUTING_STRATEGY_VALUES,
} from "@/shared/constants/routingStrategies";
import { SUPPORTED_BATCH_ENDPOINTS } from "@/shared/constants/batchEndpoints";
import { MAX_REQUEST_BODY_LIMIT_MB, MIN_REQUEST_BODY_LIMIT_MB } from "@/shared/constants/bodySize";
import { COMBO_CONFIG_MODES } from "@/shared/constants/comboConfigMode";
import { providerAllowsOptionalApiKey } from "@/shared/constants/providers";
import { HIDEABLE_SIDEBAR_ITEM_IDS } from "@/shared/constants/sidebarVisibility";
import {
  isForbiddenUpstreamHeaderName,
  isForbiddenCustomHeaderName,
} from "@/shared/constants/upstreamHeaders";
import { MAX_TIMER_TIMEOUT_MS } from "@/shared/utils/runtimeTimeouts";
import {
  COMBO_ENDPOINTS,
  isAllowedCapabilityRouteStrategy,
} from "@omniroute/open-sse/config/comboEndpoints.ts";
import { resolveRegisteredFeatureFlag } from "@/shared/utils/featureFlagResolverBridge";
import { OPENAI_SERVICE_TIER_VALUES } from "@omniroute/open-sse/config/serviceTier.ts";
import { jevInstructionsSchema } from "@omniroute/open-sse/services/combo/jevInstructions.ts";
import { decisionRoutingConfigSchema } from "@omniroute/open-sse/services/decision/schema.ts";

// ──── Combo Schemas ────

export const comboStepMetaSchema = {
  id: z.string().trim().min(1).max(200).optional(),
  weight: z.number().min(0).max(100).optional().default(0),
  label: z.string().trim().min(1).max(200).optional(),
  fallbackOnlyOnQuotaExhaustion: z.boolean().optional(),
  schedule: comboTargetScheduleSchema.optional(),
};

export const comboModelStepInputSchema = z.object({
  kind: z.literal("model").optional(),
  provider: z.string().trim().min(1).max(120).optional(),
  providerId: z.string().trim().min(1).max(120).optional(),
  model: z.string().trim().min(1).max(300),
  connectionId: z.string().trim().min(1).max(200).nullable().optional(),
  allowedConnectionIds: z.array(z.string().trim().min(1).max(200)).max(250).optional(),
  tags: z.array(z.string().trim().min(1).max(100)).max(20).optional(),
  // Pipeline strategy (open-sse/services/pipeline.ts): an optional per-step
  // instruction. Steps run in `models` order — each step's output feeds the next
  // step's input, and this `prompt` is injected as that step's system instruction.
  // Ignored by every other strategy, so it is fully backward-compatible.
  prompt: z.string().trim().min(1).max(20000).optional(),
  ...comboStepMetaSchema,
});

export const comboRefStepInputSchema = z.object({
  kind: z.literal("combo-ref"),
  comboName: z.string().trim().min(1).max(100),
  ...comboStepMetaSchema,
});

// A combo entry can be a plain string (legacy), a legacy object, or a structured ComboStep.
export const comboModelEntry = z.union([
  z.string().trim().min(1).max(300),
  comboModelStepInputSchema,
  comboRefStepInputSchema,
]);

export const shadowRoutingSchema = z
  .object({
    enabled: z.boolean().optional(),
    targets: z.array(comboModelEntry).max(20).optional(),
    sampleRate: z.coerce.number().min(0).max(1).optional(),
    maxTargets: z.coerce.number().int().min(1).max(10).optional(),
    timeoutMs: z.coerce.number().int().min(1000).max(120000).optional(),
  })
  .strict();

export const evalRoutingSchema = z
  .object({
    enabled: z.boolean().optional(),
    suiteIds: z.array(z.string().trim().min(1).max(200)).max(50).optional(),
    maxAgeHours: z.coerce.number().min(1).max(8760).optional(),
    minCases: z.coerce.number().int().min(1).max(100000).optional(),
    qualityWeight: z.coerce.number().min(0).max(1).optional(),
    latencyWeight: z.coerce.number().min(0).max(1).optional(),
    cacheTtlMs: z.coerce.number().int().min(1000).max(300000).optional(),
  })
  .strict();

export const comboStrategySchema = z.enum(ROUTING_STRATEGY_VALUES);

export const scoringWeightsSchema = z
  .object({
    quota: z.number().min(0).max(1),
    health: z.number().min(0).max(1),
    costInv: z.number().min(0).max(1),
    latencyInv: z.number().min(0).max(1),
    taskFit: z.number().min(0).max(1),
    stability: z.number().min(0).max(1),
    tierPriority: z.number().min(0).max(1).optional().default(0.05),
    tierAffinity: z.number().min(0).max(1).optional().default(0.05),
    specificityMatch: z.number().min(0).max(1).optional().default(0.05),
    contextAffinity: z.number().min(0).max(1).optional().default(0.08),
    cacheAffinity: z.number().min(0).max(1).optional().default(0),
    sessionAvailability: z.number().min(0).max(1).optional().default(0.05),
    resetWindowAffinity: z.number().min(0).max(1).optional().default(0),
    // The scorer weighs these two as well (`DEFAULT_WEIGHTS`); leaving them out
    // meant zod dropped them from a saved config, and `normalizeScoringWeights`
    // then read the gap as a deliberate zero — silently disabling
    // anti-concentration and the quality signal, and inflating every other
    // weight to make the distribution sum to 1 again.
    //
    // The defaults below therefore DO change the effective weights of a stored
    // config that omitted these keys: the other thirteen stop being renormalized
    // upward (quota 0.1549 -> 0.1429, health 0.1740 -> 0.1605, and so on). That is
    // the correction, not a side effect — but it is a behaviour change, and the
    // PR says so rather than claiming the routing is untouched.
    connectionDensity: z.number().min(0).max(1).optional().default(0.0476),
    quality: z.number().min(0).max(1).optional().default(0.03),
    reliability: z.number().min(0).max(1).optional().default(0),
  })
  .optional();

export const compositeTierEntrySchema = z
  .object({
    stepId: z.string().trim().min(1).max(200),
    fallbackTier: z.string().trim().min(1).max(100).optional(),
    label: z.string().trim().min(1).max(200).optional(),
    description: z.string().trim().min(1).max(500).optional(),
  })
  .strict();

export const compositeTiersSchema = z
  .object({
    defaultTier: z.string().trim().min(1).max(100),
    tiers: z.record(z.string().trim().min(1).max(100), compositeTierEntrySchema),
  })
  .strict();

export const compressionModeSchema = z.enum([
  "off",
  "lite",
  "standard",
  "aggressive",
  "ultra",
  "rtk",
  "stacked",
  "codex-responses",
  "omniglyph",
]);

export const comboCompressionOverrideSchema = z.union([z.literal(""), compressionModeSchema]);

export const slaRoutingPolicySchema = z
  .object({
    targetP95Ms: z.coerce.number().int().positive().max(300000).optional(),
    maxErrorRate: z.coerce.number().min(0).max(1).optional(),
    maxCostPer1MTokens: z.coerce.number().positive().max(1000000).optional(),
    hardConstraints: z.boolean().optional(),
  })
  .strict();

// Feature 4985 — configurable response-body validation for combo routing. A 200 OK whose
// body fails this predicate fails over to the next target (same path as an HTTP error).
export const responseValidationSchema = z
  .object({
    forbiddenSubstrings: z.array(z.string().min(1).max(500)).max(50).optional(),
    requiredSubstrings: z.array(z.string().min(1).max(500)).max(50).optional(),
    minContentLength: z.coerce.number().int().min(0).max(1_000_000).optional(),
    jsonPathPredicates: z
      .array(
        z.object({
          path: z.string().trim().min(1).max(300),
          condition: z.enum(["exists", "nonEmpty", "equals", "notEquals"]),
          value: z.union([z.string().max(1000), z.number(), z.boolean()]).optional(),
        })
      )
      .max(20)
      .optional(),
  })
  .strict();

const comboServiceTierSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.enum(OPENAI_SERVICE_TIER_VALUES));

export const comboRuntimeConfigSchema = z
  .object({
    responseValidation: responseValidationSchema.optional(),
    strategy: comboStrategySchema.optional(),
    jevInstructions: jevInstructionsSchema.optional(),
    maxRetries: z.coerce.number().int().min(0).max(10).optional(),
    retryDelayMs: z.coerce.number().int().min(0).max(60000).optional(),
    fallbackDelayMs: z.coerce.number().int().min(0).max(60000).optional(),
    timeoutMs: z.coerce.number().int().min(1000).optional(),
    targetTimeoutMs: z.coerce.number().int().min(0).max(MAX_TIMER_TIMEOUT_MS).optional(),
    // Whole-combo wall-clock budget. 0 (default) means unlimited iteration;
    // the 10-minute COMBO_LOOP_SAFETY_TIMEOUT_MS hang-stop still applies.
    // A positive value replaces that safety net for this combo.
    comboTimeoutMs: z.coerce.number().int().min(0).max(MAX_TIMER_TIMEOUT_MS).optional(),
    concurrencyPerModel: z.coerce.number().int().min(1).max(20).optional(),
    queueTimeoutMs: z.coerce.number().int().min(1000).max(120000).optional(),
    // #3872: pre-cascade semaphore queue depth (round-robin). 0 = fail over immediately.
    queueDepth: z.coerce.number().int().min(0).max(100).optional(),
    // Per-combo sticky round-robin batch size. When unset, handleRoundRobinCombo
    // falls back to the global `settings.stickyRoundRobinLimit` so the existing
    // knob still controls the default. 0 clamps to 1 (no batching) upstream.
    stickyRoundRobinLimit: z.coerce.number().int().min(0).max(1000).optional(),
    // #6168: opt-out for per-conversation session stickiness. When true, a combo does
    // not pin a conversation to the account that served it (keyed by the request's session
    // identity, or the first message when there is none). Per-combo `config`
    // wins over the global `settings.disableSessionStickiness` fallback. Default false
    // preserves the #3825 prompt-cache/504 fix.
    disableSessionStickiness: z.boolean().optional(),
    stickyWeightedLimit: z.coerce.number().int().min(0).max(1000).optional(),
    healthCheckEnabled: z.boolean().optional(),
    healthCheckTimeoutMs: z.coerce.number().int().min(100).max(30000).optional(),
    handoffThreshold: z.coerce.number().min(0.5).max(0.94).optional(),
    handoffModel: z.string().trim().max(200).optional(),
    handoffProviders: z.array(z.string().trim().min(1).max(100)).max(10).optional(),
    maxMessagesForSummary: z.coerce.number().int().min(5).max(100).optional(),
    maxComboDepth: z.coerce.number().int().min(1).max(10).optional(),
    // #11134: shared per-request attempt budget. Bounds mirror
    // MAX_GLOBAL_ATTEMPTS_HARD_CAP (200) in comboPredicates.ts.
    maxGlobalAttempts: z.coerce.number().int().min(1).max(200).optional(),
    // Opt-in call budget: over `budgetCalls` requests per `budgetWindowMs`, the combo is
    // withheld and the request runs on its first target only. Both unset = no budget.
    budgetCalls: z.coerce.number().int().min(1).max(1_000_000).optional(),
    budgetWindowMs: z.coerce.number().int().min(1000).max(86_400_000).optional(),
    nestedComboMode: z.enum(["flatten", "execute"]).optional(),
    trackMetrics: z.boolean().optional(),
    reasoningTokenBufferEnabled: z.boolean().optional(),
    // COMBO_REASONING_HOLDBACK_ENABLED: hold a streaming target back until its first answer, and
    // list the providers that may receive the reasoning draft of a target that was cut.
    retainReasoningBeforeAnswer: z.boolean().optional(),
    reasoningCheckpointProviders: z.array(z.string().trim().min(1).max(100)).max(20).optional(),
    // COMBO_STREAM_CHECKPOINT_ENABLED: resume a stream cut after output at the next target,
    // among the providers listed in `reasoningCheckpointProviders`.
    resumeStreamFromCheckpoint: z.boolean().optional(),
    // Keep (not drop) targets whose known output ceiling is below max_tokens.
    outputLimitAdvisory: z.boolean().optional(),
    // #23630: on a reasoning request, try targets with a larger known output ceiling before
    // one whose ceiling equals max_tokens. Per combo only: updateComboDefaultsSchema refuses it.
    demoteZeroOutputHeadroom: z.boolean().optional(),
    reasoningTransportFallback: z.enum(["skip", "drop"]).optional(),
    compressionMode: compressionModeSchema.optional(),
    comboCooldownWaitEnabled: z.boolean().optional(),
    failoverBeforeRetry: z.boolean().optional(),
    fallbackOnlyOnConfirmedOverload: z.boolean().optional(),
    trackStreamReadinessInCircuitBreaker: z.boolean().optional(),
    maxSetRetries: z.coerce.number().int().min(0).max(10).optional(),
    setRetryDelayMs: z.coerce.number().int().min(0).max(60000).optional(),
    zeroLatencyOptimizationsEnabled: z.boolean().optional(),
    hedging: z.boolean().optional(),
    hedgeDelayMs: z.coerce.number().int().min(0).max(60000).optional(),
    fallbackCompressionMode: compressionModeSchema.optional(),
    fallbackCompressionThreshold: z.coerce.number().int().min(0).max(2_000_000).optional(),
    predictiveTtftMs: z.coerce.number().int().min(0).max(300000).optional(),
    relayMode: z.enum(["schema-locked", "standard"]).optional(),
    // Auto-Combo / LKGP Extensions
    candidatePool: z.array(z.string().min(1)).optional(),
    accountPreferences: z
      .record(
        z.string().trim().min(1).max(200),
        z.enum(["preferred", "normal", "reserve", "excluded"])
      )
      .refine((entries) => Object.keys(entries).length <= 500, "At most 500 account preferences")
      .optional(),
    weights: scoringWeightsSchema.optional(),
    modePack: z.string().max(100).optional(),
    budgetCap: z.number().positive().optional(),
    explorationRate: z.number().min(0).max(1).optional(),
    routerStrategy: z.string().optional(),
    slaTargetP95Ms: z.coerce.number().int().positive().max(300000).optional(),
    slaMaxErrorRate: z.coerce.number().min(0).max(1).optional(),
    slaMaxCostPer1MTokens: z.coerce.number().positive().max(1000000).optional(),
    slaHardConstraints: z.boolean().optional(),
    sla: slaRoutingPolicySchema.optional(),
    // `nadir` auto-router strategy (open-sse/services/autoCombo/nadirStrategy.ts).
    nadir: z
      .object({
        apiKey: z.string().trim().max(200).optional(),
        baseUrl: z.string().trim().max(500).optional(),
        timeoutMs: z.coerce.number().int().min(100).max(30_000).optional(),
      })
      .strict()
      .optional(),
    // `decision` auto-router strategy (open-sse/services/autoCombo/decisionStrategy.ts).
    // Strict: the credential is a connectionId reference, never a stored apiKey.
    decision: decisionRoutingConfigSchema.optional(),
    // Virtual/auto combos keep their router knobs under `config.auto`; only its decision
    // block is validated here, the rest stays as free-form as before.
    auto: z
      .object({ decision: decisionRoutingConfigSchema.optional() })
      .passthrough()
      .nullable()
      .optional(),
    compositeTiers: compositeTiersSchema.optional(),
    resetAwareSessionWeight: z.coerce.number().min(0).max(100).optional(),
    resetAwareWeeklyWeight: z.coerce.number().min(0).max(100).optional(),
    resetAwareTieBandPercent: z.coerce.number().min(0).max(100).optional(),
    resetAwareExhaustionGuardPercent: z.coerce.number().min(0).max(100).optional(),
    resetAwareNoQuotaFloor: z.coerce.number().min(0).max(1).optional(),
    quotaWeightedFloorPercent: z.coerce.number().min(0).max(100).optional(),
    quotaWeightedScoring: z.enum(["leftover", "pace"]).optional(),
    resetAwareQuotaCacheTtlMs: z.coerce.number().int().min(0).max(300_000).optional(),
    resetAwareQuotaCacheMaxStaleMs: z.coerce.number().int().min(0).max(3_600_000).optional(),
    resetWindowWindows: z.array(z.enum(["weekly", "session", "monthly"])).optional(),
    resetWindowIncludeSession: z.boolean().optional(),
    resetWindowTieBandMs: z.coerce.number().int().min(0).max(86_400_000).optional(),
    resetWindowQuotaCacheTtlMs: z.coerce.number().int().min(0).max(300_000).optional(),
    resetWindowQuotaCacheMaxStaleMs: z.coerce.number().int().min(0).max(3_600_000).optional(),
    // Connection-aware expansion for group-B combo strategies is opt-in.
    connectionAwareExpansion: z.boolean().optional(),
    connectionAwareExpansionMaxPerTarget: z.coerce.number().int().min(1).max(64).optional(),
    // Apply account fresh-session thresholds to explicitly configured combo pins.
    respectPinnedSessionAdmission: z.boolean().optional(),
    shadowRouting: shadowRoutingSchema.optional(),
    evalRouting: evalRoutingSchema.optional(),
    // Fusion strategy (open-sse/services/fusion.ts): the panel is the combo's
    // targets; `judgeModel` synthesizes the final answer (defaults to the first
    // panel model when unset); `fusionTuning` controls quorum-grace collection.
    judgeModel: z.string().trim().max(200).optional(),
    fusionTuning: z
      .object({
        minPanel: z.coerce.number().int().min(1).max(50).optional(),
        stragglerGraceMs: z.coerce.number().int().min(0).max(120_000).optional(),
        panelHardTimeoutMs: z.coerce.number().int().min(1000).max(600_000).optional(),
        // Hard cap on panel size (issue #1905) — see FUSION_DEFAULTS.maxPanel in
        // open-sse/services/fusion.ts. Bounds how many models can be fanned out
        // and buffered in memory concurrently before the container's heap ceiling
        // is at risk.
        maxPanel: z.coerce.number().int().min(1).max(200).optional(),
      })
      .strict()
      .optional(),
    // Opt-in planner/executor mode for the pipeline strategy. The first model
    // owns reasoning/final answers; the second emits native client tool calls.
    agenticOrchestration: z
      .object({
        enabled: z.boolean().optional(),
        maxToolRounds: z.coerce.number().int().min(1).max(32).optional(),
        contextCompaction: z
          .object({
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
          .strict()
          .optional(),
      })
      .strict()
      .optional(),
    // Withhold request/response message content from call logs for this combo.
    // Absent or false preserves the current logging behaviour.
    noLog: z.boolean().optional(),
    // Context window requirements for combo target filtering and sorting.
    // minContextWindow: filters out models with context windows below this threshold.
    // maxContextWindow: filters out models with context windows above this threshold.
    // preferLargeContext: sorts remaining targets by context size (descending).
    // contextFilterMode: "strict" excludes unknown-context models, "lenient" includes them.
    contextRequirements: z
      .object({
        minContextWindow: z.coerce.number().int().min(0).max(10_000_000).optional(),
        maxContextWindow: z.coerce.number().int().min(0).max(10_000_000).optional(),
        preferLargeContext: z.boolean().optional(),
        contextFilterMode: z.enum(["strict", "lenient"]).optional(),
      })
      .strict()
      .optional(),
    // Per-combo OpenAI tier, forwarded only to targets that accept service_tier. Read from the
    // combo's own config: comboDefaults and providerOverrides share this schema but do not apply it.
    service_tier: comboServiceTierSchema.optional(),
    serviceTier: comboServiceTierSchema.optional(),
    // Optional client-side sort hint for combo models.
    // Honored in the dashboard builder; reserved for future server-side use. Inert on execution.
    modelSort: z
      .object({ method: z.enum(["manual", "provider", "score", "name"]) })
      .passthrough()
      .optional(),
  })
  .passthrough()
  .transform((config) => {
    // Backward-compat shim: combos stored prior to v3.8.33 may carry zero-latency
    // feature flags (fallbackCompressionMode !== "off", hedging === true, or
    // predictiveTtftMs > 0) without the accompanying zeroLatencyOptimizationsEnabled
    // gate that the new schema requires. Auto-promote the flag when any such feature
    // is enabled but the gate is unset/false, so stored combos continue to round-trip
    // through PUT /api/combos/{id} without returning 400. This replaces the prior
    // superRefine that hard-rejected these payloads (see issue #4382).
    if (config.zeroLatencyOptimizationsEnabled === true) return config;

    const hasZeroLatencyFeature =
      config.hedging === true ||
      (typeof config.predictiveTtftMs === "number" && config.predictiveTtftMs > 0) ||
      (!!config.fallbackCompressionMode && config.fallbackCompressionMode !== "off");

    if (hasZeroLatencyFeature) {
      return { ...config, zeroLatencyOptimizationsEnabled: true };
    }
    return config;
  });

export const RESERVED_COMBO_NAME_MESSAGE =
  "auto and names starting with auto/ are reserved for the built-in automatic routes";

const comboNameBaseSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(100)
  .regex(
    /^[a-zA-Z0-9_/.\-\[\] ]+$/,
    "Name can only contain letters, numbers, spaces, -, _, /, ., [ and ]."
  );

export const comboNameSchema = comboNameBaseSchema.refine(
  (name) => !isReservedComboName(name),
  RESERVED_COMBO_NAME_MESSAGE
);

export const comboCapabilityRouteSchema = z
  .object({
    models: z.array(comboModelEntry).min(1, "a capability route requires at least one model"),
    strategy: comboStrategySchema.optional().default("priority"),
    config: comboRuntimeConfigSchema.optional(),
  })
  .strict()
  .superRefine(validateQuotaOnlyComboRefs);

export const comboCapabilityRoutesSchema = z
  .object({
    chat: comboCapabilityRouteSchema.optional(),
    search: comboCapabilityRouteSchema.optional(),
    "web-fetch": comboCapabilityRouteSchema.optional(),
    embeddings: comboCapabilityRouteSchema.optional(),
    rerank: comboCapabilityRouteSchema.optional(),
    images: comboCapabilityRouteSchema.optional(),
    "image-edits": comboCapabilityRouteSchema.optional(),
    videos: comboCapabilityRouteSchema.optional(),
    music: comboCapabilityRouteSchema.optional(),
    ocr: comboCapabilityRouteSchema.optional(),
    "audio-speech": comboCapabilityRouteSchema.optional(),
    "audio-transcriptions": comboCapabilityRouteSchema.optional(),
    "audio-translations": comboCapabilityRouteSchema.optional(),
    "audio-generation": comboCapabilityRouteSchema.optional(),
  })
  .strict()
  .superRefine((routes, ctx) => {
    const jevEnabled = resolveRegisteredFeatureFlag("COMBO_JEV_STRATEGY_ENABLED", false);
    for (const endpoint of COMBO_ENDPOINTS) {
      if (endpoint === "chat") continue;
      const route = routes[endpoint];
      rejectConfirmedOverloadDefault(route?.config, [endpoint, "config"], ctx);
      if (route && !isAllowedCapabilityRouteStrategy(endpoint, route.strategy, { jevEnabled })) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Strategy ${route.strategy} is not supported for ${endpoint}`,
          path: [endpoint, "strategy"],
        });
      }
    }
  });

function hasConfiguredCapabilityRoute(routes: unknown): boolean {
  if (!routes || typeof routes !== "object" || Array.isArray(routes)) return false;
  return Object.values(routes as Record<string, unknown>).some((route) => {
    if (!route || typeof route !== "object" || Array.isArray(route)) return false;
    const models = (route as { models?: unknown }).models;
    return Array.isArray(models) && models.length > 0;
  });
}

type QuotaOnlyComboRefState = {
  models?: Array<z.infer<typeof comboModelEntry>>;
  strategy?: string;
  config?: z.infer<typeof comboRuntimeConfigSchema>;
};

export function requiresQuotaOnlyComboRefExecute(value: QuotaOnlyComboRefState): boolean {
  const hasProtectedComboRef = value.models?.some(
    (step) =>
      typeof step === "object" &&
      step.kind === "combo-ref" &&
      step.fallbackOnlyOnQuotaExhaustion === true
  );
  return (
    (value.strategy === undefined || value.strategy === "priority") &&
    hasProtectedComboRef === true &&
    value.config?.nestedComboMode !== "execute"
  );
}

function isConfirmedOverloadPlan({ strategy, models }: QuotaOnlyComboRefState): boolean {
  return (
    (strategy === undefined || strategy === "priority") &&
    (models === undefined ||
      (models.length === 2 &&
        models.every((step) => typeof step === "object" && step.kind === "model")))
  );
}

function validateConfirmedOverloadPlan(
  value: QuotaOnlyComboRefState & { routes?: { chat?: QuotaOnlyComboRefState } | null },
  ctx: z.RefinementCtx
) {
  // routes.chat mirrors the top-level chat plan, and an update may send only the mirror.
  const invalid = [value, value.routes?.chat].some(
    (plan) =>
      plan?.config?.fallbackOnlyOnConfirmedOverload === true && !isConfirmedOverloadPlan(plan)
  );
  if (!invalid) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message:
      "Confirmed-overload fallback requires two explicit model targets in a priority chat plan.",
    path: ["config", "fallbackOnlyOnConfirmedOverload"],
  });
}

function rejectConfirmedOverloadDefault(
  config: { fallbackOnlyOnConfirmedOverload?: boolean } | undefined,
  path: string[],
  ctx: z.RefinementCtx
) {
  if (config?.fallbackOnlyOnConfirmedOverload === undefined) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: "fallbackOnlyOnConfirmedOverload is only supported in a combo's own config.",
    path: [...path, "fallbackOnlyOnConfirmedOverload"],
  });
}

function validateQuotaOnlyComboRefs(value: QuotaOnlyComboRefState, ctx: z.RefinementCtx): void {
  if (requiresQuotaOnlyComboRefExecute(value)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Quota-only combo references require nestedComboMode execute",
      path: ["config", "nestedComboMode"],
    });
  }
}

// #15251 — universal handoff config. The runtime
// (`open-sse/services/combo/comboSetup.ts` → `resolveUniversalHandoffConfig`)
// reads this off the combo record's top-level `universal_handoff` key (the
// `universalHandoff` alias is accepted because the runtime reads both), so the
// field must survive POST/PUT validation — defaults live in
// `DEFAULT_UNIVERSAL_HANDOFF_CONFIG`, and bounds here mirror its clamps.
export const universalHandoffSchema = z
  .object({
    enabled: z.boolean().optional(),
    trigger: z.enum(["on-switch", "always", "on-error"]).optional(),
    providerAllowlist: z.array(z.string().trim().min(1).max(100)).max(50).optional(),
    maxMessagesForSummary: z.coerce.number().int().min(5).max(100).optional(),
    handoffModel: z.string().trim().max(200).optional(),
    ttlMinutes: z.coerce.number().int().min(1).max(10080).optional(),
    preserveSystemPrompt: z.boolean().optional(),
    relayMode: z.enum(["schema-locked", "standard"]).optional(),
  })
  .strict();

export const createComboSchema = z
  .object({
    name: comboNameSchema,
    description: z.string().max(2000).optional(),
    // Optional label advertised as `display_name` in /v1/models. Lets a combo
    // carry a machine-oriented name while clients show something readable.
    displayName: z.string().trim().max(200).optional(),
    // A combo may target only a capability route (for example embeddings-only),
    // in which case the top-level chat plan stays empty. At least one target
    // must exist across the top-level plan or the capability routes.
    models: z.array(comboModelEntry).default([]),
    strategy: comboStrategySchema.optional().default("priority"),
    config: comboRuntimeConfigSchema.optional(),
    routes: comboCapabilityRoutesSchema.optional(),
    universal_handoff: universalHandoffSchema.optional(),
    universalHandoff: universalHandoffSchema.optional(),
    allowedProviders: z.array(z.string().trim().min(1).max(200)).max(100).optional(),
    allowedModelFamilies: z.array(z.string().trim().min(1).max(100)).max(100).optional(),
    system_message: z.string().max(50000).optional(),
    tool_filter_regex: z.string().max(1000).optional(),
    context_cache_protection: z.boolean().optional(),
    context_length: z.number().int().min(1000).max(2000000).optional(),
    // Optional embedding dimensions override for embedding combos.
    // When set, the value is forwarded to every upstream embedding request as
    // the `dimensions` field. Gemini's native embedContent transport maps it to
    // `output_dimensionality` itself; the OpenAI-compatible endpoint honors
    // `dimensions` natively, so no translation happens here (see #17158).
    // Stored as a string to match the OpenAI API convention; coerced to number
    // by the embedding handler. Leave unset to use each model's default.
    dimensions: z
      .string()
      .regex(/^\d+$/, "dimensions must be a positive integer string")
      .optional()
      .nullable(),
  })
  .superRefine((value, ctx) => {
    if (value.models.length === 0 && !hasConfiguredCapabilityRoute(value.routes)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "a combo requires at least one model",
        path: ["models"],
      });
    }
    validateQuotaOnlyComboRefs(value, ctx);
    validateConfirmedOverloadPlan(value, ctx);
  });

/** Refuse a per-combo option where it would be stored without any effect. */
function rejectZeroOutputHeadroomDefault(
  config: { demoteZeroOutputHeadroom?: boolean } | undefined,
  path: string[],
  ctx: z.RefinementCtx
) {
  if (config?.demoteZeroOutputHeadroom === undefined) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: "demoteZeroOutputHeadroom is only supported in a combo's own config",
    path: [...path, "demoteZeroOutputHeadroom"],
  });
}

export const updateComboDefaultsSchema = z
  .object({
    comboDefaults: comboRuntimeConfigSchema.optional(),
    providerOverrides: z.record(z.string().trim().min(1), comboRuntimeConfigSchema).optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.comboDefaults && !value.providerOverrides) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Nothing to update",
        path: [],
      });
    }

    if (value.comboDefaults?.compositeTiers) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "compositeTiers is only supported on concrete combos",
        path: ["comboDefaults", "compositeTiers"],
      });
    }
    rejectZeroOutputHeadroomDefault(value.comboDefaults, ["comboDefaults"], ctx);
    rejectConfirmedOverloadDefault(value.comboDefaults, ["comboDefaults"], ctx);

    for (const [providerId, config] of Object.entries(value.providerOverrides || {})) {
      if (config?.compositeTiers) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "compositeTiers is only supported on concrete combos",
          path: ["providerOverrides", providerId, "compositeTiers"],
        });
      }
      rejectZeroOutputHeadroomDefault(config, ["providerOverrides", providerId], ctx);
      rejectConfirmedOverloadDefault(config, ["providerOverrides", providerId], ctx);
    }
  });

export const updateComboSchema = z
  .object({
    name: comboNameBaseSchema.optional(),
    description: z.string().max(2000).optional().nullable(),
    displayName: z.string().trim().max(200).optional().nullable(),
    // An update may not remove every model from a combo, or a working combo
    // loses every target. Creation refuses an empty list too: since the CLI
    // gained --models (#10954), an empty draft has no remaining legitimate path.
    // A capability route (e.g. embeddings-only) still counts as a target, so the
    // check below allows clearing the chat plan when a route remains configured.
    models: z.array(comboModelEntry).optional(),
    strategy: comboStrategySchema.optional(),
    config: comboRuntimeConfigSchema.optional(),
    routes: comboCapabilityRoutesSchema.optional().nullable(),
    isActive: z.boolean().optional(),
    // Stored on the combo record and honoured by the readers — the builder's
    // option list and the dashboard grid both filter on it — but omitted here,
    // so the one endpoint a client can flip it through stripped the field and
    // a visibility-only update was rejected as empty. #12836
    isHidden: z.boolean().optional(),
    allowedProviders: z.array(z.string().trim().min(1).max(200)).max(100).optional().nullable(),
    allowedModelFamilies: z.array(z.string().trim().min(1).max(100)).max(100).optional().nullable(),
    overrideAllowedProviders: z.boolean().optional(),
    // Nullable like `description` and `context_length` above: an absent field means
    // "leave unchanged" because updateCombo merges over the stored record, so clearing
    // one needs an explicit null for updateCombo's null-means-delete pass (#12158).
    system_message: z.string().max(50000).optional().nullable(),
    tool_filter_regex: z.string().max(1000).optional().nullable(),
    context_cache_protection: z.boolean().optional().nullable(),
    context_length: z.number().int().min(1000).max(2000000).optional().nullable(),
    compressionOverride: comboCompressionOverrideSchema.optional(),
    // Nullable like `description`: absent leaves the stored value unchanged
    // (updateCombo merges over the record), explicit null clears it so the
    // runtime falls back to the global/default handoff config (#15251).
    universal_handoff: universalHandoffSchema.optional().nullable(),
    universalHandoff: universalHandoffSchema.optional().nullable(),
    dimensions: z
      .string()
      .regex(/^\d+$/, "dimensions must be a positive integer string")
      .optional()
      .nullable(),
  })
  .superRefine((value, ctx) => {
    validateConfirmedOverloadPlan(value, ctx);
    if (
      value.models !== undefined &&
      value.models.length === 0 &&
      !hasConfiguredCapabilityRoute(value.routes)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "an update cannot remove every model from a combo",
        path: ["models"],
      });
    }
    if (
      value.name === undefined &&
      value.description === undefined &&
      value.displayName === undefined &&
      value.models === undefined &&
      value.strategy === undefined &&
      value.config === undefined &&
      value.routes === undefined &&
      value.isActive === undefined &&
      value.isHidden === undefined &&
      value.allowedProviders === undefined &&
      value.allowedModelFamilies === undefined &&
      value.system_message === undefined &&
      value.tool_filter_regex === undefined &&
      value.context_cache_protection === undefined &&
      value.context_length === undefined &&
      value.compressionOverride === undefined &&
      value.universal_handoff === undefined &&
      value.universalHandoff === undefined &&
      value.dimensions === undefined
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "No valid fields to update",
        path: [],
      });
    }
  });

export const reorderCombosSchema = z
  .object({
    comboIds: z.array(z.string().trim().min(1).max(200)).min(1).max(1000),
  })
  .superRefine((value, ctx) => {
    if (new Set(value.comboIds).size !== value.comboIds.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "comboIds must be unique",
        path: ["comboIds"],
      });
    }
  });

export const testComboSchema = z.object({
  comboName: z.string().trim().min(1, "comboName is required"),
});

// POST /api/combos/decision-preview - Menu descriptions and an optional test decision for an
// unsaved `decision` auto-router combo (dashboard combo builder).
export const decisionPreviewSchema = z
  .object({
    decision: decisionRoutingConfigSchema.optional(),
    // Combo step model strings (`provider/model`); combo refs and wildcards are not sent.
    models: z.array(z.string().trim().min(1).max(300)).max(200),
    prompt: z.string().trim().min(1).max(8_000).optional(),
  })
  .strict();

// POST /api/combos/duplicate - Resolve an auto-combo template (e.g. "auto/best-coding")
// into a static, editable combo snapshot.
export const duplicateAutoComboSchema = z.object({
  name: z.string().trim().min(1, 'Missing required field: "name" (e.g. auto/best-coding)'),
  strategy: comboStrategySchema.optional(),
});
