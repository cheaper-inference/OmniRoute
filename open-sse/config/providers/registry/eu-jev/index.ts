import type { RegistryEntry } from "../../shared.ts";

export const EU_JEV_PROVIDER_ID = "eu-jev";
export const EU_JEV_URL = "https://eu-jev.com/v1/systemone";
export const EU_JEV_MODELS = [
  { id: "eu-jeff-latest", name: "EU Jeff Latest" },
  { id: "eu-jeff-1.0.0", name: "EU Jeff 1.0.0" },
] as const;

export const euJevProvider: RegistryEntry = {
  id: EU_JEV_PROVIDER_ID,
  alias: EU_JEV_PROVIDER_ID,
  format: "systemone",
  executor: "systemone",
  baseUrl: EU_JEV_URL,
  authType: "apikey",
  authHeader: "bearer",
  models: [],
};
