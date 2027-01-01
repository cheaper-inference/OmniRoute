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
import { UPSTREAM_RESPONDED_ERROR_TYPE } from "../../utils/diagnostics.ts";
import { FORMATS } from "../../translator/formats.ts";
import { isJsonRecord } from "./nonStreamingResponseParse.ts";

interface BufferedResponsesFailureParams {
  responseBody: Record<string, unknown>;
  clientResponseFormat?: string;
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
  opts?: { passthrough?: boolean }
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

// The provider answered, so this is a failed answer and not a broken connection: the same call is
// not sent again and the connection is not put on cooldown. A combo still tries its next target.
const ERROR_FINISH_FAILURE = {
  message: "Upstream finished with an error",
  code: "upstream_response_failed",
  type: UPSTREAM_RESPONDED_ERROR_TYPE,
};

/** A Chat body whose choice ends with finish_reason "error", for a Claude client. */
function isChatErrorFinishForClaude(responseBody: Record<string, unknown>, clientFormat?: string) {
  return (
    clientFormat === FORMATS.CLAUDE &&
    Array.isArray(responseBody.choices) &&
    responseBody.choices.some((choice) => isJsonRecord(choice) && choice.finish_reason === "error")
  );
}

/** Failed Responses body, Chat error finish or HTTP 200 quota error: status, message and reset hint, or null. */
function resolveBufferedFailure(
  responseBody: Record<string, unknown>,
  provider: string,
  clientFormat?: string
) {
  const failedResponses = responseBody.object === "response" && responseBody.status === "failed";
  const quota = readBufferedQuotaError(responseBody);
  const errorFinish = isChatErrorFinishForClaude(responseBody, clientFormat);
  if (!failedResponses && !quota && !errorFinish) return null;

  const failure = failedResponses
    ? normalizeStreamFailurePayload({ response: responseBody })
    : (quota ?? normalizeStreamFailurePayload({ error: ERROR_FINISH_FAILURE }));
  const message = failure?.message ?? "Upstream failure";
  const status = failure?.status ?? 502;
  const retryAfterMs =
    status === 429 && quota ? readQuotaRetryAfterMs(responseBody, provider, message) : null;
  return { failure, quota, message, status, retryAfterMs };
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
  const resolved = resolveBufferedFailure(responseBody, provider, params.clientResponseFormat);
  if (!resolved) return null;

  const { failure, quota, message, status, retryAfterMs } = resolved;
  const usage = helpers.extractUsage(responseBody, provider);
  const result = helpers.legError(
    status,
    message,
    undefined,
    retryAfterMs,
    failure?.code,
    failure?.type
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
      errorType: failure?.code ?? null,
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
