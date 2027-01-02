import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSettings, updateSettings } from "@/lib/db/settings";
import { isOidcPasswordLoginDisabled } from "@/lib/auth/oidcPasswordGate";
import { getPasskeyLoginState } from "@/lib/auth/passkeyMode";
import { isHostOperatorRequest } from "@/server/auth/loginPeer";
import {
  ensurePersistentManagementPasswordHash,
  getStoredManagementPassword,
  hasManagementPasswordConfigured,
  hashManagementPassword,
  isKnownInsecureManagementPassword,
  isStoredManagementPasswordKnownInsecure,
  verifyManagementPassword,
} from "@/lib/auth/managementPassword";
import { consumeBootstrapToken } from "@/lib/auth/bootstrapToken";
import { createErrorResponse } from "@/lib/api/errorResponse";
import {
  requireOperatorCredential,
  type OperatorCredentialKind,
} from "@/lib/api/operatorCredential";
import { deriveSettingsAuditActor, emitSettingsFailureAudit } from "@/lib/api/settingsAudit";
import { readCallerSession, renewCallerSession } from "@/server/auth/callerSession";
import { BOOTSTRAP_TOKEN_HEADER } from "@/server/authz/headers";
import {
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
  DASHBOARD_SESSION_COOKIE,
  SESSIONS_VALID_AFTER_SETTING,
} from "@/shared/utils/dashboardSessionToken";
import { getNodeRuntimeSupport } from "@/shared/utils/nodeRuntimeSupport.ts";
import { updateRequireLoginSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

/**
 * 403 for API keys of any scope and `oma_` access tokens. Whoever sets the password owns the
 * dashboard — and a dashboard session passes every operator-only boundary (sync tokens,
 * credential export) that refuses the same machine credential directly.
 */
const LOGIN_SETTINGS_FORBIDDEN_MESSAGE =
  "Changing login settings requires a signed-in dashboard session or the local CLI; API keys and access tokens cannot set the management password or toggle the login requirement.";

// next/headers has no request scope outside a request; tests swap the store here, as with
// authRouteInternals in the login route.
export const requireLoginRouteInternals = {
  getCookieStore: cookies,
};

async function checkSessionAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await requireLoginRouteInternals.getCookieStore();
    const token = cookieStore.get(DASHBOARD_SESSION_COOKIE)?.value;
    return (await verifyDashboardSessionToken(token, getDashboardJwtSecret())) !== null;
  } catch {
    return false;
  }
}

// Node.js compatibility check — reflect the supported secure runtime floors used by CLI/CI.
function getNodeCompatibility() {
  const { nodeVersion, nodeCompatible } = getNodeRuntimeSupport();
  return { nodeVersion, nodeCompatible };
}

function hasConfiguredPassword(settings: Record<string, unknown>) {
  return hasManagementPasswordConfigured(settings);
}

function isBootstrapSecurityWindow(settings: Record<string, unknown>) {
  return !hasConfiguredPassword(settings);
}

/**
 * True when the management password in force is the well-known default password (CHANGEME):
 * either the stored hash matches it, or nothing is stored yet and INITIAL_PASSWORD is the
 * placeholder.
 * The onboarding wizard uses it to ask for a real password instead of "already set".
 * @param settings - current settings
 * @returns whether the password is still the well-known default
 */
async function isPasswordStillDefault(settings: Record<string, unknown>): Promise<boolean> {
  const stored = getStoredManagementPassword(settings);
  if (stored) return isStoredManagementPasswordKnownInsecure(stored);
  const initial = process.env.INITIAL_PASSWORD;
  return typeof initial === "string" && isKnownInsecureManagementPassword(initial);
}

/**
 * GET /api/settings/require-login — login state for the login page and the onboarding wizard.
 *
 * When settings cannot be read it still answers 200 with fail-closed values (`requireLogin` and
 * `hasPassword` true) and sets `settingsUnavailable: true`, so a caller can tell that this
 * `hasPassword` is not a real reading (#19211).
 *
 * @returns the login-settings JSON response
 */
export async function GET(request?: Request) {
  const nodeInfo = getNodeCompatibility();
  try {
    const settings = await getSettings();
    const requireLogin = settings.requireLogin !== false;
    const authenticated = await checkSessionAuthenticated();
    const hasPassword = hasManagementPasswordConfigured(settings);
    const setupComplete = !!settings.setupComplete;
    // This GET is public and CORS-relaxed (src/shared/constants/publicApiRoutes.ts), so only a
    // signed-in dashboard session learns whether the well-known default password (CHANGEME) is
    // still in force. The wizard reads it after login; everyone else always gets false.
    const passwordIsDefault =
      authenticated && hasPassword ? await isPasswordStillDefault(settings) : false;
    const oidcEnabled = !!settings.oidcEnabled;
    const oidcDisablePasswordLogin = isOidcPasswordLoginDisabled(settings);
    // Booleans only. No passkey count and no credential id. A missing request
    // cannot be proved loopback, so passkey-only hides the password form.
    let passkeyAvailable = false;
    let passwordLoginAllowed = true;
    try {
      const passkeyState = await getPasskeyLoginState();
      passkeyAvailable = passkeyState.available;
      const hostRecovery = Boolean(request && isHostOperatorRequest(request));
      passwordLoginAllowed = !(passkeyState.effectiveMode === "only" && !hostRecovery);
    } catch (error) {
      console.error(
        "[API] Passkey login state unavailable:",
        error instanceof Error ? error.name : "unknown"
      );
    }
    return NextResponse.json({
      authenticated,
      requireLogin,
      hasPassword,
      passwordIsDefault,
      setupComplete,
      oidcEnabled,
      oidcDisablePasswordLogin,
      passkeyAvailable,
      passwordLoginAllowed,
      ...nodeInfo,
    });
  } catch (error) {
    console.error("[API] Error fetching require-login settings:", error);
    return NextResponse.json(
      {
        authenticated: false,
        requireLogin: true,
        hasPassword: true,
        // The fail-safe values above are not a real reading; the onboarding wizard must not
        // treat this `hasPassword` as a configured password (#19211).
        settingsUnavailable: true,
        setupComplete: true,
        oidcEnabled: false,
        oidcDisablePasswordLogin: false,
        passkeyAvailable: false,
        passwordLoginAllowed: true,
        ...nodeInfo,
      },
      { status: 200 }
    );
  }
}

type LoginSettingsWriter = { operator: OperatorCredentialKind | null } | { response: Response };

/**
 * Who may write. Inside the bootstrap window (no password configured yet) the first-run path
 * stays open exactly as before (`operator: null`). Outside it, only an operator credential —
 * dashboard session, local CLI, open instance — may change login settings; machine
 * credentials get 403 and an audit row, and a missing credential keeps the historical 401.
 */
async function authorizeLoginSettingsWrite(
  request: Request,
  settings: Record<string, unknown>
): Promise<LoginSettingsWriter> {
  if (isBootstrapSecurityWindow(settings)) return { operator: null };

  const verdict = await requireOperatorCredential(request, {
    forbiddenMessage: LOGIN_SETTINGS_FORBIDDEN_MESSAGE,
  });
  if (verdict.ok === false) {
    if (verdict.response.status === 401) {
      return { response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
    }
    if (verdict.response.status === 403) {
      const actor = await deriveSettingsAuditActor(request);
      emitSettingsFailureAudit(request, actor, "OPERATOR_REQUIRED", []);
    }
    return { response: verdict.response };
  }
  return { operator: verdict.operator };
}

/**
 * The login settings of this request that need the current password. Turning login off counts:
 * with login off, a new password is accepted without the current one.
 */
function loginSettingsNeedingPassword(
  settings: Record<string, unknown>,
  body: { requireLogin?: boolean; password?: string }
): string[] {
  const keys: string[] = [];
  if (body.password) keys.push("password");
  if (body.requireLogin === false && settings.requireLogin !== false) keys.push("requireLogin");
  return keys;
}

/**
 * A dashboard session must prove it knows the current password before replacing it or turning
 * login off, so a copied cookie cannot lock the operator out. Recovery path, deliberately without
 * `currentPassword`: (1) the bootstrap window — no password exists yet (`operator` is null);
 * (2) the machine-bound local CLI and an instance with login disabled — both are bound to the
 * host that already owns the data directory, which is how a forgotten password is reset.
 */
async function rejectLoginChangeWithoutReauth(
  request: Request,
  operator: OperatorCredentialKind | null,
  settings: Record<string, unknown>,
  body: { requireLogin?: boolean; password?: string; currentPassword?: string }
): Promise<Response | null> {
  if (operator !== "dashboard_session") return null;
  const keys = loginSettingsNeedingPassword(settings, body);
  if (keys.length === 0) return null;
  const { currentPassword } = body;

  // Lazy-hash a plaintext / INITIAL_PASSWORD bootstrap value before verifying against it.
  const passwordState = await ensurePersistentManagementPasswordHash({
    settings,
    source: "settings.require_login_password_change",
  });
  const storedHash = getStoredManagementPassword(passwordState.settings);
  const reason = !currentPassword
    ? "PASSWORD_REQUIRED"
    : (await verifyManagementPassword(currentPassword, storedHash))
      ? null
      : "PASSWORD_MISMATCH";
  if (!reason) return null;

  emitSettingsFailureAudit(request, "dashboard", reason, keys);
  return createErrorResponse({
    status: 403,
    message:
      reason === "PASSWORD_REQUIRED"
        ? "currentPassword is required to change the management password or turn login off"
        : "Invalid current password",
    type: "invalid_request",
  });
}

/**
 * POST /api/settings/require-login — Set password and/or toggle requireLogin.
 * Unauthenticated writes are only allowed during the initial bootstrap window; afterwards the
 * write is operator-only and a dashboard session needs `currentPassword` to replace the password
 * or turn login off.
 */
export async function POST(request: Request) {
  const settings = await getSettings();
  const writer = await authorizeLoginSettingsWrite(request, settings);
  if ("response" in writer) return writer.response;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      },
      { status: 400 }
    );
  }

  try {
    const validation = validateBody(updateRequireLoginSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const body = validation.data;
    const { requireLogin, password } = body;

    const denied = await rejectLoginChangeWithoutReauth(request, writer.operator, settings, body);
    if (denied) return denied;

    const updates: Record<string, any> = {};

    if (typeof requireLogin === "boolean") {
      updates.requireLogin = requireLogin;
    }

    if (password) {
      const hashedPassword = await hashManagementPassword(password);
      updates.password = hashedPassword;
      // Same rule as PATCH /api/settings: a new password ends the sessions issued before it.
      updates[SESSIONS_VALID_AFTER_SETTING] = Math.floor(Date.now() / 1000);
    }
    const callerSession = password ? await readCallerSession(request) : null;

    const saved = await updateSettings(updates);
    // #14296: one-shot — a Docker/NAT-forwarded operator that authenticated
    // this write via the bootstrap token cannot replay it for a second write.
    // A no-op when the header is absent or stale (never matches).
    consumeBootstrapToken(request.headers.get(BOOTSTRAP_TOKEN_HEADER));
    const response = NextResponse.json({ success: true });
    if (callerSession) await renewCallerSession(request, response, callerSession, saved);
    return response;
  } catch (error) {
    console.error("[API] Error updating require-login settings:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update settings" },
      { status: 500 }
    );
  }
}
