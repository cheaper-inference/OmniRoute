import { randomUUID } from "node:crypto";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import {
  getProviderAuditTarget,
  summarizeProviderConnectionForAudit,
} from "@/lib/compliance/providerAudit";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import { getDbInstance } from "@/lib/db/core";
import {
  assertApiKeyIsNotManagementPassword,
  createProviderConnection,
  getProviderConnections,
} from "@/lib/db/providers";
import { getCheaperInferenceUsage } from "@/lib/db/cheaperInferenceUsage";
import { savingsRouteStore, SavingsConflict } from "@/lib/db/cheaperInferenceRouteStore";
import {
  approvalSchema,
  InvalidSavingsCredential,
  savingsService,
} from "@/lib/usage/cheaperInferenceApproval";
import { benchmarkCheaperInference } from "@/lib/usage/cheaperInferenceBenchmark";
import { loadSavingsCatalog } from "@/lib/usage/cheaperInferenceSavings";
import { withFreeBenchmark } from "@/lib/usage/cheaperInferenceTrial";
import { savingsRangeSchema } from "@/shared/types/cheaperInferenceSavings";

export const dynamic = "force-dynamic";
const provider = "cheaperinference";

function auditConnection(
  request: Request,
  created: Awaited<ReturnType<typeof createProviderConnection>>
) {
  if (!created) return;
  try {
    logAuditEvent({
      ...getAuditRequestContext(request),
      action: "provider.credentials.created",
      actor: "admin",
      target: getProviderAuditTarget(created),
      resourceType: "provider_credentials",
      status: "success",
      metadata: { provider, connection: summarizeProviderConnectionForAudit(created) },
    });
  } catch {
    console.warn("[savings] Could not record provider creation audit event");
  }
}

function service(request: Request, mode: "preview" | "approve") {
  return savingsService({
    store: savingsRouteStore(getDbInstance()),
    usage: getCheaperInferenceUsage,
    catalog: loadSavingsCatalog,
    connection: async () => {
      const [connection] = await getProviderConnections(
        { provider, isActive: true, authType: "apikey" },
        1
      );
      // Recheck on both approval reads: before probes and again before enabling routes.
      if (
        mode === "approve" &&
        connection &&
        (await isConnectionUnavailableToAuxiliaryActivity(connection.id))
      ) {
        throw new SavingsConflict();
      }
      return connection ?? null;
    },
    validateKey: async (apiKey) => {
      try {
        await assertApiKeyIsNotManagementPassword(apiKey);
        // Creation refuses duplicate keys, including disabled connections. Avoid
        // charging for probes if the submitted key cannot be saved.
        const inactive = await getProviderConnections({
          provider,
          isActive: false,
          authType: "apikey",
        });
        if (inactive.some((row) => row.apiKey?.trim() === apiKey))
          throw new InvalidSavingsCredential();
      } catch {
        throw new InvalidSavingsCredential();
      }
    },
    connect: async (apiKey) => {
      const created = await createProviderConnection({
        provider,
        authType: "apikey",
        apiKey,
        name: "Cheaper Inference savings " + randomUUID().slice(0, 8),
        providerSpecificData: { savingsOnly: true },
        isActive: true,
        testStatus: "active",
        allowOverwrite: false,
      });
      if (!created?.id) throw new InvalidSavingsCredential();
      auditConnection(request, created);
      return created.id;
    },
    benchmark: benchmarkCheaperInference,
  });
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function GET(request: Request) {
  const denied = await requireManagementAuth(request);
  if (denied) return denied;
  const range = savingsRangeSchema.safeParse(
    new URL(request.url).searchParams.get("range") ?? "30d"
  );
  if (!range.success) return json({ error: "Invalid comparison period." }, 400);
  try {
    const report = await service(request, "preview").report(range.data);
    return json(await withFreeBenchmark(report));
  } catch {
    return json({ error: "Could not load usage for this period." }, 503);
  }
}

export async function POST(request: Request) {
  const denied = await requireManagementAuth(request, {
    alwaysRequireAuth: true,
    requiredAccessTokenScope: "admin",
  });
  if (denied) return denied;
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !== "application/json" ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return json({ error: "Use an authenticated JSON request." }, 403);
  }
  const body = approvalSchema.safeParse(await request.json().catch(() => null));
  if (!body.success)
    return json({ error: "Explicit approval and a valid review are required." }, 400);
  try {
    const result = await service(request, "approve").approve(body.data);
    try {
      logAuditEvent({
        ...getAuditRequestContext(request),
        action: "routing.cheaperinference." + body.data.action,
        actor: "admin",
        target: provider,
        resourceType: "routing",
        status: "success",
        metadata: {
          activeRoutes: result.active.length,
          probes: result.benchmarks.length,
          passed: result.benchmarks.filter((probe) => probe.passed).length,
        },
      });
    } catch {
      console.warn("[savings] Could not record routing audit event");
    }
    return json(result);
  } catch (err) {
    if (err instanceof SavingsConflict) {
      return json({ error: "The review changed or expired. Refresh before approving." }, 409);
    }
    if (err instanceof InvalidSavingsCredential) {
      return json({ error: "A valid Cheaper Inference API key is required." }, 400);
    }
    return json({ error: "Could not complete the change. Check your active routes." }, 503);
  }
}
