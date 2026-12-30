/**
 * When Codex native images are enabled, a bare id that OpenAI would otherwise
 * claim is rewritten to `codex/<id>`. Prefixed ids and the default (flag off)
 * are left alone, so existing OpenAI clients keep their backend.
 */
import { parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { isCodexNativeImagesEnabled } from "@/lib/db/codexNativeImages";

function nativeImagesEnabled(): boolean {
  try {
    return isCodexNativeImagesEnabled();
  } catch (error: unknown) {
    console.error(
      "[images] Failed to read Codex native image setting:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export async function preferCodexNativeImageModel(model: string): Promise<string> {
  if (!model || model.includes("/")) return model;
  if (!nativeImagesEnabled()) return model;
  const preferred = parseImageModel(model, { preferProvider: "codex" });
  if (preferred.provider !== "codex" || !preferred.model) return model;
  const current = parseImageModel(model);
  if (!current.provider || current.provider === "codex") return model;
  return `codex/${preferred.model}`;
}
