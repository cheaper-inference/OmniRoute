import {
  ancestorOriginFromHeaders,
  buildQuotaWidgetEmbedResponse,
  configuredQuotaWidgetEmbedOrigins,
  decideQuotaWidgetEmbedAccess,
  readRequestCookie,
} from "../../../../scripts/build/quotaWidgetEmbed.mjs";
import { loadQuotaWidgetEmbedSession } from "@/server/quota/loadQuotaWidgetEmbedSession";
import {
  DASHBOARD_SESSION_COOKIE,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";

export const dynamic = "force-dynamic";

async function requestHasDashboardSession(request: Request): Promise<boolean> {
  const token = readRequestCookie(request.headers.get("cookie"), DASHBOARD_SESSION_COOKIE);
  if (!token) return false;
  return (await verifyDashboardSessionToken(token)) !== null;
}

function htmlResponse(rendered: { status: number; headers: Record<string, string>; body: string }) {
  return new Response(rendered.body, { status: rendered.status, headers: rendered.headers });
}

export async function GET(request: Request): Promise<Response> {
  const decision = decideQuotaWidgetEmbedAccess({
    hasSession: await requestHasDashboardSession(request),
    ancestorOrigin: ancestorOriginFromHeaders(request.headers),
    allowedOrigins: configuredQuotaWidgetEmbedOrigins(process.env),
  });
  if (!decision.allowed) {
    return htmlResponse(buildQuotaWidgetEmbedResponse({ decision, sessionData: null }));
  }

  try {
    const sessionData = await loadQuotaWidgetEmbedSession();
    return htmlResponse(buildQuotaWidgetEmbedResponse({ decision, sessionData }));
  } catch (error) {
    console.error("[quota-widget-embed] failed to load session quota", error);
    const blocked = buildQuotaWidgetEmbedResponse({
      decision: { allowed: false, reason: "embed-disabled" },
      sessionData: null,
    });
    return new Response(blocked.body, { status: 500, headers: blocked.headers });
  }
}
