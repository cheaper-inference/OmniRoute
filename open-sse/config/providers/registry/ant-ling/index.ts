import type { RegistryEntry } from "../../shared.ts";
import { getAnthropicCompatHeaders } from "../../shared.ts";

/**
 * Ant Ling's own model list, limits and inputs (checked 2027-01-02):
 * https://developer.ant-ling.com/en/docs/models/ling/ and /models/deprecation/.
 * Ids are case-sensitive. Every model thinks by default and takes an on/off switch only, no
 * effort levels (services/antLingThinking.ts), so no row lists effort levels.
 * The retired Ling and Ring names are in services/modelDeprecation.ts.
 */
export const ant_lingProvider: RegistryEntry = {
  id: "ant-ling",
  alias: "ling",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.ant-ling.com/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  // The same models over https://developer.ant-ling.com/en/docs/api-reference/chat/anthropic/.
  alternateFormats: [
    {
      format: "claude",
      baseUrl: "https://api.ant-ling.com/anthropic/v1/messages",
      authHeader: "x-api-key",
      headers: getAnthropicCompatHeaders(),
      label: "Anthropic-compatible",
    },
  ],
  models: [
    {
      id: "Ling-3.3-flash",
      name: "Ling 3.3 Flash",
      contextLength: 1_000_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
      // On this platform the model takes text and images only.
      supportsVideo: false,
    },
    {
      id: "Ling-3.2-flash",
      name: "Ling 3.2 Flash",
      contextLength: 1_000_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
      supportsVideo: true,
    },
    {
      id: "Ling-3.2-air",
      name: "Ling 3.2 Air",
      contextLength: 1_000_000,
      maxOutputTokens: 256_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
      supportsVideo: true,
    },
    {
      id: "Ling-3.1-flash",
      name: "Ling 3.1 Flash",
      contextLength: 1_000_000,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: false,
    },
    {
      // The docs give no context window for this one.
      id: "Ling-3.0-tiny",
      name: "Ling 3.0 Tiny",
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: false,
    },
  ],
};
