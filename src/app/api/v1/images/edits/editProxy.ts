import { resolveAssignedConnectionProxy, resolveProxyForConnection } from "@/lib/db/settings";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";

/** Family/configuration refusals before callback entry prove no upstream edit was submitted. */
export async function runImageEditWithProxy<T>(
  proxy: unknown,
  edit: () => Promise<T>,
  strict = false
) {
  let entered = false;
  try {
    return (await runWithProxyContext(
      proxy,
      () => {
        entered = true;
        return edit();
      },
      // A paid edit may complete even when an independent reachability probe fails.
      { noFastFail: true, requireAssignedProxy: strict && Boolean(proxy) }
    )) as T;
  } catch {
    return {
      success: false as const,
      status: HTTP_STATUS.SERVICE_UNAVAILABLE,
      error: "Image edit proxy error",
      ...(entered ? {} : { submissionState: "not-submitted" as const }),
    };
  }
}

/** Resolution failure is a local refusal, not permission to send using a different egress. */
export async function resolveAndRunImageEditWithProxy<T>(
  connectionId: string | null | undefined,
  edit: () => Promise<T>,
  options: { apiKeyId?: string; strictComboId?: string | null } = {}
) {
  const strict = options.strictComboId !== undefined;
  if (!connectionId && !strict) return edit();
  let proxy: unknown;
  try {
    if (!connectionId?.trim()) throw new Error("Missing image edit connection");
    proxy = strict
      ? await resolveAssignedConnectionProxy(connectionId, options.apiKeyId, options.strictComboId)
      : (await resolveProxyForConnection(connectionId, options.apiKeyId)).proxy;
  } catch {
    return {
      success: false as const,
      status: HTTP_STATUS.SERVICE_UNAVAILABLE,
      error: "Image edit proxy unavailable",
      submissionState: "not-submitted" as const,
    };
  }
  return runImageEditWithProxy(proxy, edit, strict);
}
