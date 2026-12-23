/**
 * Model-sync <-> Codex catalog revalidation bridge. Each side triggers the
 * other after startup/setup; registering the triggers here keeps both
 * dynamic imports one-way (scheduler registers its readiness fetch, codex
 * registers its schedule fn). Unregistered dispatch is a no-op.
 */
export type ModelSyncFetchFn = (url: string, init?: RequestInit) => Promise<Response>;
export type ModelSyncBaseUrlFn = (override?: string) => string;
export type CodexScheduleFn = (opts?: { apiBaseUrl?: string }) => void;
export type CodexScheduleAfterInitFn = () => void;

let fetchFn: ModelSyncFetchFn | null = null;
let baseUrlFn: ModelSyncBaseUrlFn | null = null;
let scheduleFn: CodexScheduleFn | null = null;
let scheduleAfterInitFn: CodexScheduleAfterInitFn | null = null;

export function registerModelSyncBridge(fns: {
  fetchModelSyncInternal?: ModelSyncFetchFn;
  resolveModelSyncInternalBaseUrl?: ModelSyncBaseUrlFn;
  scheduleCodexCatalogRevalidation?: CodexScheduleFn;
  scheduleCodexCatalogRevalidationAfterInit?: CodexScheduleAfterInitFn;
}): void {
  if (fns.fetchModelSyncInternal) fetchFn = fns.fetchModelSyncInternal;
  if (fns.resolveModelSyncInternalBaseUrl) baseUrlFn = fns.resolveModelSyncInternalBaseUrl;
  if (fns.scheduleCodexCatalogRevalidation) scheduleFn = fns.scheduleCodexCatalogRevalidation;
  if (fns.scheduleCodexCatalogRevalidationAfterInit)
    scheduleAfterInitFn = fns.scheduleCodexCatalogRevalidationAfterInit;
}

export function getModelSyncFetch(): ModelSyncFetchFn | null {
  return fetchFn;
}
export function getModelSyncBaseUrlFn(): ModelSyncBaseUrlFn | null {
  return baseUrlFn;
}
export function getCodexSchedule(): CodexScheduleFn | null {
  return scheduleFn;
}
export function notifyCodexCatalogRevalidation(opts?: { apiBaseUrl?: string }): void {
  scheduleFn?.(opts);
}
export function notifyCodexCatalogRevalidationAfterInit(): boolean {
  if (!scheduleAfterInitFn) return false;
  scheduleAfterInitFn();
  return true;
}
