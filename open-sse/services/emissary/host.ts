import type { EmissaryFactsLookup } from "./routerConfig.ts";

/** What the engine needs from the app, passed in so open-sse doesn't import src. */
export interface EmissaryHost {
  modelFacts: EmissaryFactsLookup;
  /** False for a provider whose token counts can't be relied on. */
  reportsUsage(provider: string): boolean;
  isSubscriptionAuth(authType: string | null | undefined): boolean;
  /** The API key opted out of logging: zero retention, and no usage report. */
  isNoLog(apiKeyId: string): boolean;
  /** The wire-format overrides saved for a model. */
  modelFormats(
    modelStr: string,
    provider: string
  ): Promise<{ apiFormat?: string; targetFormat?: string }>;
}
