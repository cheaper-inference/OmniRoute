/**
 * Reports the token counts of the model that served a routed request. Emissary's fee depends on
 * this report, so only counts the provider itself returned are sent, never an estimate.
 */
import { logger } from "../../utils/logger.ts";
import { pickCacheCreationInPrompt } from "../../utils/pickCacheCreationTokens.ts";
import {
  readUsageEvidence,
  usableTokenCounter,
  withoutInvalidCacheCounters,
} from "../../utils/usageEvidence.ts";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getPromptCacheCreationTokens,
  getPromptCacheReadTokens,
  isEstimatedUsage,
  type UsageLike,
} from "../../utils/usageTracking.ts";
import {
  sendUsageReport,
  type EmissaryEndpoint,
  type EmissaryFailureReason,
  type EmissaryTransport,
} from "./client.ts";
import type { EmissaryHost } from "./host.ts";

const log = logger("EMISSARY");

const REPORT_TIMEOUT_MS = 5000;
const RETRY_DELAYS_MS = [500, 1000];
const RETRYABLE: ReadonlySet<EmissaryFailureReason> = new Set([
  "timeout",
  "network_error",
  "http_5xx",
]);
const WARNING_INTERVAL_MS = 60_000;

export type ReportedUsage = {
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens: number;
  cache_creation_input_tokens: number;
};

let testTransport: EmissaryTransport | null = null;

export function setEmissaryReportTransportForTests(transport: EmissaryTransport | null): void {
  testTransport = transport;
}

/**
 * The provider's counts in Anthropic shape: `input_tokens` excludes both cache counts, which are
 * always present. `null` when the provider didn't return usable input and output counts.
 */
export function toReportedUsage(
  usage: unknown,
  provider: string,
  host: Pick<EmissaryHost, "reportsUsage">
): ReportedUsage | null {
  if (!usage || typeof usage !== "object" || isEstimatedUsage(usage)) return null;
  if (!host.reportsUsage(provider)) return null;
  const recorded = usage as UsageLike;
  const output = recorded.completion_tokens ?? recorded.output_tokens;
  if (
    !usableTokenCounter(recorded.prompt_tokens ?? recorded.input_tokens) ||
    !usableTokenCounter(output)
  ) {
    return null;
  }
  // A count the provider left out is recorded as 0 and marked unknown. Unknown output can still
  // be real: Gemini counts thought tokens apart from the output.
  const evidence = readUsageEvidence(recorded);
  if (evidence?.input.source === "unknown") return null;
  if (evidence?.output.source === "unknown" && output === 0) return null;

  // A negative or malformed cache count is dropped first: the input total may add it.
  const counts = withoutInvalidCacheCounters(recorded);
  const cacheRead = getPromptCacheReadTokens(counts);
  const cacheWrite = getPromptCacheCreationTokens(counts);
  const cachedInPrompt = cacheRead + (pickCacheCreationInPrompt(counts) === false ? 0 : cacheWrite);
  const reported = {
    input_tokens: Math.max(0, Math.round(getLoggedInputTokens(counts) - cachedInPrompt)),
    output_tokens: Math.round(getLoggedOutputTokens(counts)),
    cache_read_input_tokens: cacheRead,
    cache_creation_input_tokens: Math.round(cacheWrite),
  };
  const hasInput =
    reported.input_tokens + reported.cache_read_input_tokens + reported.cache_creation_input_tokens;
  return hasInput > 0 ? reported : null;
}

const lastWarnedAt = new Map<string, number>();

/** At most once a minute per combo and model. */
export function warnMissingUsage(comboName: string, modelStr: string, decisionId: string): void {
  const key = JSON.stringify([comboName, modelStr]);
  const now = Date.now();
  if (now - (lastWarnedAt.get(key) ?? -Infinity) < WARNING_INTERVAL_MS) return;
  lastWarnedAt.set(key, now);
  log.warn(`${modelStr} returned no token counts; usage not reported to Emissary`, { decisionId });
}

/** Internal failures only carry a code: an error message could hold request data. */
export function warnReportError(modelStr: string, decisionId: string): void {
  log.warn("usage not reported to Emissary", {
    reason: "internal_error",
    model: modelStr,
    decisionId,
  });
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms).unref?.();
  });
}

type UsageReport = {
  endpoint: EmissaryEndpoint;
  decisionId: string;
  payload: { model: string; usage: ReportedUsage; status: number };
};

/** A retry repeats the same report for the same decision. */
async function deliver({ endpoint, decisionId, payload }: UsageReport): Promise<void> {
  for (let retry = 0; ; retry += 1) {
    const result = await sendUsageReport(endpoint, decisionId, payload, {
      timeoutMs: REPORT_TIMEOUT_MS,
      ...(testTransport ? { transport: testTransport } : {}),
    });
    if (result.ok === true) return;
    if (retry >= RETRY_DELAYS_MS.length || !RETRYABLE.has(result.reason)) {
      log.debug("usage report failed", {
        reason: result.reason,
        model: payload.model,
        decisionId,
      });
      return;
    }
    await wait(RETRY_DELAYS_MS[retry]);
  }
}

/** Sends in the background, so neither the answer nor a client disconnect waits on or stops it. */
export function sendReportInBackground(report: UsageReport): void {
  deliver(report).catch(() => warnReportError(report.payload.model, report.decisionId));
}
