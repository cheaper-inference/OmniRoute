import type { RegistryEntry } from "../../shared.ts";

export const SUBQ_SYSTEMONE_PROVIDER_ID = "subq";
export const SUBQ_SYSTEMONE_URL = "https://api.subq.ai/v1/systemone";
export const SUBQ_SYSTEMONE_MODEL = { id: "subq-snap-preview", name: "SubQ Snap Preview" };

export const subqProvider: RegistryEntry = {
  id: SUBQ_SYSTEMONE_PROVIDER_ID,
  alias: SUBQ_SYSTEMONE_PROVIDER_ID,
  format: "systemone",
  executor: "systemone",
  baseUrl: SUBQ_SYSTEMONE_URL,
  authType: "apikey",
  authHeader: "bearer",
  // The System One model is listed by the specialty catalog.
  models: [],
};
