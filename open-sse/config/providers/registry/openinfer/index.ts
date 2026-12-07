import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const openInferProvider = buildOpenAiCompatiblePassthroughEntry(
  "openinfer",
  "https://platform.openinfer.io/v1"
);
