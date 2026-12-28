/**
 * Redacted-safe quota-window skip rows for ALL_TARGETS_SKIPPED 503 bodies.
 * Connection ids are prefix-only (8 chars). Labels match AUTH / usage API.
 */

import { getQuotaCache } from "@/domain/quotaCache";
import { formatQuotaWindowLabel } from "../quotaWindowLabel.ts";

export type QuotaSkipTarget = {
  provider?: string;
  model?: string;
  modelStr?: string;
  // Unpinned targets carry null.
  connectionId?: string | null;
};

export type QuotaSkipExclusion = {
  provider: string;
  model?: string;
  reason: string;
};

type QuotaInfo = NonNullable<ReturnType<typeof getQuotaCache>>["quotas"][string];

const EXHAUSTED_USED_PERCENT = 99;

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function exhaustedWindowReason(key: string, quota: QuotaInfo, connPrefix: string): string | null {
  const remaining = quota.remainingPercentage;
  if (typeof remaining !== "number" || !Number.isFinite(remaining)) return null;
  const used = Math.max(0, Math.min(100, 100 - remaining));
  if (used < EXHAUSTED_USED_PERCENT) return null;

  const label = formatQuotaWindowLabel({
    key,
    displayName: quota.displayName,
    windowSeconds: quota.windowSeconds,
  });
  return `quota:${label} ${Math.round(used)}% conn:${connPrefix}`;
}

export function collectQuotaWindowExclusions(targets: QuotaSkipTarget[]): QuotaSkipExclusion[] {
  const seen = new Set<string>();
  const out: QuotaSkipExclusion[] = [];

  for (const target of targets) {
    const connectionId = nonEmptyString(target.connectionId);
    if (!connectionId) continue;
    const entry = getQuotaCache(connectionId);
    if (!entry?.quotas) continue;

    const provider = nonEmptyString(target.provider) ?? "unknown";
    const model = nonEmptyString(target.modelStr) ?? nonEmptyString(target.model);
    const identity = model ? { provider, model } : { provider };
    const connPrefix = connectionId.slice(0, 8);

    for (const [key, quota] of Object.entries(entry.quotas)) {
      const reason = exhaustedWindowReason(key, quota, connPrefix);
      if (reason === null) continue;
      const dedupe = `${provider}|${model ?? ""}|${reason}`;
      if (seen.has(dedupe)) continue;
      seen.add(dedupe);
      out.push({ ...identity, reason });
    }
  }

  return out;
}

export function formatQuotaSkipMessage(exclusions: QuotaSkipExclusion[]): string | null {
  if (exclusions.length === 0) return null;
  const windows = [...new Set(exclusions.map((row) => row.reason.replace(/^quota:/, "")))];
  return windows.slice(0, 4).join("; ");
}
