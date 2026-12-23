import { NextResponse } from "next/server";
import { getCombos, getCombosCount, createCombo, getComboByName } from "@/lib/db/combos";
import { getSettings, isCloudEnabled } from "@/lib/db/settings";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { syncToCloud } from "@/lib/cloudSync";
import { validateCompositeTiersConfig } from "@/lib/combos/compositeTiers";
import { normalizeComboModels } from "@/lib/combos/steps";
import { checkEmissaryCombo } from "@/lib/emissary/saveCheck";
import { validateComboDAG, clampComboDepth } from "@omniroute/open-sse/services/combo.ts";
import { createComboSchema, paginationSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { comboErrorResponse } from "@/lib/api/comboErrorResponse";
import {
  computeComboContextLength,
  createComboContextResolution,
  type ComboContextExclusions,
} from "@/lib/combos/comboContext";
import { ComboInvariantError } from "@/lib/combos/invariants";
import { buildComboNameCollisionWarning } from "@/lib/combos/modelNameCollision";
import { stripDeadComboConfigKeys } from "@/lib/combos/deadConfigKeys";
import {
  comboWithCapabilityRouteSteps,
  normalizeComboCapabilityRoutes,
} from "@/lib/combos/capabilityRoutes";
import { withBatchOnlyComboMembers } from "@/lib/combos/batchOnlyComboMembers";
import { withHiddenComboMembers } from "@/lib/combos/hiddenComboMembers";
import { getProviderConnections } from "@/lib/db/providers";
import { getHiddenChatModels } from "@/lib/hiddenChatModels";
import { withEnvApiKeyCatalogConnections } from "@/lib/providers/envApiKey";
import { isComboModelVisible } from "@omniroute/open-sse/services/combo/comboVisibility.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { normalizeBlockedProviderSet } from "@/shared/utils/noAuthProviders";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import {
  isProviderNodePrefixReserved,
  selectCompatibleNodeForPrefix,
  type CompatibleNodeLike,
} from "@/lib/providerNodePrefixes";
import { resolveProviderNodePrefix } from "@/shared/utils/modelIdPrefix";

// Compatible-node prefix → node id, built as /v1/models builds it
// (src/app/api/v1/models/catalog.ts): each non-reserved node prefix maps to the
// node that wins it, so a seat like "mygw/gpt-4o-mini" finds the connections
// stored under its node id.
function buildProviderNodeIdByPrefix(
  providerNodes: Array<Record<string, unknown> | null>
): Record<string, string> {
  const nodes = providerNodes.filter(Boolean) as CompatibleNodeLike[];
  const providerNodeIdByPrefix: Record<string, string> = {};
  const prefixes = new Set(
    providerNodes
      .map((node) => resolveProviderNodePrefix(node))
      .filter((prefix): prefix is string => Boolean(prefix))
  );
  for (const prefix of prefixes) {
    if (isProviderNodePrefixReserved(prefix)) continue;
    const winner = selectCompatibleNodeForPrefix(nodes, prefix);
    if (winner?.id) providerNodeIdByPrefix[prefix] = winner.id;
  }
  return providerNodeIdByPrefix;
}

// GET /api/combos - Get all combos
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const raw = {
      offset: searchParams.get("offset") || undefined,
      limit: searchParams.get("limit") || undefined,
    };
    const validation = validateBody(paginationSchema, raw);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const range = validation.data;
    const total = getCombosCount();
    const rawCombos = await getCombos(range.limit, range.offset);
    const [hiddenCombos, batchOnlyCombos] = await Promise.all([
      withHiddenComboMembers(rawCombos),
      withBatchOnlyComboMembers(rawCombos),
    ]);
    // Hidden members and seats with no route must not bound the computed
    // window, exactly as in /v1/models. Same visibility snapshot as
    // hiddenComboMembers.ts (getHiddenChatModels + isComboModelVisible, with
    // the providerId-or-provider fallback combo dispatch uses). Routable
    // connections mirror the catalog: active DB rows plus the env API-key
    // stubs of withEnvApiKeyCatalogConnections, so a provider configured only
    // through OPENAI_API_KEY and friends is not reported as "no route".
    const [hidden, activeConnections, dashboardConnections, settings, providerNodes] =
      await Promise.all([
        getHiddenChatModels(),
        getProviderConnections({ isActive: true }),
        getProviderConnections(),
        getSettings(),
        // Same fallback as /v1/models: without nodes, no seat maps to a node.
        getCachedProviderNodes().catch((error) => {
          console.log("Could not fetch provider nodes:", error);
          return [];
        }),
      ]);
    const routableConnections = withEnvApiKeyCatalogConnections(
      activeConnections.flatMap((connection) =>
        typeof connection.id === "string"
          ? [
              {
                id: connection.id,
                provider: typeof connection.provider === "string" ? connection.provider : undefined,
              },
            ]
          : []
      ),
      dashboardConnections.map((connection) => ({
        provider: typeof connection.provider === "string" ? connection.provider : undefined,
        testStatus: typeof connection.testStatus === "string" ? connection.testStatus : undefined,
      }))
    );
    const exclusions: ComboContextExclusions = {
      isHidden: (target) =>
        !isComboModelVisible(target.modelStr ?? "", target.providerId || target.provider, hidden),
      connections: routableConnections,
      blockedProviders: normalizeBlockedProviderSet(settings.blockedProviders),
      providerNodeIdByPrefix: buildProviderNodeIdByPrefix(providerNodes),
    };
    const resolution = createComboContextResolution();
    const combos = hiddenCombos.map((combo, index) => ({
      ...combo,
      batchOnlyMembers: batchOnlyCombos[index].batchOnlyMembers,
      computed_context_length: computeComboContextLength(
        rawCombos[index],
        rawCombos,
        resolution,
        exclusions
      ),
    }));
    return NextResponse.json({ combos, total });
  } catch (error) {
    console.log("Error fetching combos:", error);
    return NextResponse.json({ error: "Failed to fetch combos" }, { status: 500 });
  }
}

// POST /api/combos - Create new combo
export async function POST(request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();

    // Zod validation (covers name format, length, etc.)
    const validation = validateBody(createComboSchema, body);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const allCombos = await getCombos();
    const normalizedModels = normalizeComboModels(validation.data.models, {
      comboName: validation.data.name,
      // `allCombos` from `getCombos()` is typed as the DB-shaped record
      // (JsonRecord & { version: 2; models: ComboStep[] }) which is
      // structurally compatible with the local ComboCollectionLike in
      // `normalizeComboModels` but TS does not infer the relationship.
      allCombos: allCombos as never,
    });
    const comboInput = {
      ...validation.data,
      models: normalizedModels,
      ...(validation.data.routes
        ? {
            routes: normalizeComboCapabilityRoutes(validation.data.routes, {
              comboName: validation.data.name,
              allCombos: allCombos as never,
            }),
          }
        : {}),
    };
    if (comboInput.config && typeof comboInput.config === "object") {
      comboInput.config = stripDeadComboConfigKeys(comboInput.config);
    }
    const { name, strategy, config } = comboInput;
    const compositeValidation = validateCompositeTiersConfig(comboInput);
    if (compositeValidation.success === false) {
      const failure = compositeValidation as {
        success: false;
        error: { message: string; details: unknown[] };
      };
      return comboErrorResponse(
        "COMBO_003",
        400,
        { reason: failure.error.message, details: failure.error.details },
        request
      );
    }

    // Check if name already exists
    const existing = await getComboByName(name);
    if (existing) {
      return NextResponse.json({ error: "Combo name already exists" }, { status: 400 });
    }

    const emissaryProblem = await checkEmissaryCombo(comboInput);
    if (emissaryProblem) {
      return comboErrorResponse(
        "COMBO_002",
        400,
        {
          firstField: emissaryProblem.field,
          firstMessage: sanitizeErrorMessage(emissaryProblem.message),
        },
        request
      );
    }

    // Validate nested combo DAG (no circular references, max depth)
    // Temporarily add the new combo to validate its graph
    const tempCombo = comboWithCapabilityRouteSteps({
      ...comboInput,
      name,
      strategy,
      config,
    });
    try {
      validateComboDAG(
        name,
        [...allCombos.map(comboWithCapabilityRouteSteps), tempCombo],
        new Set(),
        0,
        clampComboDepth((config as { maxComboDepth?: unknown } | undefined)?.maxComboDepth)
      );
    } catch (dagError) {
      return NextResponse.json({ error: dagError.message }, { status: 400 });
    }

    const combo = await createCombo(comboInput);

    // Auto sync to Cloud if enabled
    await syncToCloudIfEnabled();

    // #8530: a combo named after a real model id is a supported pattern
    // (#6940 — bare-model-id provider fallback), so it is never rejected.
    // Surface it as a non-blocking warning so the dashboard/API caller can
    // confirm it was intentional instead of silently shadowing the model.
    const warning = buildComboNameCollisionWarning(name);
    return NextResponse.json(warning ? { ...combo, warning } : combo, { status: 201 });
  } catch (error) {
    if (error instanceof ComboInvariantError) {
      return comboErrorResponse("COMBO_008", 400, { reason: error.message }, request);
    }
    console.log("Error creating combo:", error);
    return NextResponse.json({ error: "Failed to create combo" }, { status: 500 });
  }
}

/**
 * Sync to Cloud if enabled
 */
async function syncToCloudIfEnabled() {
  try {
    const cloudEnabled = await isCloudEnabled();
    if (!cloudEnabled) return;

    const machineId = await getConsistentMachineId();
    await syncToCloud(machineId);
  } catch (error) {
    console.log("Error syncing to cloud:", error);
  }
}
