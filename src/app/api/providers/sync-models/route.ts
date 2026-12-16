import { NextResponse } from "next/server";
import { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getProviderConnections } from "@/lib/db/providers";
import { canBulkSyncProvider, type BulkModelSyncResult } from "@/lib/providerModels/bulkModelSync";
import { settleBoundedSyncRequests } from "@/lib/providerModels/immediateSyncBatch";
import { POST as syncConnectionModels } from "../[id]/sync-models/route";

const requestSchema = z.object({ providers: z.array(z.string().trim().min(1)).min(1) });

async function syncProvider(
  request: Request,
  provider: string,
  connectionIds: readonly string[]
): Promise<BulkModelSyncResult> {
  let synced = 0;
  for (const id of connectionIds) {
    const url = new URL(`/api/providers/${encodeURIComponent(id)}/sync-models`, request.url);
    url.searchParams.set("mode", "import");
    // The existing handler applies the same auth and peer locality as a single import.
    try {
      const result = await syncConnectionModels(
        new Request(url, { method: "POST", headers: request.headers }),
        { params: Promise.resolve({ id }) }
      );
      if (result.ok) synced++;
    } catch (error) {
      console.error("[BulkModelSync] Unable to sync connection", id, error);
    }
  }
  return { provider, synced, failed: connectionIds.length - synced };
}

async function getSyncTargets(providers: ReadonlySet<string>) {
  const targets = new Map<string, string[]>();
  for (const { provider, id } of await getProviderConnections({ isActive: true })) {
    if (typeof provider !== "string" || typeof id !== "string" || !providers.has(provider))
      continue;
    if (!canBulkSyncProvider(provider)) continue;
    const ids = targets.get(provider) ?? [];
    ids.push(id);
    targets.set(provider, ids);
  }
  return targets;
}

export async function POST(request: Request) {
  try {
    const authError = await requireManagementAuth(request);
    if (authError) return authError;

    const parsed = requestSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(buildErrorBody(400, "Select at least one provider to sync"), {
        status: 400,
      });
    }

    const selected = new Set(parsed.data.providers);
    const targets = await getSyncTargets(selected);
    const providers = [...selected];
    const settled = await settleBoundedSyncRequests(providers, (provider) =>
      syncProvider(request, provider, targets.get(provider) ?? [])
    );
    const results = settled.map((result, index) => {
      if (result.status === "fulfilled") return result.value;
      const provider = providers[index];
      console.error("[BulkModelSync] Unable to sync provider", provider, result.reason);
      return { provider, synced: 0, failed: targets.get(provider)?.length ?? 0 };
    });
    return NextResponse.json({ results });
  } catch (error) {
    console.error("[BulkModelSync] Unable to load sync targets", error);
    return NextResponse.json(buildErrorBody(500, "Failed to sync provider catalogs"), {
      status: 500,
    });
  }
}
