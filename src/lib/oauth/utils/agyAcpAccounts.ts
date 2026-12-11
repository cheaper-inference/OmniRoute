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

import {
  createProviderConnection,
  getRawProviderConnections,
  updateProviderConnection,
} from "@/lib/db/providers";
import { isAgyAcpConnection } from "@omniroute/open-sse/services/agyTransport.ts";
import {
  discardAccountHome,
  homeIdOfAuth,
  homeOf,
  newHome,
  writeAccountToken,
} from "@omniroute/open-sse/services/agyCliPlatform.ts";

import { AgyAuthFileError, findExistingAgyConnection } from "./agyAuthImport";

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
  options: CreateAgyAcpConnectionOptions
): Promise<Record<string, unknown>> {
  try {
    return await createAgyAcpConnection(options);
  } catch (error) {
    const rows = await getRawProviderConnections({ provider: "agy-acp" }, undefined, undefined, [
      "provider_specific_data",
    ]).catch(() => null);
    if (rows?.every((row) => homeIdOfAuth(row) !== options.homeId)) {
      discardAccountHome(options.homeId);
    }
    throw error;
  }
}

/**
 * Create the ACP connection for a signed-in account, or refuse with the reason.
 *
 * The email is required: without it the row cannot be matched against an
 * existing account, and two rows would silently route to the same CLI sign-in.
 */
async function createAgyAcpConnection(
  options: CreateAgyAcpConnectionOptions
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
      isAgyAcpConnection({
        provider: String(existing.provider || "agy"),
        providerSpecificData: existing.providerSpecificData as Record<string, unknown>,
      })
    ) {
      throw new AgyAuthFileError(
        "This account already has an ACP connection. Remove it before signing it in again.",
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

  return createProviderConnection({
    provider: "agy-acp",
    // ACP connections keep every credential out of the database; the CLI signed in.
    authType: "none",
    name: options.name?.trim() || email || "Antigravity CLI (ACP)",
    email,
    isActive: true,
    providerSpecificData: {
      transport: "acp",
      agyHome: options.homeId,
      clientProfile: "cli",
      autoSync: true,
      authMethod: "acp-login",
      importedAt: new Date().toISOString(),
    },
  });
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
  /** The exchange payload (`accessToken`/`refreshToken`/`expiresIn`/`email`). */
  tokenData: Record<string, unknown>;
  /** The email-matched (or explicitly chosen) row to convert, if any. */
  existing?: Record<string, unknown> | null;
}): Promise<Record<string, unknown>> {
  const { tokenData, existing } = options;
  const email = String(tokenData.email ?? "").trim();
  if (!email) {
    throw new AgyAuthFileError(
      "agy signed in but the token names no account, so the connection cannot be matched to one.",
      422,
      "identity_unverified"
    );
  }

  const existingHomeId = homeIdOfAuth(existing);
  const homeId = existingHomeId || newHome().id;
  const home = homeOf(homeId);
  if (!home) {
    throw new AgyAuthFileError("The account home is not one OmniRoute made.", 400, "invalid_home");
  }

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
  } catch (error) {
    if (!existingHomeId) discardAccountHome(homeId);
    throw error;
  }

  const settings = {
    ...((existing?.providerSpecificData as Record<string, unknown> | null | undefined) ?? {}),
    transport: "acp",
    agyHome: homeId,
    clientProfile: "cli",
    autoSync: true,
    authMethod: existing ? "oauth" : "acp-login",
  };
  try {
    if (existing?.id) {
      return await updateProviderConnection(String(existing.id), {
        authType: "none",
        accessToken: null,
        refreshToken: null,
        expiresAt: null,
        tokenExpiresAt: null,
        providerSpecificData: settings,
        testStatus: "active",
        lastError: null,
        lastErrorAt: null,
        lastErrorType: null,
        lastErrorSource: null,
        errorCode: null,
        rateLimitedUntil: null,
        backoffLevel: 0,
      });
    }
    return await createProviderConnection({
      provider: "agy-acp",
      authType: "none",
      name: String(tokenData.name ?? "").trim() || email,
      email,
      isActive: true,
      providerSpecificData: {
        ...settings,
        authMethod: "acp-login",
        importedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (!existingHomeId) discardAccountHome(homeId);
    throw error;
  }
}
