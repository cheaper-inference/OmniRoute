import { getRegistryEntry } from "../../config/providerRegistry.ts";
import { toRecord } from "./scalars.ts";

/** Second-level names under which a country code sells domains, so the site has three labels. */
const SHARED_SECOND_LEVEL = new Set(["ac", "co", "com", "edu", "gov", "net", "org"]);

const ZHIPU_SITES = ["z.ai", "bigmodel.cn"];
const MINIMAX_SITES = ["minimax.io", "minimaxi.com", "minimax.cn"];
const JINA_SITES = ["jina.ai"];

/** Sites of the same provider that its registry entry does not name. */
const OTHER_OWN_SITES: Record<string, readonly string[]> = {
  "qwen-cloud-token-plan": ["alibabacloud.com", "aliyuncs.com", "qianwenaiapi.com"],
  github: ["github.com"],
  glm: ZHIPU_SITES,
  "glm-cn": ZHIPU_SITES,
  glmt: ZHIPU_SITES,
  zai: ZHIPU_SITES,
  minimax: MINIMAX_SITES,
  "minimax-cn": MINIMAX_SITES,
  "jina-search": JINA_SITES,
  jina: JINA_SITES,
  "jina-ai": JINA_SITES,
  "jina-reader": JINA_SITES,
  qoder: ["qoder.sh"],
  "xai-oauth": ["grok.com"],
  xao: ["grok.com"],
};

/**
 * Readers that ask the connection's address, that refuse any other address themselves, or that
 * use a console session instead of the connection's key.
 */
const OWN_READING = new Set([
  "agentrouter",
  "stepfun",
  "tokenrouter",
  "xiaomi-mimo",
  "xiaomi-mimo-token-plan",
  "muse-code",
  "openadapter",
]);

/**
 * Providers whose requests never follow the connection's address. Their key is the provider's own,
 * so the provider has a balance for it.
 */
export const FIXED_ADDRESS: ReadonlySet<string> = new Set([
  "agy",
  "antigravity",
  "chatplayground",
  "cheaperinference",
  "claude",
  "cnl",
  "codex",
  "codex-app-server",
  "command-code",
  "conol-web",
  "cpl",
  "cursor",
  "devin-cli",
  "github",
  "grok-cli",
  "ha",
  "hyperagent",
  "kimi-coding",
  "kimi-coding-apikey",
  "kiro",
  "mistral-vibe",
  "pql",
  "promptql",
  "qoder",
  "qwenwork",
  "rosebud",
  "stx",
  "syntx",
  "vertex",
  "vertex-partner",
  "xai",
  "xai-oauth",
  "xao",
  "zed-hosted",
]);

/** Console credential that, when given, reads the balance in place of the connection's key. */
const CONSOLE_CREDENTIAL: Record<string, string> = {
  "qwen-cloud-token-plan": "consoleApiKey",
  "volcengine-agent-plan": "volcConsoleCookie",
  "volcengine-coding-plan": "volcConsoleCookie",
};

/** Settings with which the operator already chose where the balance is read. */
const USAGE_ADDRESS_SETTINGS: Record<string, readonly string[]> = {
  "qwen-cloud-token-plan": ["ALIBABA_CODING_PLAN_QUOTA_URL", "ALIBABA_CODING_PLAN_HOST"],
  clinepass: ["OMNIROUTE_CLINEPASS_USAGE_URL"],
  ha: ["HYPERAGENT_USAGE_URL"],
  hyperagent: ["HYPERAGENT_USAGE_URL"],
  kilocode: ["KILO_API_URL"],
  "ollama-cloud": ["OMNIROUTE_OLLAMA_CLOUD_BALANCE_URL"],
  opencode: ["OMNIROUTE_OPENCODE_QUOTA_URL"],
  "opencode-go": ["OMNIROUTE_OPENCODE_QUOTA_URL"],
  "opencode-zen": ["OMNIROUTE_OPENCODE_QUOTA_URL"],
};

/** Readers that also take a console session, and read with it when the key may not be used. */
const CONSOLE_SESSION_READING = new Set(["qwen-cloud-token-plan", "ollama-cloud"]);

export const CUSTOM_ADDRESS_USAGE_MESSAGE =
  "This connection uses its own address, so its usage is not read from the provider.";

function isFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

/** `api.example.com` and `console.example.com` are one site, `example.com`. */
function siteOf(address: unknown): string | null {
  if (typeof address !== "string") return null;
  let host: string;
  try {
    host = new URL(address.trim()).hostname;
  } catch {
    return null;
  }
  const labels = host.split(".");
  if (labels.length < 3 || /^[\d.]+$/.test(host)) return host || null;
  const [secondLevel, topLevel] = labels.slice(-2);
  const size = topLevel.length === 2 && SHARED_SECOND_LEVEL.has(secondLevel) ? 3 : 2;
  return labels.slice(-size).join(".");
}

function ownSites(provider: string): string[] {
  const entry = getRegistryEntry(provider);
  const addresses = [
    entry?.baseUrl,
    ...(entry?.baseUrls ?? []),
    entry?.responsesBaseUrl,
    entry?.messagesUrl,
    entry?.modelsUrl,
    ...(entry?.alternateFormats ?? []).map((format) => format.baseUrl),
  ];
  const sites = addresses.map(siteOf).filter((site) => site !== null);
  return [...sites, ...(OTHER_OWN_SITES[provider] ?? [])];
}

/**
 * Whether the connection sends its requests to an address that is not one of the provider's
 * (`providerSpecificData.baseUrl`: a gateway, a proxy, an aggregator). Its key is the one of
 * that address, so the provider has no balance to report for it.
 */
export function usesCustomAddress(provider: string | undefined, connection: unknown): boolean {
  const data = toRecord(toRecord(connection).providerSpecificData);
  if (!isFilled(data.baseUrl)) return false;
  if (!provider || OWN_READING.has(provider) || FIXED_ADDRESS.has(provider)) return false;
  if (isFilled(data[CONSOLE_CREDENTIAL[provider]])) return false;
  if (USAGE_ADDRESS_SETTINGS[provider]?.some((name) => process.env[name]?.trim())) return false;
  const own = ownSites(provider);
  const site = siteOf(data.baseUrl);
  return own.length > 0 && (site === null || !own.includes(site));
}

/** Whether the usage page has nothing to ask the provider for this connection. */
export function hidesUsage(provider: string | undefined, connection: unknown): boolean {
  return usesCustomAddress(provider, connection) && !CONSOLE_SESSION_READING.has(provider ?? "");
}

/** The connection's key, when it is a key of the provider. */
export function providerKeyOf(
  provider: string | undefined,
  connection: { apiKey?: string }
): string | undefined {
  return usesCustomAddress(provider, connection) ? undefined : connection.apiKey;
}
