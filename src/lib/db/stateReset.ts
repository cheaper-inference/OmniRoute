/**
 * Central registry for DB module state resetters.
 * Used by restore flows to clear prepared statement caches without cross-module imports.
 */

import { getProcessStore } from "@/shared/utils/processSingleton";

type DbStateResetter = () => void;

const resetters = getProcessStore("db.stateResetters", () => new Set<DbStateResetter>());
const connectionClosers = getProcessStore("db.connectionClosers", () => new Set<DbStateResetter>());

/**
 * Register a module-level state resetter.
 * Duplicate function references are deduplicated by Set semantics.
 */
export function registerDbStateResetter(resetter: DbStateResetter) {
  resetters.add(resetter);
}

/** These long-lived local handles must close before testing for an external DB user. */
export function registerDbConnectionCloser(close: DbStateResetter) {
  connectionClosers.add(close);
}

export function closeAuxiliaryDbConnections() {
  for (const close of connectionClosers) close();
}

/**
 * Invoke all registered state resetters.
 * A failing resetter must not block execution of the remaining handlers.
 */
export function resetAllDbModuleState() {
  for (const resetter of resetters) {
    try {
      resetter();
    } catch (error) {
      console.warn("[DB] Failed to reset module state:", error);
    }
  }
  bumpAvailabilityCacheVersion();
}

const availabilityCacheState = getProcessStore("db.availabilityCacheState", () => ({
  version: 0,
}));

export function getAvailabilityCacheVersion(): number {
  return availabilityCacheState.version;
}

export function bumpAvailabilityCacheVersion(): void {
  availabilityCacheState.version++;
}
