/**
 * agyTransport.ts — the single answer to "is this connection driven by the
 * `agy` CLI?", and the guards that keep the two transports from mixing.
 *
 * Antigravity has two ways to reach Google:
 *
 *   - `http` — OmniRoute's own harvested OAuth token, calling
 *     `cloudcode-pa.googleapis.com` (`loadCodeAssist`, `retrieveUserQuota`,
 *     `fetchAvailableModels`, `retrieveUserQuotaSummary`, …).
 *   - `acp` — the operator's `agy` CLI, which signs its own calls, so the
 *     account, the client fingerprint and the quota are the CLI's.
 *
 * Mixing them is the expensive mistake: an ACP connection is chosen precisely
 * because nobody wants OmniRoute to hold or spend that account's token, and a
 * background quota poll or a model refresh that still calls the HTTP surface
 * runs on exactly the identity the operator moved off it. This module is where
 * every layer asks the question, so the answer cannot drift per call site.
 *
 * The guards fail closed. A surface that has not been converted to the CLI
 * refuses to run on ACP instead of quietly falling back to HTTP — a silent
 * fallback is the failure this whole file exists to prevent.
 */

/** Which transport a connection uses. HTTP is the default and the safe answer. */
export type AgyTransport = "http" | "acp";

/** The three provider ids that share this executor (`agy` is the CLI-era alias). */
const AGY_PROVIDER_IDS = new Set(["antigravity", "agy", "agy-acp"]);

/** A session name can only reuse a worker within its authenticated caller's scope. */
export function agyConversationScope(
  provider: string,
  apiKeyId?: string | null,
  conversationId?: string | null
): string | undefined {
  if (!AGY_PROVIDER_IDS.has(provider) || !apiKeyId || !conversationId) return undefined;
  return JSON.stringify([apiKeyId, conversationId]);
}

/** Anything that carries a connection's per-provider settings. */
export type AgyConnectionLike =
  | {
      provider?: unknown;
      providerSpecificData?: unknown;
    }
  | null
  | undefined;

function recordOf(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Account home ids name subdirectories of OmniRoute's managed home root. */
export function isAgyAccountHomeId(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9]{8,32}$/.test(value);
}

/** Dedicated ACP requires a home. A legacy connection may omit its home marker. */
export function hasUsableAgyAccountHome(connection: AgyConnectionLike): boolean {
  const marker = recordOf(connection?.providerSpecificData)?.agyHome;
  if (isAgyAccountHomeId(marker)) return true;
  const dedicated =
    typeof connection?.provider === "string" && connection.provider.toLowerCase() === "agy-acp";
  return !dedicated && (marker == null || marker === "");
}

/**
 * `providerSpecificData.transport` as a transport, or null when the connection
 * states nothing. A stated value always wins: only an exact `acp` opts in, and
 * any other stated value means HTTP rather than "unset".
 */
export function transportOf(settings: unknown): AgyTransport | null {
  const stated = recordOf(settings)?.transport;
  if (typeof stated !== "string") return null;
  return stated.trim().toLowerCase() === "acp" ? "acp" : "http";
}

/**
 * Which transport this request should take.
 *
 * HTTP is the default and the answer for anything unclear: a typo in the env
 * var must not silently move an operator's traffic onto a path that needs a CLI
 * installed and signed in. Only an explicit `acp` opts in.
 *
 * The dedicated `agy-acp` provider is ACP by type: it wins over every stored
 * marker, so a stale `transport: "http"` copy cannot quietly move the turn off
 * the transport the provider exists for. For `agy`/`antigravity` the
 * connection's own `providerSpecificData` wins over the environment, so a
 * single account can be moved onto ACP (or off it) without restating the
 * deployment-wide default.
 */
export function resolveAgyTransport(
  credentials: { providerSpecificData?: unknown } | null | undefined,
  env: NodeJS.ProcessEnv = process.env,
  provider?: string | null
): AgyTransport {
  if ((provider || "").trim().toLowerCase() === "agy-acp") return "acp";
  const stated = transportOf(credentials?.providerSpecificData);
  if (stated) return stated;
  return /^acp$/i.test((env.AGY_CLI_TRANSPORT || "").trim()) ? "acp" : "http";
}

/**
 * Whether a loaded connection is on the ACP transport.
 *
 * Only the Antigravity provider ids qualify, so a caller that holds some other
 * provider's connection never has to ask twice. `agy-acp` is ACP by type.
 */
export function isAgyAcpConnection(
  connection: AgyConnectionLike,
  env: NodeJS.ProcessEnv = process.env
): boolean {
  const provider = connection?.provider;
  if (typeof provider !== "string" || !AGY_PROVIDER_IDS.has(provider.toLowerCase())) return false;
  if (provider.toLowerCase() === "agy-acp") return true;
  return (
    resolveAgyTransport({ providerSpecificData: connection?.providerSpecificData }, env) === "acp"
  );
}

/**
 * A direct-API surface reached from an ACP connection.
 *
 * It carries the surface name so the log line and the response say which one
 * was refused instead of a generic "forbidden".
 */
export class AgyDirectApiBlocked extends Error {
  readonly code = "AGY_ACP_DIRECT_API_BLOCKED";
  readonly surface: string;

  constructor(surface: string) {
    super(`agy: the ${surface} surface is not available on the ACP transport`);
    this.name = "AgyDirectApiBlocked";
    this.surface = surface;
  }
}

/**
 * Refuse a Google-side surface on an ACP connection.
 *
 * Call this at the top of every function that would touch
 * `cloudcode-pa.googleapis.com` with the connection's token. On HTTP it is a
 * no-op; on ACP it throws so the caller cannot proceed, and so the failure is
 * visible in a test rather than in an operator's ban.
 */
export function assertAgyDirectApiAllowed(
  connection: AgyConnectionLike,
  surface: string,
  env: NodeJS.ProcessEnv = process.env
): void {
  if (!isAgyAcpConnection(connection, env)) return;
  throw new AgyDirectApiBlocked(surface);
}

/** A block as a boolean, for callers that branch instead of throwing. */
export function agyDirectApiBlocked(
  connection: AgyConnectionLike,
  surface: string,
  env: NodeJS.ProcessEnv = process.env
): AgyDirectApiBlocked | null {
  try {
    assertAgyDirectApiAllowed(connection, surface, env);
    return null;
  } catch (error) {
    if (error instanceof AgyDirectApiBlocked) return error;
    throw error;
  }
}
