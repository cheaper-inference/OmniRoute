import { isUtf8 } from "node:buffer";

import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";

import { collectUsageMetricsText } from "@/lib/observability/usageMetrics";
import { isUsageScrapeEnabled } from "@/lib/observability/usageMetricsConfig";
import { timingSafeCompare } from "@/shared/utils/timingSafeCompare";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function suppliedPassword(authorization: string | null): string | null {
  const match = /^(Basic|Bearer) +([^\r\n]+)$/i.exec(authorization ?? "");
  if (!match) return null;
  const [, scheme, value] = match;
  if (scheme.toLowerCase() === "bearer") return value;
  const credentials = Buffer.from(value, "base64");
  if (credentials.toString("base64") !== value || !isUtf8(credentials)) return null;
  const decoded = credentials.toString("utf8");
  const delimiter = decoded.indexOf(":");
  return delimiter < 0 ? null : decoded.slice(delimiter + 1);
}

function isAuthorized(request: Request): boolean {
  const expected = process.env.OBSERVABILITY_METRICS_ENDPOINT_PASSWORD;
  if (!expected) return false;
  const supplied = suppliedPassword(request.headers.get("authorization"));
  if (supplied === null) return false;
  return timingSafeCompare(supplied, expected);
}

const noStore = { "Cache-Control": "no-store" };

export function GET(request: Request): Response {
  if (!isUsageScrapeEnabled()) {
    return Response.json(buildErrorBody(404, "Not found"), { status: 404, headers: noStore });
  }
  if (!isAuthorized(request)) {
    return Response.json(buildErrorBody(401, "Unauthorized"), {
      status: 401,
      headers: {
        ...noStore,
        "WWW-Authenticate": 'Basic realm="OmniRoute metrics", charset="UTF-8"',
      },
    });
  }
  return new Response(collectUsageMetricsText(), {
    headers: { ...noStore, "Content-Type": "text/plain; version=0.0.4; charset=utf-8" },
  });
}
