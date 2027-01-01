/**
 * Refuses a model without a price, before dispatch, when one request to it would close a dollar
 * limit of the API key. In a combo only that target is skipped.
 */
import { markLocalModelPolicyResponse } from "@/shared/utils/resolvedModelAccess";
import type { ApiKeyUsageLimitMetadata } from "@/lib/usage/apiKeyUsageLimits";
import { wouldCloseDollarLimit } from "@/lib/usage/unpricedModelLimits";
import { logHandlerRejection } from "@/sse/handlers/admissionRejectionLog";
import * as log from "@/sse/utils/logger";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";

type KeyInfo = Partial<ApiKeyUsageLimitMetadata> & { id?: string | null; name?: string | null };
type Target = {
  request: unknown;
  apiKeyInfo: KeyInfo | null | undefined;
  provider: string | undefined;
  model: string;
  modelStr: string;
};
type GateState = { refused: Set<string>; passed: boolean };

const MAX_MODELS_IN_MESSAGE = 3;
/** Per-request state, keyed by the request object; it goes away with the request. */
const states = new WeakMap<object, GateState>();

function stateFor(request: unknown): GateState {
  const key = request && typeof request === "object" ? request : {};
  const state = states.get(key) ?? { refused: new Set<string>(), passed: false };
  states.set(key, state);
  return state;
}

function buildRefusal(models: string[], sourceFormat: string | null | undefined): Response {
  const hidden = models.length - MAX_MODELS_IN_MESSAGE;
  const names = models.slice(0, MAX_MODELS_IN_MESSAGE).join(", ");
  const one = models.length === 1;
  const message =
    `${one ? "Model" : "Models"} ${names}${hidden > 0 ? ` and ${hidden} more` : ""} ` +
    `${one ? "has" : "have"} no configured price, so the dollar limit of this API key cannot count ` +
    `${one ? "it" : "them"}. Choose another model, or ask an administrator to add a price.`;
  const body = buildErrorBody(HTTP_STATUS.BAD_REQUEST, message, undefined, {
    code: "model_price_missing",
  });
  const payload = sourceFormat === FORMATS.CLAUDE ? { type: "error", ...body } : body;
  return markLocalModelPolicyResponse(
    new Response(JSON.stringify(payload), {
      status: HTTP_STATUS.BAD_REQUEST,
      headers: { "Content-Type": "application/json" },
    })
  );
}

/** The refusal for this target, or null when it may be dispatched. */
export async function unpricedModelRefusal(
  target: Target,
  sourceFormat?: string | null
): Promise<Response | null> {
  const { request, apiKeyInfo, provider, model, modelStr } = target;
  if (!apiKeyInfo?.id || !provider) return null;
  const state = stateFor(request);
  try {
    if (await wouldCloseDollarLimit({ ...apiKeyInfo, id: apiKeyInfo.id }, provider, model)) {
      state.refused.add(modelStr);
      return buildRefusal([modelStr], sourceFormat);
    }
  } catch (error) {
    // The limit still closes after unpriced usage, so a failed check does not open it.
    log.warn("BUDGET", `Price check failed for ${modelStr}`, { error });
  }
  state.passed = true;
  return null;
}

/** The refusal at dispatch. One outside a combo is logged, as every refusal by key policy is. */
export async function refuseUnpricedModel(
  target: Target & {
    body: unknown;
    isCombo: boolean;
    runtimeOptions: { correlationId?: string | null };
  },
  sourceFormat: string | null | undefined
): Promise<Response | null> {
  const refusal = await unpricedModelRefusal(target, sourceFormat);
  if (!refusal || target.isCombo || !(target.request instanceof Request)) return refusal;
  return logHandlerRejection(refusal, {
    request: target.request,
    model: target.modelStr,
    requestBody: target.body ?? null,
    apiKeyId: target.apiKeyInfo?.id ?? null,
    apiKeyName: target.apiKeyInfo?.name ?? null,
    correlationId: target.runtimeOptions.correlationId ?? null,
  });
}

/**
 * After a combo finished without success: answer with the missing prices when they are the only
 * reason. A target that passed this check, or an error that says when to retry, keeps its own error.
 */
export function settleUnpricedCombo(
  request: unknown,
  response: Response,
  sourceFormat?: string | null
): Response {
  if (response.ok || response.headers.has("Retry-After")) return response;
  const state = request && typeof request === "object" ? states.get(request) : undefined;
  if (!state || state.passed || state.refused.size === 0) return response;
  response.body?.cancel().catch(() => {});
  return buildRefusal([...state.refused], sourceFormat);
}
