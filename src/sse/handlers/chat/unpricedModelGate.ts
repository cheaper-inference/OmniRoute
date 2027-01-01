/**
 * Refuses a model without a price, before dispatch, when one request to it would close a dollar
 * limit of the API key. In a combo only that target is skipped.
 */
import { markLocalModelPolicyResponse } from "@/shared/utils/resolvedModelAccess";
import type { ApiKeyUsageLimitMetadata } from "@/lib/usage/apiKeyUsageLimits";
import { wouldCloseDollarLimit } from "@/lib/usage/unpricedModelLimits";
import { normalizeRoutingStrategy } from "@/shared/constants/routingStrategies";
import { logHandlerRejection } from "@/sse/handlers/admissionRejectionLog";
import * as log from "@/sse/utils/logger";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { fusionJudgeModel } from "./agentGuardGate.ts";
import { comboModelAddress, getComboPreflightModelInfo } from "./comboPreflightModelInfo.ts";
import { comboCheckProvider } from "./githubLiveCatalogFilter.ts";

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

/**
 * Whether this target is refused. A shadow target passes `recordState` false: it must not change
 * the answer of the request it copies.
 */
export async function refusesUnpricedModel(target: Target, recordState: boolean): Promise<boolean> {
  const { request, apiKeyInfo, provider, model, modelStr } = target;
  if (!apiKeyInfo?.id || !provider) return false;
  let refused = false;
  try {
    refused = await wouldCloseDollarLimit({ ...apiKeyInfo, id: apiKeyInfo.id }, provider, model);
  } catch (error) {
    // The limit still closes after unpriced usage, so a failed check does not open it.
    log.warn("BUDGET", `Price check failed for ${modelStr}`, { error });
  }
  if (recordState && refused) stateFor(request).refused.add(modelStr);
  if (recordState && !refused) stateFor(request).passed = true;
  return refused;
}

type Refused = Pick<Target, "request" | "apiKeyInfo"> & {
  model: string;
  body: unknown;
  correlationId?: string | null;
};

/** Logs the refusal of a whole request, as every refusal by key policy is logged. */
function logged(refusal: Response, { request, apiKeyInfo, ...entry }: Refused): Response {
  if (!(request instanceof Request)) return refusal;
  return logHandlerRejection(refusal, {
    request,
    model: entry.model,
    requestBody: entry.body ?? null,
    apiKeyId: apiKeyInfo?.id ?? null,
    apiKeyName: apiKeyInfo?.name ?? null,
    correlationId: entry.correlationId ?? null,
  });
}

/** The refusal at dispatch. A combo logs its own request once, so only a direct one is logged. */
export async function refuseUnpricedModel(
  target: Target & {
    body: unknown;
    isCombo: boolean;
    runtimeOptions: { correlationId?: string | null; trafficType?: "production" | "shadow" };
  },
  sourceFormat: string | null | undefined
): Promise<Response | null> {
  const { modelStr, runtimeOptions } = target;
  if (!(await refusesUnpricedModel(target, runtimeOptions.trafficType !== "shadow"))) return null;
  const refusal = buildRefusal([modelStr], sourceFormat);
  if (target.isCombo) return refusal;
  return logged(refusal, { ...target, model: modelStr, ...runtimeOptions });
}

type Combo = { name: string; strategy?: unknown; config?: unknown; models?: unknown };
type Step = { model: string; providerId?: string | null };

/** The models without which the combo has no answer: a fusion judge, and each pipeline step. */
function requiredSteps(combo: Combo, settings: unknown): Step[] {
  const judge = fusionJudgeModel(combo, settings);
  if (judge) return [{ model: judge }];
  if (normalizeRoutingStrategy(combo.strategy) !== "pipeline") return [];
  const entries: unknown[] = Array.isArray(combo.models) ? combo.models : [];
  return entries
    .map((entry) => (typeof entry === "string" ? { model: entry } : (entry as Step | null)))
    .filter((step): step is Step => typeof step?.model === "string" && step.model !== "");
}

/**
 * Refuses a combo whose judge or pipeline step has no price before anything is sent. Otherwise the
 * models that run ahead of it would be charged on every request that ends in a refusal.
 */
export async function refuseUnpricedStep(
  ctx: Omit<Refused, "model"> & { combo: Combo; settings: unknown; sourceFormat?: string | null }
): Promise<Response | null> {
  if (!ctx.apiKeyInfo?.id) return null;
  const refused = new Set<string>();
  for (const { model: modelStr, providerId } of requiredSteps(ctx.combo, ctx.settings)) {
    const info = await getComboPreflightModelInfo(comboModelAddress(modelStr, providerId));
    if (!info) continue;
    const provider = comboCheckProvider(modelStr, info, providerId);
    const target = { ...ctx, provider, model: info.model || modelStr, modelStr };
    if (await refusesUnpricedModel(target, false)) refused.add(modelStr);
  }
  if (refused.size === 0) return null;
  return logged(buildRefusal([...refused], ctx.sourceFormat), { ...ctx, model: ctx.combo.name });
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
