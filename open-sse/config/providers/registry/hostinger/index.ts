import { buildOpenAiCompatiblePassthroughEntry } from "../../openAiCompatiblePassthrough.ts";

export const hostingerProvider = buildOpenAiCompatiblePassthroughEntry(
  "hostinger",
  "https://router.hostinger.com/v1"
);
