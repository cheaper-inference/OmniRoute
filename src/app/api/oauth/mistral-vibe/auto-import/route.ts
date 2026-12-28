import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { runWithProxyContextOrDirect } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { NextResponse } from "next/server";
import { z } from "zod";

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { syncToCloud } from "@/lib/cloudSync";
import {
  buildOAuthConnectionCreatePayload,
  buildOAuthTokenUpdate,
  OAUTH_RELOGIN_UPDATE_OPTS,
  safeEqual,
} from "@/lib/oauth/connectionPersistence";
import { mistralVibe } from "@/lib/oauth/providers/mistral-vibe";
import { readVibeEnvImport, resolveVibeEnvPath } from "@/lib/oauth/utils/vibeAuthImport";
import { triggerAutoModelSync } from "@/lib/providerModels/autoModelSyncTrigger";
import {
  createProviderConnection,
  getProviderConnections,
  isCloudEnabled,
  resolveProxyForProvider,
  updateProviderConnection,
} from "@/models";
import { getConsistentMachineId } from "@/shared/utils/machineId";

const PROVIDER = "mistral-vibe";

const autoImportBodySchema = z
  .object({
    connectionId: z.string().trim().min(1).max(200).optional(),
  })
  .strict();

async function syncToCloudIfEnabled(): Promise<void> {
  try {
    const cloudEnabled = await isCloudEnabled();
    if (!cloudEnabled) return;
    const machineId = await getConsistentMachineId();
    await syncToCloud(machineId);
  } catch (error) {
    console.error("Error syncing to cloud after Mistral Vibe auto-import:", error);
  }
}

async function parseAutoImportBody(
  request: Request
): Promise<{ connectionId?: string } | { errorResponse: NextResponse }> {
  const rawText = await request.text().catch(() => "");
  if (!rawText.trim()) return {};
  let rawJson: unknown;
  try {
    rawJson = JSON.parse(rawText);
  } catch {
    return {
      errorResponse: NextResponse.json(
        { success: false, error: "Invalid JSON request body." },
        { status: 400 }
      ),
    };
  }
  const parsedBody = autoImportBodySchema.safeParse(rawJson);
  if (!parsedBody.success) {
    return {
      errorResponse: NextResponse.json(
        { success: false, error: "Invalid request body." },
        { status: 400 }
      ),
    };
  }
  return { connectionId: parsedBody.data.connectionId };
}

/**
 * POST /api/oauth/mistral-vibe/auto-import
 *
 * Reads `MISTRAL_API_KEY` from `$VIBE_HOME/.env` (default `~/.vibe/.env`) and
 * creates or updates a `mistral-vibe` connection server-side without returning
 * the secret to the browser.
 *
 * Gated as LOCAL_ONLY and excluded from PUBLIC `/api/oauth/` prefixes.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request, { invalidApiKeyStatus: 401 });
  if (authError) return authError;

  try {
    const bodyResult = await parseAutoImportBody(request);
    if ("errorResponse" in bodyResult) return bodyResult.errorResponse;
    const { connectionId } = bodyResult;

    const imported = readVibeEnvImport();
    if (!imported) {
      return NextResponse.json(
        {
          success: false,
          found: false,
          envPath: resolveVibeEnvPath(),
          error: "No MISTRAL_API_KEY found in $VIBE_HOME/.env.",
        },
        { status: 404 }
      );
    }

    const proxy = await resolveProxyForProvider(PROVIDER);
    const tokenData = await runWithProxyContextOrDirect(proxy, () =>
      mistralVibe.importToken(imported.apiKey, { vibeKeySource: "env-import" })
    );

    const tokenPayload: Record<string, unknown> = {
      ...tokenData,
      name: tokenData.displayName || "Mistral Vibe CLI",
    };

    const existing = await getProviderConnections({ provider: PROVIDER });
    const match = existing.find((c: Record<string, unknown>) => {
      if (typeof c.id === "string" && connectionId && safeEqual(c.id, connectionId)) return true;
      if (c.authType !== "oauth") return false;
      return typeof c.accessToken === "string" && safeEqual(c.accessToken, tokenData.accessToken);
    });

    const matchId = typeof match?.id === "string" ? match.id : null;
    const connection = matchId
      ? await updateProviderConnection(
          matchId,
          { ...buildOAuthTokenUpdate(tokenPayload, null, match), isActive: true },
          OAUTH_RELOGIN_UPDATE_OPTS
        )
      : await createProviderConnection(
          buildOAuthConnectionCreatePayload(PROVIDER, tokenPayload, null)
        );

    triggerAutoModelSync(connection);
    await syncToCloudIfEnabled();

    return NextResponse.json({
      success: true,
      found: true,
      imported: true,
      envPath: imported.envPath,
      connection: {
        id: connection.id,
        provider: connection.provider,
        displayName: connection.displayName || connection.name || tokenPayload.name,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
      },
      { status: 500 }
    );
  }
}
