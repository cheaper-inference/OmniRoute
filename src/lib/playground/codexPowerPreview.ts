import { createHmac } from "node:crypto";
import { z } from "zod";
import { readCodexConnectionFence } from "@/lib/db/codexConnectionFences";
import { getModelIsHidden, getSyncedAvailableModelsForConnection } from "@/lib/db/models";
import { getRawProviderConnections } from "@/lib/db/providers";
import { getSettings } from "@/lib/db/settings";
import { applyCodexGlobalFastServiceTier } from "@/lib/providers/codexFastTier";
import { getCodexRequestDefaults } from "@/lib/providers/requestDefaults";
import { dispatchPower, readProfile, selectPower } from "@/shared/reasoning/codexPower";
import {
  codexAccountEligibility,
  type CodexOffer,
} from "@/shared/services/codexAccountEligibility";
import { resolveApiKeyUpstreamScope } from "@/shared/utils/apiKeyUpstreamScope";
import {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { getCliVersionOverride } from "@omniroute/open-sse/config/cliVersions.ts";
import {
  getCodexClientVersionFromHeaders,
  peekCodexClientVersion,
} from "@omniroute/open-sse/config/codexClient.ts";
import { scopeCodexServiceTierDefault } from "@omniroute/open-sse/config/codexServiceTierModels.ts";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";

const pinSchema = z
  .string()
  .trim()
  .min(1)
  .max(256)
  .regex(/^[^,\s]+$/)
  .nullable();
const settingsSchema = z.object({
  reasoning_effort: z.string().optional(),
  reasoning: z.object({ effort: z.string().optional() }).optional(),
  service_tier: z.string().optional(),
});
type Row = Record<string, unknown>;
type Offer = Awaited<ReturnType<typeof getSyncedAvailableModelsForConnection>>[number] &
  CodexOffer & {
    serviceTiers?: readonly { id: string }[];
    additionalSpeedTiers?: readonly string[];
    maxContextWindow?: number;
  };
type Session = { secret: Uint8Array; jti: string };

function shared(values: (string | null | undefined)[]) {
  return values.length && values.every((v) => v === values[0]) ? (values[0] ?? null) : null;
}
function clientVersion(request: Request) {
  return (
    getCliVersionOverride("codex") ||
    getCodexClientVersionFromHeaders({
      version: request.headers.get("version") ?? "",
      "user-agent": request.headers.get("user-agent") ?? "",
    }) ||
    peekCodexClientVersion()
  );
}
function eligibleEntry(row: Row, offer: Offer | undefined, version: string, settings: unknown) {
  const connectionId = String(row.id);
  const fence = readCodexConnectionFence(connectionId);
  const info = (row.providerSpecificData ?? {}) as Row;
  if (!offer || !fence || info.codexTransport === "app-server") return null;
  if (
    codexAccountEligibility(
      offer,
      {
        ...row,
        providerSpecificData: info,
        syncedModelsAt: row.syncedModelsAt,
      },
      version
    ) !== "available"
  )
    return null;

  const applied = applyCodexGlobalFastServiceTier(
    "codex",
    { providerSpecificData: info },
    settings,
    { model: offer.id }
  );
  const defaults = getCodexRequestDefaults(applied.providerSpecificData);
  return {
    connectionId,
    identity: [
      fence.ownerEpoch,
      fence.credentialRevision,
      fence.failureRevision,
      fence.connectionBinding,
      row.projectId,
      info.workspaceId,
      info.codexTransport,
      row.syncedModelsAt,
    ],
    offer,
    plan: getCodexPlanType(info),
    blocked: info.blockClientTierFields === true,
    effort: defaults.reasoningEffort,
    tier: scopeCodexServiceTierDefault(defaults.serviceTier, offer.id),
  };
}
function permits(connectionId: string, pin: string | null, allowed: string[] | null) {
  return (!pin || connectionId === pin) && (!allowed || allowed.includes(connectionId));
}

function activeCodexConnections() {
  return getRawProviderConnections(
    { provider: "codex", authType: "oauth", isActive: true },
    undefined,
    undefined,
    [
      "id",
      "provider_specific_data",
      "synced_models_at",
      "project_id",
      "test_status",
      "rate_limited_until",
    ]
  );
}

async function previewSession(request: Request): Promise<Session | null> {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(DASHBOARD_SESSION_COOKIE + "="));
  const secret = getDashboardJwtSecret();
  const session = await verifyDashboardSessionToken(
    cookie?.slice(DASHBOARD_SESSION_COOKIE.length + 1),
    secret
  );
  return secret && session?.jti ? { secret, jti: session.jti } : null;
}

/** Read local policy only. A pinned preview never borrows a sibling's offer. */
export async function resolvePowerPreview(request: Request, requested: string, session: Session) {
  const choice = readProfile(requested);
  const selection = pinSchema.safeParse(request.headers.get("x-omniroute-connection"));
  if (!choice || !selection.success) return null;
  const pin = selection.data;
  const model = choice.model;
  const base = model.split("/")[1];
  const scope = await resolveApiKeyUpstreamScope(request, requested, {
    provider: "codex",
    model: base,
  });
  if (!scope.permitted) return null;
  const settings = await getSettings();
  const rows = await activeCodexConnections();
  const connections = rows.filter((row) => permits(String(row.id), pin, scope.allowedConnections));
  const version = clientVersion(request);
  const catalogs = await Promise.all(
    connections.map(async (row) => ({
      row,
      offers: (await getSyncedAvailableModelsForConnection("codex", String(row.id))) as Offer[],
    }))
  );
  // A real catalog ID takes precedence over a convenience reasoning suffix.
  const raw = requested.slice(requested.indexOf("/") + 1);
  const literal =
    raw !== base &&
    catalogs.some(({ offers }) => offers.some((o) => o.id === raw && o.discoverySource === "live"));
  const target = literal ? raw : base;
  const entries = getModelIsHidden("codex", target)
    ? []
    : catalogs
        .map(({ row, offers }) =>
          eligibleEntry(
            row,
            offers.find((o) => o.id === target),
            version,
            settings
          )
        )
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
        .sort((a, b) => a.connectionId.localeCompare(b.connectionId));
  // The entitlement check above permits explicit IDs even when the picker hides them.
  const power = selectPower(
    model,
    entries.map(({ offer }) => ({
      id: offer.id,
      discoverySource: offer.discoverySource,
      supportedThinkingEfforts: offer.supportedThinkingEfforts,
      defaultThinkingEffort: offer.defaultThinkingEffort,
      serviceTiers: offer.serviceTiers,
      additionalSpeedTiers: offer.additionalSpeedTiers,
      contextWindow: offer.contextWindow,
      maxContextWindow: offer.maxContextWindow,
    })),
    undefined,
    0,
    target
  );
  if (entries.some((e) => e.blocked)) power.speeds = [];
  const plan = shared(entries.map((e) => e.plan));
  const values = {
    ...power,
    resolvedModel: target,
    literal,
    policyTier: shared(entries.map((e) => e.tier)),
    policyEffort: shared(entries.map((e) => e.effort)),
    plan: plan && ["plus", "business", "pro", "enterprise"].includes(plan) ? plan : null,
  };
  const revision = createHmac("sha256", session.secret)
    .update(JSON.stringify(["codex-power-v2", session.jti, pin, version, entries, values]))
    .digest("hex");
  return { preview: { ...values, revision }, connections: entries.map((e) => e.connectionId) };
}

/** Recheck the actual selected connection and profile after credential and quota waits. */
export async function powerTurnCurrent(
  request: Request,
  requested: string,
  provider: string,
  model: string,
  connectionId: string,
  body: unknown
) {
  try {
    const revision = request.headers.get("x-omniroute-power-revision");
    if (!revision || provider !== "codex") return false;
    const session = await previewSession(request);
    if (!session) return false;
    const result = await resolvePowerPreview(request, requested, session);
    if (
      !result ||
      !result.connections.includes(connectionId) ||
      revision !== result.preview.revision
    )
      return false;
    const choice = readProfile(requested);
    if (!choice || model !== result.preview.resolvedModel) return false;
    const params = settingsSchema.parse(body);
    const effort =
      params.reasoning?.effort ??
      params.reasoning_effort ??
      (result.preview.literal ? "" : choice.effort);
    dispatchPower(result.preview, effort, params.service_tier ?? choice.speed);
    return true;
  } catch {
    return false;
  }
}

export function powerRejected() {
  return Response.json(
    {
      error: { message: "The selected Codex settings changed. Review the preview before sending." },
    },
    {
      status: 409,
      headers: { "Cache-Control": "private, no-store", "X-OmniRoute-Power-Rejected": "1" },
    }
  );
}
