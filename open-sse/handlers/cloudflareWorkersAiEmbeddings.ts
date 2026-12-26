import { z } from "zod";

import {
  resolveCloudflareAccountId,
  type CloudflareTranscriptionCredentials,
} from "./cloudflareWorkersAiTranscription.ts";

const text = z.string().trim().min(1);
const textInput = z.union([text, z.array(text).min(1)]);
const embeddingResponse = z.object({
  data: z.array(
    z.object({
      index: z.number().int().nonnegative(),
      embedding: z.array(z.number()).min(1),
    })
  ),
});

function normalizeCloudflareEmbeddings(
  response: Record<string, unknown>,
  inputCount: number,
  expectedWidth: number | undefined
): Record<string, unknown> {
  const parsed = embeddingResponse.safeParse(response);
  if (!parsed.success || parsed.data.data.length !== inputCount) {
    throw new Error("Cloudflare Workers AI returned an invalid embedding batch");
  }

  const rows = parsed.data.data.sort((a, b) => a.index - b.index);
  const width = expectedWidth ?? rows[0].embedding.length;
  if (rows.some((row, index) => row.index !== index || row.embedding.length !== width)) {
    throw new Error("Cloudflare Workers AI returned invalid embedding indices or dimensions");
  }

  return { data: rows.map((row) => ({ object: "embedding", ...row })), usage: response.usage };
}

export function prepareCloudflareWorkersAiEmbeddings(
  baseUrl: string,
  upstreamBody: Record<string, unknown>,
  credentials: CloudflareTranscriptionCredentials,
  modelWidth: number | undefined
) {
  const accountId = resolveCloudflareAccountId(credentials);
  if (!/^[a-z0-9_-]+$/i.test(accountId)) {
    throw new Error(
      "Cloudflare Workers AI embeddings require a valid Account ID on the connection"
    );
  }

  const input = textInput.safeParse(upstreamBody.input);
  if (!input.success) {
    throw new Error("Cloudflare Workers AI embeddings require non-empty text input");
  }
  const requestedWidth = upstreamBody.dimensions;
  if (modelWidth !== undefined && requestedWidth !== undefined && requestedWidth !== modelWidth) {
    throw new Error(
      `This Cloudflare Workers AI embedding model has a fixed dimension of ${modelWidth}`
    );
  }

  // Workers AI returns float vectors by default. The shared handler encodes them
  // as base64 after we verify the batch, when the client asks for that format.
  delete upstreamBody.encoding_format;
  if (modelWidth !== undefined) delete upstreamBody.dimensions;
  const inputCount = Array.isArray(input.data) ? input.data.length : 1;
  const expectedWidth =
    modelWidth ?? (typeof requestedWidth === "number" ? requestedWidth : undefined);
  return {
    upstreamUrl: baseUrl.replace("{accountId}", accountId),
    normalizeProviderResponse: (response: Record<string, unknown>) =>
      normalizeCloudflareEmbeddings(response, inputCount, expectedWidth),
  };
}
