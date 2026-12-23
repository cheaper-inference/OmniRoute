import { NextResponse } from "next/server";
import {
  fetchRouterModels,
  resolveEmissaryBaseUrl,
  resolveEmissaryEndpoint,
} from "@omniroute/open-sse/services/emissary/client.ts";
import { EMISSARY_PROVIDER_ID } from "@omniroute/open-sse/services/emissary/schema.ts";
import { findUsageBlocks, targetKey } from "@omniroute/open-sse/services/emissary/targets.ts";
import { describeUsageBlock } from "@omniroute/open-sse/services/emissary/usageCapability.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { emissaryHost } from "@/lib/emissary/host";
import { savedConnectionProvider, toUsageStep } from "@/lib/emissary/saveCheck";
import { suggestMapping } from "@/lib/emissary/suggestMapping";
import { emissaryRouterModelsSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

const UNREACHABLE = "Emissary is unreachable";

function failure(status: number, message: string) {
  return NextResponse.json(buildErrorBody(status, message), { status });
}

/** Why no key was found: a saved connection may be inactive, cooling down or expired. */
async function missingKeyMessage(connectionId: string | undefined): Promise<string> {
  const provider = connectionId ? await savedConnectionProvider(connectionId) : null;
  return provider === EMISSARY_PROVIDER_ID
    ? "This Emissary connection can't be used right now. Check it under Providers."
    : "Add an Emissary key first";
}

/**
 * POST /api/combos/emissary/router-models
 *
 * Emissary's router models for the combo builder, with a suggested mapping to the given model
 * steps and the steps that can't be used. The key is read here and never returned, and a
 * failure carries a fixed message. Management auth only.
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      },
      { status: 400 }
    );
  }

  const validation = validateBody(emissaryRouterModelsSchema, rawBody);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const { connectionId } = validation.data;
    const endpoint = await resolveEmissaryEndpoint({ connectionId });
    if (!endpoint) {
      return resolveEmissaryBaseUrl()
        ? failure(400, await missingKeyMessage(connectionId))
        : failure(502, UNREACHABLE);
    }
    const result = await fetchRouterModels(endpoint, { timeoutMs: 10_000 });
    if (result.ok !== true) {
      return failure(
        502,
        result.reason === "unauthorized" ? "Emissary refused this key" : UNREACHABLE
      );
    }

    const steps = validation.data.steps.flatMap((step) => toUsageStep(step) ?? []);
    const blocks = await findUsageBlocks(steps, emissaryHost);
    const blocked = new Map(
      blocks.map(({ modelStr, reason }) => [targetKey(modelStr), describeUsageBlock(reason)])
    );
    const problemOf = (modelStr: string) => blocked.get(targetKey(modelStr));
    const modelStrs = steps.map((step) => step.modelStr);
    // The save refuses a model that can't report usage, so none is suggested.
    const usable = modelStrs.filter((modelStr) => !problemOf(modelStr));

    const { routerModels } = result.value;
    return NextResponse.json({
      default: result.value.default,
      routerModels,
      suggestedMapping: Object.fromEntries(
        routerModels.map(({ id, models }) => [id, suggestMapping(models, usable)])
      ),
      unpricedLabels: Object.fromEntries(
        routerModels.map(({ id, models }) => [
          id,
          models.filter((model) => model.inputPerMtok === null).map((model) => model.label),
        ])
      ),
      usageProblems: Object.fromEntries(
        modelStrs.flatMap((modelStr) => {
          const problem = problemOf(modelStr);
          return problem ? [[modelStr, problem]] : [];
        })
      ),
    });
  } catch {
    return failure(500, "Failed to load Emissary router models");
  }
}
