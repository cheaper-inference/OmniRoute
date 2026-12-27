import { isDiscardedFusionPanelCall } from "../../utils/fusionPanelContext.ts";
import { errorResponse } from "../../utils/error.ts";
import { isLocalPolicyFailure, isNoReplayResponse } from "../../utils/noReplayResponse.ts";
import { COMBO_HEDGE_CANCELLED_REASON } from "./comboAbortReasons.ts";
import type { HandleComboChatOptions, SingleModelTarget } from "./types.ts";

type ComboInner = (options: HandleComboChatOptions) => Promise<Response>;

/** What the strategy sees instead of a latched failure: 499 already means "stop the loop". */
const localStops = new WeakSet<Response>();
export const isLocalPolicyStop = (response: Response) => localStops.has(response);

function stopStrategy(latched: Response) {
  const stop = errorResponse(499, "No-replay response latched");
  if (isLocalPolicyFailure(latched)) localStops.add(stop);
  return stop;
}

function localPolicyResponseWithoutLatch(
  result: Response,
  target: SingleModelTarget | undefined,
  settled: boolean
): Response | null {
  if (!isLocalPolicyFailure(result)) return null;
  // A background shadow must report only its own admission failure.
  if (target && "trafficType" in target && target.trafficType === "shadow") return result;
  // Canceled hedge losers can complete an asynchronous policy read after the
  // winning stream was selected. They have no authority to stop that stream.
  if (settled || target?.modelAbortSignal?.aborted || isDiscardedFusionPanelCall())
    return stopStrategy(result);
  return null;
}

/**
 * Custom JSON API nodes: a business request is never replayed on another combo target.
 *
 * The first target response carrying the no-replay marker (open-sse/utils/noReplayResponse.ts)
 * becomes the combo's final answer — success, error or empty reply alike. The latch sits
 * where the strategy code receives target responses, cancels the targets still in flight
 * and stops the strategy with a 499, so a failure is neither waited on nor charged to
 * another target. The caller's abort signal stays the strategy's own: every combo runs
 * through here, and one without a marked response must behave as if the latch were absent.
 * State is local to this invocation.
 */
export async function runComboWithNoReplayLatch(
  options: HandleComboChatOptions,
  inner: ComboInner
): Promise<Response> {
  const terminalController = new AbortController();
  let latched: Response | null = null;
  let settled = false;
  const handleSingleModel: HandleComboChatOptions["handleSingleModel"] = async (
    body,
    model,
    target
  ) => {
    if (latched) return stopStrategy(latched);
    const result = await options.handleSingleModel(
      body,
      model,
      target?.modelAbortSignal
        ? {
            ...target,
            modelAbortSignal: AbortSignal.any([terminalController.signal, target.modelAbortSignal]),
          }
        : target
    );
    if (!isNoReplayResponse(result)) return result;
    const localResponse = localPolicyResponseWithoutLatch(result, target, settled);
    if (localResponse) return localResponse;
    if (!latched) {
      latched = result.ok ? result.clone() : result;
      terminalController.abort(new Error(COMBO_HEDGE_CANCELLED_REASON));
    }
    return result.ok ? result : stopStrategy(latched);
  };
  let response: Response;
  try {
    response = await inner({ ...options, handleSingleModel });
  } catch (error) {
    if (!latched) throw error;
    return latched;
  } finally {
    settled = true;
  }
  if (!latched || isNoReplayResponse(response)) return response;
  return latched;
}
