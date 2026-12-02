import { runWithResilienceActionsContext } from "@/lib/usage/resilienceActionsContext.ts";

/**
 * single open-sse facade for the resilience store: engine code (services/)
 * imports the note publisher from here instead of src/, so the open-sse → src
 * edge count stays flat (check:boundary ratchet).
 */
export { noteResilienceAction } from "@/lib/usage/resilienceActionsContext.ts";

/**
 * one implicit resilience store per attempt. Combo legs each run
 * handleChatCore, so each leg gets its own isolated store. The public
 * signature stays single-arg (forwarded verbatim); no per-caller change.
 */
export function withResilienceActionsContext<TArgs extends unknown[], TResult>(
  args: TArgs,
  inner: (...innerArgs: TArgs) => TResult
): TResult {
  return runWithResilienceActionsContext(() => inner(...args));
}
