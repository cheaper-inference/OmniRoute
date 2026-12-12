import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";

export type RequestPriorityClass = "interactive" | "background";

export const BACKGROUND_SHED_REASON = "background_shed";

const backgroundPriority = z.literal("background");

// The caller and a route it invokes in-process can be bundled separately by Next.js.
const BACKGROUND_CONTEXT_KEY = Symbol.for("omniroute.backgroundRequestContext");
const contextHolder = globalThis as unknown as Record<symbol, AsyncLocalStorage<true> | undefined>;
const backgroundContext = (contextHolder[BACKGROUND_CONTEXT_KEY] ??= new AsyncLocalStorage());

/** Mark one server dispatch across asynchronous work and Request reconstruction. */
export function runAsBackgroundRequest<T>(dispatch: () => T): T {
  return backgroundContext.run(true, dispatch);
}

export function resolveRequestPriorityClass(
  request?: Request | null,
  { trafficType }: { trafficType?: string } = {}
): RequestPriorityClass {
  if (backgroundContext.getStore() || trafficType === "shadow") return "background";
  const value = request?.headers.get("x-omniroute-priority");
  if (value && backgroundPriority.safeParse(value.toLowerCase()).success) return "background";
  return "interactive";
}
