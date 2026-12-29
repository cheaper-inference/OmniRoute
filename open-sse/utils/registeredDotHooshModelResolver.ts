// src/lib/providerModels/dothoosh.ts registers its per-connection model lookup here, so
// chatCore can read a DotHoosh model's formats and limits without importing src/
// (boundary ratchet, scripts/quality/measure-boundary.mjs). Same process-wide symbol
// pattern as registeredCredentialRefresher.ts; startup (src/instrumentation-node.ts)
// loads the module before any request is served.
const DOTHOOSH_MODEL_RESOLVER_KEY = Symbol.for("omniroute.dothooshModelResolver");

/** The fields chatCore reads from a DotHoosh catalog or synced-model row. */
export type DotHooshRequestModel = {
  supportedFormats?: readonly string[];
  contextWindow?: number;
  outputTokenLimit?: number;
  supportsVision?: boolean;
};

export type DotHooshModelResolver = (
  model: string,
  connectionId: string | null
) => Promise<DotHooshRequestModel | undefined>;

type ResolverHost = typeof globalThis & {
  [DOTHOOSH_MODEL_RESOLVER_KEY]?: DotHooshModelResolver;
};

const store: ResolverHost = globalThis;

export function registerDotHooshModelResolver(resolver: DotHooshModelResolver | null): void {
  if (resolver) store[DOTHOOSH_MODEL_RESOLVER_KEY] = resolver;
  else delete store[DOTHOOSH_MODEL_RESOLVER_KEY];
}

/** The registered resolver, or null when src/lib/providerModels/dothoosh.ts has not loaded. */
export function getRegisteredDotHooshModelResolver(): DotHooshModelResolver | null {
  const resolver = store[DOTHOOSH_MODEL_RESOLVER_KEY];
  return typeof resolver === "function" ? resolver : null;
}
