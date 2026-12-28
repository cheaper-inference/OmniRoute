/**
 * Native Codex turn-pin revocation bridge. Provider deletion (db) revokes
 * pins via a dynamic import of nativeCodexTurnPin, which imports
 * accountFallback (which imports db/providers) — closing a cycle. The pin
 * module registers its revoker here at init; deletion dispatches via the
 * bridge with a dynamic-import fallback on first touch.
 */
export type RevokeNativeCodexPinsFn = (connectionId: string) => number;

let revokeFn: RevokeNativeCodexPinsFn | null = null;

export function registerNativeCodexPinRevoker(fn: RevokeNativeCodexPinsFn): void {
  revokeFn = fn;
}

export function getNativeCodexPinRevoker(): RevokeNativeCodexPinsFn | null {
  return revokeFn;
}
