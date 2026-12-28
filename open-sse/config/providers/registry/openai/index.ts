import type { RegistryEntry } from "../../shared.ts";
import { GPT_5_6_API_CAPABILITIES, REASONING_UNSUPPORTED } from "../../shared.ts";

// GPT-5.6 and GPT-6 Sol and Luna also accept `none`. The other GPT-6 models here refuse it,
// except GPT-6.1 Terra, which lists its own efforts.
const ACCEPTS_NO_REASONING = {
  ...GPT_5_6_API_CAPABILITIES,
  supportedThinkingEfforts: ["none", ...GPT_5_6_API_CAPABILITIES.supportedThinkingEfforts],
};

export const openaiProvider: RegistryEntry = {
  id: "openai",
  alias: "openai",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.openai.com/v1/chat/completions",
  reasoningTransport: "opaque",
  authType: "apikey",
  authHeader: "bearer",
  // OpenAI Chat Completions rejects function names over 64 chars (MCP tool names hit this).
  toolNameMaxLength: 64,
  defaultContextLength: 128000,
  models: [
    {
      id: "gpt-6.2-sol",
      name: "GPT-6.2 Sol",
      ...GPT_5_6_API_CAPABILITIES,
      unsupportedParams: ["temperature", "top_p", "top_logprobs", "logprobs"],
    },
    {
      id: "gpt-6.2-astra",
      name: "GPT-6.2 Astra",
      ...GPT_5_6_API_CAPABILITIES,
      unsupportedParams: ["temperature", "top_p", "top_logprobs", "logprobs"],
    },
    // #22705: 1.05M context, 128K output, efforts low..max (no none/minimal).
    {
      id: "gpt-6.3-astra",
      name: "GPT-6.3 Astra",
      ...GPT_5_6_API_CAPABILITIES,
      unsupportedParams: ["temperature", "top_p", "top_logprobs", "logprobs"],
    },
    // https://developers.openai.com/api/docs/models/gpt-6.1-sol
    // API: 1.05M context, low..max (no none/minimal); tools require Responses.
    {
      id: "gpt-6.1-sol",
      name: "GPT-6.1 Sol",
      ...GPT_5_6_API_CAPABILITIES,
      unsupportedParams: ["temperature", "top_p", "top_logprobs", "logprobs"],
    },
    // https://developers.openai.com/api/docs/models/gpt-6.1-terra
    {
      id: "gpt-6.1-terra",
      name: "GPT-6.1 Terra",
      ...GPT_5_6_API_CAPABILITIES,
      // Unlike Sol/Astra, Terra accepts sampling with reasoning.effort="none".
      // The effort-aware GPT sampling guard strips these fields only with
      // active reasoning; static unsupportedParams would strip them always.
      supportedThinkingEfforts: ["none", "low", "medium", "high", "xhigh", "max"],
    },
    // Astra shares the public GPT-5.6 limits; tool calling requires Responses.
    // https://developers.openai.com/api/docs/guides/latest-model
    {
      id: "gpt-6-astra",
      name: "GPT-6 Astra",
      ...GPT_5_6_API_CAPABILITIES,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      unsupportedParams: ["temperature", "top_p", "top_logprobs", "logprobs"],
    },
    // #15023: Sol and Luna are GPT-6 siblings with the same public API context window as
    // Astra (1,050,000). They were missing from this registry, causing the importer to
    // fall back to defaultContextLength (128k) and corrupting combo context advertising.
    { id: "gpt-6-sol", name: "GPT-6 Sol", ...ACCEPTS_NO_REASONING },
    { id: "gpt-6-luna", name: "GPT-6 Luna", ...ACCEPTS_NO_REASONING },
    // #11489: per OpenAI's model reference `gpt-5.6` is an ALIAS of `gpt-5.6-sol`,
    // not a distinct model — quality scores point forward, which no suffix
    // stripper can express. Siblings `-terra`/`-luna` are their own models.
    { id: "gpt-5.6", name: "GPT-5.6", scoresAs: "gpt-5.6-sol", ...ACCEPTS_NO_REASONING },
    { id: "gpt-5.6-sol", name: "GPT-5.6 Sol", ...ACCEPTS_NO_REASONING },
    { id: "gpt-5.6-terra", name: "GPT-5.6 Terra", ...ACCEPTS_NO_REASONING },
    { id: "gpt-5.6-luna", name: "GPT-5.6 Luna", ...ACCEPTS_NO_REASONING },
    { id: "gpt-5.5", name: "GPT-5.5", contextLength: 1050000, supportsResponses: true },
    // #5842: *-pro reasoning models are responses-only upstream — /v1/chat/completions
    // 404s ("only supported in v1/responses"). targetFormat routes them natively.
    {
      id: "gpt-5.5-pro",
      name: "GPT-5.5 Pro",
      contextLength: 1050000,
      targetFormat: "openai-responses",
    },
    { id: "gpt-5.4", name: "GPT-5.4", contextLength: 1050000, supportsResponses: true },
    {
      id: "gpt-5.4-pro",
      name: "GPT-5.4 Pro",
      contextLength: 1050000,
      targetFormat: "openai-responses",
    },
    { id: "gpt-5.4-mini", name: "GPT-5.4 Mini", contextLength: 400000, supportsResponses: true },
    { id: "gpt-5.4-nano", name: "GPT-5.4 Nano", contextLength: 400000, supportsResponses: true },
    { id: "gpt-4.1", name: "GPT-4.1", contextLength: 1047576, supportsResponses: true },
    { id: "gpt-4.1-mini", name: "GPT-4.1 Mini", contextLength: 1047576, supportsResponses: true },
    { id: "gpt-4.1-nano", name: "GPT-4.1 Nano", contextLength: 1047576, supportsResponses: true },
    { id: "gpt-4o", name: "GPT-4o", contextLength: 128000, supportsResponses: true },
    {
      id: "gpt-4o-2024-11-20",
      name: "GPT-4o (Nov 2024)",
      contextLength: 128000,
      supportsResponses: true,
    },
    { id: "gpt-4o", name: "GPT-4o", contextLength: 128000, supportsResponses: true },
    { id: "gpt-4o-mini", name: "GPT-4o Mini", contextLength: 128000, supportsResponses: true },
    {
      id: "o3",
      name: "O3",
      contextLength: 200000,
      unsupportedParams: REASONING_UNSUPPORTED,
      supportsResponses: true,
    },
    {
      id: "o3-mini",
      name: "O3 Mini",
      supportsResponses: true,
      contextLength: 200000,
      unsupportedParams: REASONING_UNSUPPORTED,
    },
    {
      id: "o4-mini",
      name: "O4 Mini",
      supportsResponses: true,
      contextLength: 200000,
      unsupportedParams: REASONING_UNSUPPORTED,
    },
  ],
};
