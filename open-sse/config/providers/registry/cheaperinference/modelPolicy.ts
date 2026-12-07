export function isCheaperInferenceBatchVariant(provider: string | undefined, modelId: string) {
  return (
    (provider === "cheaperinference" || provider === "cinf") &&
    modelId.trim().toLowerCase().endsWith("-batch")
  );
}

// Older catalogs discarded supported_endpoints. A fresh discovery verdict can
// still admit an id with this suffix, including a legacy listing without endpoints.
export function isUnverifiedCheaperInferenceBatchVariant(
  provider: string | undefined,
  model: { id: string; supportedInApi?: unknown }
) {
  return isCheaperInferenceBatchVariant(provider, model.id) && model.supportedInApi !== true;
}
