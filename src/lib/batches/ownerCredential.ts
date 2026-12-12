/**
 * Credential a batch worker dispatches its items with: the batch owner's own
 * API key secret, resolved app-side so the engine (`open-sse/services/
 * batchProcessor.ts`) needs no direct `src/lib/db` key or SSO imports.
 */
import { getApiKeyById } from "@/lib/db/apiKeys";
import type { BatchRecord } from "@/lib/db/batches";
import { getSsoShadowSecret, ssoOidForApiKeyId } from "@/lib/db/ssoIdentities";

type BatchOwner = Pick<BatchRecord, "id" | "apiKeyId">;

function plainKeyValue(batch: BatchOwner, apiKeyRow: unknown): string | null {
  const key = (apiKeyRow as { key?: unknown } | null)?.key;
  if (typeof key === "string" && key.length > 0) return key;
  if (batch.apiKeyId === "env-key") {
    return process.env.OMNIROUTE_API_KEY || process.env.ROUTER_API_KEY || null;
  }
  return null;
}

/**
 * Resolve the secret the batch owner's items are dispatched with, or `null`
 * when the owner has no usable credential.
 *
 * `getApiKeyById` redacts SSO shadow-key secrets for safety: a batch owned by
 * an SSO identity would otherwise dispatch every item with no credential (401
 * with REQUIRE_API_KEY on, anonymous otherwise — no group/budget policy).
 * Resolve the shadow secret through the same lifecycle-checked path the policy
 * layer uses; a deprovisioned user still resolves to null and their items fail
 * closed. Never fall back to an operator/env key: that would silently
 * attribute the user's batch to the deployment owner.
 */
export async function resolveBatchOwnerApiKey(batch: BatchOwner): Promise<string | null> {
  const apiKeyRow = batch.apiKeyId ? await getApiKeyById(batch.apiKeyId) : null;
  const apiKey = plainKeyValue(batch, apiKeyRow);
  if (apiKey || !batch.apiKeyId) return apiKey;
  const oid = ssoOidForApiKeyId(batch.apiKeyId);
  if (!oid) {
    console.warn(
      `[batch] batch ${batch.id} owner key has no usable credential (redacted SSO secret or missing key)`
    );
    return null;
  }
  return getSsoShadowSecret(oid);
}
