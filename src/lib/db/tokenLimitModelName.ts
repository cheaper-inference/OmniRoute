/**
 * The two ways to name a model in a token limit: `model` and `provider/model`. A call is counted
 * with the bare model name, so both forms have to be matched. Stored limits are not rewritten.
 *
 * @module lib/db/tokenLimitModelName
 */
import type { SqliteAdapter } from "./adapters/types";
import { mergedProviderNames } from "@/shared/constants/mergedProviders";
import {
  getProviderAlias,
  getProviderByAlias,
  resolveProviderId,
} from "@/shared/constants/providers";

/**
 * Prefixes that name `provider`: its id, its short alias, the names of a provider that was merged
 * into it, or the prefix of a custom provider.
 */
function prefixesOf(db: SqliteAdapter, provider: string): string[] {
  const id = resolveProviderId(provider);
  const node = db.prepare("SELECT prefix FROM provider_nodes WHERE id = ?").get(provider) as
    { prefix?: string | null } | undefined;
  const names = [provider, getProviderAlias(id), ...mergedProviderNames(id), node?.prefix];
  return [...new Set(names)].filter((prefix): prefix is string => Boolean(prefix));
}

/** Every name under which a model limit may be stored for this call. */
export function modelLimitNames(db: SqliteAdapter, provider: string, model: string): string[] {
  if (!model) return [""];
  const slash = model.indexOf("/");
  if (!provider) {
    // Cut the prefix only when it names a provider: `org/model` can also be a whole model id.
    const prefix = model.slice(0, Math.max(0, slash));
    const known =
      prefix &&
      (getProviderByAlias(prefix) ||
        db.prepare("SELECT 1 FROM provider_nodes WHERE prefix = ?").get(prefix));
    return known ? [model, model.slice(slash + 1)] : [model];
  }
  const prefixes = prefixesOf(db, provider);
  const bare = slash > 0 && prefixes.includes(model.slice(0, slash)) && model.slice(slash + 1);
  const names = bare ? [model, bare] : [model];
  return [...new Set([...names, ...prefixes.map((prefix) => `${prefix}/${bare || model}`)])];
}

/**
 * SQL that picks the `usage_history` rows of one model limit. For `p/m` that is model `m` of the
 * provider that `p` names, so the same model of another provider does not count. The name is cut
 * at its first slash only: `m` can have its own, as in `openrouter/some-org/some-model`.
 * A provider whose own model id is written `p/m`, as OpenRouter does, counts too.
 */
export function modelUsageFilter(
  db: SqliteAdapter,
  scopeValue: string
): { sql: string; args: string[] } {
  const slash = scopeValue.indexOf("/");
  if (slash <= 0) return { sql: "model = ?", args: [scopeValue] };
  const prefix = scopeValue.slice(0, slash);
  const nodes = db.prepare("SELECT id FROM provider_nodes WHERE prefix = ?").all(prefix) as Array<{
    id: string;
  }>;
  const id = resolveProviderId(prefix);
  const names = [prefix, getProviderAlias(id), ...mergedProviderNames(id)];
  const providers = [...new Set([...names, ...nodes.map((n) => n.id)])];
  return {
    sql: `(model = ? OR (provider IN (${providers.map(() => "?").join(",")}) AND model = ?))`,
    args: [scopeValue, ...providers, scopeValue.slice(slash + 1)],
  };
}
