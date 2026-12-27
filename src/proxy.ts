import type { NextRequest } from "next/server";
import { runAuthzPipeline } from "./server/authz/pipeline";
import { headlessGateResponse } from "./lib/system/headless";
import { quotaPanelGateResponse } from "./server/selfService/panelRoute";
import { AUTHZ_HEADER_AUTH_KIND, AUTHZ_HEADER_ROUTE_CLASS } from "./server/authz/headers";
import { APP_CONFIG } from "./shared/constants/appConfig";
import { OMNIROUTE_RESPONSE_HEADERS } from "./shared/constants/headers";
import { isRequireApiKeyEnabled } from "./shared/utils/featureFlags";

// #10627: the proxy runs in its own Next.js runtime and never executes
// instrumentation-node.ts's startup warm-ups, so its FIRST request used to
// trigger a cold `import("@/lib/db/settings")` → native SQLite driver load ON
// the request path. If that addon hangs (see driverFactory's #10627 probe),
// every proxied request stalled indefinitely with 0 bytes and no logs.
// Warm the settings cache here at boot instead: a driver failure now surfaces
// as a logged startup error, and real requests start with a hot cache.
// Fire-and-forget — never blocks proxy initialization, never rejects the
// module (mirrors the `void warmModelCatalogCache()` pattern in
// instrumentation-node.ts).
void import("./lib/db/readCache")
  .then(({ getCachedSettings }) => getCachedSettings())
  .catch((err: unknown) => {
    console.error(
      "[proxy] DB settings warm failed; requests will use default limits:",
      err instanceof Error ? err.message : err
    );
  });

/**
 * The answer to an admitted client API request names the build, also when the route never gets
 * to set its own headers (a stream whose 200 opens before the handler settles). Refusals and
 * preflights leave as the pipeline wrote them, and so does the answer to an anonymous caller
 * while an API key is required (the WebSocket handshake is admitted that way).
 */
function answerNamesBuild(response: Response): boolean {
  const { headers } = response;
  // Set by NextResponse.next(): the request goes on to its route.
  if (headers.get("x-middleware-next") !== "1") return false;
  if (headers.get(AUTHZ_HEADER_ROUTE_CLASS) !== "CLIENT_API") return false;
  // The subject the pipeline stamped on the request it forwards, never the one the caller sent.
  const subjectKind = headers.get(`x-middleware-request-${AUTHZ_HEADER_AUTH_KIND}`);
  const identified = subjectKind !== null && subjectKind !== "anonymous";
  return identified || !isRequireApiKeyEnabled();
}

export async function proxy(request: NextRequest) {
  // Headless mode (R0.1, OMNIROUTE_HEADLESS=1): dashboard pages answer 404 JSON
  // before the pipeline runs; every other route is untouched. See
  // src/lib/system/headless.ts and docs/guides/HEADLESS.md.
  const headlessResponse = headlessGateResponse(request.nextUrl.pathname);
  if (headlessResponse) return headlessResponse;
  // Self-service quota page: while QUOTA_SELF_PANEL is off or the provider is unknown,
  // /quota/<provider> is answered with a 404 here, before rendering starts, so the status is
  // a real 404 (the root loading.tsx would otherwise stream a 200 first).
  const panelGate = quotaPanelGateResponse(request);
  if (panelGate) return panelGate;
  const response = await runAuthzPipeline(request, { enforce: true });
  if (answerNamesBuild(response)) {
    response.headers.set(OMNIROUTE_RESPONSE_HEADERS.version, APP_CONFIG.version);
  }
  return response;
}

// Next compiles the middleware/proxy matcher from `regexp.source` only, dropping
// path-to-regexp's default case-insensitive flag — so a lowercase literal like
// `/v1/:path*` never matches `/V1/...`, while the rewrite matcher (flag kept)
// still routes it to the handler. That skipped the authz pipeline entirely
// (GHSA-jvqc-mp9f-q936). Expressing the case-insensitivity inside a custom
// path-to-regexp group (`([vV]1)`) survives the flag-drop because it needs no
// flag. Keep these in sync with the client-API aliases in
// next.config.mjs rewrites and src/server/authz/classify.ts.
export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/home",
    "/home/:path*",
    "/api/:path*",
    "/:v1seg([vV]1)/:path*",
    "/:v1seg([vV]1)",
    "/:v1betaseg([vV]1[bB][eE][tT][aA])/:path*",
    "/:v1betaseg([vV]1[bB][eE][tT][aA])",
    "/:chatseg([cC][hH][aA][tT])/:path*",
    "/:respseg([rR][eE][sS][pP][oO][nN][sS][eE][sS])/:path*",
    "/:respseg([rR][eE][sS][pP][oO][nN][sS][eE][sS])",
    "/:codexseg([cC][oO][dD][eE][xX])/:path*",
    "/:codexseg([cC][oO][dD][eE][xX])",
    "/:modelsseg([mM][oO][dD][eE][lL][sS])",
    "/:a2aseg([aA]2[aA])/:path*",
    "/:a2aseg([aA]2[aA])",
    "/:connectseg([cC][oO][nN][nN][eE][cC][tT])/:path*",
    "/:connectseg([cC][oO][nN][nN][eE][cC][tT])",
    "/:quotaseg([qQ][uU][oO][tT][aA])/:path*",
    "/:quotaseg([qQ][uU][oO][tT][aA])",
    // CLIProxyAPI management compatibility (/v0/management/* → /api/v0/management/*).
    // Without this entry the rewrite would reach the handler with no authz pipeline run,
    // so the trusted x-omniroute-auth-* stamps would not be stripped from the request.
    "/:v0seg([vV]0)/:path*",
    // Quota-tracker embed (/embed/quota, #4888): framed by allowlisted origins, so it needs the
    // pipeline's session classification, Host/DNS-rebinding defense and local/remote stamp.
    "/embed/:path*",
    "/grok-bridge/:nonce([A-Za-z0-9_-]{22})/mcp",
  ],
};
