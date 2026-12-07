import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const parasailProvider = buildOpenAiCompatiblePassthroughEntry(
  "parasail",
  "https://api.parasail.io/v1"
);
