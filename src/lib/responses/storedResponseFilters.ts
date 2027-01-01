/**
 * Output filters for a response read after its request ended (`GET /v1/responses/:id`,
 * `/cancel` and `/steer`). The direct response passes the post-call guardrails in chatCore;
 * these routes return the text without going through it.
 */
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { guardrailRegistry, resolveDisabledGuardrails } from "@/lib/guardrails";
import { isCredentialRedactionEnabled } from "@/lib/guardrails/credentialMasker";
import { getPiiResponseMode, isPiiSanitizationEnabled } from "@/lib/piiSanitizer";

/** What the model wrote. The other fields repeat the request, and a direct response drops them. */
const WRITTEN_FIELDS = ["output", "output_text", "error"] as const;
const UNFINISHED_STATUSES = new Set<unknown>(["queued", "in_progress"]);

function pickWritten(data: Record<string, unknown>): Record<string, unknown> {
  const written: Record<string, unknown> = {};
  for (const field of WRITTEN_FIELDS) {
    const value = data[field];
    if (Array.isArray(value) ? value.length > 0 : value) written[field] = value;
  }
  return written;
}

/** Whether a filter that this request runs can mask or refuse the text. */
async function filtersChangeText(disabled: string[]): Promise<boolean> {
  const piiChangesText = ["redact", "block"].includes(getPiiResponseMode());
  if (piiChangesText && isPiiSanitizationEnabled() && !disabled.includes("pii-masker")) return true;
  return !disabled.includes("credential-masker") && (await isCredentialRedactionEnabled());
}

/** Apply to a stored response the filters that a direct response passes. */
export async function filterStoredResponse(
  response: Response,
  request: Request
): Promise<Response> {
  if (!response.ok) return response;
  const data = (await response.clone().json()) as Record<string, unknown>;
  if (Object.keys(pickWritten(data)).length === 0) return response;

  // The text still grows: its end can be half of a match, which no filter can see yet.
  const disabledGuardrails = resolveDisabledGuardrails({ headers: request.headers });
  const waits =
    UNFINISHED_STATUSES.has(data.status) && (await filtersChangeText(disabledGuardrails));
  if (waits) {
    data.output = [];
    delete data.output_text;
  }

  const input = { object: "response", ...pickWritten(data) };
  const result = await guardrailRegistry.runPostCallHooks(input, {
    disabledGuardrails,
    endpoint: new URL(request.url).pathname,
    headers: request.headers,
    method: request.method,
    stream: false,
  });
  if (result.blocked) {
    return errorResponse(400, result.message || "Response blocked by guardrail");
  }
  if (!waits && result.response === input) return response;
  return Response.json({ ...data, ...result.response });
}
