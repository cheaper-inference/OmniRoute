import { FORMATS } from "../translator/formats.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

/**
 * Opt-in CHAT_CHUNK_PROVIDER_FIELD: a stream that translates to Chat Completions gives every
 * `chat.completion.chunk` a top-level `provider` with the resolved provider id. Decided once per
 * stream, so every chunk of one response agrees. Returns the identity function when the field is
 * not wanted (flag off, passthrough, another client format, or no provider).
 */
export function chunkProviderStamp(
  translate: boolean,
  sourceFormat: string | null | undefined,
  provider: string | null | undefined
): <T extends Record<string, unknown>>(chunk: T) => T {
  const wanted =
    translate &&
    sourceFormat === FORMATS.OPENAI &&
    provider &&
    isRegisteredFeatureFlagEnabled("CHAT_CHUNK_PROVIDER_FIELD");
  return <T extends Record<string, unknown>>(chunk: T): T =>
    wanted && chunk.object === "chat.completion.chunk" ? { ...chunk, provider } : chunk;
}
