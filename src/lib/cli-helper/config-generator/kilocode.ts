import path from "node:path";
import os from "node:os";

import { configBaseUrl } from "./configBaseUrl.ts";
import { mergeJsonConfig } from "./jsonMerge.ts";

const CONFIG_PATH = path.join(os.homedir(), ".config", "kilocode", "settings.json");

export function generateKilocodeConfig(options: {
  baseUrl: string;
  apiKey: string;
  model?: string;
  configPath?: string;
}): string {
  const base = configBaseUrl(options.baseUrl);

  return mergeJsonConfig(options.configPath, [
    [["apiKey"], options.apiKey],
    [["baseUrl"], `${base}/v1`],
  ]);
}
