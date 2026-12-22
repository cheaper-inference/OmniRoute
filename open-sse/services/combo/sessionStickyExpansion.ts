import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { parseModel } from "../model.ts";
import type { ComboLogger, ResolvedComboTarget } from "./types.ts";

/**
 * A provider-level target names a provider and a model, not an account. Stickiness binds an
 * account, so a pin can only be honoured when the target that carries the pinned account is a
 * concrete connection target. These helpers turn the provider-level target the pin belongs to
 * into that concrete target, reusing the combo's own target shape (executionKey suffix,
 * authType, allowed connections) instead of inventing a parallel one.
 */

/** Provider of a provider-level target the pinned connection can be bound to, else null. */
export function stickyExpansionProvider(
  target: ResolvedComboTarget,
  connectionId: string,
  modelStr: string | null
): string | null {
  if (modelStr && target.modelStr !== modelStr) return null;
  if (target.connectionId) return null;
  if (target.allowedConnectionIds && !target.allowedConnectionIds.includes(connectionId)) {
    return null;
  }
  const parsed = parseModel(target.modelStr);
  return target.provider || parsed.provider || parsed.providerAlias || null;
}

export interface StickyExpansionOptions {
  connectionId: string;
  modelStr: string | null;
  /** API-key scoped allow-list that overrides the target's own list (jev passes it). */
  allowedConnectionIds?: string[] | null;
  log?: Pick<ComboLogger, "warn"> | null;
  /** Pool lookup seam for callers that already hold the connections. */
  fetchPool?: (provider: string) => Promise<Array<Record<string, unknown>>>;
}

async function defaultFetchPool(provider: string, log: StickyExpansionOptions["log"]) {
  try {
    return (await getCachedProviderPoolConnections({ provider, isActive: true })) as Array<
      Record<string, unknown>
    >;
  } catch {
    log?.warn("COMBO", `Couldn't resolve the pinned account for ${provider}`);
    return [];
  }
}

/**
 * Rewrite the provider-level target that owns `connectionId` into a concrete connection
 * target. Other targets keep their shape. Returns null when no target can carry the pin, so
 * callers can distinguish "not expandable" from "expanded, pin still missing".
 */
export async function expandStickyConnectionTargets(
  targets: ResolvedComboTarget[],
  options: StickyExpansionOptions
): Promise<ResolvedComboTarget[] | null> {
  const { connectionId, modelStr, allowedConnectionIds, log } = options;
  const fetchPool = options.fetchPool ?? ((provider: string) => defaultFetchPool(provider, log));
  const providerPools = new Map<string, Array<Record<string, unknown>>>();
  let found = false;
  const expanded: ResolvedComboTarget[] = [];

  for (const target of targets) {
    const provider = stickyExpansionProvider(target, connectionId, modelStr);
    if (!provider) {
      expanded.push(target);
      continue;
    }
    let pool = providerPools.get(provider);
    if (!pool) {
      pool = await fetchPool(provider);
      providerPools.set(provider, pool);
    }
    const connection = pool.find((candidate) => String(candidate.id) === connectionId);
    if (!connection) {
      expanded.push(target);
      continue;
    }
    found = true;
    expanded.push({
      ...target,
      connectionId,
      authType: typeof connection.authType === "string" ? connection.authType : null,
      executionKey: `${target.executionKey}@${connectionId}`,
      allowedConnectionIds: allowedConnectionIds ?? target.allowedConnectionIds,
    });
  }

  return found ? expanded : null;
}
