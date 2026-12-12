import { z } from "zod";
import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { getRawProviderConnections } from "@/lib/db/providers";
import { getSyncedAvailableModelsForConnection } from "@/lib/db/models";
import { isSyncedAtFresh } from "@/lib/db/models/syncedCatalogFreshness";
import { readCodexQuotaOwner } from "@/lib/db/codexConnectionFences";
import { getSettings } from "@/lib/db/settings";
import { getCodexRequestDefaults } from "@/lib/providers/requestDefaults";
import { applyCodexGlobalFastServiceTier } from "@/lib/providers/codexFastTier";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import { scopeCodexServiceTierDefault } from "@omniroute/open-sse/config/codexServiceTierModels.ts";
import { readProfile, selectPower } from "@/shared/reasoning/codexPower";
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
const modelQuery = z.tuple([z.string().max(128).transform(readProfile)]);
export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}
const reply = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { ...cors, "Cache-Control": "private, no-store" } });
function shared(values: (string | null | undefined)[]) {
  return values.length && values.every((v) => v === values[0]) ? (values[0] ?? null) : null;
}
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
    const model = choice.model;
    const id = model.split("/")[1];
    const settings = await getSettings();
    const connections = await getRawProviderConnections(
      { provider: "codex", authType: "oauth", isActive: true },
      undefined,
      undefined,
      ["id", "provider_specific_data", "synced_models_at", "project_id", "test_status"]
    );
    const entries = await Promise.all(
      connections.map(async (row) => {
        const connectionId = String(row.id);
        const epoch = readCodexQuotaOwner(connectionId)?.epoch;
        const info = row.providerSpecificData;
        const opts = applyCodexGlobalFastServiceTier(
          "codex",
          { providerSpecificData: info },
          settings,
          { model: id }
        );
        const defaults = getCodexRequestDefaults(opts.providerSpecificData);
        const fresh =
          epoch &&
          isSyncedAtFresh(typeof row.syncedModelsAt === "string" ? row.syncedModelsAt : null) &&
          !["banned", "expired", "disabled", "invalid", "error"].includes(String(row.testStatus));
        const synced = fresh
          ? (await getSyncedAvailableModelsForConnection("codex", connectionId)).find(
              (m) => m.id === id
            )
          : undefined;
        const plan = getCodexPlanType(info);
        return {
          identity: [connectionId, epoch, row.projectId, row.syncedModelsAt],
          synced,
          plan,
          blocked: !!(
            info &&
            typeof info === "object" &&
            "blockClientTierFields" in info &&
            info.blockClientTierFields
          ),
          effort: defaults.reasoningEffort,
          tier: scopeCodexServiceTierDefault(defaults.serviceTier, id),
        };
      })
    );
    const power = selectPower(
      model,
      entries.map((r) => r.synced)
    );
    if (entries.some((e) => e.blocked)) power.speeds = [];
    const plan = shared(entries.map((r) => r.plan));
    const preview = {
      ...power,
      policyTier: shared(entries.map((r) => r.tier)),
      policyEffort: shared(entries.map((r) => r.effort)),
      plan: plan && ["plus", "business", "pro", "enterprise"].includes(plan) ? plan : null,
    };
    const revision = createHmac("sha256", secret)
      .update(JSON.stringify(["codex-power-v1", session.jti, model, entries, preview]))
      .digest("hex");
    log.debug({ count: entries.length }, "Checked local power settings");
    return reply({ ...preview, revision });
  } catch {
    log.error("Could not resolve local power settings");
    return reply({}, 503);
  }
}
