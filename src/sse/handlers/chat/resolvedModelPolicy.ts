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
import type { ExecutedCombo } from "@omniroute/open-sse/services/comboKeyScope.ts";
import { supportsNativeVision } from "@/lib/providerModels/nativeVision";
import { isConnectionDefaultPlaceholder } from "@omniroute/open-sse/services/model.ts";
import {
  isModelAllowedForKey,
  isModelBlockedByPatterns,
  isModelDeniedForKey,
} from "@/lib/db/apiKeys";
import { oidcIdentityForApiKeyId } from "@/lib/db/ssoIdentities";
import { resolveEnforcedPolicyKey } from "@/shared/utils/apiKeyPolicy";
import { usesNativeRequiredApiKeyTransport } from "@/shared/utils/requiredApiKeyContext";
import { rejectUnavailableRequiredApiKeyStream } from "@/shared/utils/requiredApiKeyTransport";
import { withHiddenModelGate } from "./hiddenModelGate.ts";
import { nodeModelForms } from "./nodeModelForms.ts";
import {
  checkResolvedModelPermission,
  markLocalModelPolicyResponse,
} from "@/shared/utils/resolvedModelAccess";
import {
  comboTargetPassesKeyModelPolicy,
  isComboNamedForKey,
  isExplicitlyAllowedComboForKey,
  type ComboTargetKeyPolicyInfo,
} from "./comboTargetKeyPolicy.ts";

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

/** A combo-granted target skips the allow-list; the gate passes the blockedModels that apply. */
async function grantedTargetPermission(
  blockedModels: string[] | null | undefined,
  resolvedModel: string
): Promise<"allowed" | "denied" | "unavailable"> {
  try {
    if (!blockedModels?.length) return "allowed";
    for (const form of await nodeModelForms(resolvedModel)) {
      if (await isModelBlockedByPatterns(blockedModels, form)) return "denied";
    }
    return "allowed";
  } catch {
    return "unavailable";
  }
}

/**
 * A granted target of an OIDC-owned key still answers to its group, on every path that
 * dispatches combo targets. The resolved model is checked for denies as well, so an alias
 * step cannot hide a denied model.
 */
async function oidcGrantedTargetPermission(
  opts: {
    apiKey: string | null | undefined;
    apiKeyInfo: ComboTargetKeyPolicyInfo;
    requestedModel: string;
    modelStr: string;
    executedCombo?: ExecutedCombo | null;
    scopedKeyId?: string;
  },
  resolvedModel: string
): Promise<"allowed" | "denied" | "unavailable"> {
  const { apiKey, scopedKeyId } = opts;
  if (!apiKey) return "unavailable";
  try {
    const allowed =
      (await comboTargetPassesKeyModelPolicy({
        apiKey,
        apiKeyInfo: opts.apiKeyInfo,
        requestedModelStr: opts.requestedModel,
        // Only stored combos can grant targets.
        isVirtualAutoCombo: false,
        executedCombo: opts.executedCombo,
        targetModelStr: opts.modelStr,
        isModelAllowedForKey: (key, model) =>
          isModelAllowedForKey(key, model, undefined, scopedKeyId),
      })) &&
      !(await isModelDeniedForKey(apiKey, opts.modelStr, {
        resolvedModelId: resolvedModel,
        otherForms: await nodeModelForms(resolvedModel),
        scopedKeyId,
      }));
    return allowed ? "allowed" : "denied";
  } catch {
    return "unavailable";
  }
}

/** Returns a marked local policy rejection for the first target the key does not admit. */
export async function rejectUnauthorizedResolvedModels(opts: {
  hasApiKeyMetadata: boolean;
  apiKey: string | null | undefined;
  scopedKeyId?: string;
  requestedModel: string;
  resolvedModels: Iterable<string>;
  grantedTargets?: Set<string> | null;
  blockedModels?: string[] | null;
  /** Set for an OIDC-owned key: the target string its group policy is checked against. */
  oidcGrant?: {
    apiKeyInfo: ComboTargetKeyPolicyInfo;
    modelStr: string;
    executedCombo?: ExecutedCombo | null;
  } | null;
}): Promise<Response | null> {
  const permissionForGranted = async (resolvedModel: string) => {
    const permission = await grantedTargetPermission(opts.blockedModels, resolvedModel);
    return permission === "allowed" && opts.oidcGrant
      ? oidcGrantedTargetPermission({ ...opts, ...opts.oidcGrant }, resolvedModel)
      : permission;
  };
  for (const resolvedModel of opts.resolvedModels) {
    const permission = opts.grantedTargets?.has(resolvedModel)
      ? await permissionForGranted(resolvedModel)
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

/** The same options for a combo at hand; its record goes along, so a group grant covers only it. */
export function comboDispatchOptions(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  routing: ExecutedCombo & { comboPolicyName: string; isVirtualAutoCombo: boolean }
) {
  const { comboPolicyName, isVirtualAutoCombo } = routing;
  return {
    ...comboAuthorizationOptions(apiKeyInfo, comboPolicyName, isVirtualAutoCombo),
    isVirtualAutoCombo,
    executedCombo: isVirtualAutoCombo ? null : { combo: routing.combo },
  };
}

/** The same for a stored combo a target redirects to. */
export function storedComboDispatchOptions(
  apiKeyInfo: ComboTargetKeyPolicyInfo | null | undefined,
  combo: { name: string }
) {
  const comboPolicyName = combo.name;
  return comboDispatchOptions(apiKeyInfo, { combo, comboPolicyName, isVirtualAutoCombo: false });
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
  /** The combo record this target was picked from. */
  executedCombo?: ExecutedCombo | null;
  provider: string;
  model: string;
  modelStr: string;
}): (resolvedModels: Iterable<string>) => Promise<Response | null> {
  const hasApiKeyMetadata = Boolean(opts.apiKeyInfo);
  let identity: ReturnType<typeof resolveGateApiKey> | undefined;
  const requestedModel = resolveAuthorizationContextModel(opts.contextModel, opts.modelStr);
  const apiKeyInfo = opts.apiKeyInfo as ComboTargetKeyPolicyInfo | null | undefined;
  const isOidcKey = Boolean(apiKeyInfo?.id && oidcIdentityForApiKeyId(apiKeyInfo.id));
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
    oidcGrant:
      apiKeyInfo && isOidcKey
        ? { apiKeyInfo, modelStr: opts.modelStr, executedCombo: opts.executedCombo }
        : null,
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
