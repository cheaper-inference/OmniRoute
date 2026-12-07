/**
 * AI SDK clients (Kilo) send the prompt cache key as the provider option `promptCacheKey`.
 * Every reader behind the route entry looks for `prompt_cache_key`, so the client's key was
 * ignored: OmniRoute derived its own key, or forwarded the camelCase field to an upstream that
 * does not know it. The route entry folds the alias into the snake_case field once, before any
 * reader runs, and never leaves both on the body.
 */

const isKey = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

/** A copy of `body` with `promptCacheKey` moved to `prompt_cache_key`; a body without a usable alias comes back as is. */
export function normalizePromptCacheKeyAlias<T>(body: T): T {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const { promptCacheKey: alias, ...rest } = body as Record<string, unknown>;
  if (!("promptCacheKey" in (body as object))) return body;
  // The snake_case field wins when both are sent.
  if (isKey(rest.prompt_cache_key)) return rest as T;
  if (!isKey(alias)) return body;
  return { ...rest, prompt_cache_key: alias } as T;
}
