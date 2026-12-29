/**
 * Per-connection cooling opt-out (`providerSpecificData.disableCooling`, #2997),
 * as seen by the engine.
 *
 * The engine must not import from src/ (quality:boundary), so the app injects the
 * resolver (src/lib/db/providers.ts) the same way it registers the connection
 * store. Engine modules that keep in-memory cooling state subscribe to
 * `onCoolingOptOutEnabled` and drop that state when an operator turns the opt-out
 * on, so nothing written before the switch keeps the connection parked.
 */

type CoolingOptOutResolver = (connectionId: string) => boolean;
type CoolingOptOutListener = (connectionId: string) => void;

let resolver: CoolingOptOutResolver | null = null;
const listeners = new Set<CoolingOptOutListener>();

export function registerCoolingOptOutResolver(next: CoolingOptOutResolver | null): void {
  resolver = next;
}

/** True when the connection opted out of transient cooling. Fails open to false. */
export function isConnectionCoolingDisabled(connectionId: string | null | undefined): boolean {
  if (!connectionId || !resolver) return false;
  try {
    return resolver(connectionId) === true;
  } catch {
    return false;
  }
}

/** Subscribe to "opt-out was just enabled for this connection". Returns an unsubscribe. */
export function onCoolingOptOutEnabled(listener: CoolingOptOutListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Called by the app when a connection update turns the opt-out on. */
export function notifyCoolingOptOutEnabled(connectionId: string): void {
  for (const listener of listeners) {
    try {
      listener(connectionId);
    } catch {
      // One subscriber's failure must not keep the others' state in place.
    }
  }
}
