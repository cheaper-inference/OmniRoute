import { useEffect, useState } from "react";
import type { CooldownConnection } from "@/lib/resilience/cooldownManager";

export interface ProviderRoutingSkip {
  connectionId: string;
  name: string | null;
  lastFailureAt: string | null;
  /** An empty list indicates a connection-wide cooldown. */
  models: string[];
}

interface CooldownSnapshot {
  connections: CooldownConnection[];
  generatedAt: string;
}

const POLL_INTERVAL_MS = 15_000;

export function filterRoutingSkips(
  connections: readonly { id: string; isActive?: boolean | null }[],
  skips: ReadonlyMap<string, ProviderRoutingSkip>
): ProviderRoutingSkip[] {
  return connections.flatMap(({ id, isActive }) => {
    const skip = skips.get(id);
    return skip && isActive !== false ? [skip] : [];
  });
}

function summarizeSkip(connection: CooldownConnection, serverNow: number, elapsedMs: number) {
  if (!connection.isActive || connection.status === "terminal") return null;

  const connectionFields = { connectionId: connection.id, name: connection.name };
  const cooldownMs = connection.cooldownRemainingMs - elapsedMs;
  if (cooldownMs > 0) {
    return {
      ...connectionFields,
      lastFailureAt: connection.lastErrorAt,
      models: [],
      nextExpiryMs: cooldownMs,
    };
  }

  const lockouts = connection.lockouts.filter(({ until }) => until > serverNow);
  if (lockouts.length === 0) return null;

  const lastFailureAt = lockouts.reduce(
    (latest, { lockedAt }) => (lockedAt > latest ? lockedAt : latest),
    lockouts[0].lockedAt
  );
  return {
    ...connectionFields,
    lastFailureAt,
    models: [...new Set(lockouts.map(({ model }) => model))],
    nextExpiryMs: Math.min(...lockouts.map(({ until }) => until - serverNow)),
  };
}

function buildSkipIndex(snapshot: CooldownSnapshot, elapsedMs: number) {
  const byConnection = new Map<string, ProviderRoutingSkip>();
  const serverNow = Date.parse(snapshot.generatedAt) + elapsedMs;
  let nextExpiryMs = Infinity;
  for (const connection of snapshot.connections) {
    const skip = summarizeSkip(connection, serverNow, elapsedMs);
    if (!skip) continue;
    byConnection.set(connection.id, skip);
    nextExpiryMs = Math.min(nextExpiryMs, skip.nextExpiryMs);
  }
  return { byConnection, nextExpiryMs };
}

/** Refresh early recoveries and expire known cooldowns locally between polls. */
export function useProviderRoutingSkips(enabled: boolean) {
  const [skips, setSkips] = useState(() => new Map<string, ProviderRoutingSkip>());

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    let inFlight = false;
    let expiryTimer: number | undefined;

    function publish(snapshot: CooldownSnapshot, receivedAt: number) {
      window.clearTimeout(expiryTimer);
      const { byConnection, nextExpiryMs } = buildSkipIndex(
        snapshot,
        performance.now() - receivedAt
      );
      setSkips((previous) => (previous.size || byConnection.size ? byConnection : previous));
      if (Number.isFinite(nextExpiryMs)) {
        expiryTimer = window.setTimeout(
          () => publish(snapshot, receivedAt),
          Math.max(1, Math.min(nextExpiryMs, 2_147_483_647))
        );
      }
    }

    async function refresh() {
      if (document.hidden || inFlight) return;
      inFlight = true;
      try {
        const response = await fetch("/api/resilience/cooldowns", {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5_000)]),
        });
        if (!response.ok) return;
        const snapshot: CooldownSnapshot = await response.json();
        if (!controller.signal.aborted && Array.isArray(snapshot.connections)) {
          publish(snapshot, performance.now());
        }
      } catch {
        // The last snapshot still expires locally while the management API is unreachable.
      } finally {
        inFlight = false;
      }
    }

    void refresh();
    const pollTimer = window.setInterval(refresh, POLL_INTERVAL_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(pollTimer);
      window.clearTimeout(expiryTimer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [enabled]);

  return skips;
}
