import type { PendingRequestIdentity } from "./pendingRequestCleanup.ts";

/** Callback contracts for the stream controller lifecycle. */
type StreamDisconnectEvent = {
  reason: string;
  duration: number;
};

type StreamErrorEvent = {
  error: unknown;
  message: string;
  statusCode: number;
  duration: number;
};

export type StreamControllerOptions = {
  onDisconnect?: (event: StreamDisconnectEvent) => boolean | void;
  onError?: (event: StreamErrorEvent) => boolean | void;
  provider?: string;
  model?: string;
  connectionId?: string | null;
  pendingRequestId?: PendingRequestIdentity | null;
  /**
   * The caller's once-only release of the pending row. When set, the controller releases the row
   * through it (disconnect, error, completion) instead of lowering the counter itself, so the
   * caller and the controller never release the same row twice.
   */
  finalizePendingRow?: () => void;
  clientResponseFormat?: string | null;
  clientAbortSignal?: AbortSignal | null;
  allowCompletedToolHandoffGrace?: boolean;
  clientDisconnectGracePeriodMs?: number;
};
