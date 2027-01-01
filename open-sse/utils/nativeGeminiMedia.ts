import { getRegistryEntry } from "../config/providerRegistry.ts";

const GEMINI_FORMATS = new Set(["gemini", "antigravity"]);
/** Speech, image, embedding and live models share the `gemini-` prefix but are not chat models. */
const GEMINI_SIDE_MODEL = /-(?:tts|image|embedding|live|native-audio)(?:-|$)/i;

/**
 * Gemini chat models read audio and video natively, but no catalog declares it by default, so
 * their capability is unknown (null). For those models unknown means yes. An explicit
 * declaration, either way, is read before this.
 */
export function readsGeminiMediaNatively(
  provider: string | null | undefined,
  model: string | null | undefined
): boolean {
  if (!provider || !model) return false;
  const id = model.split("/").pop() ?? "";
  return (
    /^gemini-/i.test(id) &&
    !GEMINI_SIDE_MODEL.test(id) &&
    GEMINI_FORMATS.has(getRegistryEntry(provider)?.format ?? "")
  );
}
