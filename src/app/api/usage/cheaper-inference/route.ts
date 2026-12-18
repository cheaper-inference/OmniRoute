import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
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
import { savingsRangeSchema } from "@/shared/types/cheaperInferenceSavings";

export const dynamic = "force-dynamic";
const provider = "cheaperinference";

function service(mode: "preview" | "approve") {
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
      } catch {
        throw new InvalidSavingsCredential();
      }
    },
    connect: async (apiKey) => {
      const created = await createProviderConnection({
        provider,
        authType: "apikey",
        apiKey,
        name: "Cheaper Inference savings",
        providerSpecificData: { savingsOnly: true },
        isActive: true,
        testStatus: "active",
        allowOverwrite: false,
      });
      if (!created?.id) throw new InvalidSavingsCredential();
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
    return json(await service("preview").report(range.data));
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
    const result = await service("approve").approve(body.data);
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
