import { z } from "zod";

import { readResponseTextWithinCap } from "@omniroute/open-sse/utils/responseBodyCap.ts";
import type { RadarStarGateState } from "@/lib/db/radar";

const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";
const REQUEST_TIMEOUT_MS = 30_000;
const MAX_HEALTH_BYTES = 64 * 1024;

const StarGate = z.object({
  mode: z.enum(["off", "enforce"]),
  enforceAfter: z.iso.datetime({ offset: true }).nullable(),
});
const RadarHealth = z.object({ starGate: z.unknown().optional() });

/** Undefined preserves the last observation. Null clears an invalid configuration. */
export async function fetchRadarStarGateFromHealth({
  fetchImpl = fetch,
}: { fetchImpl?: typeof fetch } = {}): Promise<z.infer<typeof StarGate> | null | undefined> {
  const baseUrl = (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);

  try {
    const response = await fetchImpl(`${baseUrl}/health`, {
      signal,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      await response.body?.cancel();
      return undefined;
    }
    const body: unknown = JSON.parse(
      await readResponseTextWithinCap(response, MAX_HEALTH_BYTES, signal)
    );
    const health = RadarHealth.safeParse(body);
    if (!health.success || health.data.starGate === undefined) return undefined;
    return StarGate.safeParse(health.data.starGate).data ?? null;
  } catch {
    return undefined;
  }
}

interface StarStatusInput extends RadarStarGateState {
  pass: boolean;
  login?: string | null;
  expiresAt?: string | null;
}

interface StarStatus {
  state: "unlocked" | "locked" | "announced" | "not_required";
  login: string | null;
  expiresAt: string | null;
  enforceAfter: string | null;
}

function lockedStarStatus(
  { mode, enforceAfter, lastGateResult }: RadarStarGateState,
  now: Date
): StarStatus["state"] {
  if (mode === "off") return "not_required";
  if (lastGateResult === "star_required") return "locked";
  if (mode !== "enforce") return "not_required";
  if (enforceAfter === null) return "locked";

  const cutoff = Date.parse(enforceAfter);
  if (!Number.isFinite(cutoff)) return "not_required";
  return cutoff > now.getTime() ? "announced" : "locked";
}

export function starStatusFor(input: StarStatusInput, now: Date): StarStatus {
  return {
    state: input.pass ? "unlocked" : lockedStarStatus(input, now),
    login: input.pass ? (input.login ?? null) : null,
    expiresAt: input.pass ? (input.expiresAt ?? null) : null,
    enforceAfter: input.enforceAfter,
  };
}
