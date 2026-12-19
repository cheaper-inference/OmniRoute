import { getAnthropicCompatHeaders, type RegistryEntry } from "../../shared.ts";

export const apitoProvider: RegistryEntry = {
  id: "apito",
  alias: "apito",
  format: "claude",
  executor: "default",
  baseUrl: "https://gw.apito.ai/v1/messages",
  modelsUrl: "https://gw.apito.ai/v1/models",
  authType: "apikey",
  authHeader: "x-api-key",
  headers: getAnthropicCompatHeaders(),
  models: [],
  passthroughModels: true,
};
