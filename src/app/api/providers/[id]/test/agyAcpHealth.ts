/**
 * agyAcpHealth.ts — the connection test for an ACP connection.
 *
 * An ACP connection carries no credential OmniRoute can validate: the agy CLI
 * owns the sign-in. The generic OAuth test would therefore (a) read a token
 * nobody uses, (b) refresh it against Google — minting exactly the credential
 * this transport exists to avoid — and (c) probe the Cloud Code surface on that
 * identity. So the test asks the CLI instead: if `agy usage` answers with the
 * account's buckets, the CLI is installed and signed in, which is the only
 * thing this transport's health means.
 */
import type { AgyProxyDecision } from "@omniroute/open-sse/services/agyCliProxy.ts";
import { getAgyCliUsage } from "@omniroute/open-sse/services/usage/agyCli.ts";
import { isAgyAcpConnection } from "@omniroute/open-sse/services/agyTransport.ts";
import { makeDiagnosis } from "./codexAppServerHealth";

/** Short: a health probe must not hold the sweep behind a cold CLI start. */
const ACP_PROBE_TIMEOUT_MS = 20_000;

type AcpHealth = {
  valid: boolean;
  error: string | null;
  refreshed: boolean;
  diagnosis: ReturnType<typeof makeDiagnosis>;
  latencyMs?: number;
  /** True when the probe could not run at all (the caller keeps the health as is). */
  skipped?: boolean;
};

/**
 * Test an ACP connection, or null when this connection is not on ACP (the
 * caller then falls through to the ordinary OAuth test).
 *
 * `allowLocalSpawn` mirrors the API-key path's S-01 gate: these routes stay
 * remote-reachable, and the probe spawns the CLI on the host.
 */
export async function testAgyAcpConnection(
  connection: {
    id?: unknown;
    provider?: unknown;
    providerSpecificData?: unknown;
  },
  options: { allowLocalSpawn?: boolean; proxyDecision?: AgyProxyDecision } = {}
): Promise<AcpHealth | null> {
  if (!isAgyAcpConnection(connection)) return null;

  if (options.allowLocalSpawn === false) {
    // Not a failure: the credential says nothing here, so reporting the
    // connection as broken would cool down a healthy account on every sweep
    // from a remote caller.
    return {
      valid: false,
      skipped: true,
      error: "agy: the CLI probe needs a local caller; this connection is served by the agy CLI.",
      refreshed: false,
      diagnosis: makeDiagnosis(
        "runtime_error",
        "local",
        "agy: the CLI probe was skipped because the caller is not local",
        "agy_acp_probe_needs_local_caller"
      ),
      latencyMs: 0,
    };
  }

  const startedAt = Date.now();
  const usage = await getAgyCliUsage(
    {
      id: typeof connection.id === "string" ? connection.id : undefined,
      provider: typeof connection.provider === "string" ? connection.provider : undefined,
      providerSpecificData: connection.providerSpecificData,
    },
    { timeoutMs: ACP_PROBE_TIMEOUT_MS, forceRefresh: true, proxyDecision: options.proxyDecision }
  );
  const latencyMs = Date.now() - startedAt;
  if (usage.proxyUnavailable) {
    const error = usage.message ?? "The assigned proxy is unavailable";
    return {
      valid: false,
      skipped: true,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("runtime_error", "local", error, "agy_acp_proxy_unavailable"),
      latencyMs,
    };
  }

  // A reading with no buckets and no message is still not a pass: the CLI
  // answered, but it reported nothing about the account, and "unknown" must
  // never be presented as healthy.
  const answered = Object.keys(usage.quotas).length > 0;
  if (answered) {
    return {
      valid: true,
      error: null,
      refreshed: false,
      diagnosis: makeDiagnosis("ok", "local", null, null),
      latencyMs,
    };
  }

  const error = usage.message || "agy: no quota reading was available.";
  if (!usage.signInRequired) {
    return {
      valid: false,
      skipped: true,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("runtime_error", "local", error, "agy_acp_cli_unavailable"),
      latencyMs,
    };
  }
  return {
    valid: false,
    error,
    refreshed: false,
    diagnosis: makeDiagnosis("reauth_required", "local", error, "agy_acp_cli_signed_out"),
    latencyMs,
  };
}
