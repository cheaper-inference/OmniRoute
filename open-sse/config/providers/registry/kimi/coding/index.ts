import { ANTHROPIC_VERSION_HEADER } from "../../../../anthropicHeaders.ts";
import type { RegistryEntry, RegistryModel } from "../../../shared.ts";
import { resolvePublicCred } from "../../../shared.ts";
import { KIMI_CODING_ANTHROPIC_URL, KIMI_CODING_RESPONSES_URL } from "./runtime.ts";

export const KIMI_CODING_MODELS: RegistryModel[] = [
  {
    id: "k3.1-pro",
    name: "Kimi K3.1 Pro",
    contextLength: 1048576,
    supportsReasoning: true,
    supportedThinkingEfforts: ["low", "high", "max"],
    supportsVideo: true,
  },
  {
    id: "k3.1-pro-highspeed",
    name: "Kimi K3.1 Pro Highspeed",
    contextLength: 1048576,
    supportsReasoning: true,
    supportedThinkingEfforts: ["low", "high", "max"],
    supportsVideo: true,
  },
  {
    id: "k3",
    name: "Kimi K3",
    contextLength: 1048576,
    supportsReasoning: true,
    // NOTE: supportsVision intentionally left unset here — this static/stable
    // fallback catalog must stay text-only per #4071. The Kimi K3 vision
    // capability is applied on the discovered path via MODEL_SPECS["kimi-k3"]
    // (aliases: ["k3"]) and modelCapabilities.ts::resolveVisionCapability
    // (#8250), not on this registry fallback entry.
  },
  {
    id: "kimi-for-coding",
    name: "Kimi K2.8 Preview",
    contextLength: 1048576,
    supportsReasoning: true,
  },
  {
    id: "kimi-for-coding-highspeed",
    name: "Kimi K2.8 Preview (High Speed)",
    contextLength: 1048576,
    supportsReasoning: true,
  },
];

export const KIMI_CODING_SHARED = {
  format: "claude",
  executor: "default",
  baseUrl: KIMI_CODING_ANTHROPIC_URL,
  authHeader: "x-api-key",
  defaultContextLength: 1048576,
  // One request per account at a time by default; a busy account queues instead of failing.
  accountQueue: { maxWaitMs: 30_000, maxDepth: 20 },
  headers: {
    "Anthropic-Version": ANTHROPIC_VERSION_HEADER,
  },
  alternateFormats: [
    {
      format: "openai-responses",
      baseUrl: KIMI_CODING_RESPONSES_URL,
      authHeader: "bearer",
      label: "Responses-compatible",
    },
  ],
  models: KIMI_CODING_MODELS,
};

export const kimi_codingProvider: RegistryEntry = {
  id: "kimi-coding",
  alias: "kmc",
  ...KIMI_CODING_SHARED,
  authType: "oauth",
  oauth: {
    clientIdEnv: "KIMI_CODING_OAUTH_CLIENT_ID",
    clientIdDefault: resolvePublicCred("kimi_id"),
    tokenUrl: "https://auth.kimi.com/api/oauth/token",
    refreshUrl: "https://auth.kimi.com/api/oauth/token",
    authUrl: "https://auth.kimi.com/api/oauth/device_authorization",
  },
};
