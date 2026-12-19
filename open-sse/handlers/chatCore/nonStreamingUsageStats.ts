/**
 * chatCore non-streaming usage-stats persistence (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501 — response-handling slice of executeProviderRequest).
 *
 * Extracted from handleChatCore's non-streaming success path: records per-request usage analytics
 * for a successful non-streaming response — an optional trace console line, the fire-and-forget
 * `saveRequestUsage` row, and the per-api-key billable-token counter. Side-effect only (no handler
 * state is mutated, nothing is returned); best-effort, every write swallows its own errors. The
 * per-request context is threaded via `ctx` so the call site stays byte-identical; behaviour is
 * unchanged.
 */

import { recordMissingUsageMetrics, saveRequestUsage } from "@/lib/usageDb";
import { boundKeyQuotaReservation, recordKeyQuotaUsage } from "@/domain/keyQuota";
import { formatUsageLog } from "@/lib/usage/tokenAccounting";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { COLORS } from "../../utils/stream.ts";
import { recordTokenUsage } from "../../services/tokenLimitCounter.ts";
import { computeBillableTokens } from "./upstreamTimeouts.ts";
import { type EffectiveServiceTier } from "./serviceTier.ts";
import { type AgentContext } from "./agentContext.ts";
import { type AgentSessionTurn } from "./agentSessionTurn.ts";

export type RecordNonStreamingUsageStatsContext = {
  traceEnabled: boolean;
  provider: string | null | undefined;
  connectionId: string | null | undefined;
  model: string | null | undefined;
  startTime: number;
  apiKeyInfo: { id?: string | null; name?: string | null } | null | undefined;
  effectiveServiceTier: EffectiveServiceTier;
  isCombo: boolean;
  comboStrategy: string | null | undefined;
  endpoint?: string | null | undefined;
  cpaAuthIndex?: string | null | undefined;
  agentContext?: AgentContext | null;
  sessionTurn?: AgentSessionTurn | null;
};

function logUsageTrace(
  usage: object,
  provider: string | null | undefined,
  connectionId: string | null | undefined
): void {
  const msg = `[${new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" })}] 📊 [USAGE] ${provider?.toUpperCase()} | ${formatUsageLog(usage)}${connectionId ? ` | account=${connectionId.slice(0, 8)}...` : ""}`;
  console.log(`${COLORS.green}${msg}${COLORS.reset}`);
}

function persistUsageRow(
  usage: object,
  ctx: RecordNonStreamingUsageStatsContext
): Promise<boolean> {
  const { provider, connectionId, model, startTime, apiKeyInfo, effectiveServiceTier } = ctx;
  return saveRequestUsage({
    provider: provider || "unknown",
    model: model || "unknown",
    tokens: usage,
    status: "200",
    success: true,
    latencyMs: Date.now() - startTime,
    timeToFirstTokenMs: isRegisteredFeatureFlagEnabled("NONSTREAM_USAGE_NULL_TTFT_ENABLED")
      ? null
      : Date.now() - startTime,
    errorCode: null,
    timestamp: new Date().toISOString(),
    connectionId: connectionId || undefined,
    apiKeyId: apiKeyInfo?.id || undefined,
    apiKeyName: apiKeyInfo?.name || undefined,
    serviceTier: effectiveServiceTier,
    comboStrategy: ctx.isCombo ? ctx.comboStrategy || undefined : undefined,
    endpoint: ctx.endpoint || undefined,
    cpaAuthIndex: ctx.cpaAuthIndex || undefined,
    agentContext: ctx.agentContext ?? null,
    sessionTurn: ctx.sessionTurn ?? null,
  }).catch((err) => {
    console.error("Failed to save usage stats:", err.message);
    return false;
  });
}

export function recordNonStreamingKeyUsage(
  usage: unknown,
  {
    apiKeyInfo,
    provider,
    model,
    startTime,
  }: Pick<RecordNonStreamingUsageStatsContext, "apiKeyInfo" | "provider" | "model" | "startTime">,
  usageWrite?: Promise<boolean>
): void {
  if (!apiKeyInfo?.id) return;
  try {
    const billable = computeBillableTokens(usage);
    // Count the request even when the provider did not report tokens.
    recordKeyQuotaUsage(apiKeyInfo.id, billable, {
      reservation: boundKeyQuotaReservation(apiKeyInfo),
    });
    if (billable > 0)
      recordTokenUsage(
        apiKeyInfo.id,
        provider || "unknown",
        model || "unknown",
        billable,
        startTime,
        usageWrite
      );
  } catch {
    // never block the response on counter recording
  }
}

export function recordNonStreamingUsageStats(
  usage: unknown,
  ctx: RecordNonStreamingUsageStatsContext
): void {
  if (!usage || typeof usage !== "object") {
    recordMissingUsageMetrics(ctx, ctx.apiKeyInfo);
    return;
  }

  if (ctx.traceEnabled) logUsageTrace(usage, ctx.provider, ctx.connectionId);
  const usageWrite = persistUsageRow(usage, ctx);
  recordNonStreamingKeyUsage(usage, ctx, usageWrite);
}
