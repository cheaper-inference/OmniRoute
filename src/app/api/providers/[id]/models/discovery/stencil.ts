import { z } from "zod";
import { hasUnsafeModelIdSyntax } from "@omniroute/open-sse/utils/modelIdSafety.ts";

const stencilCatalog = z.object({ data: z.array(z.unknown()) });
const stencilModel = z.object({
  id: z
    .string()
    .regex(/^[^\s/\p{Cc}]+(?:\/[^\s/\p{Cc}]+)+$/u)
    .refine((id) => !hasUnsafeModelIdSyntax(id)),
  name: z.string().trim().min(1).optional().catch(undefined),
  contextWindow: z.number().int().positive().optional().catch(undefined),
  available: z.boolean().optional(),
  capabilities: z.array(z.string()),
});

export function parseStencilModels(data: unknown) {
  const catalog = stencilCatalog.safeParse(data);
  if (!catalog.success) return [];

  return catalog.data.data.flatMap((item) => {
    const parsed = stencilModel.safeParse(item);
    if (!parsed.success) return [];
    const { id, name, contextWindow, available, capabilities } = parsed.data;
    // OMP treats an omitted availability flag as available and excludes non-streaming rankers.
    if (available === false || !capabilities.includes("streaming")) return [];

    const supportsVision = capabilities.includes("vision");
    const supportedInputTypes = ["text"];
    if (supportsVision) supportedInputTypes.push("image");
    if (capabilities.includes("audio")) supportedInputTypes.push("audio");
    return [
      {
        id,
        name: name ?? id,
        ...(contextWindow === undefined ? {} : { contextWindow }),
        supportsThinking: capabilities.includes("reasoning"),
        supportsVision,
        supportsTools: capabilities.includes("tools"),
        supportedInputTypes,
        // Chat modality only; the streaming flag doesn't identify an upstream wire protocol.
        supportedEndpoints: ["chat"],
      },
    ];
  });
}
