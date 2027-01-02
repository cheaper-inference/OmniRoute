interface EmbeddingOverrideRow {
  source?: unknown;
  modelType?: unknown;
  apiFormat?: unknown;
  supportedEndpoints?: unknown;
  endpointCapabilitySource?: unknown;
}

export function hasOperatorNonEmbeddingOverride(row: EmbeddingOverrideRow): boolean {
  const isOperatorOverride =
    row.endpointCapabilitySource === "operator" || row.source === "endpoint-override";
  if (!isOperatorOverride) return false;
  if (Array.isArray(row.supportedEndpoints)) {
    return !row.supportedEndpoints.includes("embeddings");
  }
  return (
    (typeof row.modelType === "string" && row.modelType !== "embedding") ||
    (typeof row.apiFormat === "string" && row.apiFormat !== "embeddings")
  );
}
