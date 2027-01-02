/**
 * Best-effort `call_logs` row for a rejected request returned before dispatch.
 *
 * Admission rejections (413/503/499) and handler rejections decided before
 * dispatch (validation, key policy, guardrails, hooks) return without a trace
 * unless logged. The rejection response is returned untouched — the reason is
 * read from a `clone()` and every failure is swallowed, so logging can never
 * turn a rejection into a second failure. Fire-and-forget on purpose:
 * awaiting disk I/O here would hold the rejection path.
 */
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { saveCallLog, saveRequestUsage } from "@/lib/usageDb";
import { isNoLog } from "@/lib/compliance/noLog";
import { cloneLogPayload } from "@/lib/logPayloads";
import { protectLoggedCredentialBody } from "@/lib/guardrails/credentialProtectionScope";
import { maskRequestForLog } from "@/lib/guardrails/requestLogMask";
import { isNoLogRequested } from "@omniroute/open-sse/handlers/chatCore/headers.ts";
import * as log from "../utils/logger";

type ChatPayloadRequest = { url: string; headers?: Headers };

export interface AdmissionRejectionLogEntry {
  /** The refused request: its path names the row, its headers can keep the body out of it. */
  request: ChatPayloadRequest;
  model: string;
  requestBody: unknown;
  apiKeyId: string | null;
  apiKeyName: string | null;
  correlationId: string | null;
}

const FALLBACK_REASON = "unknown: admission_rejected";

export async function extractAdmissionRejectionReason(response: Response): Promise<string> {
  try {
    const rejectionBody = await response.clone().json();
    const code = rejectionBody?.error?.code;
    const message = rejectionBody?.error?.message;
    if (code || message) return `${code ?? "unknown"}: ${message ?? "admission_rejected"}`;
  } catch {}
  return FALLBACK_REASON;
}

/** Whether the request, or the key it presents, asks to leave the body out of the log. */
async function omitsBody({ request, apiKeyId }: AdmissionRejectionLogEntry): Promise<boolean> {
  if (isNoLogRequested(request.headers)) return true;
  // saveCallLog reads the setting of a key that is already known.
  if (apiKeyId) return false;
  try {
    // Lazy: the admission middleware loads this module without the key services.
    const { resolveClientApiKey } = await import("../services/clientApiKeyResolver.ts");
    const { getApiKeyMetadata } = await import("@/lib/db/apiKeys");
    const { apiKey, valid } = await resolveClientApiKey(request);
    const key = valid ? await getApiKeyMetadata(apiKey) : null;
    return key !== null && (key.noLog === true || isNoLog(key.id));
  } catch {
    return true;
  }
}

async function bodyForLog(entry: AdmissionRejectionLogEntry): Promise<unknown> {
  const { requestBody } = entry;
  if (requestBody == null || (await omitsBody(entry))) return null;
  // Scan with the request credential policy first: a failed scan returns null and the body is
  // omitted. A kept body still goes through maskRequestForLog (video, masker, exact values, PII).
  const scanned = await protectLoggedCredentialBody(requestBody);
  if (scanned == null) return null;
  return cloneLogPayload(await maskRequestForLog(scanned)) ?? null;
}

export async function logAdmissionRejection(
  rejection: Response,
  entry: AdmissionRejectionLogEntry
): Promise<void> {
  try {
    const { pathname: path } = new URL(entry.request.url);
    const admissionError = await extractAdmissionRejectionReason(rejection);
    await saveCallLog({
      method: "POST",
      path,
      status: rejection.status,
      model: entry.model,
      requestedModel: entry.model,
      provider: "-",
      duration: 0,
      error: admissionError,
      requestBody: await bodyForLog(entry),
      apiKeyId: entry.apiKeyId,
      apiKeyName: entry.apiKeyName,
      correlationId: entry.correlationId,
      sessionTag: null,
    });
    // A rejection that names an API key also counts against that key in usage_history
    // (success:false), as recordRejectedRequestUsage does; the per-key usage report reads this
    // table, so a key whose traffic is all rejected would otherwise show zero requests.
    // One call per rejected request, so the natural-key dedup (meant for replays of one
    // write) is off: two rejections in the same millisecond are two requests.
    if (entry.apiKeyId) {
      await saveRequestUsage(
        {
          provider: "-",
          model: entry.model,
          apiKeyId: entry.apiKeyId,
          apiKeyName: entry.apiKeyName,
          tokens: {},
          serviceTier: "standard",
          status: String(rejection.status),
          success: false,
          latencyMs: 0,
          endpoint: path,
        },
        { deduplicate: false }
      );
    }
  } catch {}
}

export function logHandlerRejection(
  rejection: Response,
  entry: AdmissionRejectionLogEntry
): Response {
  void logAdmissionRejection(rejection, entry);
  return rejection;
}

// The limit /api/models/probe and /api/v1/session-leases already use for a model name.
const MAX_MODEL_LENGTH = 512;

function payloadModel(body: unknown): string {
  if (body !== null && typeof body === "object" && !Array.isArray(body)) {
    const model = (body as { model?: unknown }).model;
    if (typeof model === "string" && model) return model.slice(0, MAX_MODEL_LENGTH);
  }
  return "-";
}

function rejectWith(
  request: ChatPayloadRequest,
  reqId: string,
  body: unknown,
  message: string
): Response {
  return logHandlerRejection(errorResponse(HTTP_STATUS.BAD_REQUEST, message), {
    request,
    model: payloadModel(body),
    requestBody: body ?? null,
    apiKeyId: null,
    apiKeyName: null,
    correlationId: reqId,
  });
}

/**
 * 400 before handleChat reads messages, tools, or input off a payload that would
 * throw into a 500. Returns the same body when the payload may proceed.
 */
export function rejectPayload(body: unknown, request: ChatPayloadRequest, reqId: string): unknown {
  if (body === null || typeof body !== "object") {
    log.warn("CHAT", "Rejecting request whose body is not a JSON object");
    return rejectWith(request, reqId, null, "Request body must be a JSON object");
  }
  const record = body as { model?: unknown; tools?: unknown; input?: unknown };
  const names = [record.model, request.headers?.get("x-route-model")];
  if (names.some((name) => typeof name === "string" && name.length > MAX_MODEL_LENGTH)) {
    log.warn("CHAT", "Rejecting request with a model name that is too long");
    return rejectWith(
      request,
      reqId,
      body,
      `model: Expected at most ${MAX_MODEL_LENGTH} characters`
    );
  }
  if (
    Array.isArray(record.tools) &&
    record.tools.some(
      (entry) => entry === null || typeof entry !== "object" || Array.isArray(entry)
    )
  ) {
    log.warn("CHAT", "Rejecting request with non-object tools entries");
    return rejectWith(request, reqId, body, "tools: Expected array of objects");
  }
  if (Array.isArray(record.input) && record.input.some((entry) => entry === null)) {
    log.warn("CHAT", "Rejecting request with null input entries");
    return rejectWith(request, reqId, body, "input: Expected array of objects or strings");
  }
  return body;
}

// Matches OpenAI's own `previous_response_not_found` contract (missing
// or expired server-side state) so a client with the matching retry
// behavior -- resend the full request, same turn -- recovers exactly
// as it would against the real OpenAI backend.
export function previousResponseNotFoundRejection(entry: AdmissionRejectionLogEntry): Response {
  return logHandlerRejection(
    new Response(
      JSON.stringify({
        error: {
          message: "Previous response not found.",
          type: "invalid_request_error",
          code: "previous_response_not_found",
        },
      }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    ),
    entry
  );
}
