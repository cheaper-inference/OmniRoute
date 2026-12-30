import { getImageModelEntry, isImageOnlyModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { parseModelServiceTier } from "@omniroute/open-sse/utils/modelServiceTier.ts";
import { isDecisionsOnlyModel } from "@omniroute/open-sse/config/decisionsProviders.ts";
import { resolveBuiltinAutoAlias } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import { isEmptyClosedRoute } from "@omniroute/open-sse/services/autoCombo/failClosedPool.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { stripContextWindowSuffix } from "@omniroute/open-sse/services/model.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getComboByName } from "@/lib/db/combos";
import { getCachedComboByName } from "@/lib/db/readCache";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import type { ReasoningRuleDecision } from "@/lib/reasoningRouting/policy";
import { validateResolvedAutoComboAccess, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { getComboForModel } from "../../services/model";
import { logHandlerRejection } from "../admissionRejectionLog";
import { preferSonnetForClaudeCode } from "../claudeCodeAuto";
import { withVisionModels, type ImageRouting } from "./autoRouteImages.ts";
import {
  createVirtualAutoCombo,
  emptyAutoRouteResponse,
  resolveAutoRoutingState,
  type AutoRoutingState,
} from "../autoRouting";

type AskedRoute = {
  modelStr: string;
  /** The name the key's combo rules are checked against. */
  policyModel: string;
  /** For an alias, the name those rules know it by. */
  alias?: string;
  /** The built-in router built the combo. */
  isBuiltIn: boolean;
  /** Nobody can serve the route, and nothing else may take its place. */
  isEmpty: boolean;
  body?: unknown;
  correlationId?: string | null;
};

async function isNonComboMatch(model: string, matches: (m: string) => boolean): Promise<boolean> {
  if (isReservedComboName(model) || !matches(model)) return false;
  return !(await getComboByName(model));
}

/** Exact stored combos take precedence over colliding image aliases (#6457). */
function isChatImageOnlyModel(model: string): Promise<boolean> {
  // Dual chat/image models such as Codex GPT-5.5 are valid on the chat endpoint.
  return isNonComboMatch(model, (m) => Boolean(getImageModelEntry(m)) && isImageOnlyModel(m));
}

/** Exact stored combos take precedence over colliding decision-only model aliases. */
function isChatDecisionsOnlyModel(model: string): Promise<boolean> {
  return isNonComboMatch(model, isDecisionsOnlyModel);
}

/** Reject image-only or decision-only models sent to a text-generation endpoint. */
export async function getSpecialtyOnlyChatRejection(
  model: string,
  pathname: string
): Promise<{ logMessage: string; errorMessage: string } | null> {
  if (await isChatImageOnlyModel(model)) {
    return {
      logMessage: `Rejecting image-generation model on chat endpoint: ${model}`,
      errorMessage: `Model '${model}' is an image-generation model and cannot be used on /v1/chat/completions. Use POST /v1/images/generations instead.`,
    };
  }
  if (await isChatDecisionsOnlyModel(model)) {
    return {
      logMessage: `Rejecting decision-only model on chat endpoint: ${model}`,
      errorMessage: `Model '${model}' is a decision-only model and cannot be used on POST ${pathname}. Use POST /v1/systemone instead.`,
    };
  }
  return null;
}

export function getChatEndpointMismatch(model: string) {
  return isReservedComboName(model) ? null : getRequestedModelEndpointMismatch(model, "chat");
}

/**
 * A stored combo with no chat models (an embeddings-only combo, #22406) does not serve chat.
 * getComboForModel() skips it as "no combo", which would let a same-named provider model answer
 * instead, so the chat path rejects it like an inactive combo.
 */
async function rejectChatlessStoredCombo(
  storedCombo: unknown,
  modelStr: string,
  autoRouting: AutoRoutingState
) {
  if (storedCombo || autoRouting.isAutoRouting || isReservedComboName(modelStr)) return null;
  const exact = await getCachedComboByName(modelStr);
  const stored =
    exact ?? (modelStr.startsWith("combo/") ? await getCachedComboByName(modelStr.slice(6)) : null);
  if (!stored || (Array.isArray(stored.models) && stored.models.length > 0)) return null;
  return errorResponse(400, "Routing combo has no chat models");
}

/** Refuses a combo this key may not use, and an `auto` route nobody can serve. */
function rejectResolvedCombo(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  combo: VirtualAutoCombo | null,
  asked: AskedRoute
): Response | null {
  if (!combo) return null;
  const { modelStr, policyModel: model, isBuiltIn } = asked;
  const name = asked.alias ?? combo.name;
  const denied = validateResolvedAutoComboAccess(request, apiKeyInfo, model, name, isBuiltIn);
  if (denied || !asked.isEmpty) return denied;
  return logHandlerRejection(emptyAutoRouteResponse(modelStr, combo, { adviseRetry: true }), {
    path: new URL(request.url).pathname,
    model: modelStr,
    requestBody: asked.body ?? null,
    apiKeyId: apiKeyInfo?.id ?? null,
    apiKeyName: apiKeyInfo?.name ?? null,
    correlationId: asked.correlationId ?? null,
  });
}

async function findStoredCombo(
  { recognizedBuiltInAuto, isAutoRouting }: AutoRoutingState,
  {
    modelStr,
    reasoningDecision,
  }: { modelStr: string; reasoningDecision: ReasoningRuleDecision | null }
) {
  if (recognizedBuiltInAuto) return null;
  const routingCombo = isAutoRouting ? null : reasoningDecision?.targetCombo;
  return routingCombo ?? (await getComboForModel(modelStr));
}

export async function resolveChatCombo(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  autoRouting: AutoRoutingState,
  routing: {
    modelStr: string;
    reasoningDecision: ReasoningRuleDecision | null;
    body?: unknown;
    /** Ends with the client or with the time the server gives the request. */
    signal?: AbortSignal | null;
    /** The request names the model and the account that must answer: no combo stands in for it. */
    isDirect?: boolean;
  } & Partial<ImageRouting>,
  correlationId?: string
) {
  const { modelStr } = routing;
  const isVirtualAutoCombo = autoRouting.recognizedBuiltInAuto;
  const storedCombo = routing.isDirect ? null : await findStoredCombo(autoRouting, routing);
  // A combo switched off in the dashboard must not serve traffic. Reject it
  // explicitly: resolving it as "no combo" would let a same-named provider model
  // answer instead (the model/web endpoint combos already reject it the same way).
  if (storedCombo && (storedCombo as { isActive?: unknown }).isActive === false) {
    return errorResponse(400, "Routing combo is inactive");
  }
  const chatlessRejection = await rejectChatlessStoredCombo(storedCombo, modelStr, autoRouting);
  if (chatlessRejection) return chatlessRejection;

  const signal = routing.signal ?? request.signal;
  const combo = await createImageAwareCombo(autoRouting, storedCombo, apiKeyInfo, signal, routing);
  if (combo instanceof Response) return combo;
  preferSonnetForClaudeCode(request.headers, autoRouting, combo);
  const rejection = rejectResolvedCombo(request, apiKeyInfo, combo, {
    modelStr,
    policyModel: modelStr,
    isBuiltIn: isVirtualAutoCombo,
    isEmpty: isVirtualAutoCombo && isEmptyClosedRoute(combo),
    body: routing.body,
    correlationId,
  });
  if (rejection) return rejection;
  // Stored legacy routes use the selected combo name in target authorization.
  const comboPolicyName =
    combo && autoRouting.isAutoRouting && !isVirtualAutoCombo ? combo.name : modelStr;
  return { combo, comboPolicyName, isVirtualAutoCombo };
}

/** Builds the combo. The images of a request to an `auto` route stay with models that read them. */
async function createImageAwareCombo(
  state: AutoRoutingState,
  storedCombo: unknown,
  apiKeyInfo: ApiKeyMetadata | null,
  signal: AbortSignal | null,
  { requireNativeVision, useVisionModels }: Partial<ImageRouting>
) {
  const route = useVisionModels ? withVisionModels(state) : state;
  const combo = await createVirtualAutoCombo(route, storedCombo, apiKeyInfo, signal);
  if (combo && !(combo instanceof Response) && state.recognizedBuiltInAuto) {
    combo.nativeVisionOnly = requireNativeVision === true;
  }
  return combo;
}

/** A key's rules name an alias without the service tier or context window a request may add. */
function plainAlias(name: string): string {
  const plain = parseModelServiceTier(name)?.model ?? name;
  return stripContextWindowSuffix(plain) || plain;
}

/**
 * Resolves an alias of a built-in `auto` route like the route itself: the accounts excluded for the
 * key stay out, a missing quota is read first, and the refusal is the same. Null leaves the alias to
 * the plain lookup, which also serves it while auto routing is switched off.
 */
export function aliasedAutoRouteResolver(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  modelStr: string,
  /** The body as the guardrails left it: a refusal is logged with it. */
  asked: { body: unknown; signal?: AbortSignal | null },
  options: { correlationId?: string | null } & Partial<ImageRouting> = {}
) {
  return async (suffix: string): Promise<VirtualAutoCombo | Response | null> => {
    const alias = resolveBuiltinAutoAlias(modelStr, suffix);
    if (!alias) return null;
    const state = await resolveAutoRoutingState(alias.route);
    if (state.response) return null;

    const built = { ...state, ...alias.materialization };
    // #6458: an alias that keeps its own name is refused whenever nobody can serve it, even where
    // the route itself would expand or wait.
    const keepsItsName = alias.name === modelStr;
    const signal = keepsItsName ? null : (asked.signal ?? request.signal);
    const combo = await createImageAwareCombo(built, null, apiKeyInfo, signal, options);
    if (!combo || combo instanceof Response) return null;
    combo.name = alias.name;
    combo.id = alias.name;
    const rejection = rejectResolvedCombo(request, apiKeyInfo, combo, {
      modelStr,
      policyModel: alias.route,
      alias: plainAlias(alias.name),
      isBuiltIn: true,
      isEmpty: isEmptyClosedRoute(combo) || (keepsItsName && !combo.models?.length),
      body: asked.body,
      correlationId: options.correlationId,
    });
    return rejection ?? combo;
  };
}

export function getRedirectComboPolicy(
  request: Request,
  apiKeyInfo: ApiKeyMetadata | null,
  model: string,
  resolved: { combo: { name: string }; model: string; isVirtualAutoCombo: boolean }
) {
  const { combo, isVirtualAutoCombo } = resolved;
  const isReservedModel = isReservedComboName(model);
  const isAlias = isVirtualAutoCombo && !isReservedModel;
  const autoModel = isAlias
    ? (resolveBuiltinAutoAlias(model, resolved.model)?.route ?? "auto")
    : model;
  const name = isAlias ? plainAlias(combo.name) : combo.name;
  return {
    rejection: validateResolvedAutoComboAccess(
      request,
      apiKeyInfo,
      autoModel,
      name,
      isVirtualAutoCombo
    ),
    isStoredAutoCombo: isReservedModel && !isVirtualAutoCombo,
  };
}
