import {
  claudeQuotaMatchesModel,
  isClaudeQuotaMetadata,
  isExplicitClaudeQuota429Text,
} from "@omniroute/open-sse/services/usage/claudeQuota.ts";
import { isRecord } from "./quotaNormalize";

type JsonRecord = Record<string, unknown>;

/**
 * A weekly reset event cannot release an unrelated Claude RPM or monthly-spend
 * cooldown. Require weekly provenance from the persisted upstream error: either
 * a named weekly window or Claude's native account-rate-limit quota wording.
 */
export function isClaudeWeeklyQuota429Signal(errorText: string | null | undefined): boolean {
  if (!errorText) return false;
  const lower = errorText.toLowerCase();
  return (
    lower.includes("weekly") ||
    lower.includes("seven_day") ||
    lower.includes("seven day") ||
    lower.includes("7-day") ||
    lower.includes("7d") ||
    (lower.includes("would exceed your account's rate limit") &&
      isExplicitClaudeQuota429Text(errorText))
  );
}

/** A reset event must not make one full/unknown governing window disappear. */
export function everyQuotaWindowReplenished(usage: JsonRecord): boolean {
  if (usage.message || usage._stale || !isRecord(usage.quotas)) return false;
  const windows = Object.values(usage.quotas);
  return (
    windows.length > 0 &&
    windows.every((value) => {
      if (!isRecord(value) || value.unlimited === true || value.fractionReported === false) {
        return false;
      }
      const remaining =
        typeof value.remainingPercentage === "number"
          ? value.remainingPercentage
          : typeof value.remaining === "number"
            ? value.remaining
            : null;
      return remaining !== null && Number.isFinite(remaining) && remaining > 0;
    })
  );
}

/** A partial session-only poll is not proof of a recovered weekly allowance. */
export function hasRecoveredClaudeWeeklyWindow(usage: JsonRecord): boolean {
  if (!isRecord(usage.quotas)) return false;
  return Object.entries(usage.quotas).some(([key, value]) => {
    // Normalized Claude quotas put model-scoped buckets in modelQuotas.
    // Reject similarly named rows here rather than treating a recovered
    // Opus/Haiku weekly bucket as recovered account-wide capacity.
    const normalized = key.trim().toLowerCase();
    if (!["weekly", "weekly (7d)", "7d"].includes(normalized)) return false;
    if (!isRecord(value) || value.fractionReported === false || value.unlimited === true) {
      return false;
    }
    const remaining =
      typeof value.remainingPercentage === "number"
        ? value.remainingPercentage
        : typeof value.remaining === "number"
          ? value.remaining
          : null;
    return remaining !== null && Number.isFinite(remaining) && remaining > 0;
  });
}

/**
 * A recovered account-wide bucket does not prove that an existing model-specific
 * quota lock has recovered. Clear it only when the fresh response supplies an
 * explicit matching weekly model quota with positive, reported remaining capacity.
 * Missing/empty/unknown model telemetry must fail closed (#17043).
 */
export function hasBlockingClaudeModelQuota(usage: JsonRecord, model: string): boolean {
  if (!isRecord(usage.modelQuotas)) return true;
  const matchingScopes = Object.values(usage.modelQuotas).filter((value) => {
    if (!isRecord(value) || !isClaudeQuotaMetadata(value.claudeQuota)) return false;
    return (
      value.claudeQuota.kind === "weekly_scoped" &&
      claudeQuotaMatchesModel(value.claudeQuota, model)
    );
  });
  if (matchingScopes.length === 0) return true;
  return matchingScopes.some((value) => {
    if (!isRecord(value)) return true;
    if (value.fractionReported === false || value.unlimited === true) return true;
    const remaining =
      typeof value.remainingPercentage === "number"
        ? value.remainingPercentage
        : typeof value.remaining === "number"
          ? value.remaining
          : null;
    return remaining === null || !Number.isFinite(remaining) || remaining <= 0;
  });
}
