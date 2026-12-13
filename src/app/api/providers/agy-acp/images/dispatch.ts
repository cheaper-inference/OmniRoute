import { z } from "zod";
import type { handleAgyCliImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration/providers/agyCliImage.ts";
import { readBoundedJson } from "@omniroute/open-sse/services/decision/transport.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";

const localImageSchema = z
  .object({
    model: z
      .enum(["gemini-3.1-flash-image", "gemini-nano-banana-3"])
      .default("gemini-3.1-flash-image"),
    prompt: z
      .string()
      .trim()
      .min(1)
      .max(8192)
      .refine((text) => !text.includes("\0")),
    size: z
      .string()
      .regex(/^[1-9][0-9]{0,4}[x:][1-9][0-9]{0,4}$/)
      .optional(),
    n: z.number().int().min(1).max(4).optional(),
    timeout_ms: z.number().int().min(1).max(300000).optional(),
  })
  .strict();

function fail(status: number, message: string) {
  return Response.json(buildErrorBody(status, message), { status });
}

export async function dispatchLocalImage(
  request: Request,
  peerLocality: "loopback",
  generate: typeof handleAgyCliImageGeneration
) {
  let input: unknown;
  try {
    input = await readBoundedJson(request, 64 * 1024);
  } catch (error) {
    if (error instanceof Error && error.message === "oversized") {
      return fail(413, "Image request exceeds 64 KiB.");
    }
    return fail(400, "Invalid JSON body.");
  }
  const parsed = localImageSchema.safeParse(input);
  if (!parsed.success) return fail(400, "Invalid image generation request.");

  const { model, ...body } = parsed.data;
  try {
    const result = await generate({ model, provider: "agy-acp", body, peerLocality });
    if ("data" in result) {
      return Response.json(result.data, { headers: { "Cache-Control": "no-store" } });
    }
    return fail(
      result.status,
      typeof result.error === "string" ? result.error : "Image generation failed."
    );
  } catch {
    return fail(502, "Local image generation failed.");
  }
}
