import type { FreeGate } from "./freeModelCatalog.ts";

export type MediaFreeQuotaKind = "ocr" | "embedding" | "rerank" | "image" | "video";
export type MediaFreeQuotaUnit =
  "requests" | "pages" | "credits" | "tokens" | "usd" | "images" | "seconds";
export type MediaFreeQuotaPeriod = "month" | "once" | "uncapped";

export interface MediaFreeQuota {
  kind: MediaFreeQuotaKind;
  amount: number;
  unit: MediaFreeQuotaUnit;
  period: MediaFreeQuotaPeriod;
  checkedAt: string;
  gates?: FreeGate[];
}

type QuotaTotals = Partial<Record<MediaFreeQuotaUnit, number>>;

export interface MediaFreeQuotaSummary {
  providers: number;
  unit: "native";
  quota: QuotaTotals;
  byKind: Record<MediaFreeQuotaKind, { providers: number; quota: QuotaTotals }>;
}

export function summarizeMediaFreeQuotas(
  entries: ReadonlyArray<{ id: string; hasFree?: boolean; freeQuotas?: readonly MediaFreeQuota[] }>
): MediaFreeQuotaSummary {
  const providers = new Set<string>();
  const quota: QuotaTotals = {};
  const byKind: MediaFreeQuotaSummary["byKind"] = {
    ocr: { providers: 0, quota: {} },
    embedding: { providers: 0, quota: {} },
    rerank: { providers: 0, quota: {} },
    image: { providers: 0, quota: {} },
    video: { providers: 0, quota: {} },
  };
  const providersByKind = new Map<MediaFreeQuotaKind, Set<string>>();

  for (const entry of entries) {
    if (entry.hasFree !== true || !entry.freeQuotas?.length) continue;
    providers.add(entry.id);
    for (const { kind, amount, unit, period, gates } of entry.freeQuotas) {
      const summary = byKind[kind];
      let kindProviders = providersByKind.get(kind);
      if (!kindProviders) {
        kindProviders = new Set();
        providersByKind.set(kind, kindProviders);
      }
      kindProviders.add(entry.id);
      summary.providers = kindProviders.size;
      if (period !== "month" || gates?.length) continue;
      summary.quota[unit] = (summary.quota[unit] ?? 0) + amount;
    }
  }

  for (const summary of Object.values(byKind)) {
    for (const unit of Object.keys(summary.quota) as MediaFreeQuotaUnit[]) {
      quota[unit] = (quota[unit] ?? 0) + (summary.quota[unit] ?? 0);
    }
  }
  return { providers: providers.size, unit: "native", quota, byKind };
}
