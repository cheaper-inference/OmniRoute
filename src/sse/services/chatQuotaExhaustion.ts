import { shouldMarkAccountExhaustedFrom429 } from "@omniroute/open-sse/services/accountFallback.ts";
import { readModelRateLimit } from "@omniroute/open-sse/services/accountFallback/commandCodeModelLimit.ts";
import {
  getCachedClaudeQuotaScopeDecision,
  markAccountExhaustedFrom429,
} from "@/domain/quotaCache";
import type { FailureKind } from "@/shared/utils/classify429";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";

export async function maybeMarkChatAccountExhaustedFrom429(input: {
  connectionId: string;
  provider: string;
  model: string;
  status: number;
  errorText: string;
  failureKind: FailureKind | undefined;
  passthroughModels: boolean | undefined;
  headers?: Headers | null;
  upstreamErrorBody?: unknown;
}): Promise<void> {
  // Mark account as quota-exhausted only for explicit long-window quota signals.
  // A plain 429/high-traffic response should trigger fallback/cooldown, not poison
  // quotaCache as exhausted for 5 minutes while usage quota may still be available.
  if (
    input.status !== 429 ||
    // A limit that names its model is no sign that the whole account is spent.
    readModelRateLimit(input.provider, input.status, input.upstreamErrorBody) ||
    !shouldMarkAccountExhaustedFrom429(
      input.provider,
      input.model,
      input.passthroughModels,
      input.failureKind,
      input.errorText
    ) ||
    getCachedClaudeQuotaScopeDecision({
      connectionId: input.connectionId,
      provider: input.provider,
      status: input.status,
      errorText: input.errorText,
      model: input.model,
      headers: input.headers,
    }).evidence !== "none"
  ) {
    return;
  }

  // T-PROBE: a probe must not poison the 5min quotaCache for real traffic (#9817).
  if (await shouldIsolateProbeFailures()) return;
  markAccountExhaustedFrom429(input.connectionId, input.provider);
}
