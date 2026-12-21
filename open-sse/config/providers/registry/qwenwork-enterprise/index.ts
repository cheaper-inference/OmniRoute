import { QWENWORK_MODELS } from "../../../qwenwork.ts";
import type { RegistryEntry } from "../../shared.ts";

export const qwenworkEnterpriseProvider: RegistryEntry = {
  id: "qwenwork-enterprise",
  alias: "qwwe",
  format: "openai",
  executor: "qwenwork",
  authType: "oauth",
  authHeader: "bearer",
  models: QWENWORK_MODELS,
  passthroughModels: true,
  forceStream: true,
};
