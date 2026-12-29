/** Auth and API version headers sent with every Pinecone Inference request. */
export function buildPineconeHeaders(apiKey: string): Record<string, string> {
  return { "Api-Key": apiKey, "X-Pinecone-Api-Version": "2026-10" };
}
