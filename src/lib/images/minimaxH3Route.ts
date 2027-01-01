import { z } from "zod";
import {
  requestMinimaxH3,
  type H3ErrorBody,
  type H3Failure,
  type H3Stream,
  type H3Success,
} from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3.ts";
import {
  isMinimaxH3,
  type H3Input,
} from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import { saveImageErrorResult } from "@omniroute/open-sse/handlers/imageResult.ts";
import { checkTokenLimits } from "@omniroute/open-sse/services/tokenLimitCounter.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { runCommittedWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import {
  unusableCredentialsResponse,
  type ScopedApiKeyPolicy,
} from "@/app/api/v1/_shared/keyScopedRoute";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { isModelAllowedForKeyInfo } from "@/lib/db/apiKeys";
import { claimImageSubmission } from "@/lib/db/imageSubmission";
import { hasBlockingProxyAssignment } from "@/lib/db/proxies";
import { resolveProxyForConnection } from "@/lib/db/settings";
import {
  runWithCallLogApiKeyContext,
  toCallLogApiKeyContext,
} from "@/lib/usage/callLogApiKeyContext";
import {
  imageRequestBill,
  runImageRequestWithAccounting,
} from "@/lib/usage/imageRequestAccounting";
import { checkMeteredBudgetForProvider } from "@/lib/usage/meteredBudgetPolicy";
import { budgetRulesUnavailableResponse } from "@/lib/usage/budgetRuleLimits";
import { isMediaServiceEnabled } from "@/shared/constants/serviceKinds";
import { generateRequestId } from "@/shared/utils/requestId";
import { authorizeRequiredApiKeyStream } from "@/shared/utils/requiredApiKeyTransport";
import {
  clearRecoveredProviderState,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth";
import { imageQuotaPreflightOptions } from "@/sse/services/imageQuotaSelectionPolicy";

const selectedAccount = z.object({
  provider: z.string().optional(),
  connectionId: z.string().optional(),
  apiKey: z.string().min(1).nullish(),
  accessToken: z.string().min(1).nullish(),
  providerSpecificData: z.unknown().optional(),
});

type RouteInput = H3Input & {
  request: Request;
  provider: string;
  startTime: number;
  scope: Pick<ScopedApiKeyPolicy, "policy" | "allowedConnections">;
};

function rejectRetry(status: number, error: string, code?: string, body?: H3ErrorBody) {
  // Keep the existing machine-readable subscription codes for OpenAI SDK callers.
  const plan = code === "2056" || code === "2067" || code === "2068";
  const response = body
    ? Response.json(plan ? { ...body, error: { ...body.error, code: `minimax_${code}` } } : body, {
        status,
      })
    : errorResponse(status, error, code ? { code } : undefined);
  // Clients such as the OpenAI SDK otherwise automatically replay 409/429/5xx.
  response.headers.set("x-should-retry", "false");
  response.headers.set("cache-control", "no-store");
  return response;
}

function reserve(request: Request, caller: string): H3Failure | null {
  try {
    if (claimImageSubmission(caller, request.headers)) return null;
    return {
      success: false,
      status: 409,
      code: "image_duplicate",
      error: "This H3 request has already been submitted",
    };
  } catch {
    return {
      success: false,
      status: 503,
      code: "image_submission_unavailable",
      error: "Could not reserve the H3 request",
    };
  }
}

async function checkKeyAccess({ provider, model, scope }: RouteInput) {
  const key = scope.policy.apiKeyInfo;
  if (key?.allowedEndpoints?.length && !key.allowedEndpoints.includes("images")) {
    return errorResponse(403, "Images are not allowed for this API key");
  }
  if (
    key &&
    !(await isModelAllowedForKeyInfo(
      {
        ...key,
        modelAccessMode: key.modelAccessMode ?? (key.allowedModels?.length ? "restricted" : "all"),
      },
      `${provider}/${model}`
    ))
  ) {
    return errorResponse(403, "Image model is not allowed for this API key");
  }
  if (key?.id) {
    const budget = checkMeteredBudgetForProvider(key.id, provider);
    if (budget.budgetUnavailable) return budgetRulesUnavailableResponse();
    if (!budget.allowed || checkTokenLimits(key.id, provider, model)) {
      return errorResponse(429, "Image request quota exceeded");
    }
  }
}

async function selectAccount(input: RouteInput) {
  const denied = await checkKeyAccess(input);
  if (denied) return denied;
  const {
    provider,
    model,
    scope: { allowedConnections },
  } = input;
  const selected = await getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    allowedConnections,
    model,
    imageQuotaPreflightOptions(provider)
  );
  const rejection = unusableCredentialsResponse(provider, selected);
  if (rejection) return rejection;
  const account = selectedAccount.safeParse(selected).data;
  if (!account || !(account.apiKey || account.accessToken)) {
    return errorResponse(400, "No MiniMax image credentials available");
  }
  if (
    (account.provider && account.provider !== provider) ||
    (allowedConnections &&
      (!account.connectionId || !allowedConnections.includes(account.connectionId))) ||
    !isMediaServiceEnabled(account.providerSpecificData, "image")
  ) {
    return errorResponse(403, "MiniMax image connection is not available to this API key");
  }
  return { account, selected };
}

async function submit(input: RouteInput, account: z.infer<typeof selectedAccount>) {
  const { provider, model, operation, body, files, request, scope } = input;
  const proxyInfo = account.connectionId
    ? await resolveProxyForConnection(account.connectionId, scope.policy.apiKeyInfo?.id)
    : null;
  // A dead pool can resolve to direct. Check before claiming a submission;
  // the assignment guard respects an explicit connection or global proxy off.
  if (
    account.connectionId &&
    !proxyInfo?.proxy &&
    hasBlockingProxyAssignment(account.connectionId, provider) &&
    process.env.PROXY_FAIL_OPEN?.trim().toLowerCase() !== "true"
  ) {
    throw new Error("The assigned H3 proxy is unavailable");
  }
  return runCommittedWithProxyContext(proxyInfo?.proxy ?? null, () =>
    requestMinimaxH3({
      provider,
      model,
      operation,
      body,
      files,
      credentials: {
        apiKey: account.apiKey ?? undefined,
        accessToken: account.accessToken ?? undefined,
      },
      signal: request.signal,
      beforeSubmit: () => reserve(request, scope.policy.apiKeyInfo?.id || "local"),
    })
  );
}

/**
 * A refused or cut job may still cost quota upstream, so the request log must show it.
 * Refusals before dispatch (duplicate id, failed reservation) carry no submission state.
 */
function logFailure(
  { provider, model, operation, startTime, scope }: RouteInput,
  account: z.infer<typeof selectedAccount>,
  failure: H3Failure
) {
  if (!failure.submissionState) return;
  runWithCallLogApiKeyContext(toCallLogApiKeyContext(scope.policy.apiKeyInfo, account), () =>
    saveImageErrorResult({
      provider,
      model,
      status: failure.status,
      startTime,
      error: failure.error,
      metadataError: failure.error,
      path: `/v1/images/${operation}`,
    })
  );
}

function streamResponse(
  result: H3Stream,
  headers: Headers,
  requestId: string,
  settle: (images: H3Success, completed: boolean) => Promise<number | null>,
  onFailure: (failure: H3Failure) => void
) {
  headers.set("content-type", "text/event-stream; charset=utf-8");
  headers.set("x-accel-buffering", "no");
  headers.set("x-omniroute-cost-status", "unknown");
  headers.set("x-omniroute-request-id", requestId);
  // Settlement runs once, even when downstream cancellation skips flush.
  const settled = result.settlement
    .then(async ({ billable, completed }) => {
      if (billable) return settle(billable, completed);
      const outcome = await result.done;
      if (outcome.success === false) onFailure(outcome);
    })
    .catch(() => {
      console.error("[MiniMax H3] Image stream did not finalize");
    });
  return new Response(
    result.stream.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        async flush() {
          await settled;
        },
      })
    ),
    { headers }
  );
}

/**
 * Direct H3 requests own their entire batch and stream. They never enter the
 * single-image fan-out pool or the account/combination fallback loops.
 */
export async function serveMinimaxH3(input: RouteInput): Promise<Response> {
  const { request, provider, model, operation, startTime, scope } = input;
  if (!isMinimaxH3(provider, model)) return errorResponse(400, "Expected a MiniMax H3 image model");
  if (request.signal.aborted) return rejectRetry(499, "Request cancelled");
  const selection = await selectAccount(input);
  if (selection instanceof Response) return selection;
  const { account, selected } = selection;
  const apiKeyInfo = scope.policy.apiKeyInfo;
  const requestId = generateRequestId();
  const accounting = {
    endpoint: `/v1/images/${operation}`,
    provider,
    model,
    startTime,
    requestId,
    credentials: { connectionId: account.connectionId },
    apiKeyInfo,
    retainImageCount: true,
  };
  const transportRejection = await authorizeRequiredApiKeyStream(request.signal);
  if (transportRejection) return transportRejection;
  const settle = async (result: H3Success, completed: boolean) => {
    let costUsd: number | null = null;
    try {
      await runImageRequestWithAccounting(accounting, async () => result);
      costUsd = imageRequestBill(result)?.costUsd ?? null;
      if (completed) await clearRecoveredProviderState(selected);
    } catch {
      // A local write failure must not cause a second paid generation.
      console.error("[MiniMax H3] Could not finalize request accounting");
    }
    return costUsd;
  };

  try {
    const result = await submit(input, account);
    if (result.success === false) {
      logFailure(input, account, result);
      return rejectRetry(result.status, result.error, result.code, result.body);
    }
    const headers = new Headers({ "cache-control": "no-store", "x-should-retry": "false" });
    if ("stream" in result) {
      return streamResponse(result, headers, requestId, settle, (failure) =>
        logFailure(input, account, failure)
      );
    }
    const costUsd = await settle(result, true);
    attachOmniRouteMetaHeaders(headers, {
      provider,
      model: `${provider}/${model}`,
      costUsd,
      latencyMs: Date.now() - startTime,
      requestId: imageRequestBill(result)?.requestId || requestId,
    });
    if (costUsd === null) headers.delete("X-OmniRoute-Response-Cost");
    headers.set("X-OmniRoute-Cost-Status", costUsd === null ? "unknown" : "known");
    return Response.json(result.data, { headers });
  } catch {
    return rejectRetry(
      request.signal.aborted ? 499 : 502,
      "MiniMax H3 request could not be completed"
    );
  }
}
