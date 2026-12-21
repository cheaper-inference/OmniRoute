import { randomBytes } from "node:crypto";
import { isModelLocked } from "@omniroute/open-sse/services/accountFallback.ts";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint";
import type { ProviderConnectionRecord } from "@/lib/db/providers/lazyConnectionView";
import { isBanDisabled, isOperatorDisabled } from "@/lib/providers/operatorDisable";
import { getProviderAlias } from "@/shared/constants/providers";
import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { isParkedTestStatus } from "@/shared/utils/parkedStatus";
import { hasTerminalConnectionStatus } from "./visionBridgeCredentials";
import { usesCanonicalVisionCaptionLoopback, type VisionCaptionRoute } from "./visionBridgeHelpers";
import {
  inferUnrestrictedCaptionKeyScope,
  unrestrictedCaptionCaller,
} from "./visionBridgeKeyScope";
import { bridgeCacheKey, type BridgeCacheStore } from "./modalityBridge/bridgeCache";
import type { VisionBridgeKeyScope } from "./visionBridgeKeyScope";

const processKey = randomBytes(32);

export type ScopedCaptionIdentity = VisionCaptionRoute & { fingerprint: string };

function isEligibleCaptionConnection(
  connection: ProviderConnectionRecord | null,
  provider: string
): connection is ProviderConnectionRecord {
  return Boolean(
    connection?.isActive &&
    connection.provider === provider &&
    connection.authType === "apikey" &&
    connection.apiKey &&
    !hasTerminalConnectionStatus(connection) &&
    !isParkedTestStatus(connection.testStatus) &&
    !isBanDisabled(connection) &&
    !isOperatorDisabled(connection) &&
    !["tos_violation", "account_deactivated"].includes(
      String(connection.errorCode ?? "").toLowerCase()
    ) &&
    !(Date.parse(connection.rateLimitedUntil ?? "") > Date.now())
  );
}

async function lookupCaptionConnection(
  { connectionId, provider, model }: VisionCaptionRoute,
  qualifiedModel: string,
  canUseModel: (model: string) => Promise<boolean | null>
): Promise<ProviderConnectionRecord | null> {
  const [{ getProviderConnectionById }, combos, mappings, routing, leases, proxies] =
    await Promise.all([
      import("@/lib/db/providers"),
      import("@/lib/db/combos"),
      import("@/lib/db/modelComboMappings"),
      import("@/sse/services/model"),
      import("@/lib/db/exclusiveConnectionLeases"),
      import("@/lib/db/upstreamProxy"),
    ]);
  if (
    (await combos.getComboByNameInsensitive(qualifiedModel)) ||
    (await mappings.resolveComboForModel(qualifiedModel)) ||
    leases.isExclusiveConnectionActivelyLeased(connectionId)
  ) {
    return null;
  }
  const resolved = await routing.getModelInfo(qualifiedModel);
  if (resolved?.provider !== provider || resolved?.model !== model) return null;
  if (
    (await canUseModel(qualifiedModel)) !== true ||
    isModelLocked(provider, connectionId, model)
  ) {
    return null;
  }
  const proxy = await proxies.getUpstreamProxyConfig(provider);
  if (proxy?.enabled && proxy.mode !== "native") return null;
  const connection = await getProviderConnectionById(connectionId);
  return isEligibleCaptionConnection(connection, provider) ? connection : null;
}

/**
 * Only memoize a direct model behind one explicit, currently usable connection.
 * The authenticated loopback must corroborate the selected account and model.
 */
export async function resolveScopedCaptionIdentity(
  scope: VisionBridgeKeyScope | null,
  qualifiedModel: string,
  canUseModel: (model: string) => Promise<boolean | null>
): Promise<ScopedCaptionIdentity | null> {
  const binding = scope?.captionBinding;
  const separator = qualifiedModel.indexOf("/");
  if (!scope || !binding || separator < 1) return null;
  const { connectionId } = binding;
  const provider = qualifiedModel.slice(0, separator);
  const model = qualifiedModel.slice(separator + 1);
  if (
    !model ||
    provider === "auto" ||
    provider === "combo" ||
    isCompatibleProviderConnectionId(provider)
  )
    return null;

  try {
    const expectedRoute = { connectionId, provider, model };
    const connection = await lookupCaptionConnection(expectedRoute, qualifiedModel, canUseModel);
    if (!connection) return null;

    // Account rotation/reconfiguration invalidates the entry. The process-local
    // fingerprint never retains credential or provider settings in the cache.
    const fingerprint = opaqueTokenFingerprint(
      JSON.stringify([
        scope.cacheScope,
        binding.keyHash,
        connectionId,
        provider,
        model,
        connection.createdAt,
        connection.apiKey,
        connection.projectId,
        connection.providerSpecificData,
      ]),
      { key: processKey }
    );
    return { connectionId, provider, model, fingerprint };
  } catch {
    // A cache failure must not interrupt the ordinary scoped describe path.
    return null;
  }
}

export async function resolveVisionCaptionCacheBinding(
  scope: VisionBridgeKeyScope | null,
  apiKeyInfo: Record<string, unknown> | null | undefined,
  model: string,
  canUseModel: (model: string) => Promise<boolean | null>
): Promise<{ identity: ScopedCaptionIdentity; scope: VisionBridgeKeyScope } | null> {
  try {
    if (!scope) {
      if (!apiKeyInfo || !usesCanonicalVisionCaptionLoopback(model)) return null;
      // The unbound OpenAI loopback strips its provider prefix; other loopback
      // providers keep it. Do not substitute a qualified route for a different
      // unqualified route or a configured combo. The actual receipt must still match.
      if (model.startsWith("openai/")) {
        const [routing, combos, mappings] = await Promise.all([
          import("@/sse/services/model"),
          import("@/lib/db/combos"),
          import("@/lib/db/modelComboMappings"),
        ]);
        const unqualified = model.slice("openai/".length);
        const original = await routing.getModelInfo(unqualified);
        if (
          original?.provider !== "openai" ||
          original.model !== unqualified ||
          (await combos.getComboByNameInsensitive(unqualified)) ||
          (await mappings.resolveComboForModel(unqualified))
        ) {
          return null;
        }
      }
      scope = await inferUnrestrictedCaptionKeyScope(apiKeyInfo, model);
    }
    if (!scope) return null;
    const identity = await resolveScopedCaptionIdentity(scope, model, canUseModel);
    return identity ? { identity, scope } : null;
  } catch {
    return null;
  }
}

export function bindDirectOpenAICaptionCache(
  cache: BridgeCacheStore,
  apiKeyInfo: Record<string, unknown> | null | undefined,
  image: string,
  prompt: string,
  model: string,
  target: string,
  onHit: () => void
) {
  const caller = unrestrictedCaptionCaller(apiKeyInfo);
  if (!caller || !model.startsWith("openai/") || !/^data:image\//i.test(image)) return undefined;
  return (providerKey: string) => {
    const version = opaqueTokenFingerprint(
      JSON.stringify([caller.apiKeyId, caller.keyHash, providerKey, target]),
      { key: processKey }
    );
    const key = bridgeCacheKey(image, prompt, model, { kind: "vision-direct-caption", version });
    return {
      get() {
        const hit = cache.getEntry(key)?.value;
        if (hit !== undefined) onHit();
        return hit;
      },
      set(value: string) {
        if (unrestrictedCaptionCaller(apiKeyInfo)?.keyHash === caller.keyHash) {
          cache.setEntry(key, { value });
        }
      },
    };
  };
}

export function confirmsScopedCaptionRoute(
  expected: ScopedCaptionIdentity,
  actual: VisionCaptionRoute | undefined
): boolean {
  return (
    actual?.connectionId === expected.connectionId &&
    actual.provider === getProviderAlias(expected.provider) &&
    actual.model === expected.model
  );
}
