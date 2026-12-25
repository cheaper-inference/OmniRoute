import { NextResponse } from "next/server";
import { z } from "zod";
import { getComboById, updateCombo, deleteCombo, getComboByName, getCombos } from "@/lib/db/combos";
import { isCloudEnabled } from "@/lib/db/settings";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { syncToCloud } from "@/lib/cloudSync";
import { validateCompositeTiersConfig } from "@/lib/combos/compositeTiers";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { normalizeComboModels } from "@/lib/combos/steps";
import { emissarySaveError } from "@/lib/emissary/saveCheck";
import { buildComboConnectionLabels } from "@/lib/combos/controlCenterAccountLabels";
import { validateComboDAG, clampComboDepth } from "@omniroute/open-sse/services/combo.ts";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { resolveCanonicalProviderModel } from "@omniroute/open-sse/services/model.ts";
import { updateComboSchema } from "@/shared/validation/schemas";
import {
  RESERVED_COMBO_NAME_MESSAGE,
  requiresQuotaOnlyComboRefExecute,
} from "@/shared/validation/schemas/combo";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { QUOTA_MODEL_PREFIX } from "@/lib/quota/quotaModelNaming";
import { comboErrorResponse } from "@/lib/api/comboErrorResponse";
import { ComboInvariantError, ComboReferencedError } from "@/lib/combos/invariants";
import { buildComboNameCollisionWarning } from "@/lib/combos/modelNameCollision";
import { stripDeadComboConfigKeys } from "@/lib/combos/deadConfigKeys";
import {
  comboWithCapabilityRouteSteps,
  normalizeComboCapabilityRoutes,
} from "@/lib/combos/capabilityRoutes";
import { withBatchOnlyComboMembers } from "@/lib/combos/batchOnlyComboMembers";
import { withHiddenComboMembers } from "@/lib/combos/hiddenComboMembers";

// Minimal shape for the fields we read off a combo row in this route.
// `getComboById` returns a structurally `JsonRecord`-typed object, so we
// narrow at the call sites rather than change the DB helper's return type.
type ComboRowShape = {
  name: string;
  id?: string;
  config?: unknown;
  models?: unknown;
  strategy?: string;
  routes?: Record<string, unknown>;
  isActive?: boolean;
  allowedProviders?: string[];
  system_message?: string;
  tool_filter_regex?: string;
  context_cache_protection?: boolean;
  context_length?: number | null;
};

// GET /api/combos/[id] - Get combo by ID
export async function GET(request, { params }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const combo = await getComboById(id);

    if (!combo) {
      return comboErrorResponse("COMBO_007", 404, { id }, request);
    }

    // #17393: the control center renders the account each target is pinned to.
    // The browser cannot read the connection table, so resolve the current
    // account display names here and ship them next to the combo row.
    // The labels are cosmetic: a failed lookup must not turn the whole combo
    // read into a 500, so fall back to no labels (the client then shows the
    // step label or the full connection id).
    let connectionLabels: Record<string, string> = {};
    try {
      connectionLabels = buildComboConnectionLabels(combo);
    } catch (error) {
      console.warn("Failed to resolve combo connection labels:", error);
    }

    const [[annotated], [batchOnlyCombo]] = await Promise.all([
      withHiddenComboMembers([combo]),
      withBatchOnlyComboMembers([combo]),
    ]);
    return NextResponse.json({
      ...(annotated ?? combo),
      batchOnlyMembers: batchOnlyCombo.batchOnlyMembers,
      connectionLabels,
    });
  } catch (error) {
    console.log("Error fetching combo:", error);
    return comboErrorResponse("INTERNAL_001", 500, undefined, request);
  }
}

/** True while the Chat plan or a capability route still has a target (#22406). */
function hasAnyComboTarget(combo: Record<string, unknown>): boolean {
  const steps = comboWithCapabilityRouteSteps(combo).models;
  return Array.isArray(steps) && steps.length > 0;
}

// PUT /api/combos/[id] - Update combo
export async function PUT(request, { params }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return comboErrorResponse(
      "COMBO_001",
      400,
      { field: "body", reason: "Invalid JSON body" },
      request
    );
  }

  try {
    const { id } = await params;
    const validation = validateBody(updateComboSchema, rawBody);
    if (isValidationFailure(validation)) {
      // Surface the first field-level issue so clients can highlight the
      // offending field without parsing the full issues array (#5083 Bug 3).
      const firstDetail = validation.error.details?.[0] ?? null;
      return comboErrorResponse(
        "COMBO_002",
        400,
        {
          issues: validation.error,
          firstField: firstDetail?.field ?? null,
          firstMessage: firstDetail?.message ?? null,
        },
        request
      );
    }
    const currentCombo = (await getComboById(id)) as ComboRowShape | null;
    if (!currentCombo) {
      return comboErrorResponse("COMBO_007", 404, { id }, request);
    }
    if (currentCombo.name.startsWith(QUOTA_MODEL_PREFIX)) {
      return comboErrorResponse(
        "COMBO_006",
        409,
        { name: currentCombo.name, source: "quota-share" },
        request
      );
    }
    const requestedName = validation.data.name;
    const comboName = requestedName ?? currentCombo.name;
    if (
      requestedName !== undefined &&
      requestedName !== currentCombo.name.trim() &&
      isReservedComboName(requestedName)
    ) {
      return comboErrorResponse(
        "COMBO_002",
        400,
        { firstField: "name", firstMessage: sanitizeErrorMessage(RESERVED_COMBO_NAME_MESSAGE) },
        request
      );
    }
    const allCombos = await getCombos();
    const normalizedUpdate = { ...validation.data };
    if (normalizedUpdate.compressionOverride !== undefined) {
      const legacyCompressionOverride = normalizedUpdate.compressionOverride;
      const nextConfig: Record<string, unknown> =
        currentCombo.config &&
        typeof currentCombo.config === "object" &&
        !Array.isArray(currentCombo.config)
          ? { ...(currentCombo.config as Record<string, unknown>) }
          : {};
      if (legacyCompressionOverride) {
        nextConfig.compressionMode = legacyCompressionOverride;
      } else {
        delete nextConfig.compressionMode;
      }
      normalizedUpdate.config = nextConfig;
      delete normalizedUpdate.compressionOverride;
    }
    if (normalizedUpdate.config && typeof normalizedUpdate.config === "object") {
      normalizedUpdate.config = stripDeadComboConfigKeys(normalizedUpdate.config);
    }
    if (normalizedUpdate.routes && typeof normalizedUpdate.routes === "object") {
      normalizedUpdate.routes = normalizeComboCapabilityRoutes(normalizedUpdate.routes, {
        comboName: String(comboName),
        allCombos: allCombos as never,
      }) as typeof normalizedUpdate.routes;
    }
    // #15251: the runtime reads `universal_handoff` before the camelCase alias,
    // so a stale stored alias must not shadow a validated update (or null-clear).
    if (normalizedUpdate.universal_handoff !== undefined) {
      normalizedUpdate.universalHandoff = undefined;
    }

    const body = normalizedUpdate.models
      ? {
          ...normalizedUpdate,
          models: normalizeComboModels(normalizedUpdate.models, {
            comboName: String(comboName),
            // `allCombos` from `getCombos()` is typed as the DB-shaped record
            // (JsonRecord & { version: 2; models: ComboStep[] }) which is
            // structurally compatible with the local ComboCollectionLike in
            // `normalizeComboModels` but TS does not infer the relationship.
            allCombos: allCombos as never,
          }),
        }
      : normalizedUpdate;

    const currentRoutes =
      currentCombo.routes &&
      typeof currentCombo.routes === "object" &&
      !Array.isArray(currentCombo.routes)
        ? currentCombo.routes
        : {};
    const bodyRoutes =
      body.routes && typeof body.routes === "object" && !Array.isArray(body.routes)
        ? (body.routes as Record<string, unknown>)
        : {};
    const explicitChat =
      bodyRoutes.chat && typeof bodyRoutes.chat === "object" && !Array.isArray(bodyRoutes.chat)
        ? (bodyRoutes.chat as Record<string, unknown>)
        : null;
    if (explicitChat) {
      // routes.chat is accepted for schema compatibility, but the top-level
      // fields remain the canonical Chat plan for legacy clients and runtime.
      body.models = explicitChat.models as typeof body.models;
      body.strategy = explicitChat.strategy as typeof body.strategy;
      body.config = (explicitChat.config ?? {}) as typeof body.config;
    } else {
      const storedChat =
        currentRoutes.chat &&
        typeof currentRoutes.chat === "object" &&
        !Array.isArray(currentRoutes.chat)
          ? (currentRoutes.chat as Record<string, unknown>)
          : null;
      const updatesChatPlan =
        body.models !== undefined || body.strategy !== undefined || body.config !== undefined;
      // #22406: an empty Chat plan leaves a capability-only combo. Keep the routes this update
      // sends: merging the stored ones back would revive the tabs it cleared and store an
      // empty Chat mirror.
      const clearsChatPlan = Array.isArray(body.models) && body.models.length === 0;
      if (storedChat && updatesChatPlan && !clearsChatPlan) {
        body.routes = {
          ...currentRoutes,
          ...bodyRoutes,
          chat: {
            ...storedChat,
            ...(body.models !== undefined ? { models: body.models } : {}),
            ...(body.strategy !== undefined ? { strategy: body.strategy } : {}),
            ...(body.config !== undefined ? { config: body.config } : {}),
          },
        } as typeof body.routes;
      }
    }

    if (body.overrideAllowedProviders === true) {
      delete body.overrideAllowedProviders;
      const currentProviders = Array.isArray(currentCombo.allowedProviders)
        ? currentCombo.allowedProviders
        : [];
      // Only widen an EXISTING restriction (#13951/COMBO_008). When the combo
      // currently has no allowedProviders restriction, currentProviders is
      // empty and unioning it with the new step providers would synthesize a
      // brand-new allowlist out of nothing — the opposite of "no restriction".
      const routeModels =
        body.routes && typeof body.routes === "object" && !Array.isArray(body.routes)
          ? Object.values(body.routes).flatMap((route) =>
              route && typeof route === "object" && !Array.isArray(route)
                ? ((route as { models?: unknown }).models ?? [])
                : []
            )
          : [];
      const providerSteps = [
        ...(Array.isArray(body.models) ? body.models : []),
        ...(Array.isArray(routeModels) ? routeModels : []),
      ] as Array<{ providerId?: string; provider?: string; model?: string }>;
      if (
        providerSteps.length > 0 &&
        body.allowedProviders === undefined &&
        currentProviders.length > 0
      ) {
        const stepProviders = providerSteps
          .map((m) => {
            if (m.providerId) return m.providerId;
            if (m.provider) return m.provider;
            if (typeof m.model !== "string" || !m.model.includes("/")) return "";
            const [aliasOrProvider, ...rest] = m.model.split("/");
            return resolveCanonicalProviderModel(aliasOrProvider, rest.join("/")).provider || "";
          })
          .filter((p): p is string => Boolean(p));
        body.allowedProviders = Array.from(new Set([...currentProviders, ...stepProviders]));
      }
    }

    const nextComboState = {
      ...currentCombo,
      ...body,
      name: comboName,
    };
    // #22406: a combo with no Chat plan keeps its targets in routes. The schema sees only the
    // body, so an update that clears them (routes: null or {}) is refused here, where the
    // stored Chat plan is known.
    if (
      (validation.data.models !== undefined || validation.data.routes !== undefined) &&
      !hasAnyComboTarget(nextComboState)
    ) {
      return comboErrorResponse(
        "COMBO_002",
        400,
        {
          firstField: "routes",
          firstMessage: "an update cannot remove every target from a combo",
        },
        request
      );
    }
    if (requiresQuotaOnlyComboRefExecute(nextComboState as never)) {
      return comboErrorResponse(
        "COMBO_002",
        400,
        {
          firstField: "config.nestedComboMode",
          firstMessage: "Quota-only combo references require nestedComboMode execute",
        },
        request
      );
    }
    const compositeValidation = validateCompositeTiersConfig(nextComboState);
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
    // Only when this update sends the Chat plan (`routes.chat` is one): a combo that became
    // invalid since it was saved can still be renamed or switched off.
    const { models, strategy, config } = validation.data;
    if (models || strategy || config || explicitChat) {
      const emissaryError = await emissarySaveError(nextComboState as ComboLike, request);
      if (emissaryError) return emissaryError;
    }

    // Check if name already exists (exclude current combo)
    if (body.name) {
      const existing = await getComboByName(body.name);
      if (existing && existing.id !== id) {
        return comboErrorResponse(
          "COMBO_004",
          400,
          { name: body.name, conflictingId: existing.id },
          request
        );
      }
    }

    // Validate nested combo DAG (no circular references, max depth)
    if (body.models || body.routes) {
      // Update the combo in the list temporarily for validation
      const updatedCombos = allCombos.map((c) =>
        comboWithCapabilityRouteSteps(c.id === id ? { ...c, ...body } : c)
      );
      if (comboName) {
        const configuredDepth = clampComboDepth(
          (nextComboState as { config?: { maxComboDepth?: unknown } }).config?.maxComboDepth
        );
        try {
          validateComboDAG(String(comboName), updatedCombos, new Set(), 0, configuredDepth);
        } catch (dagError) {
          // Sanitize the raw `dagError.message` — it can leak internal combo
          // names. Log full error server-side for debugging, return a
          // sanitized generic message to the client with a short reason tag.
          console.warn("Combo DAG validation failed:", dagError);
          const reason =
            dagError instanceof Error && /cycle/i.test(dagError.message)
              ? "cycle-detected"
              : dagError instanceof Error && /depth/i.test(dagError.message)
                ? "max-depth-exceeded"
                : "invalid-graph";
          return comboErrorResponse("COMBO_005", 400, { comboName, reason }, request);
        }
      }
    }

    const combo = await updateCombo(id, body);

    // Auto sync to Cloud if enabled
    await syncToCloudIfEnabled();

    // #8530: a combo renamed to a real model id is a supported pattern
    // (#6940 — bare-model-id provider fallback), so it is never rejected.
    // Surface it as a non-blocking warning instead of silently shadowing it.
    const warning = comboName ? buildComboNameCollisionWarning(String(comboName)) : null;
    return NextResponse.json(warning ? { ...combo, warning } : combo);
  } catch (error) {
    if (error instanceof ComboInvariantError) {
      return comboErrorResponse("COMBO_008", 400, { reason: error.message }, request);
    }
    console.log("Error updating combo:", error);
    return comboErrorResponse("INTERNAL_001", 500, undefined, request);
  }
}

// PATCH /api/combos/[id] - partial update. PUT merges the body onto the stored
// combo, so both verbs share one handler (same shape as /api/providers/[id]).
export async function PATCH(request, ctx) {
  return PUT(request, ctx);
}

// DELETE /api/combos/[id] - Delete combo
export async function DELETE(request, { params }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const query = request?.url ? new URL(request.url).searchParams : null;
    const guard = z
      .enum(["true", "false"])
      .nullable()
      .safeParse(query?.get("preserveReferences") ?? null);
    if (!guard.success) {
      return NextResponse.json(buildErrorBody(400, "Invalid preserveReferences value"), {
        status: 400,
      });
    }
    const { id } = await params;
    const existingCombo = (await getComboById(id)) as ComboRowShape | null;
    if (!existingCombo) {
      return comboErrorResponse("COMBO_007", 404, { id }, request);
    }
    if (existingCombo.name.startsWith(QUOTA_MODEL_PREFIX)) {
      return comboErrorResponse(
        "COMBO_006",
        409,
        { name: existingCombo.name, source: "quota-share" },
        request
      );
    }
    const success = await deleteCombo(id, { preserveReferences: guard.data === "true" });

    if (!success) {
      return comboErrorResponse("COMBO_007", 404, { id }, request);
    }

    // Auto sync to Cloud if enabled
    await syncToCloudIfEnabled();

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof ComboReferencedError) {
      return comboErrorResponse(
        "COMBO_009",
        409,
        { firstMessage: sanitizeErrorMessage(error.message) },
        request
      );
    }
    console.log("Error deleting combo:", error);
    return comboErrorResponse("INTERNAL_001", 500, undefined, request);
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
