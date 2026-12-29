import type { RegistryEntry } from "../../shared.ts";
import { CHAT_OPENAI_COMPAT_MODELS } from "../../shared.ts";

export const GIGACHAT_DEFAULT_BASE_URL = "https://api.giga.chat/v1";

export const gigachatProvider: RegistryEntry = {
  id: "gigachat",
  alias: "gigachat",
  format: "openai",
  executor: "default",
  baseUrl: GIGACHAT_DEFAULT_BASE_URL,
  authType: "apikey",
  authHeader: "bearer",
  models: CHAT_OPENAI_COMPAT_MODELS.gigachat,
};
