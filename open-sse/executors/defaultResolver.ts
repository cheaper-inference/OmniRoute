import { DefaultExecutor } from "./default.ts";
import { DigitalOceanExecutor } from "./digitalocean.ts";
import { MuseCodeExecutor } from "./muse-code.ts";
import { OllamaCloudExecutor } from "./ollama-cloud.ts";
import { OllamaLocalExecutor } from "./ollama-local.ts";

const defaultExecutorCache = new Map<string, DefaultExecutor>();

/** Resolve the shared fallback executor without initializing the specialized executor registry. */
export function getDefaultExecutor(provider: string): DefaultExecutor {
  let executor = defaultExecutorCache.get(provider);
  if (!executor) {
    if (provider === "muse-code") executor = new MuseCodeExecutor();
    else if (provider === "ollama-cloud") executor = new OllamaCloudExecutor();
    else if (provider === "ollama-local") executor = new OllamaLocalExecutor();
    else if (provider === "digitalocean") executor = new DigitalOceanExecutor();
    else executor = new DefaultExecutor(provider);
    defaultExecutorCache.set(provider, executor);
  }
  return executor;
}
