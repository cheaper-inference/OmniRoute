/**
 * Records a request that was rejected BEFORE reaching handleChatCore — i.e. a
 * pipeline-gate rejection (provider circuit breaker OPEN / model cooldown) or a
 * combo whose targets were all exhausted. These paths short-circuit in
 * `chat.ts` and used to write only a `call_logs` row via `saveCallLog`, which
 * kept them visible in /dashboard/logs but left them absent from `usage_history`
 * — the table `getApiKeyUsageRows` reads. The effect was an API key whose
 * traffic was entirely gate-rejected showing "zero requests" despite real
 * usage (support-mesh escalation, 2026-07-08).
 *
 * This helper writes BOTH:
 *   1. the `call_logs` row (unchanged dashboard/logs visibility), and
 *   2. a `usage_history` row attributed to the api key with `success: false`,
 *      mirroring `persistFailureUsage` in the post-executor failure path,
 * so rejected traffic is counted per key just like executor-level failures.
 *
 * Best-effort: both writes swallow their own errors — logging a rejection must
 * never turn into a second failure on the response path.
 */
import { saveCallLog, saveRequestUsage } from "@/lib/usageDb";
import { protectLoggedCredentialBody } from "@/lib/guardrails/credentialProtectionScope";
import { maskRequestForLog } from "@/lib/guardrails/requestLogMask";
import { readComboNoLogFlag } from "@omniroute/open-sse/handlers/chatCore/comboNoLog.ts";
import { resolveNoLogEnabled } from "@omniroute/open-sse/handlers/chatCore/headers.ts";
import { bindEndUserAttribution } from "@omniroute/open-sse/utils/endUserAttributionContext.ts";

export interface RejectedRequestUsageInput {
  status: number;
  model: string;
  requestedModel?: string;
  provider: string;
  endpoint?: string | null;
  error?: string | null;
  comboName?: string | null;
  comboStepId?: string | null;
  comboExecutionKey?: string | null;
  correlationId?: string | null;
  /** Conversation id (X-ConversationId) — see open-sse/services/conversationTracker.ts. */
  sessionTag?: string | null;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  connectionId?: string | null;
  /** When the request started, for the duration/latency columns. */
  startTime?: number;
  /**
   * The client's original request body (already cloned/bounded via
   * cloneLogPayload by the caller). Rejected-before-dispatch requests never
   * reach the normal handleChatCore logging path, so without this the
   * dashboard log detail had no request to inspect — see #7360 follow-up.
   */
  requestBody?: unknown;
  /**
   * When true (combo Logging off, per-key `no_log` or `x-omniroute-no-log` header), omit payload
   * artifacts.
   */
  noLog?: boolean;
  /** Writes only the call_logs row: there is no key whose usage the refusal counts against. */
  logOnly?: boolean;
}

async function rejectedBodyForLog(noLog: boolean, requestBody: unknown): Promise<unknown> {
  if (noLog || requestBody == null) return null;
  const scanned = await protectLoggedCredentialBody(requestBody);
  return scanned == null ? null : maskRequestForLog(scanned);
}

export async function recordRejectedRequestUsage(input: RejectedRequestUsageInput): Promise<void> {
  const {
    status,
    model,
    requestedModel,
    provider,
    endpoint,
    error,
    comboName = null,
    comboStepId = null,
    comboExecutionKey = null,
    correlationId = null,
    sessionTag = null,
    apiKeyId = null,
    apiKeyName = null,
    connectionId = undefined,
    startTime,
    requestBody = null,
    noLog = false,
    logOnly = false,
  } = input;

  const now = Date.now();
  const duration = typeof startTime === "number" ? now - startTime : 0;

  // 1. call_logs — preserves /dashboard/logs visibility (unchanged behavior).
  await saveCallLog({
    id: undefined,
    method: "POST",
    path: endpoint || "/v1/chat/completions",
    status,
    model,
    requestedModel: requestedModel || model,
    provider,
    connectionId,
    duration,
    tokens: {},
    error: error || null,
    // This is what the client sent, before any guardrail: video transcripts (#12150 P2 item 7),
    // personal data and credentials are masked here. When a scan fails, the body is omitted.
    requestBody: await rejectedBodyForLog(noLog, requestBody),
    noLog,
    comboName,
    comboStepId,
    comboExecutionKey,
    apiKeyId,
    apiKeyName,
    correlationId,
    sessionTag,
  }).catch(() => {});

  if (logOnly) return;

  // 2. usage_history — so the per-api-key usage counter reflects rejected
  //    traffic (success:false), matching persistFailureUsage semantics.
  await bindEndUserAttribution(saveRequestUsage, () => noLog)(
    {
      provider,
      model,
      connectionId: connectionId ?? null,
      apiKeyId,
      apiKeyName,
      tokens: {},
      serviceTier: "standard",
      status: String(status),
      success: false,
      latencyMs: duration,
      comboStrategy: comboName || null,
      endpoint: endpoint || "/v1/chat/completions",
    },
    { deduplicate: false }
  ).catch(() => {});
}

/**
 * Builds a readable "provider" summary for a combo-exhausted rejection from the
 * combo's own configured model list — the response's combo diagnostics don't
 * reliably cover every skip reason (e.g. a model-level resilience lockout skip
 * never touches the exhaustedProviders/exhaustedConnections diagnostic sets in
 * combo.ts), so this reads the combo config directly instead: it's always
 * available and always reflects what the combo was actually set up to try.
 * Falls back to "-" when there's nothing usable (no models, or the combo is
 * built entirely from combo-ref/nested-combo steps with no direct model).
 */
export function summarizeComboAttemptedModels(models: unknown): string {
  if (!Array.isArray(models)) return "-";
  const modelStrings = models
    .map((entry) =>
      entry && typeof entry === "object" && typeof (entry as { model?: unknown }).model === "string"
        ? (entry as { model: string }).model
        : null
    )
    .filter((entry): entry is string => Boolean(entry));
  return modelStrings.length > 0 ? modelStrings.join(", ") : "-";
}

/**
 * What a rejected combo request sent, who it belongs to, and whether its body may be kept: the
 * combo's Logging switch, the API key's no-log flag and the `x-omniroute-no-log` header all opt
 * out, as they do for a request that reaches handleChatCore.
 */
export function comboRejectionFields(
  combo: { name: string; config?: unknown },
  apiKeyInfo: { id?: string | null; name?: string | null; noLog?: unknown } | null | undefined,
  clientRequest:
    | {
        endpoint?: string | null;
        headers?: Record<string, unknown> | Headers | null;
        body?: unknown;
      }
    | null
    | undefined
): Pick<
  RejectedRequestUsageInput,
  "endpoint" | "requestBody" | "comboName" | "apiKeyId" | "apiKeyName" | "noLog"
> {
  return {
    endpoint: clientRequest?.endpoint,
    requestBody: clientRequest?.body ?? null,
    comboName: combo.name,
    apiKeyId: apiKeyInfo?.id ?? null,
    apiKeyName: apiKeyInfo?.name ?? null,
    noLog: readComboNoLogFlag(combo) || resolveNoLogEnabled(apiKeyInfo, clientRequest?.headers),
  };
}

/**
 * Provider label for a REJECTED combo request (#8867).
 *
 * summarizeComboAttemptedModels() joins every attempted model, which is right for
 * diagnostics but wrong for `call_logs.provider`: the logs page builds its quick-filter
 * pills from that column, so one failed `auto/gemma` turned into a chip listing a dozen
 * models and flooded the filter row. Keep it short and categorical instead — `auto` for
 * auto/* requests, otherwise the combo's own name.
 */
export function resolveRejectedComboProvider(
  model: string | null | undefined,
  comboName: string | null | undefined
): string {
  if (typeof model === "string" && model.startsWith("auto/")) return "auto";
  return comboName || "combo";
}
