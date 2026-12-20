//
// A refresh that settles after its rotation-lane timeout is saved late, when a
// newer refresh or a new sign-in may already have saved other tokens for the
// same connection. While that late write runs, this context carries the refresh
// token the late refresh presented; updateProviderConnection compares it with
// the stored one inside its write transaction and skips the write when they
// differ, so a late refresh never overwrites newer tokens. Once a late write
// commits a rotated refresh token, later writes of the same late result expect
// that token. On the connection-less path the refresh names no connection, so
// every write in the context is held to the token: such a write fails closed.
import { AsyncLocalStorage } from "node:async_hooks";

type LateRefreshWrite = {
  /** The refresh token the late refresh sent upstream. */
  presentedRefreshToken: string;
  /** The connection the refresh ran for; unset on the connection-less path. */
  connectionId?: string;
};

const lateWriteStore = new AsyncLocalStorage<LateRefreshWrite>();

export function runAsLateRefreshWrite<T>(
  write: LateRefreshWrite,
  fn: () => Promise<T>
): Promise<T> {
  return lateWriteStore.run(write, fn);
}

/**
 * The refresh token a write to `connectionId` must still find stored, or
 * undefined outside a late refresh write. With no connection on the refresh,
 * every write in the context is held to it.
 */
export function lateRefreshTokenExpectedFor(connectionId: string): string | undefined {
  const write = lateWriteStore.getStore();
  if (!write) return undefined;
  if (write.connectionId && write.connectionId !== connectionId) return undefined;
  return write.presentedRefreshToken;
}

/**
 * A late write just committed `refreshToken` to `connectionId`: later writes of the
 * same late result (a second field after the rotated tokens, work started from the
 * callback) now expect that token, while a write from any other refresh still
 * differs and is skipped. A write that carries no refresh token changes nothing.
 */
export function noteLateRefreshTokenWritten(connectionId: string, refreshToken: unknown): void {
  const write = lateWriteStore.getStore();
  if (!write || typeof refreshToken !== "string" || !refreshToken) return;
  if (write.connectionId && write.connectionId !== connectionId) return;
  write.presentedRefreshToken = refreshToken;
}
