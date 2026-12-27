/**
 * Marks the async context of a fusion panel call. A panel reply only feeds the judge and never
 * reaches the client, and panel calls may keep running after the judge has answered, so work
 * that must describe the client-visible reply (agent session turns) skips panel calls.
 */
import { AsyncLocalStorage } from "node:async_hooks";

const panelCallContext = new AsyncLocalStorage<{ discarded?: AbortSignal }>();

export function runFusionPanelCall<T>(fn: () => T, discarded?: AbortSignal): T {
  const inherited = panelCallContext.getStore()?.discarded;
  const signal =
    inherited && discarded ? AbortSignal.any([inherited, discarded]) : (discarded ?? inherited);
  return panelCallContext.run({ discarded: signal }, fn);
}

export function isFusionPanelCall(): boolean {
  return panelCallContext.getStore() !== undefined;
}

/** A dropped panel member can no longer determine the client-visible response. */
export function isDiscardedFusionPanelCall(): boolean {
  return panelCallContext.getStore()?.discarded?.aborted === true;
}
