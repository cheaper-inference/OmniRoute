/** Discard an unused response without delaying or replacing the original failure. */
export function throwAfterDiscardingResponse(response: Response, error: unknown): never {
  try {
    // Cancellation can reject (for example, if the stream is already locked).
    // Do not await it: cleanup must not delay propagation of the original error.
    void response.body?.cancel().catch(() => {});
  } catch {
    // A synchronous cleanup error must not replace the original failure.
  }
  throw error;
}
