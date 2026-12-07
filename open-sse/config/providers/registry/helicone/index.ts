import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const heliconeProvider = buildOpenAiCompatiblePassthroughEntry(
  "helicone",
  "https://ai-gateway.helicone.ai/v1"
);
