import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

export const GEMINI_TOOL_CALL_THOUGHT_SIGNATURE_FLAG = "GEMINI_TOOL_CALL_THOUGHT_SIGNATURE";

type ToolCallLike = { extra_content?: { google?: { thought_signature?: unknown } } };

/**
 * Opt-in (GEMINI_TOOL_CALL_THOUGHT_SIGNATURE): `extra_content.google.thought_signature` is where the
 * Vercel AI SDK openai-compatible provider reads and replays a Gemini thought signature on a tool
 * call. Returns it for a tool call that carries a signature, `{}` otherwise or with the flag off.
 */
export function toolCallExtraContent(signature: unknown): {
  extra_content?: { google: { thought_signature: string } };
} {
  if (typeof signature !== "string" || !signature) return {};
  if (!isRegisteredFeatureFlagEnabled(GEMINI_TOOL_CALL_THOUGHT_SIGNATURE_FLAG)) return {};
  return { extra_content: { google: { thought_signature: signature } } };
}

/** The signature a client replayed in `extra_content`, only while the flag is on. */
export function replayedToolCallSignature(toolCall: unknown): string | null {
  if (!isRegisteredFeatureFlagEnabled(GEMINI_TOOL_CALL_THOUGHT_SIGNATURE_FLAG)) return null;
  const signature = (toolCall as ToolCallLike | null)?.extra_content?.google?.thought_signature;
  return typeof signature === "string" && signature.length > 0 ? signature : null;
}
