import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  getPricing,
  getPricingWithSources,
  getUpstreamPricing,
  updatePricing,
  resetPricing,
  resetAllPricing,
} from "@/lib/db/settings";
import { diffPricingRows, listPricingRows } from "@/lib/pricingRows";
import { pricingRowsQuerySchema, updatePricingSchema } from "@/shared/validation/schemas";
import {
  formatValidationMessage,
  isValidationFailure,
  validateBody,
} from "@/shared/validation/helpers";

/** The rows a filtered request asked for, or null when it wants the whole table. */
async function readPricingRows(searchParams: URLSearchParams) {
  const wantsDiff = searchParams.get("diff") === "true";
  if (!wantsDiff && !["provider", "model", "limit"].some((name) => searchParams.has(name))) {
    return null;
  }
  const { limit, ...filter } = pricingRowsQuerySchema.parse(Object.fromEntries(searchParams));
  const { pricing, sourceMap } = await getPricingWithSources();
  if (wantsDiff) {
    return { diff: diffPricingRows(pricing, sourceMap, await getUpstreamPricing(), filter) };
  }
  return { items: listPricingRows(pricing, sourceMap, filter).slice(0, limit) };
}

/**
 * GET /api/pricing
 * Get current pricing configuration (merged user + defaults)
 * Query params (optional): ?provider=xxx&model=yyy&limit=50 returns { items } with one row per
 * model, ?diff=true[&model=yyy] returns { diff } with the prices the user changed
 */
export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("includeSources") === "1") {
      return NextResponse.json(await getPricingWithSources());
    }
    const rows = await readPricingRows(searchParams);
    if (rows) return NextResponse.json(rows);

    const pricing = await getPricing();
    return NextResponse.json(pricing);
  } catch (error: unknown) {
    console.error("Error fetching pricing:", error);
    return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 });
  }
}

/**
 * PATCH /api/pricing
 * Update pricing configuration
 * Body: { provider: { model: { input: number, output: number, cached: number, ... } } }
 */
export async function PATCH(request: Request) {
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

  try {
    const validation = validateBody(updatePricingSchema, rawBody);
    if (isValidationFailure(validation)) {
      // #12494: PricingTab reads this payload as `{ error?: string }` and feeds it
      // straight to `new Error(...)`, so handing back the `{ message, details }`
      // object rendered as "Falha ao salvar preços: [object Object]". Send a string.
      // `formatValidationMessage` names the offending field ("field: reason") instead
      // of the bare "Invalid request" constant, so the toast stays actionable (#10849).
      return NextResponse.json(
        { error: formatValidationMessage(validation.error) },
        { status: 400 }
      );
    }
    const body = validation.data;

    const updatedPricing = await updatePricing(body);
    return NextResponse.json(updatedPricing);
  } catch (error: unknown) {
    console.error("Error updating pricing:", error);
    return NextResponse.json({ error: "Failed to update pricing" }, { status: 500 });
  }
}

/**
 * DELETE /api/pricing
 * Reset pricing to defaults
 * Query params: ?provider=xxx&model=yyy (optional). `model` needs `provider` (400 otherwise).
 */
export async function DELETE(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const provider = searchParams.get("provider");
    const model = searchParams.get("model");

    if (model && !provider) {
      // A model alone names no scope: falling through would reset every provider's overrides.
      return NextResponse.json(
        { error: "provider is required when model is set" },
        { status: 400 }
      );
    }

    if (provider && model) {
      // Reset specific model
      await resetPricing(provider, model);
    } else if (provider) {
      // Reset entire provider
      await resetPricing(provider);
    } else {
      // Reset all pricing
      await resetAllPricing();
    }

    const pricing = await getPricing();
    return NextResponse.json(pricing);
  } catch (error: unknown) {
    console.error("Error resetting pricing:", error);
    return NextResponse.json({ error: "Failed to reset pricing" }, { status: 500 });
  }
}
