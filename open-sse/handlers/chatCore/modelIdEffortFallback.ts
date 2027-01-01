import type { BaseExecutor } from "../../executors/base.ts";
import { sanitizeReasoningEffortForProvider } from "../../executors/base/reasoningEffort.ts";
import { withEffortFallback } from "./effortFallback.ts";
import { usesModelIdEffort } from "./upstreamBody.ts";

type Body = Record<string, unknown>;
type RequestContext = Omit<Parameters<typeof usesModelIdEffort>[0], "modelToCall" | "credentials">;

/** `body` without `reasoning.effort`, or null when it has none. */
function withoutReasoningEffort(body: unknown): Body | null {
  const request = body as Body | null | undefined;
  const reasoning = request?.reasoning as Body | null | undefined;
  if (!request || !reasoning?.effort) return null;
  const { effort: _effort, ...otherReasoning } = reasoning;
  const { reasoning: _reasoning, ...rest } = request;
  return Object.keys(otherReasoning).length > 0 ? { ...rest, reasoning: otherReasoning } : rest;
}

/** The level as it leaves for this provider: OpenCode Zen gets `xhigh` as `max`. */
function levelOnTheWire(effort: unknown, provider: string, model: string): unknown {
  const named = { reasoning: { effort } };
  const body = sanitizeReasoningEffortForProvider(named, provider, model) as typeof named;
  return body.reasoning?.effort;
}

/** Responses targets: resend without the level of the model id when the provider refuses it. */
export function withModelIdEffortFallback<E extends Pick<BaseExecutor, "execute">>(
  resolveExecutor: (provider: string) => Promise<E>,
  context: RequestContext,
  log?: Parameters<typeof withEffortFallback>[2]
): (provider: string) => Promise<E> {
  if (!context.originModel || !context.resolvedThinkingEffort) return resolveExecutor;
  return withEffortFallback(
    resolveExecutor,
    ({ model: modelToCall, credentials, body: sent }) => {
      const body = usesModelIdEffort({ ...context, modelToCall, credentials })
        ? withoutReasoningEffort(sent)
        : null;
      if (!body) return null;
      // A payload rule can replace the level of the id. That one keeps the executor's own recovery.
      const { effort } = (sent as { reasoning: Body }).reasoning;
      const named = levelOnTheWire(
        context.resolvedThinkingEffort,
        context.provider ?? "",
        modelToCall
      );
      return { body, field: "reasoning.effort", withLevel: { modelIdEffort: effort === named } };
    },
    log
  );
}
