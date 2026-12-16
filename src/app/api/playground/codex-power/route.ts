import { z } from "zod";
import { cookies } from "next/headers";
import { resolvePowerPreview } from "@/lib/playground/codexPowerPreview";
import {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { createLogger } from "@/shared/utils/logger";
const log = createLogger("codex-power");
const cors = {
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const modelQuery = z.tuple([z.string().max(128)]);
export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}
const reply = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { ...cors, "Cache-Control": "private, no-store" } });
// Inspect local metadata only. This preview cannot select another account, change a
// billing preference, or refresh a remote subscription behind the user's back.
export async function GET(request: Request) {
  try {
    const secret = getDashboardJwtSecret();
    const session = await verifyDashboardSessionToken(
      (await cookies()).get(DASHBOARD_SESSION_COOKIE)?.value,
      secret
    );
    if (!secret || !session?.jti) return reply({}, 401);
    const query = new URL(request.url).searchParams;
    const choice = modelQuery.safeParse(query.getAll("model")).data?.[0];
    if (!choice) return reply({}, 400);
    const result = await resolvePowerPreview(request, choice, { secret, jti: session.jti });
    if (!result) return reply({}, 400);
    log.debug({ count: result.connections.length }, "Checked local power settings");
    return reply(result.preview);
  } catch {
    log.error("Could not resolve local power settings");
    return reply({}, 503);
  }
}
