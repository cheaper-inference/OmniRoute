import {
  NOAUTH_PROVIDERS,
  APIKEY_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
} from "@/shared/constants/providers";
import { WEB_SESSION_CREDENTIAL_REQUIREMENTS } from "@/shared/providers/webSessionCredentials";

/** Collect gateway and web-session prefixes, including their advertised aliases. */
export function collectSlowKeepaliveProviders(): ReadonlySet<string> {
  const ids: Set<string> = new Set();

  function addSlowProvider(id: string, alias?: unknown) {
    ids.add(id);
    if (typeof alias === "string" && alias) ids.add(alias);
  }

  for (const [id, def] of Object.entries(NOAUTH_PROVIDERS)) {
    if ((def as Record<string, unknown>).noAuth === true) {
      addSlowProvider(id, (def as Record<string, unknown>).alias);
    }
  }

  for (const [id, def] of Object.entries(APIKEY_PROVIDERS)) {
    if ((def as Record<string, unknown>).anonymousFallback === true) {
      addSlowProvider(id, (def as Record<string, unknown>).alias);
    }
  }

  // Keep the gateway's streaming threshold after generation switched to API-key auth.
  addSlowProvider(APIKEY_PROVIDERS.pollinations.id, APIKEY_PROVIDERS.pollinations.alias);

  for (const [id, def] of Object.entries(WEB_COOKIE_PROVIDERS)) {
    addSlowProvider(id, (def as Record<string, unknown>).alias);
  }

  for (const id of Object.keys(WEB_SESSION_CREDENTIAL_REQUIREMENTS)) {
    ids.add(id);
  }

  return ids;
}
