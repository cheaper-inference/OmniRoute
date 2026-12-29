import type { RegistryEntry } from "../../shared.ts";

export const AISENSE_PROVIDER_ID = "aisenseapi";
export const AISENSE_URL = "https://aisenseapi.com/services/v1/decide";
export const AISENSE_MODELS = [
  { id: "clef", name: "Clef" },
  { id: "nimble", name: "Nimble" },
  { id: "tev1", name: "Tev1" },
] as const;

export const aisenseapiProvider: RegistryEntry = {
  id: AISENSE_PROVIDER_ID,
  alias: AISENSE_PROVIDER_ID,
  format: "systemone",
  executor: "systemone",
  baseUrl: AISENSE_URL,
  authType: "optional",
  authHeader: "x-aisense-key",
  models: [],
};
