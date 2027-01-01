import { buildErrorBody } from "./error.ts";
import type { StreamFailurePayload, StreamFailureSnapshot } from "./streamErrorFormat.ts";
import type { StreamTiming } from "./streamTiming.ts";

type CompletePayload = {
  status: number;
  usage: unknown;
  responseBody: unknown;
  providerPayload: unknown;
  clientPayload: unknown;
  error: string;
  errorCode?: string;
  ttft: number | null;
  itlMs: number | null;
  interrupted: boolean;
};

type AborterContext = {
  onFailure?: ((payload: StreamFailurePayload) => boolean | void | Promise<void>) | null;
  onComplete?: ((payload: CompletePayload) => void) | null;
  attachFailureSnapshot?: () => StreamFailureSnapshot | undefined;
  getUsage: () => unknown;
  timing: StreamTiming;
  buildProviderPayload: () => unknown;
  buildClientPayload: (body: unknown) => unknown;
  clearIdleTimer: () => void;
  clearPendingRequest: () => void;
  markPendingRequestCleared: (error: Error) => Error;
  model?: string | null;
};

export function createStreamFailureAborter(context: AborterContext) {
  return (
    controller: TransformStreamDefaultController<Uint8Array>,
    failure: StreamFailurePayload,
    publicMessage: string,
    options: { notifyComplete?: boolean; preserveQueuedChunks?: boolean; terminate?: boolean } = {}
  ): void => {
    let handled = false;
    context.timing.markInterrupted();
    try {
      failure.streamSnapshot ??= context.attachFailureSnapshot?.();
    } catch (error) {
      console.debug("[STREAM] attach failure snapshot error:", error);
    }
    if (context.onFailure) {
      try {
        handled = context.onFailure(failure) === true;
      } catch (error) {
        console.debug("[STREAM] onFailure callback error:", error);
      }
    }
    let safeMessage = publicMessage || "Upstream failure";
    if (options.notifyComplete && context.onComplete) {
      const body = buildErrorBody(failure.status, failure.message);
      safeMessage = body.error.message;
      try {
        context.onComplete({
          status: failure.status,
          usage: context.getUsage(),
          responseBody: { ...body, ...failure.partialReply },
          ttft: context.timing.ttftMs(),
          itlMs: context.timing.avgItlMs(),
          interrupted: context.timing.interrupted,
          error: safeMessage,
          errorCode: failure.code,
          providerPayload: context.buildProviderPayload(),
          clientPayload: context.buildClientPayload(body),
        });
        handled = true;
      } catch (error) {
        console.debug(
          `[STREAM] onComplete callback error in error path (${context.model || "unknown"}):`,
          error
        );
      }
    }
    context.clearIdleTimer();
    if (!handled) context.clearPendingRequest();
    // The caller has already queued an explicit failure terminal.
    // controller.error() would discard those queued deltas and the failure
    // event before a slow reader can consume them. At EOF (flush) the stream
    // closes normally once the caller returns; mid-stream (transform) the
    // caller asks for terminate(), which closes the readable side after the
    // queued chunks and errors the writable side so no later chunk and no
    // flush success path runs, and the upstream is cancelled.
    if (!options.preserveQueuedChunks) {
      controller.error(context.markPendingRequestCleared(new Error(safeMessage)));
    } else if (options.terminate) {
      controller.terminate();
    }
  };
}

/**
 * An exception thrown while translating errors both stream sides without running flush() or
 * cancel(): clear the idle watchdog here, or its interval keeps the failed stream alive until
 * the idle timeout. The wrapped transform is async, so its rejection is awaited here too.
 */
export function clearIdleTimerOnError(
  clearIdleTimer: () => void,
  transform: (
    chunk: Uint8Array,
    controller: TransformStreamDefaultController<Uint8Array>,
    final?: boolean
  ) => void | Promise<void>
) {
  return async (
    chunk: Uint8Array,
    controller: TransformStreamDefaultController<Uint8Array>,
    final = false
  ): Promise<void> => {
    try {
      await transform(chunk, controller, final);
    } catch (error) {
      clearIdleTimer();
      throw error;
    }
  };
}
