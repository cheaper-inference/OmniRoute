import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const theRouterProvider = buildOpenAiCompatiblePassthroughEntry(
  "therouter",
  "https://api.therouter.ai/v1"
);
