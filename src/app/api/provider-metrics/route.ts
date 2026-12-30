import { NextResponse } from "next/server";
import pino from "pino";

import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";

import { getProviderMetrics, type ProviderMetricRow } from "@/lib/db/callLogStats";
import { createSharedRead } from "@/lib/db/readQueryOffThread";
import { foldMetricRowsByFamily } from "@/lib/providerFamilyAgg";
import { toNumber, toNumberOrNull } from "@/shared/utils/numeric";

const logger = pino({ name: "provider-metrics-api" });
const sharedProviderMetrics = createSharedRead<ProviderMetricRow[]>();

interface ProviderMetric {
  totalRequests: number;
  totalSuccesses: number;
  successRate: number;
  avgLatencyMs: number | null;
  lastRequestAt: string | null;
  lastErrorAt: string | null;
  lastStatus: number | null;
  lastErrorStatus: number | null;
}

function toProviderMetric(row: ProviderMetricRow): ProviderMetric {
  const totalRequests = toNumber(row.totalRequests);
  const totalSuccesses = toNumber(row.totalSuccesses);
  return {
    totalRequests,
    totalSuccesses,
    successRate: totalRequests > 0 ? Math.round((totalSuccesses / totalRequests) * 100) : 0,
    avgLatencyMs: toNumberOrNull(row.avgLatencyMs),
    lastRequestAt: typeof row.lastRequestAt === "string" ? row.lastRequestAt : null,
    lastErrorAt: typeof row.lastErrorAt === "string" ? row.lastErrorAt : null,
    lastStatus: row.lastStatus == null ? null : toNumber(row.lastStatus),
    lastErrorStatus: row.lastErrorStatus == null ? null : toNumber(row.lastErrorStatus),
  };
}

function currentErrorTimestamp({ lastStatus, lastErrorAt }: ProviderMetric): number {
  // A later 2xx or 3xx response clears the error hint even if lastErrorAt remains set (#3619).
  const isCurrentlyInError = lastStatus !== null && (lastStatus < 200 || lastStatus >= 400);
  return isCurrentlyInError && lastErrorAt ? Date.parse(lastErrorAt) : 0;
}

/**
 * GET /api/provider-metrics — Aggregate per-provider stats from call_logs
 * Returns per-provider metrics, per-family aggregates (`familyMetrics`) and
 * topology recency/error hints for dashboard visualization.
 */
export async function GET() {
  try {
    // The home page polls this. Behind a run slower than 1 s it keeps showing the previous result,
    // up to a minute old; a caller that comes back later waits for the new one.
    const rows = await sharedProviderMetrics.read(getProviderMetrics, {
      staleAfterMs: 1_000,
      maxAgeMs: 60_000,
    });

    const metrics: Record<string, ProviderMetric> = {};
    let lastProvider = "";
    let lastProviderTs = 0;
    let errorProvider = "";
    let errorProviderTs = 0;

    for (const row of rows) {
      const provider =
        typeof row.provider === "string" && row.provider.trim().length > 0
          ? row.provider
          : "unknown";
      const metric = toProviderMetric(row);
      metrics[provider] = metric;
      const { lastRequestAt } = metric;

      const requestTs = lastRequestAt ? Date.parse(lastRequestAt) : 0;
      if (Number.isFinite(requestTs) && requestTs > lastProviderTs) {
        lastProvider = provider;
        lastProviderTs = requestTs;
      }

      const errorTs = currentErrorTimestamp(metric);
      if (Number.isFinite(errorTs) && errorTs > errorProviderTs) {
        errorProvider = provider;
        errorProviderTs = errorTs;
      }
    }

    // Per-member rows stay in `metrics` (one per topology node); connection
    // families (e.g. kimi-coding + kimi-coding-apikey) get their folded totals
    // under `familyMetrics`, keyed by the canonical id (#15005).
    const familyMetrics = Object.fromEntries(
      foldMetricRowsByFamily(rows).map((row) => [row.provider, toProviderMetric(row)])
    );

    return NextResponse.json({
      metrics,
      familyMetrics,
      topology: {
        providers: Object.keys(metrics),
        lastProvider,
        errorProvider,
      },
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to load provider metrics");
    return NextResponse.json(buildErrorBody(500, "Failed to load provider metrics"), {
      status: 500,
    });
  }
}
