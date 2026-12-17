import { NextResponse } from "next/server";

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { AgyLoginError, startAgyLogin } from "@omniroute/open-sse/services/agyCliLogin.ts";
import {
  AGY_INSTALL_URL,
  getOfficialAgyInstallCommand,
  isAgyAdminInstallEnabled,
} from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { startAgyAcpLoginSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

/**
 * `POST /api/providers/agy-auth/acp-login/start` — open a CLI sign-in.
 *
 * Loopback-only (routeGuard.ts): this spawns `agy acp --login` and keeps the
 * process alive until the code comes back. The response carries the Google link
 * to open; nothing of it is logged, and the process holds no account state
 * until the sign-in completes.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  // Body is optional: the account name can be given at either step.
  let body: unknown = {};
  try {
    const text = await request.text();
    if (text.trim()) body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsedBody = validateBody(startAgyAcpLoginSchema, body);
  if (isValidationFailure(parsedBody)) {
    return NextResponse.json({ error: parsedBody.error }, { status: 400 });
  }

  try {
    const { loginId, url } = await startAgyLogin();
    return NextResponse.json({ loginId, url });
  } catch (error) {
    if (error instanceof AgyLoginError) {
      // Round-tripped through the sanitizer even though this message is ours:
      // the route is the last place that can guarantee it (Hard Rule 12).
      return NextResponse.json(
        {
          error: sanitizeErrorMessage(error),
          code: error.code,
          ...(error.code === "agy_not_found"
            ? {
                installCommand: getOfficialAgyInstallCommand(),
                installUrl: AGY_INSTALL_URL,
                installEnabled: isAgyAdminInstallEnabled(),
              }
            : {}),
        },
        { status: error.status }
      );
    }
    return NextResponse.json(
      { error: "Could not start the agy sign-in.", code: "agy_login_failed" },
      { status: 500 }
    );
  }
}
