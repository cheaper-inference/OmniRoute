/**
 * agyAcpAccounts.ts — turn a finished `agy acp --login` into a connection.
 *
 * An ACP connection holds no token: the CLI owns the sign-in, and the row only
 * says which transport to use and which account home it belongs to
 * (open-sse/services/agyTransport.ts reads `providerSpecificData.transport`,
 * agyCliPlatform.ts resolves `agyHome`). Creating one is therefore not an
 * import: there is nothing to import, and the token the CLI wrote is already
 * where it belongs, under the home the sign-in was made for.
 *
 * Kept apart from agyAuthImport.ts so the token path keeps its 409 guard: an
 * import into an ACP row is refused there (`agy_acp_uses_cli_signin`), and this
 * module refuses the reverse — a second row for an account that already exists,
 * and an ACP row for an account whose row holds an imported token.
 */
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";

import { removeCredentialHealth } from "@/lib/credentialHealth/cache";
import { getQuotaCacheState } from "@/domain/quotaCacheState";
import { retireUnreportedQuotaWindows } from "@/domain/quotaSnapshotPersistence";
import {
  createProviderConnection,
  getRawProviderConnections,
  mergeConnectionProviderSpecificData,
  updateProviderConnection,
} from "@/lib/db/providers";
import { agyAcpTierPatch } from "@omniroute/open-sse/services/agyAcpTier.ts";
import { isAgyAcpConnection } from "@omniroute/open-sse/services/agyTransport.ts";
import {
  discardAccountHome,
  findAgyBinary,
  homeIdOfAuth,
  homeOf,
  newHome,
  requiresAgySignIn,
  tokenFile,
  writeAccountToken,
} from "@omniroute/open-sse/services/agyCliPlatform.ts";

import { AgyAuthFileError, findExistingAgyConnection } from "./agyAuthImport";

async function readSignInTier(home: string, binary: string | null, connectionId?: string) {
  if (!binary || !existsSync(tokenFile(home))) return {};
  try {
    const { probeAgyAccountTier } = await import("@omniroute/open-sse/services/agyCliAcp.ts");
    const tier = await probeAgyAccountTier(binary, home, connectionId);
    return tier ? { agyTier: tier.name, agyTierId: tier.id } : {};
  } catch {
    // The sign-in succeeded. A later quota read or chat can supply the missing tier.
    return {};
  }
}

export async function syncAgyAccountTier(id: string, homeId: string, plan: unknown) {
  const tier = typeof plan === "string" ? plan.trim() : "";
  if (!homeId || !tier || tier.toLowerCase() === "unknown") return;
  await mergeConnectionProviderSpecificData(id, (current) =>
    current.agyHome === homeId ? agyAcpTierPatch(current, tier) : null
  );
}

export type CreateAgyAcpConnectionOptions = {
  /** The account home the sign-in was made for (agyCliPlatform.ts `newHome`). */
  homeId: string;
  email?: string;
  name?: string;
};

/**
 * Create the connection, or remove the sign-in's home and rethrow.
 *
 * The CLI signs in before the database records the account. A write error can
 * leave the row committed. Check whether a row still references the home before
 * removing it, and keep it when the database cannot answer.
 */
export async function persistAgyAcpConnection(
  options: CreateAgyAcpConnectionOptions,
  platform: NodeJS.Platform = process.platform
): Promise<Record<string, unknown>> {
  try {
    return await createAgyAcpConnection(options, platform);
  } catch (error) {
    await discardUnregisteredHome(options.homeId);
    throw error;
  }
}

async function discardUnregisteredHome(homeId: string) {
  const rows = await getRawProviderConnections({ provider: "agy-acp" }, undefined, undefined, [
    "provider_specific_data",
  ]).catch(() => null);
  if (rows?.every((row) => homeIdOfAuth(row) !== homeId)) discardAccountHome(homeId);
}

async function reconnectAgyAccount(
  existing: Record<string, unknown>,
  homeId: string,
  authMethod: "acp-login" | "oauth",
  tier: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const previous = (existing.providerSpecificData ?? {}) as Record<string, unknown>;
  const settings: Record<string, unknown> = {
    autoSync: true,
    ...previous,
    transport: "acp",
    clientProfile: "cli",
    agyHome: homeId,
    agyStorage: "file",
    authMethod,
    importedAt: new Date().toISOString(),
  };
  delete settings.agyTier;
  delete settings.agyTierId;
  delete settings.agyPlanType;
  delete settings.agyIsTrial;
  delete settings.agyTierLabel;
  delete settings.agyModels;
  delete settings.plan;
  delete settings.tier;
  Object.assign(settings, tier);
  const id = String(existing.id);
  const updated = await updateProviderConnection(
    id,
    {
      authType: "none",
      accessToken: null,
      refreshToken: null,
      idToken: null,
      expiresAt: null,
      tokenExpiresAt: null,
      providerSpecificData: settings,
      testStatus: "active",
      lastHealthCheckAt: null,
      lastError: null,
      lastErrorAt: null,
      lastErrorType: null,
      lastErrorSource: null,
      errorCode: null,
      rateLimitedUntil: null,
      backoffLevel: 0,
    },
    { expectedProviderSpecificData: previous }
  );
  if (!updated) {
    throw new AgyAuthFileError(
      "Connection changed during sign-in. Retry.",
      409,
      "connection_changed"
    );
  }
  removeCredentialHealth(id);
  const state = getQuotaCacheState();
  retireUnreportedQuotaWindows(id, "agy-acp", {}, state.cache.get(id) ?? null);
  state.cache.delete(id);
  state.healthyUntil.delete(id);
  return updated;
}

/**
 * Create the ACP connection for a signed-in account, or refuse with the reason.
 *
 * The email is required: without it the row cannot be matched against an
 * existing account, and two rows would silently route to the same CLI sign-in.
 */
async function createAgyAcpConnection(
  options: CreateAgyAcpConnectionOptions,
  platform: NodeJS.Platform
): Promise<Record<string, unknown>> {
  const home = homeOf(options.homeId);
  if (!home) {
    throw new AgyAuthFileError("The account home is not one OmniRoute made.", 400, "invalid_home");
  }
  const email = (options.email ?? "").trim();
  if (!email) {
    throw new AgyAuthFileError(
      "agy signed in but the stored token names no account, so the connection cannot be matched to one.",
      422,
      "identity_unverified"
    );
  }

  const existing = await findExistingAgyConnection(email);
  if (existing) {
    if (
      existing.provider === "agy-acp" &&
      existing.id &&
      homeIdOfAuth(existing) !== options.homeId &&
      requiresAgySignIn(existing, platform)
    ) {
      const tier = await readSignInTier(home, findAgyBinary(), String(existing.id));
      const updated = await reconnectAgyAccount(existing, options.homeId, "acp-login", tier);
      return { ...updated, reconnected: true };
    }
    if (
      isAgyAcpConnection({
        provider: String(existing.provider || "agy"),
        providerSpecificData: existing.providerSpecificData as Record<string, unknown>,
      })
    ) {
      throw new AgyAuthFileError(
        "This account already has an ACP connection. Use the existing connection.",
        409,
        "duplicate_account"
      );
    }
    throw new AgyAuthFileError(
      "This account has a connection that imports its token. Remove it, or switch it to the CLI transport, before adding it as an ACP account.",
      409,
      "existing_token_connection"
    );
  }

  const tier = await readSignInTier(home, findAgyBinary());
  return createSignedInAccount(options.homeId, email, options.name, "acp-login", tier);
}

function createSignedInAccount(
  homeId: string,
  email: string,
  name: string | undefined,
  authMethod: "acp-login" | "oauth",
  tier: Record<string, unknown>
) {
  return createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    name: name?.trim() || email,
    email,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      transport: "acp",
      agyHome: homeId,
      agyStorage: "file",
      clientProfile: "cli",
      autoSync: true,
      ...tier,
      authMethod,
      importedAt: new Date().toISOString(),
    },
  });
}

function validateAgyOAuthAccount(existing: Record<string, unknown> | null, email: string): void {
  if (existing && existing.provider !== "agy-acp") {
    throw new AgyAuthFileError(
      "This account is already connected through another transport.",
      409,
      "existing_token_connection"
    );
  }
  if (
    existing &&
    String(existing.email ?? "")
      .trim()
      .toLowerCase() !== email.toLowerCase()
  ) {
    throw new AgyAuthFileError(
      "Sign in with the account that owns this connection.",
      409,
      "account_mismatch"
    );
  }
}

/**
 * Persist a browser OAuth exchange for the `agy-acp` provider.
 *
 * The ACP executor always spawns `agy` in the connection's home, so an OAuth
 * token kept only in the database reaches nothing: the token has to land where
 * the CLI reads it (`tokenFile(home)`), and the row has to carry that home.
 * Existing rows are converted in place so a re-auth keeps its history; the row
 * itself stores no credential (the CLI owns the sign-in), same as a CLI login.
 */
export async function persistAgyAcpOAuthConnection(options: {
  /** Only loopback onboarding may start the CLI. */
  binary?: string | null;
  /** The exchange payload (`accessToken`/`refreshToken`/`expiresIn`/`email`). */
  tokenData: Record<string, unknown>;
  /** The email-matched (or explicitly chosen) row to convert, if any. */
  existing?: Record<string, unknown> | null;
}): Promise<Record<string, unknown>> {
  const { tokenData } = options;
  const email = typeof tokenData.email === "string" ? tokenData.email.trim() : "";
  if (!email) {
    throw new AgyAuthFileError(
      "agy signed in but the token names no account, so the connection cannot be matched to one.",
      422,
      "identity_unverified"
    );
  }

  const existing = options.existing ?? (await findExistingAgyConnection(email));
  validateAgyOAuthAccount(existing, email);

  // A fresh home leaves the current sign-in intact until the database accepts the change.
  const { id: homeId, home } = newHome();

  const expiresIn = Number(tokenData.expiresIn);
  const token = {
    access_token: String(tokenData.accessToken ?? ""),
    token_type: "Bearer",
    refresh_token: String(tokenData.refreshToken ?? ""),
    ...(Number.isFinite(expiresIn) && expiresIn > 0
      ? { expiry: new Date(Date.now() + expiresIn * 1000).toISOString(), expires_in: expiresIn }
      : {}),
  };
  try {
    writeAccountToken(home, {
      token,
      auth_method: "consumer",
      id_token_email: email,
      writer_id: randomBytes(32).toString("base64url"),
    });
    const tier = await readSignInTier(
      home,
      options.binary ?? null,
      existing?.id ? String(existing.id) : undefined
    );
    if (existing?.id) return await reconnectAgyAccount(existing, homeId, "oauth", tier);
    return await createSignedInAccount(homeId, email, String(tokenData.name ?? ""), "oauth", tier);
  } catch (error) {
    await discardUnregisteredHome(homeId);
    throw error;
  }
}
