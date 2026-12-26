import { CONTEXT_POLICY_UNAVAILABLE_CODE } from "../../config/constants.ts";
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
  isFlagEnabled: (key: string) => boolean
): boolean {
  if (!nativeCodexPassthrough) return false;
  try {
    return !isFlagEnabled(NATIVE_CODEX_REACTIVE_COMPACTION_FLAG);
  } catch {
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
  let skipReactiveCompaction = true;
  try {
    skipReactiveCompaction = !isFlagEnabled(NATIVE_CODEX_REACTIVE_COMPACTION_FLAG);
    return {
      skipReactiveCompaction,
      transparent:
        skipReactiveCompaction && isFlagEnabled("NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED"),
    };
  } catch {
    // Keep the ordinary context gate whenever either flag cannot be read.
    // An unreadable compaction flag also preserves the legacy history exclusion.
    return { skipReactiveCompaction, transparent: false };
  }
}

/** Pair the internal code with a process-local marker. An upstream 503 can use the same code. */
export function isLocalContextPolicyFailure(result: {
  errorCode?: string | null;
  response?: Response;
}): boolean {
  return (
    result.errorCode === CONTEXT_POLICY_UNAVAILABLE_CODE &&
    !!result.response &&
    isLocalPolicyFailure(result.response)
  );
}
