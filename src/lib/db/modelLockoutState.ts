/**
 * Model Lockout State Persistence
 *
 * Keeps the restart snapshot of the in-memory model-lockout maps in the
 * key_value table. The maps themselves (open-sse/services/accountFallback.ts)
 * are process state; this module only owns the single row that carries their
 * serialized form between boots. Serialization/validation lives in
 * open-sse/services/accountFallback/lockoutPersistence.ts and the boot/interval
 * orchestration in src/sse/services/modelLockoutPersistence.ts.
 *
 * Namespace:
 *   - resilience / modelLockoutState: JSON snapshot of both maps
 *
 * @module lib/db/modelLockoutState
 */

import { getDbInstance, isBuildPhase, isCloud } from "./core";

const NAMESPACE = "resilience";
const KEY = "modelLockoutState";

/** Raw stored snapshot text, or null when none has been written yet. */
export function loadModelLockoutStateSnapshot(): string | null {
  if (isBuildPhase || isCloud) return null;
  const row = getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(NAMESPACE, KEY) as { value: string } | undefined;
  return row?.value ?? null;
}

/** Full replace of the stored snapshot (one row). */
export function saveModelLockoutStateSnapshot(value: string): void {
  if (isBuildPhase || isCloud) return;
  getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run(NAMESPACE, KEY, value);
}
