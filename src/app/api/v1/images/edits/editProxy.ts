import {
  resolveAssignedConnectionProxyDecision,
  resolveProxyForConnection,
  type AssignedProxyDecision,
} from "@/lib/db/settings";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import * as log from "@/sse/utils/logger";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import {
  runWithDirectFetchContext,
  runWithProxyContext,
} from "@omniroute/open-sse/utils/proxyFetch.ts";

/** Family/configuration refusals before callback entry prove no upstream edit was submitted. */
export async function runImageEditWithProxy<T>(
  proxy: unknown,
  edit: () => Promise<T>,
  strict = false,
  explicitDirect = false,
  errorLabel = "Image edit"
) {
  let entered = false;
  const dispatch = () => {
    entered = true;
    return edit();
  };
  try {
    if (explicitDirect) return await runWithDirectFetchContext(dispatch);
    return (await runWithProxyContext(
      proxy,
      dispatch,
      // Scoped null can still honor the operator environment proxy, but not unrelated ambient/discovered proxies.
      // A paid edit may complete even when an independent reachability probe fails.
      { noFastFail: true, requireAssignedProxy: strict && Boolean(proxy), scopedProxyOnly: strict }
    )) as T;
  } catch (error) {
    // The callback may have started paid work. Keep its failure terminal and don't
    // expose arbitrary provider/processing detail to the client.
    if (entered)
      log.debug("IMAGE", `${errorLabel} execution error`, { detail: sanitizeErrorMessage(error) });
    return {
      success: false as const,
      status: HTTP_STATUS.SERVICE_UNAVAILABLE,
      error: `${errorLabel} ${entered ? "execution" : "proxy"} error`,
      ...(entered ? {} : { submissionState: "not-submitted" as const }),
    };
  }
}

/** Resolution failure is a local refusal, not permission to send using a different egress. */
export async function resolveAndRunImageEditWithProxy<T>(
  connectionId: string | null | undefined,
  edit: () => Promise<T>,
  options: { apiKeyId?: string; strictComboId?: string | null; errorLabel?: string } = {}
) {
  const strict = options.strictComboId !== undefined;
  if (!connectionId && !strict) return edit();
  let decision: AssignedProxyDecision;
  const errorLabel = options.errorLabel ?? "Image edit";
  try {
    if (!connectionId?.trim()) throw new Error("Missing image edit connection");
    if (strict) {
      decision = await resolveAssignedConnectionProxyDecision(
        connectionId,
        options.apiKeyId,
        options.strictComboId
      );
    } else {
      const legacy = await resolveProxyForConnection(connectionId, options.apiKeyId);
      decision = {
        proxy: legacy.proxy,
        directBy:
          "directBy" in legacy &&
          (legacy.directBy === "global-disabled" || legacy.directBy === "connection-disabled")
            ? legacy.directBy
            : undefined,
      };
    }
  } catch {
    // A thrown lookup cannot establish that an environment-only egress is authorized,
    // even for legacy native edits. A successful null lookup still honors that policy.
    return {
      success: false as const,
      status: HTTP_STATUS.SERVICE_UNAVAILABLE,
      error: `${errorLabel} proxy unavailable`,
      submissionState: "not-submitted" as const,
    };
  }
  return runImageEditWithProxy(
    decision.proxy,
    edit,
    strict,
    Boolean(decision.directBy),
    errorLabel
  );
}
