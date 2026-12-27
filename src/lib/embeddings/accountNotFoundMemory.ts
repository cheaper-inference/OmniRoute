import { getEmbeddingProvider } from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { isSelfHostedChatProvider } from "@/shared/constants/providers";

/**
 * Which accounts answered 404 for an embeddings model, for two minutes. It only steers the
 * account choice of embeddings: the shared cooldowns carry no endpoint, so recording the 404
 * there would also take the account, or the model, out of chat.
 */
const TTL_MS = 2 * 60_000;
const MAX_ENTRIES = 1_000;

type NotFoundEntry = { provider: string; model: string; connectionId: string; expiresAt: number };

const LOCAL_PROVIDERS = new Set(["ollama-local", "lmstudio", "llama-cpp", "lemonade"]);

/** Built-in local servers whose API key is optional. */
export function isLocalEmbeddingProvider(provider: string): boolean {
  return LOCAL_PROVIDERS.has(provider);
}

/**
 * Two connections of a self-hosted provider can be different servers, not accounts. LM Studio
 * is "lm-studio" in the self-hosted list and "lmstudio" in the local one, so both are checked.
 */
function isRemembered(provider: string): boolean {
  if (isSelfHostedChatProvider(provider)) return false;
  return !isLocalEmbeddingProvider(getEmbeddingProvider(provider)?.id ?? provider);
}

/** On `globalThis` because Next can evaluate a module once per route chunk. */
function entries(): Map<string, NotFoundEntry> {
  const globals = globalThis as typeof globalThis & {
    __omnirouteEmbeddingNotFound?: Map<string, NotFoundEntry>;
  };
  return (globals.__omnirouteEmbeddingNotFound ??= new Map());
}

export function noteEmbeddingNotFound(
  provider: string,
  model: string | null,
  connectionId: string | undefined
): void {
  if (!model || !connectionId || !isRemembered(provider)) return;
  const known = entries();
  const key = JSON.stringify([provider, model, connectionId]);
  // Re-inserting keeps the oldest entry first, which is the one the size limit drops.
  known.delete(key);
  known.set(key, { provider, model, connectionId, expiresAt: Date.now() + TTL_MS });
  if (known.size > MAX_ENTRIES) known.delete(known.keys().next().value as string);
}

export function forgetEmbeddingNotFound(
  provider: string,
  model: string | null,
  connectionId: string | undefined
): void {
  entries().delete(JSON.stringify([provider, model, connectionId]));
}

export function connectionsWithoutEmbeddingModel(provider: string, model: string | null): string[] {
  const now = Date.now();
  const ids: string[] = [];
  for (const [key, entry] of entries()) {
    if (entry.expiresAt <= now) entries().delete(key);
    else if (entry.provider === provider && entry.model === model) ids.push(entry.connectionId);
  }
  return ids;
}

function isUsable(credentials: unknown, keyOptional: boolean): boolean {
  const { connectionId, apiKey, accessToken } = (credentials ?? {}) as Record<string, unknown>;
  return Boolean(connectionId && (keyOptional || apiKey || accessToken));
}

/**
 * Choose an account, skipping the ones remembered as 404. When that leaves no usable
 * credential, choose again without skipping: the caller then gets the provider's own answer,
 * and a node with a stored key never falls back to a keyless request.
 */
export async function selectEmbeddingAccount<T>(
  provider: string,
  model: string | null,
  select: (excludeConnectionIds: string[]) => Promise<T>,
  { keyOptional = false } = {}
): Promise<T> {
  const skipped = connectionsWithoutEmbeddingModel(provider, model);
  if (skipped.length > 0) {
    const credentials = await select(skipped);
    if (isUsable(credentials, keyOptional)) return credentials;
  }
  return select([]);
}
