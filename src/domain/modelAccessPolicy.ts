import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import {
  bareReplacementForms,
  hasClaudeCodeWildcardPermission,
  modelPatternMatches,
} from "./modelPermissions";

export interface ModelAccessPolicy {
  id?: string;
  modelAccessMode: "all" | "restricted";
  allowedModels?: string[];
  blockedModels?: string[];
  disableNonPublicModels?: boolean;
}

export interface ModelAccessTarget {
  modelId: string;
  resolvedModelId?: string | null;
}

/** Read ports are lazy: a deny must not trigger later catalog/group lookups. */
export interface ModelAccessLookups {
  getCandidates(modelId: string): Promise<string[]>;
  resolveAlias(modelId: string): string;
  getPublishedTarget(modelId: string): Promise<{ providerId: string; modelId: string } | null>;
  findPublishedModel(
    providerOrAlias: string,
    modelId: string
  ): Promise<{ providerId: string; publishedModelId: string } | null>;
  isPublishedModelHidden(providerId: string, alias: string, modelId: string): boolean;
  /**
   * `deniedBy` is the matching group deny rule, `null` when no rule denied and
   * `allowed: false` only means no allow matched. A port that omits `deniedBy`
   * cannot tell the two apart, so its `allowed: false` is read as a deny.
   */
  checkGroupAccess(
    keyId: string,
    modelId: string,
    provider?: string,
    inputKind?: "wire" | "local-qualified"
  ): GroupAccessResult;
  /**
   * Public routing prefix of a custom provider node id (`openai-compatible-chat-<uuid>` →
   * `ev`), or null when the id is not a node or its prefix names a built-in provider.
   * Optional: without it a node-id resolution is matched only against its own forms.
   */
  getProviderNodePrefix?(providerId: string): string | null;
  /**
   * The other names a deny rule is read against: `<node-id>/<model>` and `<prefix>/<model>` for a
   * custom provider's model, and the model that answers a retired id. Empty for any other model.
   */
  getDenyRuleForms?(modelId: string): string[];
  isDeniedUnderCanonicalProvider(
    keyId: string,
    provider: string | undefined,
    modelId: string
  ): Promise<boolean>;
}

export interface GroupAccessResult {
  allowed: boolean;
  deniedBy?: object | null;
}

export type ModelAccessDecision =
  | { allowed: false; reason: "blocked" | "unpublished" | "hidden" }
  | { allowed: boolean; reason: "permissions" };

/** A port that reports no `deniedBy` cannot separate a deny from a missing allow: fail closed. */
function isGroupDenied(result: GroupAccessResult): boolean {
  return result.deniedBy === undefined ? !result.allowed : result.deniedBy !== null;
}

function groupFormsAllow(
  provider: string | undefined,
  forms: [GroupAccessResult, GroupAccessResult, ...GroupAccessResult[]]
): boolean {
  if (forms.some(isGroupDenied)) return false;
  if (canonicalKimiProvider(provider ?? "") === "kimi") {
    // A Kimi wire id can itself start with a provider prefix. Requiring both
    // grants keeps a qualified allow from admitting a different upstream id.
    const [wireAccess, qualifiedAccess] = forms;
    return wireAccess.allowed && qualifiedAccess.allowed;
  }
  return forms.some((form) => form.allowed);
}

/** Whether a block rule names one of the models, under any name it answers to. */
async function isBlocked(
  blockedModels: string[] | undefined,
  modelIds: string[],
  lookups: ModelAccessLookups
): Promise<boolean> {
  if (!blockedModels?.length) return false;
  const names = modelIds.flatMap((id) => [id, ...(lookups.getDenyRuleForms?.(id) ?? [])]);
  const candidates = await Promise.all([...new Set(names)].map((id) => lookups.getCandidates(id)));
  return blockedModels.some((pattern) => modelPatternMatches(pattern, candidates.flat()));
}

/** The names without a provider that the request answers to once its model is replaced. */
function bareNamesOf(
  { modelId, resolvedModelId }: ModelAccessTarget,
  lookups: ModelAccessLookups
): string[] {
  if (!resolvedModelId) return [];
  const otherNames = lookups.getDenyRuleForms?.(resolvedModelId) ?? [];
  return bareReplacementForms(modelId, resolvedModelId, otherNames);
}

/** Whether a group denies the model under one of its other names. */
function isDeniedUnderOtherName(
  keyId: string,
  modelId: string,
  lookups: ModelAccessLookups
): boolean {
  return (lookups.getDenyRuleForms?.(modelId) ?? []).some((form) => {
    const slash = form.indexOf("/");
    const provider = form.slice(0, slash);
    return (
      isGroupDenied(lookups.checkGroupAccess(keyId, form.slice(slash + 1), provider, "wire")) ||
      isGroupDenied(lookups.checkGroupAccess(keyId, form, provider, "local-qualified"))
    );
  });
}

/**
 * Decide model access independently of key storage and permission caching.
 * Eligibility denials precede the final per-key/group permission decision.
 */
export async function evaluateModelAccess(
  policy: ModelAccessPolicy,
  { modelId, resolvedModelId }: ModelAccessTarget,
  lookups: ModelAccessLookups
): Promise<ModelAccessDecision> {
  const { allowedModels, blockedModels, disableNonPublicModels, modelAccessMode } = policy;
  // Allow rules retain the requested alias; deny rules also see the resolved target.
  const candidates = Array.from(
    new Set([
      ...(await lookups.getCandidates(modelId)),
      ...(resolvedModelId ? await lookups.getCandidates(resolvedModelId) : []),
    ])
  );

  const targets = [modelId, ...(resolvedModelId ? [resolvedModelId] : [])];
  const bareForms = bareNamesOf({ modelId, resolvedModelId }, lookups);
  if (await isBlocked(blockedModels, [...targets, ...bareForms], lookups)) {
    return { allowed: false, reason: "blocked" };
  }

  if (disableNonPublicModels) {
    const effectiveModelId = resolvedModelId || lookups.resolveAlias(modelId) || modelId;
    const publicationCandidates = resolvedModelId
      ? await lookups.getCandidates(resolvedModelId)
      : candidates;

    if (!hasClaudeCodeWildcardPermission(allowedModels, publicationCandidates)) {
      const lookupTarget = await lookups.getPublishedTarget(effectiveModelId);
      const providerOrAlias = lookupTarget?.providerId || effectiveModelId.split("/")[0];
      const shortModelId = lookupTarget?.modelId || effectiveModelId.split("/").slice(1).join("/");
      if (!providerOrAlias || !shortModelId) return { allowed: false, reason: "unpublished" };

      const published = await lookups.findPublishedModel(providerOrAlias, shortModelId);
      if (!published) return { allowed: false, reason: "unpublished" };
      const { providerId, publishedModelId } = published;

      // Effort variants dispatch to a base model whose deny rules still apply.
      if (
        publishedModelId !== shortModelId &&
        (await isBlocked(blockedModels, [`${providerId}/${publishedModelId}`], lookups))
      ) {
        return { allowed: false, reason: "blocked" };
      }

      if (lookups.isPublishedModelHidden(providerId, providerOrAlias, publishedModelId)) {
        return { allowed: false, reason: "hidden" };
      }
    }
  }

  // Restricted + [] is deny-all. Groups can narrow, never expand, this grant.
  let allowed =
    !allowedModels || allowedModels.length === 0
      ? modelAccessMode !== "restricted"
      : allowedModels.some((pattern) => modelPatternMatches(pattern, candidates));

  // Group rules see each id in its short (`model` scoped to `provider`) and full
  // (`provider/model`) form. A deny on any form blocks. The resolved target
  // still needs an allow of its own (#13052): an allowed
  // alias cannot hide a target the group never granted. A custom provider node resolves
  // to `<node-id>/<model>`, an internal id operators never see, so for that target the
  // node's public `<prefix>/<model>` forms count as well, for allow and deny (#20972).
  // For the requested id they only deny: an allow has to name it the way it was asked for.
  if (policy.id) {
    for (const groupModelId of new Set(targets)) {
      const hasProvider = groupModelId.includes("/");
      const provider = hasProvider ? groupModelId.split("/")[0] : undefined;
      const target = hasProvider ? groupModelId.split("/").slice(1).join("/") : groupModelId;
      const forms: [GroupAccessResult, GroupAccessResult, ...GroupAccessResult[]] = [
        lookups.checkGroupAccess(policy.id, target, provider, "wire"),
        lookups.checkGroupAccess(policy.id, groupModelId, provider, "local-qualified"),
      ];
      const nodePrefix =
        groupModelId !== modelId && provider ? lookups.getProviderNodePrefix?.(provider) : null;
      if (nodePrefix) {
        forms.push(
          lookups.checkGroupAccess(policy.id, target, nodePrefix, "wire"),
          lookups.checkGroupAccess(
            policy.id,
            `${nodePrefix}/${target}`,
            nodePrefix,
            "local-qualified"
          )
        );
      }
      if (!groupFormsAllow(provider, forms)) allowed = false;
      if (allowed && isDeniedUnderOtherName(policy.id, groupModelId, lookups)) allowed = false;

      if (allowed && (await lookups.isDeniedUnderCanonicalProvider(policy.id, provider, target))) {
        allowed = false;
      }
    }
  }

  return { allowed, reason: "permissions" };
}
