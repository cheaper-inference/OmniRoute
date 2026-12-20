import type { RadarStarStatus } from "@/shared/components/StarUnlockCard";
import type { FreeTierSummarySource } from "@/shared/types/freeTierSummary";

export interface RadarStatusSnapshot {
  httpStatus: number;
  body: {
    settings: { optIn: boolean };
    star?: RadarStarStatus;
    feeds: {
      catalog: { available: boolean; fetchedAt?: string };
      intel?: { available: boolean };
    };
  } | null;
}

export type FreeTierSourceKind =
  "release" | "release-newer" | "radar-fresh" | "radar-aging" | "radar-stale";

export const FRESH_MAX_MS = 26 * 3_600_000;
export const AGING_MAX_MS = 7 * 86_400_000;

function getRadarAge(source: FreeTierSummarySource): number | null {
  if (!source.generatedAt) return null;
  const age = Date.parse(source.servedAt) - Date.parse(source.generatedAt);
  return Number.isFinite(age) ? Math.max(0, age) : null;
}

function getRadarKind(ageMs: number | null): FreeTierSourceKind {
  if (ageMs === null || ageMs > AGING_MAX_MS) return "radar-stale";
  return ageMs < FRESH_MAX_MS ? "radar-fresh" : "radar-aging";
}

export function resolveFreeTierSourceState({
  source,
  radarStatus,
}: {
  source: FreeTierSummarySource;
  radarStatus: RadarStatusSnapshot;
}): { kind: FreeTierSourceKind; ageMs: number | null; showConsent: boolean; canRefresh: boolean } {
  const optIn = radarStatus.body?.settings?.optIn;
  const showConsent = optIn === false;
  const canRefresh = optIn === true;
  if (source.kind === "radar") {
    const ageMs = getRadarAge(source);
    return { kind: getRadarKind(ageMs), ageMs, showConsent, canRefresh };
  }
  const kind =
    canRefresh && radarStatus.body?.feeds?.catalog?.available ? "release-newer" : "release";
  return { kind, ageMs: null, showConsent, canRefresh };
}
