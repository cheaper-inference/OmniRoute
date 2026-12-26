import { z } from "zod";

import { buildPineconeHeaders } from "../config/pinecone.ts";

const text = z.string().regex(/\S/);
const textInput = z.union([text, z.array(text).min(1)]);
const inputType = z.enum(["query", "passage"]).catch("passage");
const embedResponse = z.object({
  data: z.array(z.object({ values: z.array(z.number()).min(1) })),
  usage: z.object({ total_tokens: z.number().nonnegative() }).optional(),
});

function normalizePineconeEmbeddings(
  response: Record<string, unknown>,
  inputCount: number
): Record<string, unknown> {
  const parsed = embedResponse.safeParse(response);
  if (!parsed.success || parsed.data.data.length !== inputCount) {
    throw new Error("Pinecone returned an invalid embedding batch");
  }
  const { data, usage } = parsed.data;
  return {
    data: data.map(({ values }, index) => ({ object: "embedding", index, embedding: values })),
    usage: usage && { prompt_tokens: usage.total_tokens, total_tokens: usage.total_tokens },
  };
}

export function preparePineconeEmbeddings(upstreamBody: Record<string, unknown>, apiKey: string) {
  const input = textInput.safeParse(upstreamBody.input);
  if (!input.success) throw new Error("Pinecone embeddings require non-empty text input");

  const { model, dimensions } = upstreamBody;
  const adjustableWidth = model === "llama-text-embed-v2";
  if (!adjustableWidth && dimensions !== undefined && dimensions !== 1024) {
    throw new Error("On Pinecone, only llama-text-embed-v2 accepts dimensions other than 1024");
  }

  const texts = Array.isArray(input.data) ? input.data : [input.data];
  return {
    headers: { "Content-Type": "application/json", ...buildPineconeHeaders(apiKey) },
    redirect: "error" as const,
    upstreamBody: {
      model,
      inputs: texts.map((item) => ({ text: item })),
      parameters: {
        input_type: inputType.parse(upstreamBody.input_type),
        ...(adjustableWidth && dimensions !== undefined ? { dimension: dimensions } : {}),
      },
    },
    normalizeProviderResponse: (response: Record<string, unknown>) =>
      normalizePineconeEmbeddings(response, texts.length),
  };
}
