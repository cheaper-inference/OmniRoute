import { NextResponse } from "next/server";
import { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { resolveProviderId } from "@/shared/constants/providers";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

const resetSchema = z
  .object({
    provider: z.string().trim().min(1).optional(),
    connectionId: z.string().trim().min(1).optional(),
    model: z.string().trim().min(1).optional(),
  })
  .refine(({ provider, connectionId, model }) => provider || !(connectionId || model), {
    message: "provider is required with connectionId or model",
    path: ["provider"],
  });

type ResetScope = z.infer<typeof resetSchema>;

async function breakersInScope({ provider, connectionId, model }: ResetScope) {
  const { getAllCircuitBreakerStatuses } = await import("@/shared/utils/circuitBreaker");
  const names = getAllCircuitBreakerStatuses().map(({ name }) => name);
  if (!provider) return names;
  if (model) return [];
  const { connectionCircuitBreakerName } =
    await import("@omniroute/open-sse/services/connectionCircuitBreaker.ts");
  if (connectionId) {
    return names.filter((name) => name === connectionCircuitBreakerName(provider, connectionId));
  }
  const prefix = connectionCircuitBreakerName(provider, "");
  return names.filter((name) => name === resolveProviderId(provider) || name.startsWith(prefix));
}

async function clearLockouts({ provider, connectionId, model }: ResetScope) {
  const { clearAllModelLockouts, clearModelLock, exportModelLockoutStateForPersistence } =
    await import("@omniroute/open-sse/services/accountFallback.ts");
  if (!provider) return clearAllModelLockouts();
  const { parseModelLockKey } =
    await import("@omniroute/open-sse/services/accountFallback/exactModelLock.ts");
  const { lockouts, failures } = exportModelLockoutStateForPersistence();
  // the failure count that lengthens the next lockout outlives the lockout itself
  for (const [key] of [...lockouts, ...failures]) {
    const lock = parseModelLockKey(key);
    if (lock.provider !== resolveProviderId(provider)) continue;
    if (connectionId && lock.connectionId !== connectionId) continue;
    // finds the lock of the model's quota family too
    clearModelLock(lock.provider, lock.connectionId, model ?? lock.model, { crossKey: false });
  }
  if (connectionId) return;
  const { clearCrossKeyModelCooldown, clearProviderCrossKeyModelCooldowns } =
    await import("@omniroute/open-sse/services/accountFallback/crossKeyModelCooldown.ts");
  if (model) clearCrossKeyModelCooldown(provider, model);
  else clearProviderCrossKeyModelCooldowns(provider);
}

/**
 * POST /api/resilience/reset — Reset provider circuit breakers and model lockouts.
 *
 * Without a body it resets all of them. `provider` limits it to one provider, `connectionId` to
 * one connection of it, and `model` to the lockouts of one model.
 *
 * Requires management auth: flushing every breaker + model lockout disrupts
 * routing for all traffic, so it must not be reachable unauthenticated.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const text = await request.text();
  let rawBody: unknown;
  try {
    rawBody = text ? JSON.parse(text) : {};
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const validation = validateBody(resetSchema, rawBody);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const { getCircuitBreaker } = await import("@/shared/utils/circuitBreaker");
    let resetCount = 0;

    for (const name of await breakersInScope(validation.data)) {
      const breaker = getCircuitBreaker(name);
      breaker.reset();
      resetCount++;
    }

    // Also clear in-memory model lockouts (per-model quota cooldowns), then replace the
    // stored snapshot so a restart cannot restore the lockouts that were just cleared.
    const { saveModelLockoutSnapshotToDb } = await import("@/sse/services/modelLockoutPersistence");
    await clearLockouts(validation.data);
    saveModelLockoutSnapshotToDb();

    return NextResponse.json({
      ok: true,
      resetCount,
      message: `Reset ${resetCount} circuit breaker(s) and model lockouts`,
    });
  } catch (err: unknown) {
    console.error("[API] POST /api/resilience/reset error:", err);
    return NextResponse.json({ error: "Failed to reset resilience state" }, { status: 500 });
  }
}
