import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import {
  CREDITS_RATE_LIMIT,
  isAccountContextLimit,
  isMissingCreditsLimit,
  isShortCreditsWait,
} from "@omniroute/open-sse/executors/base/longContextAccountLimit.ts";
import {
  errorResponse,
  modelCooldownResponse,
  unavailableResponse,
} from "@omniroute/open-sse/utils/error.ts";
import { echoableModelLockStatus } from "../services/modelLockUpstreamStatus.ts";
import * as log from "../utils/logger";

type CredentialCooldownState = {
  modelNotSupported?: boolean;
  lastError?: string;
  lastErrorCode?: number | string;
  cooldownModel?: string;
  cooldownScope?: string;
  retryAfterHuman?: string;
  retryAfter?: string;
  connectionsCount?: number;
};

/**
 * The status and message of an all-cooling-down answer. A model-only lock that kept a billing-class
 * upstream status (400/402) answers with that status and message, so an earlier
 * attempt's 429 cannot hide it. A 429 lock, which is also the default when the lock kept no
 * status, leaves the attempt's own status in front.
 *
 * An attempt refused by size because its account has no credits for the 1M window does not stay in
 * front: upstream answered it with a 429, so the client still gets one if the wait is short. An
 * account that blocks extra usage keeps the size refusal: waiting would not change it.
 */
function cooldownStatusAndMessage(
  credentials: CredentialCooldownState,
  lastError: string | null,
  lastStatus: number | null
) {
  const lockStatus = Number(credentials.lastErrorCode) || null;
  // Only the billing class (400/402) is echoed; getProviderCredentials already clamps, this
  // keeps a hand-built credentials object from echoing a 401/403/5xx as a local answer.
  const echoedStatus =
    credentials.cooldownScope === "model" ? echoableModelLockStatus(lockStatus) : null;
  if (echoedStatus !== null) {
    return { status: echoedStatus, errorMsg: credentials.lastError || lastError || "Unavailable" };
  }
  if (
    lastStatus === HTTP_STATUS.BAD_REQUEST &&
    isMissingCreditsLimit(lastError) &&
    isShortCreditsWait(credentials.retryAfter)
  ) {
    // Its own reason, as today: the other account's text would be read as this one's quota.
    return { status: HTTP_STATUS.RATE_LIMITED, errorMsg: CREDITS_RATE_LIMIT };
  }
  return {
    status: lastStatus || lockStatus || HTTP_STATUS.SERVICE_UNAVAILABLE,
    errorMsg: lastError || credentials.lastError || "Unavailable",
  };
}

/** Preserve the existing cooldown diagnostics, with a specific learned-rejection response. */
export function credentialCooldownResponse(
  credentials: CredentialCooldownState,
  provider: string,
  model: string,
  lastError: string | null,
  lastStatus: number | null
) {
  if (credentials.modelNotSupported === true) {
    return errorResponse(400, "The requested model is not supported.", {
      code: "model_not_supported",
      type: "invalid_request_error",
    });
  }
  const { status, errorMsg } = cooldownStatusAndMessage(credentials, lastError, lastStatus);
  // The size refusal of the account itself: the wait is too long, or would not change it.
  if (status === HTTP_STATUS.BAD_REQUEST && isAccountContextLimit(errorMsg)) {
    return errorResponse(status, `[${provider}/${model}] ${errorMsg}`);
  }
  const cooldownModel =
    typeof credentials.cooldownModel === "string" && credentials.cooldownModel.trim().length > 0
      ? credentials.cooldownModel.trim()
      : model;

  if (credentials.cooldownScope === "model" && Number(status) === HTTP_STATUS.RATE_LIMITED) {
    log.warn(
      "CHAT",
      `[${provider}/${cooldownModel}] all credentials cooling down${
        credentials.retryAfterHuman ? ` (${credentials.retryAfterHuman})` : ""
      }`
    );
    return modelCooldownResponse({
      model: cooldownModel,
      retryAfter: credentials.retryAfter,
      retryAfterAt: typeof credentials.retryAfter === "string" ? credentials.retryAfter : null,
      credentialsCoolingCount:
        typeof credentials.connectionsCount === "number" ? credentials.connectionsCount : null,
    });
  }

  log.warn("CHAT", `[${provider}/${model}] ${errorMsg} (${credentials.retryAfterHuman})`);
  return unavailableResponse(
    status,
    `[${provider}/${model}] ${errorMsg}`,
    credentials.retryAfter,
    credentials.retryAfterHuman
  );
}

/** Preserve expired credentials and exhausted balances as distinct client-facing results. */
export function terminalCredentialResponse(
  credentials: {
    expiredStatus?: string;
    expiredCount?: number;
    closedReason?: "disabled" | "blocked";
  },
  provider: string
) {
  if (credentials.closedReason) {
    const reason =
      credentials.closedReason === "disabled"
        ? "All eligible connections are switched off in the gateway."
        : "All eligible connections are unavailable. The gateway has recorded a connection health block.";
    return errorResponse(
      HTTP_STATUS.SERVICE_UNAVAILABLE,
      "[" + provider + "] " + reason + " Check connection status in the dashboard.",
      {
        code: "provider_unavailable",
      }
    );
  }
  const status = credentials.expiredStatus || "expired";
  const count = credentials.expiredCount || 1;
  const reason =
    status === "credits_exhausted"
      ? "credits exhausted"
      : status === "banned"
        ? "banned by upstream"
        : "authentication expired";
  const message = `[${provider}] All ${count} connection(s) ${reason} — please reconnect in the dashboard`;
  log.warn("CHAT", message);
  // #12441: credits_exhausted is quota, not invalid credentials. Combo
  // dispatch treats 401 as AUTH_LEVEL skip (#8133). Surface 402 so quota
  // exhaustion follows the #1731 path instead of "authentication expired".
  const httpStatus =
    status === "credits_exhausted" ? HTTP_STATUS.PAYMENT_REQUIRED : HTTP_STATUS.UNAUTHORIZED;
  return errorResponse(httpStatus, message);
}
