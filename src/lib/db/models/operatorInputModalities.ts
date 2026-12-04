import { z } from "zod";

const schema = z.array(
  z
    .object({
      provider: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
      model: z.string().trim().min(1),
      connectionId: z.string().uuid().optional(),
      input: z.array(z.enum(["text", "image", "audio", "video", "pdf", "file"])).nonempty(),
    })
    .strict()
);

export function parseOperatorInputModalities(raw: string | undefined) {
  const result = new Map<string, readonly string[]>();
  try {
    for (const { provider, model, connectionId, input } of schema.parse(JSON.parse(raw || "[]"))) {
      const key = JSON.stringify([provider, model, connectionId ?? null]);
      if (result.has(key)) throw new Error("duplicate declaration");
      result.set(key, [...new Set(input)]);
    }
  } catch {
    throw new Error("Invalid OMNIROUTE_OPERATOR_INPUT_MODALITIES declaration");
  }
  return result;
}

const operatorDeclarations = parseOperatorInputModalities(
  process.env.OMNIROUTE_OPERATOR_INPUT_MODALITIES
);
export const hasOperatorInputModalities = operatorDeclarations.size > 0;

export function getOperatorInputModalities(
  provider: string,
  model: string,
  connectionId?: string | null
) {
  return operatorDeclarations.get(JSON.stringify([provider, model, connectionId ?? null]));
}
