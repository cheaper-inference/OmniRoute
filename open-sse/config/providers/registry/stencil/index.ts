import { APP_CONFIG } from "@/shared/constants/appConfig";
import { STENCIL_AUTH } from "../../../stencilOAuth.ts";
import type { RegistryEntry } from "../../shared.ts";

export const STENCIL_API_BASE = "https://cloud.stencil.so/v1";
export const STENCIL_HEADERS = { "X-Stencil-Client": `${APP_CONFIG.name}/${APP_CONFIG.version}` };

const chat = { format: "openai", url: `${STENCIL_API_BASE}/chat/completions` } as const;
const responses = { format: "openai-responses", url: `${STENCIL_API_BASE}/responses` } as const;
const messages = { format: "claude", url: `${STENCIL_API_BASE}/messages` } as const;

// OMP's runtime/behavior.kdl routes by vendor, including IDs discovered after release.
// Only the outer gateway prefix is local; Cloud expects the vendor on the wire.
export function stencilRoute(model: string) {
  const id = model.replace(/^(?:omp-pass|stencil)\//, "");
  if (id.startsWith("openai/")) return responses;
  if (id.startsWith("anthropic/")) return messages;
  return chat;
}

export function isStencilProvider(id: unknown) {
  return id === "stencil" || id === "omp-pass";
}

export const stencilProvider = {
  id: "stencil",
  alias: "omp-pass",
  format: chat.format,
  executor: "stencil",
  baseUrl: chat.url,
  responsesBaseUrl: responses.url,
  messagesUrl: messages.url,
  urlBuilder: (_, model) => stencilRoute(model).url,
  modelsUrl: `${STENCIL_API_BASE}/models`,
  authType: "oauth",
  authHeader: "bearer",
  oauth: {
    authUrl: STENCIL_AUTH.authorizeUrl,
    tokenUrl: STENCIL_AUTH.tokenUrl,
  },
  extraHeaders: STENCIL_HEADERS,
  passthroughModels: true,
  // Cold-start chat roster from oh-my-pi's packages/catalog/src/compat/rules/providers/stencil.kdl.
  // /v1/models is authoritative. Jev judges use System One, not an inference route below.
  models: [
    {
      id: "deepseek/deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1_048_576,
      maxOutputTokens: 384_000,
    },
    {
      id: "google/gemini-4-neon",
      name: "Gemini 4 Neon",
      contextLength: 1_048_576,
      maxOutputTokens: 262_144,
    },
    {
      id: "google/gemini-4-carbon",
      name: "Gemini 4 Carbon",
      contextLength: 1_048_576,
      maxOutputTokens: 262_144,
    },
    {
      id: "google/gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      contextLength: 1_048_576,
      maxOutputTokens: 262_144,
    },
    { id: "anthropic/claude-opus-5-5", name: "Claude Opus 5.5", contextLength: 1_000_000 },
    { id: "anthropic/claude-fable-5-2", name: "Claude Fable 5.2", contextLength: 1_000_000 },
    { id: "anthropic/claude-sonnet-5-5", name: "Claude Sonnet 5.5", contextLength: 1_000_000 },
    { id: "anthropic/claude-haiku-5-5", name: "Claude Haiku 5.5", contextLength: 1_000_000 },
    {
      id: "openai/gpt-6.3-astra",
      name: "GPT-6.3 Astra",
      contextLength: 1_050_000,
      supportsAudio: true,
    },
    { id: "openai/gpt-6.2-astra", name: "GPT-6.2 Astra", contextLength: 1_050_000 },
    { id: "openai/gpt-6-astra", name: "GPT-6 Astra", contextLength: 1_050_000 },
    { id: "openai/gpt-6.2-sol", name: "GPT-6.2 Sol", contextLength: 1_050_000 },
    { id: "openai/gpt-6.1-terra", name: "GPT-6.1 Terra", contextLength: 1_050_000 },
    { id: "openai/gpt-6-luna", name: "GPT-6 Luna", contextLength: 1_050_000 },
  ].map((model) => ({
    ...model,
    maxOutputTokens: model.maxOutputTokens ?? 128_000,
    targetFormat: stencilRoute(model.id).format,
    requiresProviderPrefix: true,
    supportsVision: true,
    supportsReasoning: true,
    toolCalling: true,
  })),
} satisfies RegistryEntry;
