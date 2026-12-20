import { evictSessionAccountAffinityForConnectionAsync } from "@/lib/db/sessionAccountAffinity";

/**
 * #22014: a stream that fails after its 200 was already handed to the client (no terminal
 * marker, a mid-stream cut, a pipeline error) never reaches the #8928 early-EOF eviction in
 * chat.ts, which only runs before the response is returned. Drop the session pin that still
 * points at the failed connection so the client's retry can pick another account. The
 * connection-matched eviction keeps a pin that has already moved elsewhere. Best-effort.
 */
export async function evictAffinityAfterStreamFailure(
  sessionKey: string | null | undefined,
  provider: string,
  connectionId: string
): Promise<void> {
  if (!sessionKey) return;
  try {
    await evictSessionAccountAffinityForConnectionAsync(sessionKey, provider, connectionId);
  } catch {
    // Best-effort: the client already has the failure frame.
  }
}
