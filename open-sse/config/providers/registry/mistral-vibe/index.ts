import {
  MISTRAL_VIBE_CHAT_URL,
  MISTRAL_VIBE_CLIENT_VERSION,
  mistralVibeUserAgent,
} from "../../../mistralVibe.ts";
import type { RegistryEntry } from "../../shared.ts";

/**
 * Mistral Vibe CLI — a Vibe *plan* key (console.mistral.ai → Code → Vibe CLI)
 * rather than a Studio API key. It is a normal Mistral key on the wire, so the
 * HTTP transport is OpenAI-compatible against api.mistral.ai; what differs is
 * the plan it bills (`vibe_budget` vs `api_budget`) and that it may also drive
 * Mistral's own harness through the Agent Client Protocol (`vibe-acp`).
 *
 * Transport is chosen per connection (`providerSpecificData.transportMode`):
 *   "acp"  → MistralVibeExecutor speaks JSON-RPC 2.0 to `vibe-acp` over stdio
 *   "http" → MistralVibeExecutor delegates to DefaultExecutor (this registry
 *            entry), optionally stamping `metadata.call_source = "vibe_code"`
 *
 * Kept separate from `mistral` on purpose: the Studio provider must never get
 * the Vibe attribution stamp, and this one exposes the Vibe-tuned catalog.
 */
export const mistralVibeProvider: RegistryEntry = {
  id: "mistral-vibe",
  alias: "mvibe",
  format: "openai",
  executor: "mistral-vibe",
  baseUrl: MISTRAL_VIBE_CHAT_URL,
  authType: "oauth",
  authHeader: "bearer",
  clientVersion: MISTRAL_VIBE_CLIENT_VERSION,
  extraHeaders: { "User-Agent": mistralVibeUserAgent() },
  // A Vibe key always answers /v1/models with what the plan can call, so the
  // static list below is only the offline seed for the picker.
  modelsUrl: "https://api.mistral.ai/v1/models",
  toolNameMaxLength: 64,
  defaultContextLength: 262144,
  models: [
    {
      // ID served by Mistral's own Vibe CLI (CLIProxyAPI #5975 lists it as the
      // default), and the one Vibes' coding plans are metered against.
      id: "mistral-vibe-cli-latest",
      name: "Mistral Vibe CLI",
      contextLength: 262144,
      supportsVision: true,
      supportsReasoning: true,
      toolCalling: true,
    },
    {
      id: "mistral-large-4",
      name: "Mistral Large 4",
      contextLength: 1048576,
      supportsVision: true,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "mistral-large-latest",
      name: "Mistral Large 3",
      contextLength: 262144,
      supportsVision: true,
      toolCalling: true,
    },
    {
      id: "mistral-medium-3-5",
      name: "Mistral Medium 3.5",
      contextLength: 262144,
      supportsVision: true,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "mistral-small-latest",
      name: "Mistral Small 4",
      contextLength: 262144,
      supportsVision: true,
      toolCalling: true,
      supportsReasoning: true,
    },
    {
      id: "codestral-latest",
      name: "Codestral",
      contextLength: 131072,
      toolCalling: true,
    },
    {
      id: "ministral-14b-latest",
      name: "Ministral 3 14B",
      contextLength: 262144,
      toolCalling: true,
    },
    {
      id: "ministral-8b-latest",
      name: "Ministral 3 8B",
      contextLength: 262144,
      toolCalling: true,
    },
    {
      id: "ministral-3b-latest",
      name: "Ministral 3 3B",
      contextLength: 262144,
      toolCalling: true,
    },
  ],
};
