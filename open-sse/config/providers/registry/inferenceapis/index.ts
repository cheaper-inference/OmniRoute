import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const inferenceApisProvider = buildOpenAiCompatiblePassthroughEntry(
  "inferenceapis",
  "https://api.inferenceapis.com/v1"
);
