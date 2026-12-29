import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

/**
 * Off by default (#21234). On, the Responses translator streams reasoning that first appears
 * in response.completed, and the Claude translator defers reasoning that arrives while tool
 * calls are open until those tool blocks close.
 */
export const TERMINAL_REASONING_RECOVERY_FLAG = "TERMINAL_REASONING_RECOVERY_ENABLED";

export function isTerminalReasoningRecoveryEnabled(): boolean {
  return isRegisteredFeatureFlagEnabled(TERMINAL_REASONING_RECOVERY_FLAG);
}
