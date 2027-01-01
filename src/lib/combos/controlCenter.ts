import { normalizeComboModels, type ComboStep } from "./steps";
import { resolveProviderAlias } from "../../../open-sse/services/providerAlias.ts";

type JsonRecord = Record<string, unknown>;

export type ComboControlCenterHealthState = "healthy" | "warning" | "critical" | "idle";

export interface ComboControlCenterCombo {
  id?: string;
  name?: string;
  strategy?: string | null;
  models?: unknown[];
  isActive?: boolean | null;
  type?: string | null;
  config?: JsonRecord | null;
  /**
   * #17393: connectionId → account display name, resolved server-side by the
   * combo route (the browser cannot read the connection table itself).
   */
  connectionLabels?: Record<string, string> | null;
}

export interface ComboControlCenterMetrics {
  totalRequests?: number;
  totalSuccesses?: number;
  totalFailures?: number;
  totalFallbacks?: number;
  avgLatencyMs?: number;
  successRate?: number;
  fallbackRate?: number;
  lastUsedAt?: string | null;
}

export interface ComboControlCenterHealth {
  performance?: {
    avgLatencyMs?: number;
    successRate?: number;
    totalRequests?: number;
  };
  quotaHealth?: {
    worstRemainingPct?: number | null;
    providers?: Array<{
      provider: string;
      remainingPct: number | null;
      isExhausted: boolean;
      trend: "improving" | "stable" | "declining";
    }>;
  };
  usageSkew?: {
    giniCoefficient?: number;
    modelDistribution?: Array<{ model: string; requestShare: number; tokenShare: number }>;
  };
  targetHealth?: ComboControlCenterTargetHealth[];
}

export interface ComboControlCenterTargetHealth {
  executionKey?: string;
  stepId?: string | null;
  model?: string;
  provider?: string;
  connectionId?: string | null;
  label?: string | null;
  requests?: number;
  successRate?: number;
  avgLatencyMs?: number;
  lastStatus?: "ok" | "error" | null;
  lastUsedAt?: string | null;
  quotaRemainingPct?: number | null;
  quotaIsExhausted?: boolean | null;
  quotaTrend?: "improving" | "stable" | "declining" | null;
  quotaScope?: "connection" | "provider" | "none";
}

export interface ComboControlCenterTarget {
  id: string;
  kind: "model" | "combo-ref" | "provider-wildcard";
  index: number;
  label: string;
  model: string;
  provider: string | null;
  connectionId: string | null;
  /**
   * #17393: the account this target is pinned to, rendered in full. `null`
   * means no connection is pinned (the UI shows the "dynamic" placeholder).
   */
  accountLabel: string | null;
  weight: number;
  tags: string[];
  health: ComboControlCenterTargetHealth | null;
}

export interface ComboControlCenterSummary {
  strategy: string;
  isActive: boolean;
  targetCount: number;
  modelTargetCount: number;
  nestedComboCount: number;
  providerCount: number;
  totalRequests: number;
  successRate: number;
  avgLatencyMs: number;
  fallbackRate: number;
  worstQuotaRemainingPct: number | null;
  usageSkew: number;
  healthState: ComboControlCenterHealthState;
  healthReasons: string[];
}

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function toNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function toString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function providerFromModel(model: string | null | undefined): string | null {
  if (!model) return null;
  // Resolve through the general alias table that target resolution applies
  // before dispatch, so this label matches what actually executed upstream
  // instead of a raw, un-aliased prefix slice.
  const slashIndex = model.indexOf("/");
  if (slashIndex <= 0) return null;
  const prefix = model.slice(0, slashIndex);
  return resolveProviderAlias(prefix) || prefix;
}

function normalizeSuccessRate(value: unknown): number {
  const rate = toNumber(value, 0);
  if (rate <= 1) return Math.round(rate * 100);
  return Math.round(rate);
}

function getMetricRequests(metrics?: ComboControlCenterMetrics | null): number {
  return toNumber(metrics?.totalRequests, 0);
}

function getHealthRequests(health?: ComboControlCenterHealth | null): number {
  return toNumber(health?.performance?.totalRequests, 0);
}

function getStepTags(step: ComboStep): string[] {
  return step.kind === "model" && Array.isArray(step.tags) ? step.tags : [];
}

function getStepLabel(step: ComboStep): string {
  if (step.label) return step.label;
  if (step.kind === "combo-ref") return `Combo → ${step.comboName}`;
  if (step.kind === "provider-wildcard") {
    return `All ${step.providerId}/${step.modelPattern}`;
  }
  return step.model;
}

/**
 * #17393: the account a target is pinned to, rendered in full.
 *
 * Resolution order: the connection's display name (resolved server-side from
 * the connection row, so a renamed account shows its current name) → the
 * step's stored label (the combo builder stores the account label there) →
 * the full, untruncated connection id. `null` means the target is not pinned
 * to a connection at all.
 */
export function resolveComboTargetAccountLabel(input: {
  label?: string | null;
  connectionId?: string | null;
  connectionLabels?: Record<string, string> | null;
}): string | null {
  const connectionId = toString(input.connectionId);
  if (!connectionId) return null;
  const resolved = toString(input.connectionLabels?.[connectionId]);
  if (resolved) return resolved;
  const label = toString(input.label);
  if (label) return label;
  return connectionId;
}

export function getComboControlCenterTargets(
  combo: ComboControlCenterCombo,
  health?: ComboControlCenterHealth | null,
  connectionLabels?: Record<string, string> | null
): ComboControlCenterTarget[] {
  const steps = normalizeComboModels(combo.models || [], { comboName: combo.name || null });
  const healthByStepId = new Map<string, ComboControlCenterTargetHealth>();
  const healthByModel = new Map<string, ComboControlCenterTargetHealth>();

  for (const target of health?.targetHealth || []) {
    const stepId = toString(target.stepId);
    const model = toString(target.model);
    if (stepId) healthByStepId.set(stepId, target);
    if (model && !healthByModel.has(model)) healthByModel.set(model, target);
  }

  return steps.map((step, index) => {
    const model =
      step.kind === "combo-ref"
        ? step.comboName
        : step.kind === "provider-wildcard"
          ? `${step.providerId}/${step.modelPattern}`
          : step.model;
    const healthEntry = healthByStepId.get(step.id) || healthByModel.get(model) || null;
    const provider =
      step.kind === "model"
        ? step.providerId || providerFromModel(step.model) || healthEntry?.provider || null
        : step.kind === "provider-wildcard"
          ? step.providerId
          : null;
    const connectionId =
      step.kind === "model" || step.kind === "provider-wildcard" ? step.connectionId || null : null;

    return {
      id: step.id,
      kind: step.kind,
      index,
      label: getStepLabel(step),
      model,
      provider,
      connectionId,
      accountLabel: resolveComboTargetAccountLabel({
        label: step.label,
        connectionId,
        connectionLabels,
      }),
      weight: step.weight || 0,
      tags: getStepTags(step),
      health: healthEntry,
    };
  });
}

export function getResolvedComboControlCenterTargets(
  health?: ComboControlCenterHealth | null
): ComboControlCenterTargetHealth[] {
  return Array.isArray(health?.targetHealth) ? health.targetHealth : [];
}

function countProviders(
  targets: ComboControlCenterTarget[],
  resolvedTargets: ComboControlCenterTargetHealth[]
): number {
  const providers = new Set<string>();
  for (const target of targets) {
    if (target.provider) providers.add(target.provider);
  }
  for (const target of resolvedTargets) {
    const provider = toString(target.provider);
    if (provider) providers.add(provider);
  }

  return providers.size;
}

function assessComboHealth({
  totalRequests,
  successRate,
  fallbackRate,
  worstQuotaRemainingPct,
  usageSkew,
  hasExhaustedQuota,
}: Pick<
  ComboControlCenterSummary,
  "totalRequests" | "successRate" | "fallbackRate" | "worstQuotaRemainingPct" | "usageSkew"
> & { hasExhaustedQuota: boolean }): Pick<
  ComboControlCenterSummary,
  "healthState" | "healthReasons"
> {
  const healthReasons: string[] = [];
  let healthState: ComboControlCenterHealthState = "healthy";

  function report(severity: "warning" | "critical", reason: string) {
    healthReasons.push(reason);
    if (healthState !== "critical") healthState = severity;
  }

  if (totalRequests === 0) healthReasons.push("No recent combo traffic");
  if (successRate > 0 && successRate < 80) report("critical", "Low success rate");
  else if (successRate > 0 && successRate < 95) report("warning", "Success rate below target");
  if (fallbackRate >= 20) report("warning", "High fallback rate");
  else if (fallbackRate >= 10) report("warning", "Elevated fallback rate");
  const remaining = worstQuotaRemainingPct ?? Infinity;
  if (hasExhaustedQuota) report("critical", "At least one quota is exhausted");
  else if (remaining < 10) {
    report("critical", "Quota is nearly exhausted");
  } else if (remaining < 25) {
    report("warning", "Quota is getting low");
  }
  if (usageSkew >= 0.5) report("warning", "Traffic distribution is highly skewed");

  // Idle takes precedence, but the dashboard still shows all observed reasons.
  if (totalRequests === 0 && worstQuotaRemainingPct === null) healthState = "idle";
  return { healthState, healthReasons };
}

function getQuotaStatus(quota: ComboControlCenterHealth["quotaHealth"]) {
  const worstQuotaRemainingPct =
    typeof quota?.worstRemainingPct === "number" ? quota.worstRemainingPct : null;
  const hasExhaustedQuota = Boolean(quota?.providers?.some((provider) => provider.isExhausted));
  return { worstQuotaRemainingPct, hasExhaustedQuota };
}

function getComboHealthMetrics(
  metrics?: ComboControlCenterMetrics | null,
  health?: ComboControlCenterHealth | null
) {
  const healthRequests = getHealthRequests(health);
  const metricRequests = getMetricRequests(metrics);
  const totalRequests = healthRequests || metricRequests;
  const successRate =
    healthRequests > 0
      ? normalizeSuccessRate(health?.performance?.successRate)
      : normalizeSuccessRate(metrics?.successRate);
  const avgLatencyMs =
    toNumber(health?.performance?.avgLatencyMs, 0) || toNumber(metrics?.avgLatencyMs, 0);
  const fallbackRate = normalizeSuccessRate(metrics?.fallbackRate);
  const { worstQuotaRemainingPct, hasExhaustedQuota } = getQuotaStatus(health?.quotaHealth);
  const usageSkew = toNumber(health?.usageSkew?.giniCoefficient, 0);
  const values = {
    totalRequests,
    successRate,
    avgLatencyMs,
    fallbackRate,
    worstQuotaRemainingPct,
    usageSkew,
  };
  const { healthState, healthReasons } = assessComboHealth({ ...values, hasExhaustedQuota });
  return {
    ...values,
    healthState,
    healthReasons: healthReasons.length > 0 ? healthReasons : ["Combo looks healthy"],
  };
}

export function summarizeComboControlCenter(
  combo: ComboControlCenterCombo,
  metrics?: ComboControlCenterMetrics | null,
  health?: ComboControlCenterHealth | null
): ComboControlCenterSummary {
  const targets = getComboControlCenterTargets(combo, health);
  const resolvedTargets = getResolvedComboControlCenterTargets(health);
  const providerCount = countProviders(targets, resolvedTargets);

  const healthMetrics = getComboHealthMetrics(metrics, health);

  return {
    strategy: combo.strategy || "priority",
    isActive: combo.isActive !== false,
    targetCount: targets.length,
    modelTargetCount: targets.filter(
      (target) => target.kind === "model" || target.kind === "provider-wildcard"
    ).length,
    nestedComboCount: targets.filter((target) => target.kind === "combo-ref").length,
    providerCount,
    ...healthMetrics,
  };
}

export function extractComboRuntimeConfig(combo: ComboControlCenterCombo): JsonRecord {
  const config = isRecord(combo.config) ? combo.config : {};
  // Virtual auto combos nest the resolved router knobs under `config.auto`
  // (virtualFactory.ts). Unwrapping one level keeps each setting on its own
  // row instead of a single `auto` row holding a stringified mega-object.
  if (combo.type === "auto" && isRecord(config.auto)) {
    const { auto, ...rest } = config;
    return { ...auto, ...rest };
  }
  return config;
}

/**
 * Resolved targets for a virtual auto combo. The UUID-keyed combo-health
 * endpoint can't serve auto/* ids, so the materialized `models` steps — the
 * runtime-resolved candidate set — stand in, with every metric left absent
 * (no fabricated health numbers).
 */
export function getVirtualComboResolvedTargets(
  combo: ComboControlCenterCombo
): ComboControlCenterTargetHealth[] {
  return getComboControlCenterTargets(combo, null).map((target) => ({
    stepId: target.id,
    model: target.model,
    provider: target.provider ?? undefined,
    connectionId: target.connectionId,
    label: target.label,
    quotaScope: "none" as const,
  }));
}
