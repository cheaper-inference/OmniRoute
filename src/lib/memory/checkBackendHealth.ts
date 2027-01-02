import type { HealthCheckResult } from "./backend";

export async function checkBackendHealth(probe: () => Promise<void>): Promise<HealthCheckResult> {
  const start = Date.now();
  try {
    await probe();
    return { ok: true, latencyMs: Date.now() - start };
  } catch (e) {
    return { ok: false, latencyMs: Date.now() - start, error: String(e) };
  }
}
