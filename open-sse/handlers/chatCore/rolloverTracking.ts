import { beginSample, finishSample } from "@/lib/db/rolloverReport";
import {
  priorFetch,
  markerCount,
  observation,
  startWindow,
  resetWindowHistory,
} from "./rolloverObservation.ts";
import type { GatewayRetrieval } from "./gatewayRetrieval.ts";
import type { ContextRolloverResult } from "./contextRollover.ts";

export type FinishWindow = (
  response: unknown,
  usage: unknown,
  ttft: unknown,
  failed?: boolean,
  internal?: boolean
) => void;
type WindowOptions = {
  id: string;
  owner?: string;
  session?: string | null;
  provider?: string | null;
  model?: string | null;
  body: Record<string, unknown>;
  clientBody?: unknown;
  estimateTokens: (v: unknown) => number;
  gateway?: GatewayRetrieval;
  trigger: number;
  reason: string;
  input: number;
  limit: number | null;
  compacted: boolean;
  archive?: ContextRolloverResult["archiveStats"];
  log?: { warn?: (...args: unknown[]) => void } | null;
};
export function beginWindow(enabled: boolean, opts: WindowOptions): FinishWindow | undefined {
  if (!enabled) {
    resetWindowHistory();
    return;
  }
  const { id, owner, session, provider, model, body, estimateTokens, gateway, archive, log } = opts;
  try {
    const followup = priorFetch((opts.clientBody ?? body) as Record<string, unknown>);
    const trace = startWindow(
      session ? [owner, provider, model, session] : null,
      body,
      estimateTokens
    );
    gateway?.working?.bind(trace.snapshot.chatKey);
    beginSample(id, {
      ...trace.snapshot,
      working: gateway?.working?.stats,
      provider: provider ?? "",
      model: model ?? "",
      input: opts.input,
      limit: opts.limit,
      blocks: markerCount(body),
      trigger: opts.trigger,
      reclaimed: archive ? archive.originalTokens - archive.compressedTokens : 0,
      reason: opts.reason,
      compacted: opts.compacted,
      followup,
    });
    return finishOnce(opts, trace, followup);
  } catch {
    log?.warn?.("CONTEXT", "Could not record rollover snapshot");
  }
}
function finishOnce(
  { gateway, id, log }: WindowOptions,
  trace: ReturnType<typeof startWindow>,
  followup: boolean
): FinishWindow {
  let recorded = false;
  return (response, usage, ttft, failed, internal) => {
    if (recorded) return;
    recorded = true;
    try {
      const continued = gateway && (gateway.rounds || gateway.attempts);
      const result = observation(
        response,
        continued ? gateway?.initialUsage : usage,
        ttft,
        failed,
        followup,
        internal
      );
      if (continued) result.completion = null;
      if (gateway?.working) Object.assign(result, { working: gateway.working.stats });
      trace.finish(result);
      if (gateway?.attempts) {
        result.gatewayAttempts = gateway.attempts;
        result.gatewayDelivered = gateway.delivered;
        if (!failed) result.outcome = "fetch";
      }
      finishSample(id, result);
    } catch {
      log?.warn?.("CONTEXT", "Could not record rollover outcome");
    }
  };
}
