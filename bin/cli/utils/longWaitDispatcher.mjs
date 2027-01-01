/**
 * Dispatcher for a request that may wait longer than Node's fetch allows, which is 300 s without
 * response headers. It sends the request through the pool that fetch already uses, so a proxy set
 * with NODE_USE_ENV_PROXY still applies, and lifts the limit for that request only.
 *
 * fetch's other limit stays: 300 s of silence after the headers ends the request. The server's
 * streams carry a sign of life every few seconds, so by then the answer is not coming.
 *
 * undici publishes its pool under these symbols: ".2" speaks the undici 8 handler API, and ".1"
 * the one before it. Without either (Bun), fetch keeps its own limit.
 */
export function longWaitDispatcher() {
  void globalThis.Headers; // Node creates the pool when it first loads its fetch classes.
  const current = globalThis[Symbol.for("undici.globalDispatcher.2")];
  const legacy = globalThis[Symbol.for("undici.globalDispatcher.1")];
  if (!current && !legacy) return undefined;
  return {
    dispatch(options, handler) {
      const pool =
        typeof handler?.onRequestStart === "function" ? (current ?? legacy) : (legacy ?? current);
      return pool.dispatch({ ...options, headersTimeout: 0 }, handler);
    },
  };
}
