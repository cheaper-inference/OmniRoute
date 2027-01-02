import type { RegistryEntry } from "../../shared.ts";

// Every account runs its own app, so there is no default address: the connection's Base URL is
// required, and ModalExecutor refuses a request without it.
export const modalProvider: RegistryEntry = {
  id: "modal",
  alias: "modal",
  format: "openai",
  executor: "modal",
  authType: "apikey",
  authHeader: "bearer",
  models: [{ id: "google/gemini-2.0-flash", name: "Gemini 2.0 Flash" }],
};
