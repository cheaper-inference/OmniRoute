import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://chat.merkium.nl/api/v1";

const MODEL_IDS = [
  "ganymede-1.1",
  "pluto-1.2-flash",
  "pluto-1.2-pro",
  "ceres-1.0",
  "ceres-1.0-pro",
  "pluto-1.1-flash",
  "pluto-1.1-pro",
];

/**
 * Merkium's documented model names are its ids in title case: "pluto-1.2-flash" is "Pluto 1.2 Flash".
 */
function displayName(id: string): string {
  return id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export const merkiumProvider = buildOpenAiCompatibleRegistryEntry({
  id: "merkium",
  alias: "merkium",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: MODEL_IDS.map((id) => ({ id, name: displayName(id) })),
});
