/**
 * Headless API-key fallback for Docker and other environments without a
 * dashboard connection.
 *
 * The variable name is the canonical provider id: uppercase, every run of
 * non-alphanumerics collapsed to one underscore, then `_API_KEY`.
 * `groq` reads `GROQ_API_KEY`. An alias such as `ds` does not.
 *
 * Dashboard connections stay fill-first. This module is only consulted when
 * the active pool is empty, and a rate-limited or banned account still wins
 * over the environment. The secret is never written to SQLite or logs.
 */

import { isTerminalConnectionStatus } from "@/lib/providerAvailability";
import { buildGeminiEnvCredentials } from "@/lib/providers/gemini";
import { buildJinaEnvCredentials } from "@/lib/providers/jina";
import {
  APIKEY_PROVIDERS,
  getProviderAlias,
  resolveProviderId,
} from "@/shared/constants/providers";

const RESERVED_PROVIDER_ENV_NAMES = new Set([
  "OMNIROUTE_API_KEY",
  "ROUTER_API_KEY",
  "REQUIRE_API_KEY",
  "VISION_BRIDGE_API_KEY",
  "HOMOLOG_API_KEY",
  "OPENCODE_API_KEY",
]);

const INGRESS_KEY_ENV_NAMES = ["OMNIROUTE_API_KEY", "ROUTER_API_KEY"] as const;

export interface InferenceEnvCredentialOptions {
  forcedConnectionId?: string | null;
  allowedConnections?: string[] | null;
  excludedConnectionIds?: Iterable<string> | null;
}

export interface InferenceEnvCredentials {
  apiKey: string;
  accessToken: null;
  connectionId: string;
  id: string;
  provider: string;
  authType: "apikey";
  defaultModel: null;
  rateLimitMaxConcurrent: null;
}

interface ProviderRef {
  provider?: string | null;
  testStatus?: string | null;
}

interface ApiKeyProviderRef {
  id: string;
  alias?: string;
}

let collidingEnvNames: ReadonlySet<string> | null = null;

/**
 * The generic <ID>_API_KEY fallback is opt-in: hosts often export keys such as OPENAI_API_KEY
 * for other tools, and those must not start routing silently. Dedicated Gemini/Jina names
 * keep their existing behaviour.
 */
export function isProviderEnvKeyFallbackEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  const value = env.OMNIROUTE_PROVIDER_ENV_KEYS?.trim().toLowerCase();
  return value === "true" || value === "1";
}

export function providerEnvApiKeyName(providerId: string): string | null {
  const segments = providerId.toUpperCase().match(/[A-Z0-9]+/g);
  if (!segments) return null;
  const name = `${segments.join("_")}_API_KEY`;
  if (RESERVED_PROVIDER_ENV_NAMES.has(name)) return null;
  return name;
}

function envNamesUsedByMultipleProviders(): ReadonlySet<string> {
  if (collidingEnvNames) return collidingEnvNames;
  const counts = new Map<string, number>();
  for (const provider of Object.values(APIKEY_PROVIDERS) as ApiKeyProviderRef[]) {
    const name = providerEnvApiKeyName(provider.id);
    if (!name) continue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const collisions = new Set<string>();
  for (const [name, count] of counts) {
    if (count > 1) collisions.add(name);
  }
  collidingEnvNames = collisions;
  return collisions;
}

function isIngressKeyValue(apiKey: string): boolean {
  for (const name of INGRESS_KEY_ENV_NAMES) {
    const ingress = process.env[name]?.trim();
    if (ingress && ingress === apiKey) return true;
  }
  return false;
}

function readProviderEnvValue(name: string): string | null {
  const value = process.env[name]?.trim();
  if (!value || isIngressKeyValue(value)) return null;
  return value;
}

function envConnectionAllowed(
  connectionId: string,
  options: InferenceEnvCredentialOptions
): boolean {
  const forced =
    typeof options.forcedConnectionId === "string" ? options.forcedConnectionId.trim() : "";
  if (forced && forced !== connectionId) return false;

  const allowed = options.allowedConnections;
  if (Array.isArray(allowed) && allowed.length > 0 && !allowed.includes(connectionId)) {
    return false;
  }
  if (!options.excludedConnectionIds) return true;

  for (const excluded of options.excludedConnectionIds) {
    if (excluded === connectionId) return false;
  }
  return true;
}

function isApiKeyProviderId(providerId: string): boolean {
  return Object.prototype.hasOwnProperty.call(APIKEY_PROVIDERS, providerId);
}

function buildGenericEnvCredentials(
  providerId: string,
  options: InferenceEnvCredentialOptions
): InferenceEnvCredentials | null {
  if (!isApiKeyProviderId(providerId)) return null;
  const envName = providerEnvApiKeyName(providerId);
  if (!envName || envNamesUsedByMultipleProviders().has(envName)) return null;

  const connectionId = `env:${envName}`;
  if (!envConnectionAllowed(connectionId, options)) return null;
  const apiKey = readProviderEnvValue(envName);
  if (!apiKey) return null;

  return {
    apiKey,
    accessToken: null,
    connectionId,
    id: connectionId,
    provider: providerId,
    authType: "apikey",
    defaultModel: null,
    rateLimitMaxConcurrent: null,
  };
}

function fromDedicatedCredentials(
  credentials: {
    apiKey: string;
    connectionId: string;
    id: string;
    provider: string;
  } | null
): InferenceEnvCredentials | null {
  if (!credentials || isIngressKeyValue(credentials.apiKey)) return null;
  return {
    apiKey: credentials.apiKey,
    accessToken: null,
    connectionId: credentials.connectionId,
    id: credentials.id,
    provider: credentials.provider,
    authType: "apikey",
    defaultModel: null,
    rateLimitMaxConcurrent: null,
  };
}

/**
 * Resolve a headless key for one provider. Jina and Gemini keep their
 * dedicated names (`JINA_API_KEY`, `GOOGLE_API_KEY`) and stable connection ids.
 */
export function buildInferenceEnvCredentials(
  providerId: string,
  options: InferenceEnvCredentialOptions = {}
): InferenceEnvCredentials | null {
  const resolvedId = resolveProviderId(providerId);
  const dedicated = fromDedicatedCredentials(
    buildJinaEnvCredentials(resolvedId, options) ?? buildGeminiEnvCredentials(resolvedId, options)
  );
  if (dedicated) return dedicated;

  const generic = isProviderEnvKeyFallbackEnabled()
    ? buildGenericEnvCredentials(resolvedId, options)
    : null;
  if (!generic || isIngressKeyValue(generic.apiKey)) return null;
  return generic;
}

function rememberProviderKey(keys: Set<string>, provider: string): void {
  keys.add(provider);
  const resolved = resolveProviderId(provider);
  keys.add(resolved);
  const alias = getProviderAlias(resolved);
  if (alias) keys.add(alias);
}

function activeProviderKeys(connections: readonly ProviderRef[]): Set<string> {
  const keys = new Set<string>();
  for (const connection of connections) {
    const provider = connection?.provider;
    if (typeof provider === "string" && provider.trim()) rememberProviderKey(keys, provider.trim());
  }
  return keys;
}

function hasProviderKey(keys: ReadonlySet<string>, provider: ApiKeyProviderRef): boolean {
  if (keys.has(provider.id)) return true;
  return typeof provider.alias === "string" && keys.has(provider.alias);
}

function envCatalogStub(providerId: string, connectionId: string) {
  return {
    id: connectionId,
    provider: providerId,
    authType: "apikey",
    isActive: true,
    apiKey: null,
    accessToken: null,
    refreshToken: null,
    providerSpecificData: {},
    testStatus: "active",
    rateLimitedUntil: null,
    email: null,
    tokenExpiresAt: null,
    expiresAt: null,
    projectId: null,
    defaultModel: null,
    lastUsedAt: null,
    syncedModelsAt: null,
    consecutiveUseCount: 0,
    priority: 999,
    lastError: null,
    lastErrorType: null,
    lastErrorSource: null,
    errorCode: null,
    backoffLevel: 0,
    maxConcurrent: null,
    rateLimitMaxConcurrent: null,
    quotaWindowThresholds: null,
    rateLimitOverrides: null,
  };
}

type EnvCatalogConnection = ReturnType<typeof envCatalogStub>;

/**
 * Append secret-free stubs for environment keys. An active dashboard row or a
 * terminal-only dashboard pool takes precedence over an environment key.
 */
export function withEnvApiKeyCatalogConnections<T extends ProviderRef>(
  connections: readonly T[],
  dashboardConnections: readonly ProviderRef[]
): Array<T | EnvCatalogConnection> {
  const blocked = activeProviderKeys(connections);
  const terminal = new Set<string>();
  const nonTerminal = new Set<string>();
  for (const connection of dashboardConnections) {
    const provider = connection.provider?.trim();
    if (!provider) continue;
    rememberProviderKey(isTerminalConnectionStatus(connection) ? terminal : nonTerminal, provider);
  }
  for (const key of terminal) {
    if (!nonTerminal.has(key)) blocked.add(key);
  }

  const stubs: EnvCatalogConnection[] = [];
  for (const provider of Object.values(APIKEY_PROVIDERS) as ApiKeyProviderRef[]) {
    if (hasProviderKey(blocked, provider)) continue;
    const credentials = buildInferenceEnvCredentials(provider.id);
    if (!credentials) continue;
    stubs.push(envCatalogStub(provider.id, credentials.connectionId));
  }
  if (stubs.length === 0) return [...connections];
  return [...connections, ...stubs];
}
