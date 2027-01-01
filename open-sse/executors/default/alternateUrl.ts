import type { AlternateFormat } from "../../config/providers/alternateFormats.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import { isProviderSite } from "../../config/providerSites.ts";
import { normalizeBaseUrl } from "../../utils/urlSanitize.ts";
import { normalizeOpenAIChatUrl } from "./urlNormalizers.ts";
import { isXiaomiRegionalPreset, xiaomiAlternateUrl } from "./xiaomiTokenPlan.ts";

type CredentialsLike = { providerSpecificData?: { baseUrl?: unknown } | null } | null | undefined;

const ENDPOINT_PATHS: Readonly<Record<string, string>> = {
  "openai-responses": "/responses",
  claude: "/messages",
};
const ANY_ENDPOINT = /\/(?:chat(?:\/completions)?|responses|messages)$/;

/** The address saved on the connection, or "" when the provider's requests do not go to it. */
function savedAddress(provider: string, credentials: CredentialsLike): string {
  if (getRegistryEntry(provider)?.format !== "openai") return "";
  const saved = normalizeBaseUrl(
    credentials?.providerSpecificData?.baseUrl as string | null | undefined
  );
  // A saved regional preset follows the region selector, as it does for chat completions.
  return isXiaomiRegionalPreset(provider, saved) ? "" : saved;
}

/** Where the saved server serves the alternate protocol. */
function savedAlternateBase(provider: string, alternate: AlternateFormat, saved: string): string {
  // Chat Completions on a saved address is what these providers already do by default.
  if (alternate.format === "openai") return normalizeOpenAIChatUrl(saved);
  const endpoint = ENDPOINT_PATHS[alternate.format];
  if (endpoint && saved.endsWith(endpoint)) return saved;
  // The provider's own site keeps the path that the registry gives for the protocol.
  if (isProviderSite(provider, saved)) {
    return `${new URL(saved).origin}${new URL(alternate.baseUrl).pathname}`;
  }
  const root = saved.replace(ANY_ENDPOINT, "");
  if (alternate.format === "gemini") {
    return `${root.replace(/\/(?:v1|v1beta|v1beta\/models)$/, "")}/v1beta/models`;
  }
  return normalizeOpenAIChatUrl(root).replace(/\/chat\/completions$/, endpoint ?? "");
}

/**
 * URL of the alternate protocol selected on a connection. The body and the auth header follow the
 * protocol, so the address follows it too, also when the connection has its own.
 */
export function resolveAlternateUrl(
  provider: string,
  alternate: AlternateFormat,
  credentials: CredentialsLike,
  model: string,
  stream: boolean
): string {
  const saved = savedAddress(provider, credentials);
  const base = saved
    ? savedAlternateBase(provider, alternate, saved)
    : xiaomiAlternateUrl(provider, alternate.baseUrl, credentials);
  // A model-scoped alternate (the Gemini protocol: `{base}/{model}:generateContent`) builds its
  // own URL: chatPath/urlSuffix are constants and cannot carry the model.
  if (alternate.urlBuilder) return alternate.urlBuilder(base, model, stream);
  return saved ? base : `${base}${alternate.chatPath || ""}${alternate.urlSuffix || ""}`;
}
