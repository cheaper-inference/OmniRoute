import type { RegistryEntry } from "../../shared.ts";

export const NACE_SYSTEMONE_PROVIDER_ID = "nace";
export const NACE_SYSTEMONE_URL = "https://console.nace.ai/v1/systemone";
export const NACE_SYSTEMONE_MODELS = [
  { id: "drex-max-v1.2", name: "Drex Max v1.2" },
  { id: "drex-max-finance", name: "Drex Max Finance" },
] as const;

export const naceProvider: RegistryEntry = {
  id: NACE_SYSTEMONE_PROVIDER_ID,
  alias: NACE_SYSTEMONE_PROVIDER_ID,
  format: "systemone",
  executor: "systemone",
  baseUrl: NACE_SYSTEMONE_URL,
  authType: "apikey",
  authHeader: "bearer",
  // The specialty catalog lists the System One models.
  models: [],
};
