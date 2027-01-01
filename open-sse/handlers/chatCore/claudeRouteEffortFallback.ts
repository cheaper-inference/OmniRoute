import type { BaseExecutor } from "../../executors/base.ts";
import type { RouteEffort } from "./claudeEffortVariant.ts";
import { withEffortFallback } from "./effortFallback.ts";

type Body = Record<string, unknown>;

/** The Claude request as it was before the route's level: no effort, and no thinking for it. */
function withoutRouteEffort(body: unknown, { addsThinking }: RouteEffort): Body | null {
  const request = body as Body | null | undefined;
  const outputConfig = request?.output_config as Body | null | undefined;
  if (!request || !outputConfig?.effort) return null;
  const { effort: _effort, ...otherOutput } = outputConfig;
  const { output_config: _outputConfig, ...rest } = request;
  if (addsThinking) delete rest.thinking;
  return Object.keys(otherOutput).length > 0 ? { ...rest, output_config: otherOutput } : rest;
}

/** Claude targets: resend without the level that the route took off the id when it is refused. */
export function withClaudeRouteEffortFallback<E extends Pick<BaseExecutor, "execute">>(
  resolveExecutor: (provider: string) => Promise<E>,
  routeEffort: RouteEffort | undefined,
  log?: Parameters<typeof withEffortFallback>[2]
): (provider: string) => Promise<E> {
  if (!routeEffort) return resolveExecutor;
  return withEffortFallback(
    resolveExecutor,
    (input) => {
      const body = withoutRouteEffort(input.body, routeEffort);
      return body && { body, field: "output_config.effort" };
    },
    log
  );
}
