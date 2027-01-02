import path from "node:path";
import os from "node:os";

import { configBaseUrl } from "./configBaseUrl.ts";
let yaml: typeof import("js-yaml") | null = null;
async function loadYaml() {
  if (!yaml) {
    yaml = await import("js-yaml");
  }
  return yaml;
}

const CONFIG_PATH = path.join(os.homedir(), ".hermes", "config.yaml");

export async function generateHermesConfig(options: {
  baseUrl: string;
  apiKey: string;
  model?: string;
}): Promise<string> {
  const y = await loadYaml();

  const base = configBaseUrl(options.baseUrl);

  if (!options.model) {
    throw new Error("model is required");
  }
  const model = options.model;

  const config = {
    model: {
      default: model,
      provider: "omniroute",
      base_url: `${base}/v1`,
    },
    providers: {
      omniroute: {
        base_url: `${base}/v1`,
        api_key: options.apiKey,
      },
    },
  };

  return y.dump(config, { lineWidth: -1 });
}
