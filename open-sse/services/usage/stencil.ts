import {
  STENCIL_API_BASE,
  STENCIL_HEADERS,
} from "../../config/providers/registry/stencil/index.ts";
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";
import { createQuotaFromUsage, type UsageQuota } from "./quota.ts";
import { toRecord } from "./scalars.ts";

const USAGE_TIMEOUT_MS = 10_000;
const MAX_USAGE_RESPONSE_BYTES = 64 * 1024;

const WINDOWS = [
  ["rolling5h", "session", "5 Hours Quota"],
  ["weekly7d", "weekly", "Weekly Quota"],
] as const;

export async function getStencilUsage(
  bearer?: string
): Promise<{ quotas: Record<string, UsageQuota> } | { message: string }> {
  const key = bearer?.trim();
  if (!key) return { message: "OMP Pass credentials not available. Sign in or add an API key." };

  const signal = AbortSignal.timeout(USAGE_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(`${STENCIL_API_BASE}/usage`, {
      method: "GET",
      headers: { ...STENCIL_HEADERS, Accept: "application/json", Authorization: `Bearer ${key}` },
      redirect: "error",
      signal,
    });
  } catch {
    return { message: "OMP Pass usage request failed." };
  }
  if (!response.ok) {
    void response.body?.cancel().catch(() => {});
    return { message: `OMP Pass usage API returned HTTP ${response.status}.` };
  }

  let payload: unknown;
  try {
    payload = JSON.parse(
      await readResponseTextWithinCap(response, MAX_USAGE_RESPONSE_BYTES, signal)
    );
  } catch {
    return { message: "Unable to read usage limits from OMP Pass." };
  }

  const windows = toRecord(toRecord(payload).windows);
  const quotas: Record<string, UsageQuota> = {};
  for (const [field, name, displayName] of WINDOWS) {
    const { usedFraction, resetsAt } = toRecord(windows[field]);
    if (typeof usedFraction !== "number" || !Number.isFinite(usedFraction)) continue;
    quotas[name] = {
      ...createQuotaFromUsage(Math.min(usedFraction, 1) * 100, 100, resetsAt),
      displayName,
      isPercentageOnly: true,
    };
  }
  if (Object.keys(quotas).length === 0) {
    return { message: "OMP Pass reported no usable usage limits." };
  }
  return { quotas };
}
