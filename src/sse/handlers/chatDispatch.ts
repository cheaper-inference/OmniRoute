/**
 * Dispatch seam between chat.ts and executeChatWithBreaker, extracted so the
 * frozen god-file `chat.ts` does not grow (check:file-size).
 *
 * Beyond forwarding the call it reacts to a combo per-model timeout that
 * abandons the dispatched account: the #6219 follow-up drops the session pin on
 * it (see `evictSessionAffinityOnComboTimeout` for why the existing #6219
 * eviction never covers this path), and the combo request's remaining targets
 * prefer another account (see chat/comboStalledConnections.ts).
 */

import { executeChatWithBreaker } from "./chatHelpers";
import { resolveDispatchClientRawRequest } from "./chat/clientRawRequest.ts";
import { failoverOnlyConnectionIdsForRequest } from "./chat/failoverOnlyResponse.ts";
import type { ComboFirstOutputHook } from "@omniroute/open-sse/services/combo/nonStreamFirstOutput.ts";
import {
  watchComboTargetStall,
  type ComboStalledConnections,
} from "./chat/comboStalledConnections.ts";
import { evictSessionAffinityOnComboTimeoutAsync as evictSessionAffinityOnComboTimeout } from "../services/sessionAffinityPin";

/** The dispatch arguments chat.ts already assembles, plus what the eviction reads. */
type DispatchArgs = {
  provider: string;
  credentials: { connectionId: string };
  /** What the target's name resolved to; account selection ran with this model id. */
  runtimeModelInfo?: { model?: string | null } | null;
  clientRawRequest: any;
  [key: string]: unknown;
};

/**
 * The executor's retry options for one dispatch. A restarted pass (after a cooldown wait) sends
 * one call per URL: the executor's own same-URL 429 repeats are what the wait replaces.
 */
export function upstreamRetryOptions(skipUpstreamRetry: boolean | undefined, restarts: number) {
  return {
    skipUpstreamRetry: skipUpstreamRetry ?? false,
    skipSameUrl429Retry: restarts > 0,
  };
}

/** Runtime fields this seam consults; the rest of runtimeOptions is ignored. */
type DispatchRuntimeOptions = {
  sessionAffinityKey?: string | null;
  modelAbortSignal?: AbortSignal | null;
  /** The per-target timer's first-output hook (nonStreamFirstOutput.ts). */
  comboFirstOutput?: ComboFirstOutputHook | null;
  comboStalledConnections?: ComboStalledConnections | null;
  /** Request-scoped key for the shared failover-only connection list (#23766). */
  revokedCredentialFailoverGuard?: object | null;
};

/**
 * Merge the per-model abort signal into the outgoing request, run the upstream
 * dispatch, and evict the sticky session pin when a combo per-model timeout
 * abandons it.
 *
 * The abort surfaces two ways: as a rejection out of `executeChatWithBreaker`
 * (the common case — `buildTargetTimeoutRunner` then swallows it behind its
 * synthetic 524), or as a failed result when an executor catches the abort
 * itself. Both are covered. The eviction is a no-op unless this dispatch was
 * aborted by the per-model timeout specifically.
 *
 * The same timeout also marks the account in the combo request's
 * `comboStalledConnections`, so its remaining targets prefer another account.
 * A successful dispatch keeps that watch until the combo has the stream's first
 * output; any other outcome ends it.
 */
export async function dispatchChatWithAffinityEviction(
  args: DispatchArgs,
  runtimeOptions: DispatchRuntimeOptions
): Promise<Awaited<ReturnType<typeof executeChatWithBreaker>>> {
  const evict = () =>
    evictSessionAffinityOnComboTimeout({
      sessionKey: runtimeOptions.sessionAffinityKey,
      provider: args.provider,
      connectionId: args.credentials?.connectionId,
      modelAbortSignal: runtimeOptions.modelAbortSignal,
    });
  const stopStallWatch = watchComboTargetStall(
    runtimeOptions.comboStalledConnections,
    runtimeOptions.modelAbortSignal,
    args.provider,
    args.credentials?.connectionId
  );
  // Attribute a local per-target timeout (504 combo_target_timeout) to this connection
  // so model lockout isolates the stalled account instead of locking every unpinned one.
  runtimeOptions.comboFirstOutput?.onConnectionSelected?.(
    args.credentials?.connectionId,
    args.runtimeModelInfo?.model
  );

  let dispatched: Awaited<ReturnType<typeof executeChatWithBreaker>>;
  try {
    dispatched = await executeChatWithBreaker({
      ...args,
      usedConnectionIds: failoverOnlyConnectionIdsForRequest(
        runtimeOptions.revokedCredentialFailoverGuard
      ),
      clientRawRequest: resolveDispatchClientRawRequest(
        args.clientRawRequest,
        runtimeOptions.modelAbortSignal,
        runtimeOptions.comboFirstOutput
      ),
    });
  } catch (dispatchErr) {
    stopStallWatch();
    const evicted = evict();
    if (evicted instanceof Promise) await evicted;
    throw dispatchErr;
  }

  // A resource-pressure short-circuit (no upstream dispatch happened) is not a
  // combo per-model timeout — never treat it as one.
  if ("localResourcePressureResult" in dispatched) {
    stopStallWatch();
    return dispatched;
  }

  if (!dispatched.result?.success) {
    stopStallWatch();
    const evicted = evict();
    if (evicted instanceof Promise) await evicted;
  }
  return dispatched;
}
