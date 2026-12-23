import { handleComboChat } from "@omniroute/open-sse/services/combo.ts";
import type { ComboLike, ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types.ts";
import {
  narrowMediaConnectionScope,
  pinnedConnectionIds,
} from "@omniroute/open-sse/services/mediaComboFallback.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { getSettings } from "@/lib/db/settings";
import {
  bindComboTargetGate,
  createComboTargetKeyGate,
  createOidcComboTargetGate,
} from "@/sse/services/keyConnectionScope";
import * as log from "@/sse/utils/logger";
import type { ApiKeyPolicyResult } from "@/shared/utils/apiKeyPolicy";
import type { ComboEndpoint } from "@omniroute/open-sse/config/comboEndpoints.ts";

interface ModelEndpointComboOptions {
  name: string;
  endpoint: ComboEndpoint;
  request: Request;
  body: Record<string, unknown>;
  policy: ApiKeyPolicyResult;
  allowedConnections: string[] | null;
  settings?: Record<string, unknown>;
  dispatch: (
    body: Record<string, unknown>,
    allowedConnections: string[] | null,
    target: ResolvedComboTarget
  ) => Promise<Response>;
}

/** Adapt a persisted combo record to the runtime combo contract. */
function asCombo(record: Record<string, unknown>): ComboLike {
  return {
    ...record,
    name: String(record.name || ""),
    models: Array.isArray(record.models) ? record.models : [],
  };
}

/** Execute a non-web endpoint combo with policy and account scope preserved. */
export async function runModelEndpointCombo(options: ModelEndpointComboOptions): Promise<Response> {
  try {
    const record = await getComboByName(options.name);
    if (!record) return errorResponse(404, "Unknown routing combo");
    if (record.isActive === false) return errorResponse(400, "Routing combo is inactive");
    const executed = { combo: record, endpoint: options.endpoint };
    return await handleComboChat({
      body: { ...options.body, model: options.name, stream: false },
      combo: asCombo(record),
      endpointCapability: options.endpoint,
      allCombos: (await getCombos()).map(asCombo),
      settings:
        options.settings ?? ((await getSettings().catch(() => ({}))) as Record<string, unknown>),
      log,
      signal: options.request.signal,
      apiKeyAllowedConnections: options.allowedConnections,
      isModelAvailable: bindComboTargetGate(
        createComboTargetKeyGate(options.policy, options.name),
        executed
      ),
      isTargetPermitted: bindComboTargetGate(
        createOidcComboTargetGate(options.policy, options.name),
        executed
      ),
      handleSingleModel: async (routedBody, model, target) => {
        if (options.request.signal.aborted) return errorResponse(499, "Request aborted");
        if (!target || !("modelStr" in target)) {
          return errorResponse(400, "Invalid capability combo target");
        }
        return options.dispatch(
          { ...routedBody, model },
          narrowMediaConnectionScope(options.allowedConnections, pinnedConnectionIds(target)),
          target
        );
      },
    });
  } catch (error) {
    log.error("CAPABILITY_COMBO", "Failed to resolve endpoint combo", error);
    return errorResponse(500, "Failed to resolve endpoint combo");
  }
}
