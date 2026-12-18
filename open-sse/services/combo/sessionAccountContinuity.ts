import type { ComboRelayOptions, ResolvedComboTarget } from "./types";

/**
 * Preserve account continuity for the chosen provider and model within the
 * tier eligible for primary selection. Dispatch still checks each account's scope.
 */
export async function preferSessionAccountTarget(
  targets: ResolvedComboTarget[],
  primaryTierKeys: ReadonlySet<string> | undefined,
  lookupConnectionId: ComboRelayOptions["lookupSessionAffinityConnectionId"]
): Promise<ResolvedComboTarget[]> {
  const head = targets[0];
  if (
    !head ||
    targets.length < 2 ||
    !lookupConnectionId ||
    !primaryTierKeys?.has(head.executionKey)
  ) {
    return targets;
  }
  const provider = head.providerId || head.provider;
  const connectionId = await lookupConnectionId(provider);
  if (!connectionId || connectionId === head.connectionId) return targets;
  const candidate = targets.find(
    (target) =>
      primaryTierKeys.has(target.executionKey) &&
      (target.providerId || target.provider) === provider &&
      target.modelStr === head.modelStr &&
      target.connectionId === connectionId &&
      (!target.allowedConnectionIds || target.allowedConnectionIds.includes(connectionId))
  );
  return candidate ? [candidate, ...targets.filter((target) => target !== candidate)] : targets;
}
