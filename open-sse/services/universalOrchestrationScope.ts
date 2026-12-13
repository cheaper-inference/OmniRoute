import { AsyncLocalStorage } from "node:async_hooks";

const universalOrchestration = new AsyncLocalStorage<boolean>();

/** Runtime-only scope, never read from a request body or a header. */
export function withinUniversalOrchestration<T>(run: () => T): T {
  return universalOrchestration.run(true, run);
}

export function isUniversalOrchestrationActive(): boolean {
  return universalOrchestration.getStore() === true;
}
