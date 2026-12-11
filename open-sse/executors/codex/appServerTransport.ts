import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { resolveAppServerConfig } from "./appServerConfig.ts";

/**
 * Global Codex app-server kill-switch (feature flag OMNIROUTE_CODEX_APP_SERVER_ENABLED,
 * default ON). Fail-open, mirroring isCodexWsGloballyEnabled.
 */
function isCodexAppServerGloballyEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OMNIROUTE_CODEX_APP_SERVER_ENABLED");
  } catch {
    return true;
  }
}

/**
 * True when the connection opted into the app-server transport
 * (providerSpecificData.codexTransport === "app-server") AND the app-server is
 * configured (URL + token resolvable) AND the global flag is on. Selected BEFORE
 * the websocket check so it wins when configured.
 */
export function isCodexAppServerRequired(credentials: unknown): boolean {
  if (!isCodexAppServerGloballyEnabled()) return false;
  const providerSpecificData =
    credentials && typeof credentials === "object"
      ? (credentials as { providerSpecificData?: Record<string, unknown> }).providerSpecificData
      : null;
  if (providerSpecificData?.codexTransport !== "app-server") return false;
  return !!resolveAppServerConfig(providerSpecificData);
}

type QuotaConnection = { provider?: unknown; providerSpecificData?: unknown };

export function isCodexAppServerQuotaConnection(connection: QuotaConnection | null): boolean {
  return (
    connection?.provider === "codex-app-server" ||
    (connection?.provider === "codex" && isCodexAppServerRequired(connection))
  );
}

/** Identify the effective daemon without retaining its capability token in a pending cache entry. */
export function codexAppServerQuotaBinding(connection: QuotaConnection | null): string | undefined {
  if (!connection || !isCodexAppServerQuotaConnection(connection)) return undefined;
  const config = resolveAppServerConfig(
    connection.providerSpecificData as Record<string, unknown> | undefined
  );
  return config
    ? opaqueTokenFingerprint(JSON.stringify([connection.provider, config.url]), {
        key: config.token,
      })
    : undefined;
}
