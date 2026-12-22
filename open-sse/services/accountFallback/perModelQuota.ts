/**
 * accountFallback/perModelQuota.ts — whether a provider should use per-model
 * lockouts instead of connection-wide cooldowns.
 *
 * Extracted from services/accountFallback.ts so perModelFailureScope.ts can
 * consult it without importing the barrel (that back-import closed an import
 * cycle). Pure predicate over provider-id catalogs; accountFallback.ts
 * re-exports it for existing importers.
 */
import {
  resolveProviderId,
  isLocalProvider as isLocalProviderId,
  isSelfHostedChatProvider,
} from "../../../src/shared/constants/providers";
import { isRegistryPassthroughProvider } from "../passthroughRegistry.ts";

export function isCompatibleProvider(provider: string | null | undefined): boolean {
  return (
    typeof provider === "string" &&
    (provider.startsWith("openai-compatible-") || provider.startsWith("anthropic-compatible-"))
  );
}

/**
 * Whether a provider should use per-model lockouts instead of connection-wide cooldowns.
 * Compatible and passthrough providers multiplex multiple upstream models behind one
 * connection, so transient 404/429 responses should stay model-scoped instead of
 * poisoning the whole connection.
 *
 * @param provider - Provider ID
 * @param _model - Model ID (reserved for future use)
 * @param connectionPassthroughModels - Optional per-connection override from providerSpecificData.
 *        When provided, takes precedence over registry/provider-level logic.
 */
export function hasPerModelQuota(
  provider: string | null | undefined,
  _model: string | null | undefined = null,
  connectionPassthroughModels?: boolean
): boolean {
  // Connection-level override takes precedence (e.g., user-configured ModelScope)
  if (typeof connectionPassthroughModels === "boolean") {
    return connectionPassthroughModels;
  }
  if (!provider) return false;
  const canonicalId = resolveProviderId(provider);
  if (canonicalId === "antigravity") return true;
  if (canonicalId === "codex") return true;
  if (canonicalId === "gemini" || canonicalId === "github") return true;
  if (canonicalId === "antigravity" || canonicalId === "agy") return true;
  // #18572: Qoder multiplexes every model behind one connection and answers a queued
  // request with `503 upstream_busy` naming the model that was queued. Treating that as a
  // connection cooldown parks every sibling model of the account, so it belongs on the
  // per-model allowlist instead.
  if (canonicalId === "qoder") return true;
  // #11071: getPassthroughProviders() reads the open-sse REGISTRY. A provider can declare
  // passthroughModels:true in the SHARED registry (src/shared/constants/providers/) and be
  // absent from that set — 40 of them are, and they are neither local nor self-hosted, so the
  // branch below never reaches them either. Without this lookup a missing-model 404 on one of
  // those cools the whole connection instead of locking out the single model.
  if (isRegistryPassthroughProvider(canonicalId)) return true;
  if (isCompatibleProvider(canonicalId)) return true;
  if (isLocalProviderId(canonicalId) || isSelfHostedChatProvider(canonicalId)) return true;
  return false;
}
