import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const prismInferenceProvider = buildOpenAiCompatiblePassthroughEntry(
  "prisminference",
  "https://api.prisminference.com/v1"
);
