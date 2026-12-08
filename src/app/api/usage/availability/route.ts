import { NextResponse } from "next/server";
import { getCachedRawProviderConnections, getCachedSettings } from "@/lib/db/readCache";
import { getAvailabilityCacheVersion } from "@/lib/db/stateReset";
import { getProviderLimitsDisplayMap } from "@/lib/usage/quotaDisplay";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { buildConnectionQuotaAvailability } from "@/lib/usage/availability";

const AVAILABILITY_CACHE_TTL_MS = 5_000;
const YIELD_SLICE_MS = 8;

interface AvailabilityResponseCacheEntry {
  bodyJson: string;
  expiresAt: number;
  version: number;
}

let responseCache: AvailabilityResponseCacheEntry | null = null;
let inFlightBuild: { version: number; promise: Promise<AvailabilityResponseCacheEntry> } | null =
  null;

function jsonResponse(bodyJson: string): NextResponse {
  return new NextResponse(bodyJson, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function buildAvailabilityResponseEntry(
  buildVersion: number
): Promise<AvailabilityResponseCacheEntry> {
  const [connections, settings] = await Promise.all([
    getCachedRawProviderConnections(),
    getCachedSettings(),
  ]);
  const caches = getProviderLimitsDisplayMap();
  const policy = resolveResilienceSettings(settings).quotaPreflight;
  const evaluated = new Array(connections.length);
  let sliceStart = performance.now();

  for (let i = 0; i < connections.length; i++) {
    const connection = connections[i];
    evaluated[i] = buildConnectionQuotaAvailability(
      connection,
      caches[(connection as { id: string }).id],
      policy
    );
    if (i + 1 < connections.length && performance.now() - sliceStart >= YIELD_SLICE_MS) {
      await new Promise<void>((resolve) => setImmediate(resolve));
      sliceStart = performance.now();
    }
  }

  const entry: AvailabilityResponseCacheEntry = {
    bodyJson: JSON.stringify({
      generatedAt: new Date().toISOString(),
      connections: evaluated,
    }),
    expiresAt: Date.now() + AVAILABILITY_CACHE_TTL_MS,
    version: buildVersion,
  };

  if (getAvailabilityCacheVersion() === buildVersion) {
    responseCache = entry;
  }
  return entry;
}

function startAvailabilityBuild(version: number): Promise<AvailabilityResponseCacheEntry> {
  if (inFlightBuild && inFlightBuild.version === version) {
    return inFlightBuild.promise;
  }
  const promise = buildAvailabilityResponseEntry(version).finally(() => {
    if (inFlightBuild?.promise === promise) {
      inFlightBuild = null;
    }
  });
  inFlightBuild = { version, promise };
  return promise;
}

function scheduleAvailabilityRefresh(version: number): void {
  if (inFlightBuild && inFlightBuild.version === version) return;
  setImmediate(() => {
    if (getAvailabilityCacheVersion() !== version) return;
    void startAvailabilityBuild(version).catch((error) => {
      console.warn(
        "[API] GET /api/usage/availability background refresh failed:",
        error instanceof Error ? error.message : error
      );
    });
  });
}

// Like provider-limits, this management route is authenticated by the central authz pipeline.
export async function GET() {
  try {
    const version = getAvailabilityCacheVersion();
    const now = Date.now();
    if (responseCache && responseCache.version === version) {
      if (now > responseCache.expiresAt) {
        scheduleAvailabilityRefresh(version);
      }
      return jsonResponse(responseCache.bodyJson);
    }

    const entry = await startAvailabilityBuild(version);
    return jsonResponse(entry.bodyJson);
  } catch (error) {
    console.error("[API] GET /api/usage/availability error:", error);
    return NextResponse.json(
      { error: "Failed to read cached quota availability" },
      { status: 500 }
    );
  }
}
