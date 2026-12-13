import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://chat.merkium.nl/api/v1";

export const merkiumProvider = buildOpenAiCompatibleRegistryEntry({
  id: "merkium",
  alias: "merkium",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    { id: "ganymede-1.1", name: "Ganymede 1.1" },
    { id: "pluto-1.2-flash", name: "Pluto 1.2 Flash" },
    { id: "pluto-1.2-pro", name: "Pluto 1.2 Pro" },
    { id: "ceres-1.0", name: "Ceres 1.0" },
    { id: "ceres-1.0-pro", name: "Ceres 1.0 Pro" },
    { id: "pluto-1.1-flash", name: "Pluto 1.1 Flash" },
    { id: "pluto-1.1-pro", name: "Pluto 1.1 Pro" },
  ],
});
