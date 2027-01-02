import { withReportedResponsesAccounting } from "./responsesReportedUsageAmount.ts";

export type StreamCompletePayload = {
  buyerCostMicro?: number | null;
  status: number;
  /** The upstream supplied a terminal marker before the transform synthesized any output. */
  upstreamTerminalObserved?: boolean;
  usage: unknown;
  /** Assembled response body used for replay and downstream consumers. */
  responseBody?: unknown;
  /** Assembled response with the upstream Chat total for call-log persistence. */
  callLogResponseBody?: unknown;
  providerPayload?: unknown;
  clientPayload?: unknown;
  error?: string | null;
  errorCode?: string | null;
  /**
   * Time-to-first-forwarded-SSE-chunk in ms, or null when nothing was forwarded.
   * NOT token-level TTFT — see open-sse/utils/streamTiming.ts for what is measured.
   */
  ttft?: number | null;
  firstOutputMs?: number | null; // StreamTiming.firstOutputMs(); the caller adds pre-stream time
  /** Mean inter-chunk gap in ms (chunk-latency proxy for ITL), or null. */
  itlMs?: number | null;
  /** First-to-last provider output window. Zero means no measurable interval. */
  generationMs?: number;
  /** Longest interval between provider reads carrying output, in ms. */
  maxOutputGapMs?: number | null;
  /** True when the stream was interrupted (timeout/abort/error) before a clean finish. */
  interrupted?: boolean;
  cacheEvidence?: "hit" | "miss" | "unreported" | "invalid";
  /**
   * Encrypted-reasoning observation (Responses opaque `reasoning` items):
   * flag when seen, wall-clock added→done delta when paired. Efforts are
   * read at the sink from the request bodies — never threaded here.
   */
  reasoningMeta?: {
    encryptedSeen: boolean;
    durationMs: number | null;
  } | null;
};

/** Add the latest observed provider charge only when completion logging is enabled. */
export function withBuyerCostMicro(
  callback: ((payload: StreamCompletePayload) => void) | null,
  readCost: () => number | null
) {
  if (!callback) return null;
  return (payload: StreamCompletePayload) => callback({ ...payload, buyerCostMicro: readCost() });
}

/** Add verified provider costs to the existing completion callback, not the client payload. */
export function withStreamProviderCosts(
  callback: ((payload: StreamCompletePayload) => void) | null,
  readBuyerCost: () => number | null,
  readNativeResponsesUsd: () => number | undefined
) {
  const withBuyerCost = withBuyerCostMicro(callback, readBuyerCost);
  if (!withBuyerCost) return null;
  return (payload: StreamCompletePayload) =>
    withBuyerCost({
      ...payload,
      usage: withReportedResponsesAccounting(
        payload.usage,
        payload.status === 200 ? readNativeResponsesUsd() : undefined
      ),
    });
}
