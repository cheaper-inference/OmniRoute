import { QWENWORK_CHAT_PATH, QWENWORK_GATEWAY, QWENWORK_MODELS } from "../../../qwenwork.ts";
import type { RegistryEntry } from "../../shared.ts";

export const qwenworkProvider: RegistryEntry = {
  id: "qwenwork",
  alias: "qww",
  format: "openai",
  executor: "qwenwork",
  baseUrl: `${QWENWORK_GATEWAY}${QWENWORK_CHAT_PATH}`,
  authType: "oauth",
  authHeader: "bearer",
  models: QWENWORK_MODELS,
  passthroughModels: true,
  forceStream: true,
};
