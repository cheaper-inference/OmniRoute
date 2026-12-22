import type { EmissaryFactsLookup } from "./routerConfig.ts";

/** What the engine needs from the app, passed in so open-sse doesn't import src. */
export interface EmissaryHost {
  modelFacts: EmissaryFactsLookup;
}
