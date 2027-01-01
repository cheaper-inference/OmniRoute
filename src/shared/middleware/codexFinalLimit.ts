/**
 * Codex sleeps for the whole `Retry-After` of a 429 and sends the request again, unless
 * `error.type` is `usage_limit_reached`. So a long wait that OmniRoute itself declares (spent key
 * budget, or every connection cooling down) is given that type for a Codex client. An upstream
 * error that is passed on is not touched.
 */
import { isCodexOriginatedHeaders } from "@omniroute/open-sse/config/codexIdentity.ts";
import { LOCAL_MODEL_COOLDOWN_HEADER } from "@omniroute/open-sse/utils/localCooldownHeader.ts";

/** A shorter wait is worth the client's own retry. */
const FINAL_AFTER_SECONDS = 60;
/** The key budget refusals of the key policy and of the per-provider budget check. */
const BUDGET_CODES = new Set(["budget_exceeded", "BUDGET_EXCEEDED"]);

export async function withCodexFinalLimit(request: Request, response: Response) {
  if (response.status !== 429) return response;
  if (!(Number(response.headers.get("Retry-After")) > FINAL_AFTER_SECONDS)) return response;
  if (!isCodexOriginatedHeaders(request?.headers)) return response;

  const body = await response
    .clone()
    .json()
    .catch(() => null);
  const error = body?.error;
  if (!error) return response;
  const budget = BUDGET_CODES.has(error.code);
  // Own cooldown answers: `model_cooldown` (marked by its header), or the bare envelope of
  // unavailableResponse(). A relayed upstream error always has a type and a code.
  const cooling =
    response.headers.has(LOCAL_MODEL_COOLDOWN_HEADER) ||
    (!error.type && !error.code && error.retry_after !== undefined);
  if (!budget && !cooling) return response;

  body.error = { ...error, type: "usage_limit_reached" };
  if (budget) body.error.code = "spend_limit_reached";
  const headers = new Headers(response.headers);
  headers.delete("Content-Length");
  return new Response(JSON.stringify(body), { status: 429, headers });
}
