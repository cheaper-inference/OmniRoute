import type { DiscoveryFailure } from "@/shared/discovery/degradedCause";

export interface DiscoveryWarnings {
  cacheWarning?: string;
  localWarning?: string;
  /** Only a code or HTTP status may describe the failure. Never include a message. */
  failure?: DiscoveryFailure;
}

export interface DiscoveryRouteOptions<Model> {
  provider: string;
  connectionId: string;
  apiKey: unknown;
  accessToken: unknown;
  providerSpecificData: unknown;
  proxy: unknown;
  maybeReturnCachedDiscovery: () => Response | null;
  maybeReturnAutoFetchDisabled: () => Response | null;
  buildDiscoveryFallbackResponse: (warnings: DiscoveryWarnings) => Response | null;
  buildResponse: (payload: Record<string, unknown>) => Response;
  buildApiDiscoveryResponse: (models: Model[]) => Promise<Response>;
}
