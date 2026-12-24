import { randomUUID } from "node:crypto";
import {
  acquire as acquireAccountSemaphore,
  buildAccountSemaphoreKey,
} from "@omniroute/open-sse/services/accountSemaphore.ts";

import { sameBinding, type WsBinding } from "@/lib/ws/responsesPiiProtocol";

const processEpoch = randomUUID();
// A slot that never reached an upstream is unrecoverable once its owner dies;
// without a sweep it holds an account semaphore slot for the process lifetime.
// Must stay well above the proxy's idle window: a prepare slower than this
// would lose its reserved slot mid-handshake.
const RECONCILE_TTL_MS = 10 * 60_000;
type Phase = "reserved" | "connect-permitted" | "attached" | "uncertain";
type Slot = { release: () => void; binding: WsBinding | null; phase: Phase; touchedAt: number };
const leases = new Map<string, Slot>();
const acquiring = new Set<string>();
type Intent = Omit<WsBinding, "connectionId" | "processEpoch" | "leaseId">;

/** Reserve synchronously before awaiting the non-queued account semaphore. */
export async function acquireCodexWsLease(
  connectionId: string,
  configuredMaxConcurrent: number | null | undefined,
  intent?: Intent
): Promise<string | null> {
  const key = buildAccountSemaphoreKey({ provider: "codex", accountKey: connectionId });
  sweepCodexWsLeases();
  const operation = intent && JSON.stringify([intent.ownerId, intent.generation]);
  if (operation) {
    if (acquiring.has(operation)) return null;
    for (const { binding } of leases.values()) {
      if (binding?.ownerId === intent.ownerId && binding.generation === intent.generation)
        return null;
    }
    acquiring.add(operation);
  }
  try {
    const leaseId = randomUUID();
    const release = await acquireAccountSemaphore(key, {
      maxConcurrency:
        typeof configuredMaxConcurrent === "number" && configuredMaxConcurrent > 0
          ? configuredMaxConcurrent
          : 1,
      failFast: true,
    });
    const binding = intent
      ? Object.freeze({ ...intent, connectionId, leaseId, processEpoch })
      : null;
    leases.set(leaseId, { release, binding, phase: "reserved", touchedAt: Date.now() });
    return leaseId;
  } catch {
    return null;
  } finally {
    if (operation) acquiring.delete(operation);
  }
}

export function reservedBinding(leaseId: string) {
  const slot = leases.get(leaseId);
  return slot?.phase === "reserved" ? slot.binding : null;
}
function matching(binding: WsBinding) {
  const slot = leases.get(binding.leaseId);
  return slot?.binding && sameBinding(slot.binding, binding) ? slot : null;
}
export function isAttached(binding: WsBinding) {
  return matching(binding)?.phase === "attached";
}
function releaseSlot(id: string, slot: Slot) {
  leases.delete(id);
  slot.release();
  return true;
}
/** Never accept a bare lease ID as authority for a bound transport. */
export function releaseCodexWsLease(id: string | null | undefined): boolean {
  const slot = id && leases.get(id);
  return slot && !slot.binding ? releaseSlot(id, slot) : false;
}
export function cancelReservation(id: string) {
  const slot = leases.get(id);
  return slot?.phase === "reserved" && releaseSlot(id, slot);
}
/** Reclaim slots whose owner vanished before the transport stabilized. */
export function sweepCodexWsLeases(now = Date.now()) {
  for (const [id, slot] of leases) {
    // An attached slot is owned by a live proxy in this same process: if the
    // process dies the map dies with it, so only pre-attach slots can be stranded.
    if (slot.phase !== "attached" && now - slot.touchedAt > RECONCILE_TTL_MS) releaseSlot(id, slot);
  }
}
export function transitionLease(binding: WsBinding, action: string, evidence?: unknown) {
  const slot = matching(binding);
  if (!slot) return { ok: false, released: false };
  slot.touchedAt = Date.now();
  switch (action) {
    case "permit": {
      const granted = slot.phase === "reserved";
      if (granted) slot.phase = "connect-permitted";
      return { ok: true, granted, phase: slot.phase, binding };
    }
    case "attach":
      if (slot.phase !== "connect-permitted") return { ok: false };
      slot.phase = "attached";
      return { ok: true, binding };
    case "uncertain":
      slot.phase = "uncertain";
      return { ok: true };
    case "release": {
      const authorized =
        evidence === "closed" ||
        (evidence === "never-started" &&
          (slot.phase === "reserved" || slot.phase === "connect-permitted"));
      return { ok: true, released: authorized && releaseSlot(binding.leaseId, slot) };
    }
    default:
      return { ok: false };
  }
}
export function clearCodexWsLeasesForTest(): void {
  for (const [id, slot] of leases) releaseSlot(id, slot);
}
