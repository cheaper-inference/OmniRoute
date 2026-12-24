import type {
  parseImageModel,
  getImageProvider,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import { resolveRequestedImageCount } from "@omniroute/open-sse/handlers/imageGeneration/fanOut.ts";
import type { EditInput } from "./editInput.ts";

const AGNES_MAX_EDIT_REFERENCES = 2;

export function isAgnesEditTarget(
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: ReturnType<typeof getImageProvider> | null
): boolean {
  return providerConfig?.format === "agnes-image" && parsed.model === "agnes-image-2.5-flash";
}

export type AgnesEditInput = Pick<
  EditInput,
  "prompt" | "size" | "responseFormat" | "images" | "hasMask" | "options"
> & { request: Request };

/** Validate without credentials or network traffic, before a combo considers dispatch. */
export function agnesEditValidationError(
  ctx: Pick<AgnesEditInput, "hasMask" | "images" | "options">
): string | null {
  if (ctx.hasMask) return "Agnes image edits do not support masks";
  if (ctx.images.length < 1 || ctx.images.length > AGNES_MAX_EDIT_REFERENCES) {
    return "Agnes image edits support one or two reference images";
  }
  if (ctx.images.some((image) => !["image/png", "image/jpeg", "image/webp"].includes(image.mime))) {
    return "Unsupported Agnes reference image type";
  }
  if (resolveRequestedImageCount(ctx.options?.n) > 1) {
    return "Agnes image edits support only one output image";
  }
  return null;
}
