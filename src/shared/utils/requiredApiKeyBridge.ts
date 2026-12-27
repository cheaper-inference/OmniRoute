/**
 * Required-api-key metadata bridge. requiredApiKeyContext (shared) rechecks
 * stored key identity via db/apiKeys; apiKeys imports getRequiredApiKeyId
 * from the context. Registering the metadata reader here breaks the cycle.
 */
import type { ApiKeyMetadata } from "./apiKeyPolicy";

export type RequiredApiKeyMetadataFn = (
  apiKey: string,
  apiKeyId: string
) => Promise<ApiKeyMetadata | null>;

let metadataFn: RequiredApiKeyMetadataFn | null = null;

export function registerRequiredApiKeyMetadataFn(fn: RequiredApiKeyMetadataFn): void {
  metadataFn = fn;
}

export function getRequiredApiKeyMetadataFn(): RequiredApiKeyMetadataFn | null {
  return metadataFn;
}
