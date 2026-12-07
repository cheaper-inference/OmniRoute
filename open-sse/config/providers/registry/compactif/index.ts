import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const compactifProvider = buildOpenAiCompatiblePassthroughEntry(
  "compactif",
  "https://api.compactif.ai/v1"
);
