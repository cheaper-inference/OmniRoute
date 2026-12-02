/**
 * Mid-conversation system-turn policy for plain `anthropic-compatible-*` connections.
 *
 * The claude → claude passthrough hoists every `role: "system"` turn into the top-level
 * `system` parameter for any provider that is not native `claude`. A client that appends a
 * system notification each turn (environment updates, background notices, `<total_tokens>`
 * budget updates) then grows `system` — the head of the prompt — on every request, so the
 * cached history after it never matches again and the whole conversation is re-written to
 * the cache each turn.
 *
 * Relays that can carry system roles in messages use keep mode. Relays that reject or
 * hoist them can use demote mode to keep their position with user-role priority.
 * The default remains full hoist, and existing keepMidConversationSystem opt-ins still work.
 */

import {
  isClaudeMidConversationSystemMode,
  type ClaudeMidConversationSystemMode,
} from "../config/claudeMidConversationSystemModes.ts";
import { FORMATS } from "../translator/formats.ts";
import { isClaudeCodeCompatibleProvider } from "./claudeCodeCompatible.ts";

/**
 * Resolve the configured policy only for plain `anthropic-compatible-*` passthrough.
 * Native Claude and the CC bridge still use their own independent body builders.
 */
export function resolveClaudeMidConversationSystemPolicy({
  provider,
  sourceFormat,
  targetFormat,
  providerSpecificData,
}: {
  provider: string | null | undefined;
  sourceFormat: string | null | undefined;
  targetFormat: string | null | undefined;
  providerSpecificData?: unknown;
}): ClaudeMidConversationSystemMode {
  if (
    sourceFormat !== FORMATS.CLAUDE ||
    targetFormat !== FORMATS.CLAUDE ||
    !provider?.startsWith("anthropic-compatible-") ||
    isClaudeCodeCompatibleProvider(provider)
  ) {
    return "hoist";
  }
  if (!providerSpecificData || typeof providerSpecificData !== "object") return "hoist";
  const { midConversationSystemMode, keepMidConversationSystem } = providerSpecificData as Record<
    string,
    unknown
  >;
  if (isClaudeMidConversationSystemMode(midConversationSystemMode))
    return midConversationSystemMode;
  return keepMidConversationSystem === true ? "keep" : "hoist";
}
