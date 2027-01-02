import type { BaseModel } from "./registryUtils.ts";

// OCR and moderation expose only registry keys, even when a provider has an alias.
export function canonicalRegistryModels(registry: Record<string, { models: BaseModel[] }>) {
  return Object.entries(registry).flatMap(([provider, { models }]) =>
    models.map(({ id, name }) => ({ id: `${provider}/${id}`, name, provider }))
  );
}
