import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";

/** Family/configuration refusals before callback entry prove no upstream edit was submitted. */
export async function runImageEditWithProxy<T>(proxy: unknown, edit: () => Promise<T>) {
  let entered = false;
  try {
    return (await runWithProxyContext(
      proxy,
      () => {
        entered = true;
        return edit();
      },
      // A paid edit may complete even when an independent reachability probe fails.
      { noFastFail: true }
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
