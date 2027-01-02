/**
 * Resolved-model API-key policy for handleSingleModelChat (#12886 / #12899).
 *
 * Extracted from chat.ts so the frozen handler does not grow. Entry admission
 * authorizes the requested model string; aliases, combo targets and
 * connection/reasoning overrides resolve to a concrete model afterwards, so the
 * same key must admit that concrete model too before any upstream dispatch.
 */
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { supportsNativeVision } from "@/lib/providerModels/nativeVision";
import { isConnectionDefaultPlaceholder } from "@omniroute/open-sse/services/model.ts";
import { replacementTarget } from "@omniroute/open-sse/services/modelDeprecation.ts";
import { bareReplacementForms, stripExtendedContextSuffix } from "@/domain/modelPermissions";
import { isModelAllowedForKey, isModelBlockedByPatterns } from "@/lib/db/apiKeys";
import { resolveEnforcedPolicyKey } from "@/shared/utils/apiKeyPolicy";
import { usesNativeRequiredApiKeyTransport } from "@/shared/utils/requiredApiKeyContext";
import { rejectUnavailableRequiredApiKeyStream } from "@/shared/utils/requiredApiKeyTransport";
import { getProviderSearchPool } from "@omniroute/open-sse/services/providerConnectionPool.ts";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import { getProviderById, resolveProviderId } from "@/shared/constants/providers";
import { withHiddenModelGate } from "./hiddenModelGate.ts";
import {
  checkResolvedModelPermission,
  markLocalModelPolicyResponse,
} from "@/shared/utils/resolvedModelAccess";
import {
  isComboNamedForKey,
  isExplicitlyAllowedComboForKey,
  keyGroupsAllowComboTarget,
  oidcGroupAllowsComboTarget,
  type ComboTargetKeyPolicyInfo,
} from "./comboTargetKeyPolicy.ts";

// The combo's Logging opt-out, re-exported so the frozen chat.ts does not grow (file-size gate).
export {
  eitherComboNoLog,
  readComboNoLogFlag,
} from "@omniroute/open-sse/handlers/chatCore/comboNoLog.ts";

/** Request identity admitted at entry: the combo/alias context, else the model string. */
export function resolveAuthorizationContextModel(
  contextModel: string | null | undefined,
  modelStr: string
): string {
  return typeof contextModel === "string" && contextModel.trim().length > 0
    ? contextModel.trim()
    : modelStr;
}

/**
 * An explicitly allowed stored combo authorizes its own target past the
 * allow-list (#14197); blockedModels still applies unless the key names the
 * combo. Any other model a connection/reasoning override swaps in gets the full
 * check.
 */
export function comboGrantedTargetSet(
  comboGrantsTargets: boolean | undefined,
  provider: string,
  model: string,
  modelStr: string
): Set<string> | null {
  if (comboGrantsTargets !== true) return null;
  return new Set([
    `${provider}/${model}`,
    modelStr.includes("/") ? modelStr : `${provider}/${modelStr}`,
  ]);
}

/**
 * Concrete targets after connection routing. requestBody.model is only a new
 * target when an override rewrote it; the client's own model string (e.g. the
 * combo name) was already admitted at entry.
 */
export function effectivePolicyTargets(
  provider: string,
  effectiveModel: string,
  requestBodyModel: unknown,
  incomingModel: unknown
): Set<string> {
  const targets = new Set([`${provider}/${effectiveModel}`]);
  if (
    typeof requestBodyModel === "string" &&
    requestBodyModel.length > 0 &&
    requestBodyModel !== incomingModel
  ) {
    targets.add(
      requestBodyModel.includes("/") ? requestBodyModel : `${provider}/${requestBodyModel}`
    );
  }
  return targets;
}

/**
 * A granted target and a provider-node blockedModels entry can name the same
 * model in two forms: node prefix (`mock/x`, how an alias target reaches the
 * gate) and node id (`${node.id}/x`). Check both. The prefix expands to the
 * provider ids dispatch searches for it (built-in providers never pick up a
 * node that reuses their name); a node id maps back to its own prefix unless
 * that prefix names a built-in provider.
 */
async function blockedModelForms(resolvedModel: string): Promise<string[]> {
  const forms = new Set([resolvedModel]);
  const slash = resolvedModel.indexOf("/");
  if (slash <= 0 || slash === resolvedModel.length - 1) return [...forms];
  const provider = resolvedModel.slice(0, slash);
  const model = resolvedModel.slice(slash + 1);
  for (const id of await getProviderSearchPool(provider)) {
    if (id) forms.add(`${id}/${model}`);
  }
  for (const node of await getCachedProviderNodes()) {
    const prefix = typeof node?.prefix === "string" ? node.prefix.trim() : "";
    if (node?.id === provider && prefix && !getProviderById(resolveProviderId(prefix))) {
      forms.add(`${prefix}/${model}`);
    }
  }
  return [...forms];
}

type ResolvedModelCheck = {
  hasApiKeyMetadata: boolean;
  apiKey: string | null | undefined;
  scopedKeyId?: string;
  requestedModel: string;
  resolvedModels: Iterable<string>;
  grantedTargets?: Set<string> | null;
  blockedModels?: string[] | null;
  /** The target as the combo wrote it, with the key it runs for. */
  comboTarget?: { apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined; modelStr: string };
};

/** The refusal of the key's groups for a combo target, or null when they admit it. */
async function keyGroupRefusal(
  { apiKey, scopedKeyId, comboTarget }: ResolvedModelCheck,
  resolvedModel: string
) {
  if (!comboTarget) return null;
  const oidcAnswer = await oidcGroupAllowsComboTarget({
    apiKey,
    apiKeyInfo: comboTarget.apiKeyInfo,
    targetModelStr: comboTarget.modelStr,
    isModelAllowedForKey: (key, model, resolved) =>
      isModelAllowedForKey(key, model, resolved, scopedKeyId),
  });
  if (oidcAnswer ?? (await keyGroupsAllowComboTarget(comboTarget.apiKeyInfo, resolvedModel)))
    return null;
  return apiKey ? "denied" : "unavailable";
}

/** The names without a provider that a combo target answers to once its model is replaced. */
function bareReplacement({ comboTarget }: ResolvedModelCheck, resolvedModel: string): string[] {
  const replacement = replacementTarget(stripExtendedContextSuffix(resolvedModel));
  if (!comboTarget || !replacement) return [];
  return bareReplacementForms(comboTarget.modelStr, resolvedModel, [replacement]);
}

/**
 * A combo-granted target skips the key's allow-list, never its groups; the gate passes the
 * blockedModels that apply.
 */
async function grantedTargetPermission(
  opts: ResolvedModelCheck,
  resolvedModel: string
): Promise<"allowed" | "denied" | "unavailable"> {
  try {
    const refusal = await keyGroupRefusal(opts, resolvedModel);
    if (refusal) return refusal;
    if (!opts.blockedModels?.length) return "allowed";
    const forms = await blockedModelForms(resolvedModel);
    for (const form of [...forms, ...bareReplacement(opts, resolvedModel)]) {
      if (await isModelBlockedByPatterns(opts.blockedModels, form)) return "denied";
    }
    return "allowed";
  } catch {
    return "unavailable";
  }
}

/** Returns a marked local policy rejection for the first target the key does not admit. */
export async function rejectUnauthorizedResolvedModels(
  opts: ResolvedModelCheck
): Promise<Response | null> {
  for (const resolvedModel of opts.resolvedModels) {
    const permission = opts.grantedTargets?.has(resolvedModel)
      ? await grantedTargetPermission(opts, resolvedModel)
      : await checkResolvedModelPermission(
          {
            hasApiKeyMetadata: opts.hasApiKeyMetadata,
            apiKey: opts.apiKey,
            requestedModel: opts.requestedModel,
            resolvedModel,
          },
          (key, requested, resolved) =>
            isModelAllowedForKey(key, requested, resolved, opts.scopedKeyId)
        );
    if (permission === "allowed") continue;
    return markLocalModelPolicyResponse(
      errorResponse(
        permission === "denied" ? HTTP_STATUS.FORBIDDEN : HTTP_STATUS.SERVICE_UNAVAILABLE,
        permission === "denied"
          ? "Resolved model is not allowed for this API key"
          : "API key model policy unavailable"
      )
    );
  }
  return null;
}

/** Runtime options a combo dispatch passes so its targets keep the admitted context. */
export function comboAuthorizationOptions(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  requestedModelStr: string,
  isVirtualAutoCombo?: boolean
): { authorizationContextModel: string; comboGrantsTargets: boolean } {
  return {
    // The preflight admits the originally requested combo or alias. Targets of
    // a non-granted combo get the full per-target check; granted ones are still
    // checked against blockedModels unless the key names the combo.
    authorizationContextModel: requestedModelStr,
    // #14197: a stored combo named in allowedCombos grants its own targets.
    comboGrantsTargets: isExplicitlyAllowedComboForKey(
      apiKeyInfo,
      requestedModelStr,
      isVirtualAutoCombo
    ),
  };
}

/**
 * #18471: the key apiKeyInfo was loaded from, resolved the way enforceApiKeyPolicy
 * resolves it (validated credential, bearer, bare header, dashboard playground
 * key id, self-loop scope). Re-reading only the client headers missed the
 * playground key id, so every selected non-default key failed closed.
 */
async function resolveGateApiKey(request: Request | null | undefined) {
  try {
    return request?.headers ? await resolveEnforcedPolicyKey(request) : null;
  } catch {
    return null;
  }
}

/** The blockedModels a granted target answers to: none when the key names the combo. */
function grantedBlockedModels(apiKeyInfo: unknown, requestedModel: string): string[] | null {
  const info = apiKeyInfo as ComboTargetKeyPolicyInfo | null | undefined;
  // Only stored combos can grant targets. A legacy fuzzy match can select a
  // stored combo whose name is also a recognized built-in request ID.
  if (isComboNamedForKey(info, requestedModel, false)) return null;
  const blocked: unknown = info?.blockedModels;
  return Array.isArray(blocked) ? blocked.filter((p): p is string => typeof p === "string") : null;
}

/** Per-request gate: returns a rejection for the first resolved model the key does not admit. */
export function createResolvedModelGate(opts: {
  apiKeyInfo: unknown;
  request: Request | null | undefined;
  contextModel: string | null | undefined;
  comboGrantsTargets: boolean | undefined;
  provider: string;
  model: string;
  modelStr: string;
}): (resolvedModels: Iterable<string>) => Promise<Response | null> {
  const hasApiKeyMetadata = Boolean(opts.apiKeyInfo);
  let identity: ReturnType<typeof resolveGateApiKey> | undefined;
  const requestedModel = resolveAuthorizationContextModel(opts.contextModel, opts.modelStr);
  const base = {
    hasApiKeyMetadata,
    requestedModel,
    grantedTargets: comboGrantedTargetSet(
      opts.comboGrantsTargets,
      opts.provider,
      opts.model,
      opts.modelStr
    ),
    blockedModels: grantedBlockedModels(opts.apiKeyInfo, requestedModel),
    comboTarget: {
      apiKeyInfo: opts.apiKeyInfo as ComboTargetKeyPolicyInfo | null | undefined,
      modelStr: opts.modelStr,
    },
  };
  return async (resolvedModels) => {
    if (hasApiKeyMetadata) identity ??= resolveGateApiKey(opts.request);
    const key = await identity;
    if (key?.rejection && usesNativeRequiredApiKeyTransport(opts.request)) {
      return rejectUnavailableRequiredApiKeyStream();
    }
    return rejectUnauthorizedResolvedModels({
      ...base,
      apiKey: key?.rejection ? null : key?.apiKey,
      scopedKeyId: key?.selfLoopScope.requiredBinding ? key?.apiKeyInfo?.id : undefined,
      resolvedModels,
    });
  };
}

/**
 * #12666: the dispatch gate chat.ts uses — key/combo authorization first (its rejection keeps
 * precedence), then hidden-model enforcement on the same resolved targets. Composed here so the
 * frozen chat.ts does not grow (file-size gate).
 */
export function createVisibleResolvedModelGate(
  opts: Parameters<typeof createResolvedModelGate>[0]
): (resolvedModels: Iterable<string>) => Promise<Response | null> {
  return withHiddenModelGate(createResolvedModelGate(opts), opts.modelStr);
}

/** Chat dispatch must also preserve native image support when the connection changes the model. */
export function createDispatchModelGate(
  opts: Parameters<typeof createResolvedModelGate>[0] & { requireNativeVision?: boolean }
) {
  const gate = createVisibleResolvedModelGate(opts);
  // A bare alias can still take its selected connection's concrete default.
  const isBarePlaceholder = (model: string) =>
    !opts.modelStr.includes("/") && isConnectionDefaultPlaceholder(model);
  const waitsForConnectionDefault = isBarePlaceholder(opts.model);
  const nativeVisionRejection = (model: string) =>
    opts.requireNativeVision &&
    (isBarePlaceholder(model) || !supportsNativeVision(opts.provider, model))
      ? errorResponse(HTTP_STATUS.BAD_REQUEST, "This target cannot receive native images", {
          code: "unsupported_media_input",
          type: "invalid_request_error",
        })
      : null;

  return {
    initial: async () =>
      (await gate([`${opts.provider}/${opts.model}`])) ??
      (waitsForConnectionDefault ? null : nativeVisionRejection(opts.model)),
    effective: async (model: string, requestBodyModel: unknown, incomingModel: unknown) =>
      (await gate(effectivePolicyTargets(opts.provider, model, requestBodyModel, incomingModel))) ??
      (waitsForConnectionDefault || model !== opts.model ? nativeVisionRejection(model) : null),
  };
}
