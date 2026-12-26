import { isLocalPolicyFailure } from "../../utils/noReplayResponse.ts";

/**
 * Native Codex passthrough (`POST /v1/responses` → provider `codex`) is kept out of the
 * reactive and last-resort context compaction passes by default: those passes rewrite
 * the conversation history the Codex client owns (history-rewriting safety, #8949).
 *
 * `NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED` (default off) lets an operator opt native
 * Codex histories into the same reactive compaction every other request already gets
 * (#16632). The flag resolver is injected so this module stays free of `src/` imports
 * (open-sse → src boundary), and any resolver failure fails closed — the exclusion holds.
 */
export const NATIVE_CODEX_REACTIVE_COMPACTION_FLAG = "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED";

export function shouldSkipNativeCodexReactiveCompaction(
  nativeCodexPassthrough: boolean,
  isFlagEnabled: (key: string) => boolean,
  strict = false
): boolean {
  if (!nativeCodexPassthrough) return false;
  try {
    return !isFlagEnabled(NATIVE_CODEX_REACTIVE_COMPACTION_FLAG);
  } catch (error) {
    // Transparency must never be inferred from a failed compaction flag read.
    if (strict) throw error;
    return true;
  }
}

export type NativeCodexContextPolicy = {
  skipReactiveCompaction: boolean;
  transparent: boolean;
};

export function readNativeCodexContextPolicy(
  isFlagEnabled: (key: string) => boolean
): NativeCodexContextPolicy {
  let skipReactiveCompaction: boolean;
  try {
    skipReactiveCompaction = !isFlagEnabled(NATIVE_CODEX_REACTIVE_COMPACTION_FLAG);
  } catch (error) {
    // Preserve the legacy fail-closed compaction exclusion for an opted-out turn.
    // With transparency active, an unreadable precedence flag is a policy failure.
    if (isFlagEnabled("NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED")) throw error;
    return { skipReactiveCompaction: true, transparent: false };
  }
  return {
    skipReactiveCompaction,
    transparent:
      skipReactiveCompaction && isFlagEnabled("NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED"),
  };
}

/** A failed advisory read keeps ordinary routing until strict admission can retry. */
export function readNativeCodexContextPolicyForRouting(
  isFlagEnabled: (key: string) => boolean
): NativeCodexContextPolicy | null {
  try {
    return readNativeCodexContextPolicy(isFlagEnabled);
  } catch {
    return null;
  }
}

export const CONTEXT_POLICY_UNAVAILABLE = "context_policy_unavailable";

/** Pair the internal code with a process-local marker. An upstream 503 can use the same code. */
export function isLocalContextPolicyFailure(result: {
  errorCode?: string | null;
  response?: Response;
}): boolean {
  return (
    result.errorCode === CONTEXT_POLICY_UNAVAILABLE &&
    !!result.response &&
    isLocalPolicyFailure(result.response)
  );
}
