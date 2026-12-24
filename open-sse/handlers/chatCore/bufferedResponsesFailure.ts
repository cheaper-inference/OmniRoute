/**
 * Classify buffered upstream failures before the success tail translates the
 * body and drops error details. Covers the initial send and fallbacks.
 */
import type {
  ChatCoreErrorResult,
  NonStreamingProviderLegResult,
  ProviderLegReceipt,
  ProviderLegUsage,
} from "@/lib/skills/toolLoopTypes.ts";
import { parseRetryFromErrorText } from "../../services/accountFallback.ts";
import { inheritCodexResponseFence } from "../../services/codexAccount/fences.ts";
import { normalizeStreamFailurePayload } from "../../utils/streamErrorFormat.ts";
import { isJsonRecord } from "./nonStreamingResponseParse.ts";
import { extractUpstreamErrorEnvelope } from "./upstreamErrorEnvelope.ts";

interface BufferedResponsesFailureParams {
  responseBody: Record<string, unknown>;
  provider: string;
  model: string;
  connectionId: string;
  headers: Headers;
  startMs: number;
  startedAt: string;
  upstreamResponse?: Response;
}

interface ReceiptParams {
  httpStatus: number;
  errorType: string | null;
  usage: ProviderLegUsage | null;
  termination: string;
  latencyMs: number;
  startedAt: string;
  endedAt: string;
  connectionId: string;
  model: string;
}

type LegError = (
  status: number,
  message: string,
  originalError?: unknown,
  retryAfterMs?: number | null,
  errorCode?: string,
  errorType?: string,
  opts?: { passthrough?: boolean; upstreamDetails?: unknown }
) => ChatCoreErrorResult;

type ExtractUsage = (
  responseBody: Record<string, unknown>,
  provider: string
) => ProviderLegUsage | null;

type PhaseInput = {
  phase: "initial" | "follow-up";
  provider?: string;
};

const QUOTA_ERROR_CODES = new Set(["insufficient_quota", "quota_exhausted", "usage_limit_reached"]);
const QUOTA_EXHAUSTION =
  /\b(?:quota (?:has been |is )?(?:exhausted|exceeded)|quota limit exceeded|quota resets? at|usage limit (?:reached|exceeded))\b/i;

function normalizeQuotaResetField(record: Record<string, unknown>) {
  return {
    ...record,
    reset_at:
      record.reset_at ??
      record.resetAt ??
      record.resetsAtMs ??
      record.resetTime ??
      record.reset_time,
  };
}

export function readBufferedQuotaError(body: Record<string, unknown>) {
  const error = body.error;
  if (typeof error !== "string" && !isJsonRecord(error)) return null;
  const failure = normalizeStreamFailurePayload({ error });
  if (!failure) return null;
  const hasQuotaCode =
    QUOTA_ERROR_CODES.has(failure.code?.toLowerCase()) ||
    QUOTA_ERROR_CODES.has(failure.type?.toLowerCase());
  // A request, authorization or permission error can quote quota text.
  const canUseQuotaMessage = failure.status === 429 || failure.status === 502;
  if (!hasQuotaCode && !(canUseQuotaMessage && QUOTA_EXHAUSTION.test(failure.message))) return null;

  return {
    ...failure,
    status: 429,
    code: failure.code === "upstream_error" ? "quota_exhausted" : failure.code,
  };
}

function readQuotaRetryAfterMs(body: Record<string, unknown>, provider: string, message: string) {
  const error = body.error;
  const errorBody = {
    ...normalizeQuotaResetField(body),
    error: isJsonRecord(error) ? normalizeQuotaResetField(error) : error,
  };
  return (
    parseRetryFromErrorText(JSON.stringify(errorBody), provider) ??
    parseRetryFromErrorText(message, provider)
  );
}

export function isBufferedUpstreamError(body: Record<string, unknown>): boolean {
  return Boolean(readBufferedQuotaError(body) || extractUpstreamErrorEnvelope(body));
}

/** Failed Responses body or HTTP 200 error envelope: status, message and reset hint, or null. */
function resolveBufferedFailure(responseBody: Record<string, unknown>, provider: string) {
  const failedResponses = responseBody.object === "response" && responseBody.status === "failed";
  const quota = readBufferedQuotaError(responseBody);
  const envelope = extractUpstreamErrorEnvelope(responseBody);
  if (failedResponses || quota) {
    const failure = failedResponses
      ? normalizeStreamFailurePayload({ response: responseBody })
      : quota;
    const message = failure?.message ?? "Upstream failure";
    const status = failure?.status ?? 502;
    const retryAfterMs =
      status === 429 && quota ? readQuotaRetryAfterMs(responseBody, provider, message) : null;
    return {
      failure,
      quota,
      envelope: failedResponses ? envelope : null,
      message,
      status,
      retryAfterMs,
    };
  }

  if (!envelope) return null;

  return {
    failure: {
      status: envelope.statusCode,
      message: envelope.message,
      code: envelope.errorCode,
      type: envelope.errorType,
    },
    quota: null,
    envelope,
    message: envelope.message,
    status: envelope.statusCode,
    retryAfterMs: envelope.retryAfterMs,
  };
}

export function bufferedResponsesFailure<TInput extends PhaseInput>(
  input: TInput,
  params: BufferedResponsesFailureParams,
  helpers: {
    legError: LegError;
    extractUsage: ExtractUsage;
    buildReceipt: (input: TInput, params: ReceiptParams) => ProviderLegReceipt;
  }
): Extract<NonStreamingProviderLegResult, { kind: "error" }> | null {
  const { responseBody, provider } = params;
  const resolved = resolveBufferedFailure(responseBody, provider);
  if (!resolved) return null;

  const { failure, quota, envelope, message, status, retryAfterMs } = resolved;
  const usage = helpers.extractUsage(responseBody, provider);
  const result = helpers.legError(
    status,
    message,
    undefined,
    retryAfterMs,
    failure?.code,
    failure?.type,
    envelope ? { upstreamDetails: envelope.rawEnvelope } : undefined
  );
  result.rawMessage = message;
  result.upstreamHeaders = params.upstreamResponse?.headers ?? params.headers;
  result.upstreamErrorBody = responseBody;
  if (quota && params.upstreamResponse) {
    inheritCodexResponseFence(params.upstreamResponse, result.response);
  }
  return {
    kind: "error",
    result,
    usage,
    receipt: helpers.buildReceipt(input, {
      httpStatus: status,
      errorType: envelope?.failureUsageCode ?? failure?.code ?? null,
      usage,
      termination: "provider_error",
      latencyMs: Date.now() - params.startMs,
      startedAt: params.startedAt,
      endedAt: new Date().toISOString(),
      connectionId: params.connectionId,
      model: params.model,
    }),
  };
}
