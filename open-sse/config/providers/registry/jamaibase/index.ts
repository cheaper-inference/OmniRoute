import { z } from "zod";

import type { RegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.jamaibase.com/api/v1";
export const JAMAI_BASE_CHAT_MODEL = "ellm/meta-llama/Llama-3.1-8B-Instruct";
export const JAMAI_BASE_CHAT_MODEL_NAME = "ELLM Meta Llama 3.1 8B";
export const jamaiBaseProjectIdSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9_-]{1,200}$/i, "Invalid JamAI Base project ID");

export function buildJamaiBaseProjectHeaders(projectId: unknown): Record<string, string> {
  const parsed = jamaiBaseProjectIdSchema.safeParse(projectId);
  return parsed.success ? { "X-PROJECT-ID": parsed.data } : {};
}

export const jamaibaseProvider: RegistryEntry = {
  id: "jamaibase",
  alias: "jamaibase",
  format: "openai",
  executor: "jamaibase",
  authType: "apikey",
  authHeader: "bearer",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    { id: JAMAI_BASE_CHAT_MODEL, name: JAMAI_BASE_CHAT_MODEL_NAME, requiresProviderPrefix: true },
  ],
};
