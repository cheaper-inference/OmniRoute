/**
 * Proxy-resolution cache state shared by settings.ts (cascade + chat-path
 * cache) and every writer that must bust it — settings updates, legacy
 * proxy-config writes, provider backoff, and proxy-registry mutations that
 * clear a legacy assignment. Split out of settings.ts so those writers
 * (notably proxies.ts and providers/*) bump the generation without importing
 * the settings barrel, which itself imports proxies.ts for resolution.
 */

export type ProxyResolutionStamp = {
  generation: number;
  registryGeneration: number;
  // Proxy refusal memory sequence (see isCachedPoolMemberSetAside in settings.ts).
  refusalSeq: number;
};

export type ProxyResolutionCacheEntry<TResult> = ProxyResolutionStamp & { result: TResult };

const PROXY_RESOLUTION_CACHE_MAX_ENTRIES = 100;

let proxyConfigGeneration = 0;
const proxyResolutionCache = new Map<string, ProxyResolutionCacheEntry<unknown>>();

export function getProxyConfigGeneration(): number {
  return proxyConfigGeneration;
}

export function bumpProxyConfigGeneration(): void {
  proxyConfigGeneration++;
  proxyResolutionCache.clear();
}

export function getCachedProxyResolution<TResult>(
  cacheKey: string,
  stamp: ProxyResolutionStamp
): ProxyResolutionCacheEntry<TResult> | undefined {
  const cached = proxyResolutionCache.get(cacheKey);
  if (!cached) return undefined;
  if (cached.generation !== stamp.generation) return undefined;
  if (cached.registryGeneration !== stamp.registryGeneration) return undefined;
  return cached as ProxyResolutionCacheEntry<TResult>;
}

export function cacheProxyResolution<TResult>(
  connectionId: string,
  stamp: ProxyResolutionStamp,
  result: TResult,
  registryGeneration: number
): void {
  if (stamp.generation !== proxyConfigGeneration) return;
  if (stamp.registryGeneration !== registryGeneration) return;
  if (proxyResolutionCache.size >= PROXY_RESOLUTION_CACHE_MAX_ENTRIES) {
    const oldestKey = proxyResolutionCache.keys().next().value;
    if (oldestKey) proxyResolutionCache.delete(oldestKey);
  }
  proxyResolutionCache.set(connectionId, { ...stamp, result });
}
