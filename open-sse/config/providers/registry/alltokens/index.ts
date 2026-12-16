import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const alltokensProvider = buildOpenAiCompatibleRegistryEntry({
  id: "alltokens",
  alias: "alltokens",
  // The docs give https://alltokens.cc/v1 as the OpenAI-compatible base
  // (https://alltokens.cc/docs/README.md, checked 2026-12-13). api.alltokens.cc
  // has no DNS record, so every request to it failed before reaching the service.
  baseUrl: "https://alltokens.cc/v1/chat/completions",
  modelsUrl: "https://alltokens.cc/v1/models",
  models: [],
  passthroughModels: true,
});
