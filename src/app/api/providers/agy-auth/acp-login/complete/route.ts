import { NextResponse } from "next/server";

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { getProviderAuditTarget } from "@/lib/compliance/providerAudit";
import { AgyAuthFileError } from "@/lib/oauth/utils/agyAuthImport";
import { persistAgyAcpConnection } from "@/lib/oauth/utils/agyAcpAccounts";
import { triggerAutoModelSync } from "@/lib/providerModels/autoModelSyncTrigger";
import { sanitizeProviderSpecificDataForResponse } from "@/lib/providers/requestDefaults";
import { AgyLoginError, finishAgyLogin } from "@omniroute/open-sse/services/agyCliLogin.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { completeAgyAcpLoginSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

function sanitizeConnectionForResponse(connection: Record<string, unknown>) {
  const safe = { ...connection };
  delete safe.accessToken;
  delete safe.refreshToken;
  delete safe.idToken;
  delete safe.apiKey;
  if (safe.providerSpecificData) {
    safe.providerSpecificData = sanitizeProviderSpecificDataForResponse(safe.providerSpecificData);
  }
  return safe;
}

/**
 * `POST /api/providers/agy-auth/acp-login/complete` — hand agy the code.
 *
 * Loopback-only, same family as `/start` (routeGuard.ts). On success the CLI has
 * stored the token in the account's own home and the route creates the ACP
 * connection that points at it; the token itself never reaches this process,
 * the response, or the audit log.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const auditContext = getAuditRequestContext(request);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsedBody = validateBody(completeAgyAcpLoginSchema, body);
  if (isValidationFailure(parsedBody)) {
    return NextResponse.json({ error: parsedBody.error }, { status: 400 });
  }
  const { loginId, code, name } = parsedBody.data;

  try {
    const signedIn = await finishAgyLogin(loginId, code);
    // The helper owns the invariant: a row that is written keeps its home, a
    // refused create removes the sign-in the CLI already stored there.
    const { reconnected, ...connection } = await persistAgyAcpConnection({
      homeId: signedIn.homeId,
      email: signedIn.email,
      name,
    });

    const created = reconnected !== true;
    if (connection.isActive !== false) triggerAutoModelSync(connection, { mode: "import" });
    logAuditEvent({
      action: "provider.credentials.imported",
      actor: "admin",
      target: getProviderAuditTarget(connection),
      resourceType: "provider_credentials",
      status: "success",
      ipAddress: auditContext.ipAddress || undefined,
      requestId: auditContext.requestId,
      metadata: {
        provider: connection.provider ?? "agy-acp",
        created,
        source: "acp-login",
      },
    });

    return NextResponse.json({
      connection: sanitizeConnectionForResponse(connection),
      created,
    });
  } catch (error) {
    if (error instanceof AgyLoginError || error instanceof AgyAuthFileError) {
      // Sanitized like the generic branch: the message is ours today, but this
      // is the last place that can guarantee it (Hard Rule 12).
      return NextResponse.json(
        { error: sanitizeErrorMessage(error), code: error.code },
        { status: error.status }
      );
    }
    return NextResponse.json(
      {
        error: sanitizeErrorMessage(error) || "The agy sign-in could not be completed.",
        code: "agy_login_failed",
      },
      { status: 500 }
    );
  }
}
