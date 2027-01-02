import path from "node:path";
import os from "node:os";

import { configBaseUrl } from "./configBaseUrl.ts";
import { mergeJsonConfig } from "./jsonMerge.ts";

const CONFIG_PATH = path.join(os.homedir(), ".cline", "data", "globalState.json");

export function generateClineConfig(options: {
  baseUrl: string;
  apiKey: string;
  model?: string;
  configPath?: string;
}): string {
  const base = configBaseUrl(options.baseUrl);

  return mergeJsonConfig(options.configPath, [
    [["openAiBaseUrl"], `${base}/v1`],
    [["openAiApiKey"], options.apiKey],
  ]);
}
