import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/** The API key belongs to one app, and that app picks the model. */
export const fastgptCloudProvider = buildOpenAiCompatibleRegistryEntry({
  id: "fastgpt-cloud",
  alias: "fastgpt-cloud",
  baseUrl: "https://cloud.fastgpt.io/api/v2/chat/completions",
  models: [{ id: "fastgpt-app", name: "FastGPT App" }],
});
