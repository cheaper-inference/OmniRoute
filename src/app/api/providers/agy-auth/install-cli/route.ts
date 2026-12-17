import { NextResponse } from "next/server";

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  AGY_ALLOW_INSTALL_ENV,
  AGY_INSTALL_URL,
  ensureAgyBinary,
  getOfficialAgyInstallCommand,
  installAgyBinaryExplicit,
  isAgyAdminInstallEnabled,
} from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { installAgyCliSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

/**
 * `GET /api/providers/agy-auth/install-cli` — check host `agy` binary state and manual install instructions.
 */
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const binaryPath = await ensureAgyBinary();
  return NextResponse.json({
    installed: Boolean(binaryPath),
    binaryPath,
    installEnabled: isAgyAdminInstallEnabled(),
    installCommand: getOfficialAgyInstallCommand(),
    installUrl: AGY_INSTALL_URL,
  });
}

/**
 * `POST /api/providers/agy-auth/install-cli` — explicit opt-in installation of the official `agy` CLI.
 *
 * Loopback-only and requires both management auth and `OMNIROUTE_AGY_ALLOW_INSTALL=true`.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let body: unknown = null;
  try {
    const text = await request.text();
    body = text.trim() ? JSON.parse(text) : {};
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = validateBody(installAgyCliSchema, body);
  if (isValidationFailure(parsed)) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const installCommand = getOfficialAgyInstallCommand();
  if (!isAgyAdminInstallEnabled()) {
    return NextResponse.json(
      {
        error: `Automatic agy CLI installation is disabled. Install it manually (${installCommand}) or set ${AGY_ALLOW_INSTALL_ENV}=true.`,
        code: "agy_install_disabled",
        installEnabled: false,
        installCommand,
        installUrl: AGY_INSTALL_URL,
      },
      { status: 403 }
    );
  }

  try {
    const binaryPath = await installAgyBinaryExplicit();
    return NextResponse.json({
      installed: true,
      binaryPath,
      installCommand,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: sanitizeErrorMessage(error),
        code: "agy_install_failed",
      },
      { status: 502 }
    );
  }
}
