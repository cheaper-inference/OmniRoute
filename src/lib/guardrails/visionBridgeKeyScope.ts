/**
 * API-key scope for the Vision Bridge describe path.
 *
 * Chat enforces the caller key's `allowedConnections`, quota pools and model
 * allow/deny lists before any upstream call. The Vision Bridge sends the image
 * to a vision model it picks itself, through an internal self-loop, so it must
 * apply the same scope: candidates are limited to models the key may use on
 * connections the key may use, and the describe self-loop carries the key id
 * so the receiving chat request enforces the key's policy again
 * (`x-omniroute-self-loop-key-id`, honored only with the self-loop bearer).
 *
 * A native required-key dispatch carries its binding even when it has no
 * routing restrictions. Other keys need a scope only when routing is restricted.
 */

import { getApiKeyById, isModelAllowedForKey } from "@/lib/db/apiKeys";
import { getKeyGroupsForApiKey } from "@/lib/db/apiKeyGroups";
import {
  getRequiredApiKeyChildReference,
  resolveRequiredApiKey,
} from "@/shared/utils/requiredApiKeyContext";
import { hasApiKeyModelRestrictions } from "@/shared/utils/resolvedModelAccess";
import { intersectAllowedConnectionIds } from "@/sse/handlers/chat/connectionConstraints.ts";
import {
  getUsableConnectionsForModel,
  hasUsableCredentialsForModel,
} from "./visionBridgeCredentials";

export interface VisionBridgeKeyScope {
  /** Id of the caller's API key; the describe self-loop is scoped to it. */
  apiKeyId: string;
  /** Selection-cache partition (key id + the policy fields that narrow it). */
  cacheScope: string;
  /** Direct caller and singleton connection eligible for a scoped caption receipt. */
  captionBinding?: { connectionId: string; keyHash: string };
  /** Credential check narrowed to the models and connections the key may use. */
  hasUsableCredentials: (model: string) => Promise<boolean | null>;
}

export interface VisionBridgeKeyScopeDeps {
  /** Raw key secret by id (model-policy checks are keyed by the secret). */
  getKeySecret?: (apiKeyId: string) => Promise<string | null>;
  isModelAllowed?: (apiKey: string, model: string) => Promise<boolean>;
  hasUsableCredentials?: typeof hasUsableCredentialsForModel;
}

async function defaultGetKeySecret(apiKeyId: string): Promise<string | null> {
  const row = (await getApiKeyById(apiKeyId)) as { key?: unknown } | null;
  return typeof row?.key === "string" && row.key.length > 0 ? row.key : null;
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

async function resolveModelPolicyKeySecret(
  apiKeyId: string,
  childReference: string | undefined,
  getKeySecret: VisionBridgeKeyScopeDeps["getKeySecret"]
): Promise<string | null> {
  try {
    if (childReference) return (await resolveRequiredApiKey())?.apiKey ?? null;
    return await (getKeySecret ?? defaultGetKeySecret)(apiKeyId);
  } catch {
    return null;
  }
}

/**
 * Group-carried model rules are invisible to per-key lists: an OIDC/Entra
 * shadow key (and any operator key whose permissions live only in key groups)
 * is restricted through `key_group_members` even with `modelAccessMode: "all"`
 * and empty allow/block lists. Include inactive memberships — deny rules from
 * deactivated groups still bind `checkKeyModelAccess`.
 */
function carriesGroupModelRestrictions(apiKeyId: string): boolean {
  try {
    return getKeyGroupsForApiKey(apiKeyId, true).length > 0;
  } catch {
    // Indeterminate store must not read as "unrestricted": treat as restricted
    // so the credential check below fails closed rather than skipping scope.
    return true;
  }
}

/** Per-key lists OR any group membership — group rules live outside the key row. */
function isModelRestrictedKey(apiKeyInfo: Record<string, unknown>, apiKeyId: string): boolean {
  return hasApiKeyModelRestrictions(apiKeyInfo) || carriesGroupModelRestrictions(apiKeyId);
}

function getDirectCaptionKeyHash(
  apiKeyInfo: Record<string, unknown>,
  childReference: string | undefined
): string | undefined {
  const { keyHash, launchSession, forcedModel, proxyId, accessSchedule, cacheDefaultMode } =
    apiKeyInfo;
  if (
    childReference ||
    launchSession ||
    forcedModel ||
    proxyId ||
    accessSchedule ||
    cacheDefaultMode === "bypass" ||
    stringList(apiKeyInfo.allowedEndpoints).length > 0 ||
    stringList(apiKeyInfo.ipAllowlist).length > 0 ||
    typeof keyHash !== "string" ||
    keyHash.length === 0
  ) {
    return undefined;
  }
  return keyHash;
}

function getCaptionBinding(
  apiKeyInfo: Record<string, unknown>,
  allowedConnections: string[] | null,
  childReference: string | undefined
): VisionBridgeKeyScope["captionBinding"] {
  const keyHash = getDirectCaptionKeyHash(apiKeyInfo, childReference);
  return keyHash && allowedConnections?.length === 1
    ? { connectionId: allowedConnections[0], keyHash }
    : undefined;
}

/**
 * Resolve the Vision Bridge scope for the caller's key metadata
 * (`GuardrailContext.apiKeyInfo`). Native required-key calls also carry a
 * reference to the parent binding across the loopback boundary.
 */
export async function resolveVisionBridgeKeyScope(
  apiKeyInfo: Record<string, unknown> | null | undefined,
  deps: VisionBridgeKeyScopeDeps = {}
): Promise<VisionBridgeKeyScope | null> {
  const apiKeyId = typeof apiKeyInfo?.id === "string" ? apiKeyInfo.id : "";
  if (!apiKeyInfo || !apiKeyId) return null;

  const allowedConnections = intersectAllowedConnectionIds(apiKeyInfo.allowedConnections, null);
  const allowedQuotas = stringList(apiKeyInfo.allowedQuotas);
  const modelRestricted = isModelRestrictedKey(apiKeyInfo, apiKeyId);
  const childReference = getRequiredApiKeyChildReference(apiKeyId);
  if (!childReference && !allowedConnections && allowedQuotas.length === 0 && !modelRestricted) {
    return null;
  }

  const checkCreds = deps.hasUsableCredentials ?? hasUsableCredentialsForModel;
  const isAllowed = deps.isModelAllowed ?? isModelAllowedForKey;
  const keySecret = modelRestricted
    ? await resolveModelPolicyKeySecret(apiKeyId, childReference, deps.getKeySecret)
    : null;

  const hasUsableCredentials = async (model: string): Promise<boolean | null> => {
    // Quota-exclusive keys may only use their pool's quotaShared-* models,
    // which are never Vision Bridge candidates.
    if (allowedQuotas.length > 0) return false;
    if (modelRestricted) {
      // Unknown secret → the model policy cannot be proven: fail closed.
      if (!keySecret) return false;
      try {
        if (!(await isAllowed(keySecret, model))) return false;
      } catch {
        return false;
      }
    }
    if (allowedConnections) {
      // A scoped connection must be proven usable; an indeterminate store is not proof.
      return (await checkCreds(model, { allowedConnectionIds: allowedConnections })) === true;
    }
    return checkCreds(model);
  };

  return {
    apiKeyId: childReference ?? apiKeyId,
    captionBinding: getCaptionBinding(apiKeyInfo, allowedConnections, childReference),
    cacheScope: `${apiKeyId}:${JSON.stringify([
      allowedConnections,
      allowedQuotas,
      apiKeyInfo.modelAccessMode ?? null,
      stringList(apiKeyInfo.allowedModels),
      stringList(apiKeyInfo.blockedModels),
      apiKeyInfo.disableNonPublicModels === true,
    ])}`,
    hasUsableCredentials,
  };
}

/** Direct, active caller whose authorization does not depend on restricted routing. */
export function unrestrictedCaptionCaller(
  apiKeyInfo: Record<string, unknown> | null | undefined
): { apiKeyId: string; keyHash: string } | null {
  const apiKeyId = typeof apiKeyInfo?.id === "string" ? apiKeyInfo.id : "";
  if (!apiKeyInfo || !apiKeyId || apiKeyInfo.isActive !== true) return null;
  const keyHash = getDirectCaptionKeyHash(apiKeyInfo, getRequiredApiKeyChildReference(apiKeyId));
  return keyHash &&
    !intersectAllowedConnectionIds(apiKeyInfo.allowedConnections, null) &&
    stringList(apiKeyInfo.allowedQuotas).length === 0 &&
    !isModelRestrictedKey(apiKeyInfo, apiKeyId)
    ? { apiKeyId, keyHash }
    : null;
}

/**
 * A direct authenticated key with no routing restrictions can acquire a caption identity
 * only when the configured loopback model has exactly one usable connection. This
 * never makes an anonymous request or a pool with multiple accounts cacheable.
 */
export async function inferUnrestrictedCaptionKeyScope(
  apiKeyInfo: Record<string, unknown> | null | undefined,
  model: string
): Promise<VisionBridgeKeyScope | null> {
  const caller = unrestrictedCaptionCaller(apiKeyInfo);
  if (!caller) return null;
  const { apiKeyId, keyHash } = caller;
  const candidates = await getUsableConnectionsForModel(model);
  if (candidates?.length !== 1) return null;
  return {
    apiKeyId,
    captionBinding: { connectionId: candidates[0].id, keyHash },
    cacheScope: `direct-caption:${apiKeyId}`,
    hasUsableCredentials: hasUsableCredentialsForModel,
  };
}

/** Both checks must hold; `null` (indeterminate) from either side stays indeterminate. */
export function combineCredentialChecks(
  base: (model: string) => Promise<boolean | null>,
  scope: VisionBridgeKeyScope | null
): (model: string) => Promise<boolean | null> {
  if (!scope) return base;
  return async (model) => {
    const scoped = await scope.hasUsableCredentials(model);
    if (scoped === false) return false;
    const usable = await base(model);
    if (usable === false) return false;
    return scoped === true && usable === true ? true : null;
  };
}

/**
 * Credential check a bridge uses to pick a model on behalf of the caller key:
 * the key scope's check, combined with an injected base check when one is
 * given. Without a scope the base check is returned unchanged.
 */
export function scopedCredentialCheck(
  base: ((model: string) => Promise<boolean | null>) | undefined,
  scope: VisionBridgeKeyScope | null
): ((model: string) => Promise<boolean | null>) | undefined {
  if (!scope) return base;
  return base ? combineCredentialChecks(base, scope) : scope.hasUsableCredentials;
}
