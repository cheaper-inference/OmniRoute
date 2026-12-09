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
import { createProviderConnection, getRawProviderConnections } from "@/lib/db/providers";
import { isAgyAcpConnection } from "@omniroute/open-sse/services/agyTransport.ts";
import {
  discardAccountHome,
  homeIdOfAuth,
  homeOf,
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
 * The CLI already signed in under this home. The insert can commit before
 * priority updates finish, so check the live database before removing it.
 * Preserve the home if the database cannot confirm that it is unreferenced.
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
