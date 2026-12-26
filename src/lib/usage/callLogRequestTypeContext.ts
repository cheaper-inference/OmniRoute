import { AsyncLocalStorage } from "node:async_hooks";

export const INTERNAL_REQUEST_TYPE_MODEL_TEST = "model-test";
export const INTERNAL_REQUEST_TYPE_COMBO_TEST = "combo-test";
export const INTERNAL_REQUEST_TYPE_CONNECTION_TEST = "connection-test";

type CallLogRequestTypeState = {
  storage: AsyncLocalStorage<string>;
};

declare global {
  var __omnirouteCallLogRequestTypeState: CallLogRequestTypeState | undefined;
}

// Next.js compiles route handlers into separate bundles, each with its own module
// instance. Pin the ALS on globalThis so a tag set by one route bundle (combos/test,
// model tests) is seen by the /v1/* bundles and by saveCallLog in the same process.
// Loopback HTTP requests are verified via the existing self-hop token mechanism
// (open-sse/utils/selfHop.ts) — no second token is needed here.
const state = (globalThis.__omnirouteCallLogRequestTypeState ??= {
  storage: new AsyncLocalStorage<string>(),
});

/**
 * Tag every call log / pending request emitted inside `fn` with an internal request
 * type (e.g. "model-test"). Read back by saveCallLog and trackPendingRequest so the
 * /dashboard/logs "Hide internal" filter can drop test traffic without threading a
 * parameter through every handler.
 */
export function runWithCallLogRequestType<T>(requestType: string, fn: () => T): T {
  return state.storage.run(requestType, fn);
}

export function getCallLogRequestTypeContext(): string | null {
  return state.storage.getStore() || null;
}
