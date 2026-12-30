import { isDeadlineAbortReason } from "../../../utils/clientAbort.ts";
import { sanitizeErrorMessage } from "../../../utils/errorSanitization.ts";

export type H3ImageFailure = {
  error: { code: string; message: string };
  url?: never;
  b64_json?: never;
  size?: never;
  revised_prompt?: never;
};

export type H3ErrorBody = {
  type: "error";
  error: { type: string; message: string; http_code: string };
  request_id?: string;
  usage?: Record<string, unknown>;
  created?: number;
  data?: H3ImageFailure[];
};

export type H3Failure = {
  success: false;
  status: number;
  error: string;
  code?: string;
  /** Projected provider payload. Gateway and transport failures have no provider body. */
  body?: H3ErrorBody;
  submissionState?: "ambiguous" | "definitive-failure";
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function interruptedH3(signal: AbortSignal, cause?: unknown): H3Failure {
  const timeout = isDeadlineAbortReason(signal.reason) || isDeadlineAbortReason(cause);
  return {
    success: false,
    status: timeout ? 504 : signal.aborted ? 499 : 502,
    error: timeout
      ? "MiniMax H3 request timed out"
      : signal.aborted
        ? "MiniMax H3 request cancelled"
        : "MiniMax H3 response interrupted",
    submissionState: "ambiguous",
  };
}

// The OpenAI-compatible API puts its internal code at the end of error.message.
// Older account/plan errors may use code, status_code or base_resp instead.
function messageCode(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value !== "string") continue;
    const code = /[（(]([1-9]\d{3,5})[）)]$/u.exec(value.trimEnd())?.[1];
    if (code) return code;
  }
}

function safeCode(value: unknown): string | undefined {
  if (value === "quota_exceeded" || value === "insufficient_quota") return "quota_exceeded";
  if (typeof value !== "string" && typeof value !== "number") return;
  const code = String(value);
  return /^[1-9]\d{3,5}$/u.test(code) ? code : undefined;
}

const ERROR_TYPES: Record<number, string> = {
  400: "bad_request_error",
  401: "authorized_error",
  402: "insufficient_balance_error",
  422: "unprocessable_entity_error",
  429: "rate_limit_error",
};

// Provider messages can contain prompts, reference links and credentials. Retain
// the documented meaning of a code without copying any free-form diagnostics.
const ERROR_MESSAGES: Record<string, string> = {
  "1000": "image generation failed",
  "1001": "image generation timed out",
  "1002": "image rate limit exceeded",
  "1004": "MiniMax authentication failed",
  "1008": "insufficient balance",
  "1026": "input content failed safety check",
  "1027": "output image failed content safety check",
  "2013": "invalid image parameters",
  "2053": "insufficient credits",
  "2056": "MiniMax image plan limit reached",
  "2067": "MiniMax image quota exhausted and credit spending disabled",
  "2068": "The MiniMax subscription does not include the requested image model",
  quota_exceeded: "image quota exceeded",
};

export function h3ImageFailure(code?: string): H3ImageFailure {
  const id = safeCode(code) ?? "1000";
  return { error: { code: id, message: ERROR_MESSAGES[id] ?? "image generation failed" } };
}

export function h3ErrorBody(failure: H3Failure): H3ErrorBody {
  return {
    type: "error",
    error: {
      type: ERROR_TYPES[failure.status] ?? "server_error",
      message: sanitizeErrorMessage(failure.error),
      http_code: String(failure.status),
    },
  };
}

export function preferredH3Code(codes: (string | undefined)[]): string | undefined {
  return (
    codes.find((code) => code === "2056") ??
    codes.find((code) => code === "2067" || code === "2068") ??
    codes.find((code) => code === "quota_exceeded") ??
    codes.find(Boolean)
  );
}

function codeStatus(code?: string): number {
  switch (code) {
    case "1000":
    case "1033":
      return 500;
    case "1001":
      return 504;
    case "1002":
    case "2056":
    case "quota_exceeded":
      return 429;
    case "1004":
      return 401;
    case "1008":
    case "2053":
    case "2067":
    case "2068":
      return 402;
    case "1026":
    case "1027":
      return 422;
    case "2013":
      return 400;
    default:
      return 502;
  }
}

export function h3Failure(status?: number, code?: string): H3Failure {
  code = safeCode(code);
  status ??= codeStatus(code);
  const timedOut = status === 408 || status === 504 || code === "1001";
  const message = timedOut
    ? "MiniMax H3 request timed out"
    : status === 499
      ? "MiniMax H3 request cancelled"
      : (ERROR_MESSAGES[code ?? ""] ?? "MiniMax H3 request failed");
  return {
    success: false,
    status,
    error: code ? `${message} (${code})` : message,
    ...(code && { code }),
    submissionState: timedOut ? "ambiguous" : "definitive-failure",
  };
}

function providerHttpStatus(http: unknown): number | undefined {
  if (typeof http !== "string" && typeof http !== "number") return;
  if (/^[45]\d{2}$/u.test(String(http))) return Number(http);
}

/** Only projected codes and HTTP statuses may leave this boundary. */
export function h3ProviderError(value: Record<string, unknown>): H3Failure | undefined {
  const nested = isRecord(value.error) ? value.error : undefined;
  const base = isRecord(value.base_resp) ? value.base_resp : undefined;
  const codes = [
    value.code,
    value.status_code,
    nested?.code,
    nested?.status_code,
    base?.status_code,
  ];
  const suffix = messageCode(nested?.message, value.message, value.error, base?.status_msg);
  if (
    value.type !== "error" &&
    value.error == null &&
    !suffix &&
    !codes.some((code) => code != null && code !== 0 && code !== "0")
  ) {
    return;
  }
  const code = preferredH3Code([...codes.map(safeCode), safeCode(value.error), suffix]);
  return h3Failure(providerHttpStatus(nested?.http_code), code);
}
