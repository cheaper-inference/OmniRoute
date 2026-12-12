import { cookies } from "next/headers";
import { z } from "zod";
import { resolveProviderId } from "@/shared/constants/providers";
import { DASHBOARD_SESSION_COOKIE } from "@/shared/utils/dashboardSessionToken";
import { queueChoices, queuePrincipal } from "@/lib/playground/accountBinding";
import { createLogger } from "@/shared/utils/logger";

const log = createLogger("playground-queue");
const providerName = z.string().regex(/^[a-zA-Z0-9_.-]{1,120}$/);
function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

// This is a passive check. The actual pinned request still goes through gateway policy and quota.
export async function GET(request: Request) {
  try {
    const token = (await cookies()).get(DASHBOARD_SESSION_COOKIE)?.value;
    const principal = await queuePrincipal(token);
    if (!principal) {
      log.warn("No verified dashboard session for follow-ups");
      return reply({ error: "Sign in to choose a queue account." }, 401);
    }
    const alias = providerName.safeParse(new URL(request.url).searchParams.get("provider"));
    if (!alias.success) return reply({ error: "Choose a provider." }, 400);
    const provider = resolveProviderId(alias.data);
    const accounts = queueChoices(principal, provider);
    log.debug({ count: accounts.length }, "Checked follow-up accounts");
    return reply({ ownerId: principal.ownerId, provider, accounts });
  } catch {
    log.error("Could not check follow-up accounts");
    return reply({ error: "Account check unavailable." }, 503);
  }
}
