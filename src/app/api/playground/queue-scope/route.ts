import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import { getRawProviderConnections } from "@/lib/db/providers";
import { readCodexQuotaOwner } from "@/lib/db/codexConnectionFences";
import { resolveProviderId } from "@/shared/constants/providers";
import {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { createLogger } from "@/shared/utils/logger";

const log = createLogger("playground-queue");
const providerName = z.string().regex(/^[a-zA-Z0-9_.-]{1,120}$/);
function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

// This is a passive check. The actual pinned request still goes through gateway policy and quota.
export async function GET(request: Request) {
  try {
    const secret = getDashboardJwtSecret();
    const token = (await cookies()).get(DASHBOARD_SESSION_COOKIE)?.value;
    const session = await verifyDashboardSessionToken(token, secret);
    if (!secret || !session?.jti) {
      log.warn("No verified dashboard session for follow-ups");
      return reply({ error: "Sign in to choose a queue account." }, 401);
    }
    const alias = providerName.safeParse(new URL(request.url).searchParams.get("provider"));
    if (!alias.success) return reply({ error: "Choose a provider." }, 400);
    const provider = resolveProviderId(alias.data);
    const bind = (values: unknown[]) =>
      createHmac("sha256", secret).update(JSON.stringify(values)).digest("hex");
    const ownerId = bind(["playground", session.jti]);
    const rows = await getRawProviderConnections(
      { provider, isActive: true, ...(provider === "codex" ? { authType: "oauth" } : {}) },
      undefined,
      undefined,
      [
        "id",
        "name",
        "provider",
        "email",
        "project_id",
        "created_at",
        "test_status",
        "rate_limited_until",
      ]
    );
    const accounts = rows.flatMap((row) => {
      const connectionId = String(row.id);
      const epoch = provider === "codex" ? readCodexQuotaOwner(connectionId)?.epoch : row.createdAt;
      if (!epoch) return [];
      const accountId = bind([provider, connectionId, epoch, row.email, row.projectId]);
      const available =
        !["banned", "expired", "credits_exhausted", "disabled", "invalid", "error"].includes(
          String(row.testStatus)
        ) && !(Date.parse(String(row.rateLimitedUntil)) > Date.now());
      return [{ connectionId, accountId, name: String(row.name || connectionId), available }];
    });
    log.debug({ count: accounts.length }, "Checked follow-up accounts");
    return reply({ ownerId, provider, accounts });
  } catch {
    log.error("Could not check follow-up accounts");
    return reply({ error: "Account check unavailable." }, 503);
  }
}
