import { resolveVibeAcpBinary } from "@omniroute/open-sse/services/mistralVibeBinary.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { isRegisteredFeatureFlagEnabled } from "@omniroute/open-sse/utils/registeredFeatureFlag.ts";
import { NextResponse } from "next/server";

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { readVibeEnvImport, resolveVibeEnvPath } from "@/lib/oauth/utils/vibeAuthImport";
import { getCliRuntimeStatus } from "@/shared/services/cliRuntime";

export const runtime = "nodejs";

/**
 * GET /api/providers/mistral-vibe/runtime-status
 *
 * Credential-free diagnostic for the Mistral Vibe provider card & modal:
 * reports whether `vibe` / `vibe-acp` is runnable on this host, whether
 * `$VIBE_HOME/.env` contains a `MISTRAL_API_KEY`, and whether the opt-in
 * `MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED` flag is turned on.
 *
 * Never returns the API key itself.
 */
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request, { invalidApiKeyStatus: 401 });
  if (authError) return authError;

  try {
    const cliRuntime = await getCliRuntimeStatus("mistral-vibe");
    const envPath = resolveVibeEnvPath();
    let hasLocalEnvKey = false;
    try {
      hasLocalEnvKey = readVibeEnvImport() !== null;
    } catch {
      hasLocalEnvKey = false;
    }

    return NextResponse.json(
      {
        installed: cliRuntime.installed,
        runnable: cliRuntime.runnable,
        command: cliRuntime.command,
        commandPath: cliRuntime.commandPath,
        acpBinary: resolveVibeAcpBinary(),
        hasLocalEnvKey,
        envPath,
        httpCallSourceFlagEnabled: isRegisteredFeatureFlagEnabled(
          "MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED"
        ),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      {
        installed: false,
        runnable: false,
        hasLocalEnvKey: false,
        error: sanitizeErrorMessage(error),
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
