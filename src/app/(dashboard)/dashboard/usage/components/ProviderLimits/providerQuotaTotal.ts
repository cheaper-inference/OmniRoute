import { hasMeasuredWindows } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { filterQuotasByVisibility, type QuotaVisibilityMap } from "./utils";
import { canonicalQuotaProviderGroup } from "./constants";

/**
 * One combined reading for a single provider. Callers pass accounts of that
 * provider only — windows from different providers must not share a bucket.
 */
export type ProviderQuotaKind = "sum" | "percentage" | "unlimited" | "unknown" | "shared";

export interface ProviderQuotaRow {
  name?: unknown;
  displayName?: unknown;
  used?: unknown;
  total?: unknown;
  remaining?: unknown;
  remainingPercentage?: unknown;
  unlimited?: unknown;
  isPercentageOnly?: unknown;
  fractionReported?: unknown;
  isCredits?: unknown;
  isResetCredits?: unknown;
  currency?: unknown;
  unit?: unknown;
  modelKey?: unknown;
  quotaGroupId?: unknown;
  modelScoped?: unknown;
}

export interface ProviderQuotaAccount {
  quotas?: readonly ProviderQuotaRow[] | null;
}

export interface ProviderQuotaTotal {
  name: string;
  displayName?: string;
  kind: ProviderQuotaKind;
  accountCount: number;
  /** True only for a sum of absolute used/total figures. */
  additive: boolean;
  used: number | null;
  total: number | null;
  remaining: number | null;
  remainingPercentage: number | null;
  currency?: string;
  unit?: string;
  scope?: string;
}

interface Bucket {
  name: string;
  displayName?: string;
  kind: ProviderQuotaKind;
  accountCount: number;
  used: number;
  total: number;
  percentSum: number;
  percentCount: number;
  currency?: string;
  unit?: string;
  scope?: string;
}

function finiteNumber(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

function hasCapacity(row: ProviderQuotaRow): boolean {
  const total = finiteNumber(row.total);
  const used = finiteNumber(row.used);
  return total !== null && total > 0 && used !== null && used >= 0;
}

function percentageRemaining(row: ProviderQuotaRow): number | null {
  const explicit = finiteNumber(row.remainingPercentage);
  if (explicit !== null) return clampPercent(explicit);
  const total = finiteNumber(row.total);
  const used = finiteNumber(row.used);
  if (total !== null && total > 0 && used !== null)
    return clampPercent(((total - used) / total) * 100);
  return null;
}

/** Absolute totals add. Percents, unlimited plans, and shared balances do not. */
function measureOf(row: ProviderQuotaRow): ProviderQuotaKind {
  if (row.isCredits === true || row.isResetCredits === true) return "shared";
  if (row.unlimited === true) return "unlimited";
  if (row.fractionReported === false && !hasCapacity(row)) return "unknown";
  if (row.isPercentageOnly === true || row.fractionReported === true) return "percentage";
  if (hasCapacity(row)) return "sum";
  if (finiteNumber(row.remainingPercentage) !== null) return "percentage";
  return "unknown";
}

function scopeOf(row: ProviderQuotaRow): string {
  return text(row.modelKey) || text(row.quotaGroupId) || (row.modelScoped === true ? "scoped" : "");
}

function bucketKey(row: ProviderQuotaRow, name: string, kind: ProviderQuotaKind): string {
  return [
    name.toLowerCase(),
    text(row.currency).toUpperCase(),
    text(row.unit).toLowerCase(),
    scopeOf(row).toLowerCase(),
    kind,
  ].join("\0");
}

function classifyRow(row: ProviderQuotaRow): { key: string; kind: ProviderQuotaKind } | null {
  const name = text(row?.name);
  if (!name) return null;
  let kind = measureOf(row);
  if (kind === "percentage" && percentageRemaining(row) === null) kind = "unknown";
  return { key: bucketKey(row, name, kind), kind };
}

function startBucket(row: ProviderQuotaRow, kind: ProviderQuotaKind): Bucket {
  const currency = text(row.currency).toUpperCase();
  const unit = text(row.unit);
  const scope = scopeOf(row);
  const displayName = text(row.displayName);
  return {
    name: text(row.name),
    ...(displayName ? { displayName } : {}),
    kind,
    accountCount: 0,
    used: 0,
    total: 0,
    percentSum: 0,
    percentCount: 0,
    ...(currency ? { currency } : {}),
    ...(unit ? { unit } : {}),
    ...(scope && scope !== "scoped" ? { scope } : {}),
  };
}

function addRow(bucket: Bucket, row: ProviderQuotaRow): void {
  bucket.accountCount += 1;
  if (bucket.kind === "sum") {
    bucket.used += finiteNumber(row.used) ?? 0;
    bucket.total += finiteNumber(row.total) ?? 0;
    return;
  }
  if (bucket.kind !== "percentage") return;
  const percent = percentageRemaining(row);
  if (percent === null) return;
  bucket.percentSum += percent;
  bucket.percentCount += 1;
}

function emptyReading(bucket: Bucket, additive: boolean): ProviderQuotaTotal {
  return {
    name: bucket.name,
    ...(bucket.displayName ? { displayName: bucket.displayName } : {}),
    kind: bucket.kind,
    accountCount: bucket.accountCount,
    additive,
    used: null,
    total: null,
    remaining: null,
    remainingPercentage: null,
    ...(bucket.currency ? { currency: bucket.currency } : {}),
    ...(bucket.unit ? { unit: bucket.unit } : {}),
    ...(bucket.scope ? { scope: bucket.scope } : {}),
  };
}

function finalizeBucket(bucket: Bucket): ProviderQuotaTotal {
  if (bucket.kind === "percentage") {
    return {
      ...emptyReading(bucket, false),
      remainingPercentage: bucket.percentCount > 0 ? bucket.percentSum / bucket.percentCount : null,
    };
  }
  if (bucket.kind !== "sum") return emptyReading(bucket, false);
  const remaining = Math.max(0, bucket.total - bucket.used);
  return {
    ...emptyReading(bucket, true),
    used: bucket.used,
    total: bucket.total,
    remaining,
    remainingPercentage: bucket.total > 0 ? (remaining / bucket.total) * 100 : null,
  };
}

function collectAccount(account: ProviderQuotaAccount, buckets: Map<string, Bucket>): void {
  const rows = Array.isArray(account?.quotas) ? account.quotas : [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const classified = classifyRow(row);
    if (!classified || seen.has(classified.key)) continue;
    seen.add(classified.key);
    const bucket = buckets.get(classified.key) ?? startBucket(row, classified.kind);
    addRow(bucket, row);
    buckets.set(classified.key, bucket);
  }
}

export function aggregateProviderQuotas(
  accounts: readonly ProviderQuotaAccount[] | null | undefined
): ProviderQuotaTotal[] {
  if (!Array.isArray(accounts)) return [];
  const buckets = new Map<string, Bucket>();
  for (const account of accounts) collectAccount(account, buckets);
  return [...buckets.values()].map(finalizeBucket);
}

/** Parsed rows drop `unlimited`; the raw payload is what still says the plan is uncapped. */
export function withRawUnlimitedFlag<T extends ProviderQuotaRow>(
  parsed: readonly T[] | null | undefined,
  rawQuotas: unknown
): T[] {
  if (!Array.isArray(parsed)) return [];
  if (!rawQuotas || typeof rawQuotas !== "object" || Array.isArray(rawQuotas)) return [...parsed];
  const raw = rawQuotas as Record<string, ProviderQuotaRow | undefined>;
  return parsed.map((row) => {
    if (!row || typeof row !== "object" || row.unlimited === true) return row;
    const name = text(row.name);
    if (!name || raw[name]?.unlimited !== true) return row;
    return { ...row, unlimited: true };
  });
}

type QuotaTotalConnection = { id: string; provider?: string | null; isActive?: boolean | null };
type QuotaTotalEntry = {
  quotas?: readonly ProviderQuotaRow[] | null;
  raw?: { quotas?: unknown } | null;
} | null;

export function providerQuotaTotals(
  connections: readonly QuotaTotalConnection[],
  quotaData: Record<string, QuotaTotalEntry | undefined>,
  quotaVisibility?: QuotaVisibilityMap
): ProviderQuotaTotal[] {
  // A deactivated account takes no traffic, so its quota is not capacity the provider can use (#22420).
  const active = connections.filter((connection) => connection.isActive ?? true);
  return aggregateProviderQuotas(
    active.map((connection) => ({
      quotas: filterQuotasByVisibility(
        { connectionId: connection.id, provider: connection.provider },
        withRawUnlimitedFlag(
          quotaData[connection.id]?.quotas,
          hasMeasuredWindows(connection.provider)
            ? undefined
            : quotaData[connection.id]?.raw?.quotas
        ),
        quotaVisibility
      ),
    }))
  );
}

export function providerQuotaTotalsByProvider(
  connections: readonly QuotaTotalConnection[],
  quotaData: Record<string, QuotaTotalEntry | undefined>,
  quotaVisibility?: QuotaVisibilityMap
): Map<string, ProviderQuotaTotal[]> {
  const grouped = new Map<string, QuotaTotalConnection[]>();
  for (const connection of connections) {
    const rawProvider = text(connection?.provider);
    if (!rawProvider) continue;
    const provider = canonicalQuotaProviderGroup(rawProvider);
    const list = grouped.get(provider) ?? [];
    list.push(connection);
    grouped.set(provider, list);
  }
  const totals = new Map<string, ProviderQuotaTotal[]>();
  for (const [provider, list] of grouped) {
    totals.set(provider, providerQuotaTotals(list, quotaData, quotaVisibility));
  }
  return totals;
}
