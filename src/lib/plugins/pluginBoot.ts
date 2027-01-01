/**
 * Lazy plugin boot-once state for the request path.
 *
 * Reloading DB-active plugins must happen on the request path (see hooks.ts
 * history: instrumentation gets its own module graph in Next.js, so booting
 * there registers hooks into a copy nothing consults). The loader itself is
 * registered by manager.ts at module init — this leaf never imports the
 * manager, which keeps the graph acyclic (manager → hooks → pluginBoot).
 * Production entry points that call runOnRequest import manager first
 * (chatCore's pluginOnRequest does); direct hooks callers in tests register
 * handlers manually and boot as a no-op until a loader exists. A failed
 * boot clears the cached promise so the next request retries.
 */
import { logger } from "../../../open-sse/utils/logger.ts";

const log = logger("PLUGIN_HOOKS");

type PluginBootLoader = () => Promise<void>;

let pluginBootLoader: PluginBootLoader | null = null;
let pluginBoot: Promise<void> | null = null;

/** Called by manager.ts at module init with `() => pluginManager.loadAll()`. */
export function registerPluginBootLoader(loader: PluginBootLoader): void {
  pluginBootLoader = loader;
}

export function ensurePluginsLoaded(): Promise<void> {
  if (!pluginBootLoader) {
    // No manager registered in this graph yet: nothing to load, and do not
    // cache — a later manager import must still get its one boot.
    return Promise.resolve();
  }
  if (!pluginBoot) {
    const loader = pluginBootLoader;
    pluginBoot = (async () => {
      await loader();
    })().catch((err: unknown) => {
      // Retry on the next request rather than wedging every later call.
      pluginBoot = null;
      log.error("hooks.boot_failed", { error: err instanceof Error ? err.message : String(err) });
    });
  }
  return pluginBoot;
}
