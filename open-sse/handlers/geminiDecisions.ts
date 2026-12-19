/**
 * Native Gemini Decision 1 transport. The wire protocol differs from Gemini
 * generateContent, OpenAI chat and TypeSafe System One. Keep it isolated.
 */
import { defaultDecisionTransport, readBoundedJson } from "../services/decision/transport.ts";

export const GOOGLE_DECISIONS_URL =
  "https://generativelanguage.googleapis.com/v1beta/decisions";
export const GOOGLE_DECISIONS_MODEL = "gemini-decision-1";
export const GOOGLE_DECISIONS_TIMEOUT_MS = 20_000;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;

export type GeminiDecisionPayload = {
  model: string;
  input: unknown;
  questions: Record<string, unknown>;
};

export interface GeminiDecisionTransportResult {
  status: number;
  body: Record<string, unknown> | null;
  headers: Headers;
  latencyMs: number;
  /** True for a timeout; not a provider rate limit or a model-scoped error. */
  timedOut: boolean;
  transportError: string | null;
}

export function geminiDecisionErrorText(body: Record<string, unknown> | null): string | null {
  const error = body?.error;
  if (!error || typeof error !== "object" || Array.isArray(error)) return null;
  const message = (error as Record<string, unknown>).message;
  return typeof message === "string" ? message : null;
}

export function geminiDecisionInputTokens(body: Record<string, unknown> | null): number {
  const usage = body?.usage;
  if (!usage || typeof usage !== "object" || Array.isArray(usage)) return 0;
  const count = (usage as Record<string, unknown>).total_input_tokens;
  return typeof count === "number" && Number.isFinite(count) && count >= 0 ? count : 0;
}

function invalidGoogleResponse(
  error: string, started: number, response?: Response
): GeminiDecisionTransportResult {
  return {
    status: response && !response.ok ? response.status : 502,
    body: null,
    headers: response && !response.ok ? response.headers : new Headers(),
    latencyMs: Date.now() - started,
    timedOut: false,
    transportError: error,
  };
}

function isJsonRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

async function parseGoogleResponse(
  response: Response, started: number
): Promise<GeminiDecisionTransportResult> {
  const sizeHeader = Number(response.headers.get("content-length") || "0");
  if (sizeHeader > MAX_RESPONSE_BYTES) {
    await response.body?.cancel().catch(() => {});
    return invalidGoogleResponse("Upstream Decisions response exceeded size limit", started, response);
  }
  let body: unknown;
  try {
    body = await readBoundedJson(response, MAX_RESPONSE_BYTES);
  } catch (error) {
    if (error instanceof Error && error.message === "oversized") {
      return invalidGoogleResponse("Upstream Decisions response exceeded size limit", started, response);
    }
    body = null;
  }
  if (!isJsonRecord(body)) {
    return invalidGoogleResponse("Invalid upstream Decisions JSON response", started, response);
  }
  const record = body;
  if (response.ok && !isJsonRecord(record.answers)) {
    return invalidGoogleResponse("Upstream Decisions response lacks answers", started);
  }
  return {
    status: response.status,
    body: record,
    headers: response.headers,
    latencyMs: Date.now() - started,
    timedOut: false,
    transportError: null,
  };
}

function googleTransportFailure(
  started: number, timedOut: boolean, cancelled: boolean
): GeminiDecisionTransportResult {
  return {
    status: cancelled ? 499 : timedOut ? 504 : 502,
    body: null,
    headers: new Headers(),
    latencyMs: Date.now() - started,
    timedOut,
    transportError: cancelled ? "Client request cancelled"
      : timedOut ? "Google Decisions request timed out" : "Google Decisions network error",
  };
}

export async function executeGeminiDecision(
  input: GeminiDecisionPayload,
  apiKey: string,
  options: {
    fetchImpl?: typeof fetch;
    signal?: AbortSignal;
    timeoutMs?: number;
  } = {}
): Promise<GeminiDecisionTransportResult> {
  const started = Date.now();
  const controller = new AbortController();
  const timeoutMs = Math.max(100, Math.min(options.timeoutMs ?? GOOGLE_DECISIONS_TIMEOUT_MS, 60_000));
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const onAbort = () => controller.abort();
  options.signal?.addEventListener("abort", onAbort, { once: true });
  if (options.signal?.aborted) controller.abort();

  try {
    const init = {
      method: "POST" as const,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model: GOOGLE_DECISIONS_MODEL,
        input: input.input,
        questions: input.questions,
      }),
      signal: controller.signal,
      redirect: "error" as const,
    };
    const response = options.fetchImpl
      ? await options.fetchImpl(GOOGLE_DECISIONS_URL, init)
      : await defaultDecisionTransport(GOOGLE_DECISIONS_URL, { ...init, timeoutMs });
    return await parseGoogleResponse(response, started);
  } catch (error) {
    timedOut ||= (error as { code?: unknown } | null)?.code === "TIMEOUT";
    return googleTransportFailure(started, timedOut, options.signal?.aborted === true);
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", onAbort);
  }
}
