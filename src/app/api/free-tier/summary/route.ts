import {
  computePublicFreeHeadline,
  computeRowSumMirror,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import {
  FREE_CATALOG_CURATED_AT,
  FREE_MODEL_BUDGETS,
} from "@omniroute/open-sse/config/freeModelCatalog.data.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import type { RadarFeedRowSum } from "@/lib/radar/feedSchema";
import { getRadarCatalog } from "@/lib/radar";
import { getActivePromotionsSummary } from "@/lib/radar/promotions";
import { sumUsageTokensThisMonth } from "@/lib/db/usageSummary";
import type { FreeTierSummary } from "@/shared/types/freeTierSummary";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { listNoCredentialProviders } from "@/shared/utils/providerCredentialRequirement";

import {
  computeBudgetTotals,
  hasKnownGates,
  toBudgetEntries,
  type BudgetEntry,
} from "./toBudgetEntry";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const RELEASE_BY_KEY = new Map(
  FREE_MODEL_BUDGETS.map((entry) => [`${entry.provider}:${entry.modelId}`, entry])
);

function resolveRowSum(
  feedRowSum: RadarFeedRowSum | null | undefined,
  releaseEntries: BudgetEntry[] | undefined,
  asOf: Date
): Pick<FreeTierSummary, "rowSum" | "rowSumSource"> {
  if (feedRowSum?.method === "row-sum-v1") {
    const {
      liveTokensPerMonth: liveTokens,
      retiredTokensPerMonth: retiredTokens,
      totalTokensPerMonth: totalTokens,
    } = feedRowSum;
    return {
      rowSumSource: "radar",
      rowSum: {
        method: "row-sum-v1",
        liveTokens,
        retiredTokens,
        totalTokens,
        retiredShare: totalTokens > 0 ? retiredTokens / totalTokens : 0,
      },
    };
  }

  const { method, liveTokens, retiredTokens, totalTokens, retiredShare } = computeRowSumMirror({
    entries: releaseEntries?.filter(hasKnownGates),
    asOf,
  });
  return {
    rowSumSource: "release",
    rowSum: { method, liveTokens, retiredTokens, totalTokens, retiredShare },
  };
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS });
}

type RadarCatalog = ReturnType<typeof getRadarCatalog>;
type ServedOverlay = NonNullable<RadarCatalog["meta"]>;

/** D35: every caller can read a current overlay from the free public catalog. */
function resolveServedCatalog({ entries, meta }: RadarCatalog): {
  overlay: ServedOverlay | null;
  servedEntries: BudgetEntry[] | undefined;
} {
  const overlay = meta !== null && !meta.olderThanRelease ? meta : null;
  // The accessor has already applied local model state to the shipped catalog
  // when the feed is stale.
  const servedEntries = overlay || meta?.olderThanRelease ? toBudgetEntries(entries) : undefined;
  return { overlay, servedEntries };
}

function computeServedHeadline(
  servedEntries: BudgetEntry[] | undefined
): Pick<FreeTierSummary, "realTokens" | "socialGatedTokens"> {
  const headline = computePublicFreeHeadline({
    entries: servedEntries?.filter(hasKnownGates),
  });
  return {
    realTokens: headline.steadyRecurringTokens,
    socialGatedTokens: headline.socialGatedRecurringTokens,
  };
}

/** Which source answered, and the date of what was actually served. */
function describeSource(
  overlay: ServedOverlay | null,
  servedAt: Date
): Pick<FreeTierSummary, "catalogUpdatedAt" | "catalogSource" | "source" | "priceReference"> {
  const catalogUpdatedAt = overlay ? overlay.generatedAt : FREE_CATALOG_CURATED_AT;
  return {
    catalogUpdatedAt,
    catalogSource: overlay ? "radar-overlay" : "baseline",
    source: {
      kind: overlay ? "radar" : "release",
      version: overlay?.version ?? null,
      generatedAt: catalogUpdatedAt,
      servedAt: servedAt.toISOString(),
    },
    priceReference: overlay?.priceReference ?? null,
  };
}

/**
 * #13679: usedThisMonth/remaining reveal the operator's own local usage —
 * unlike the catalog totals, that is not meant to be public. Withhold both
 * from unauthenticated callers instead of gating the whole route, so the
 * intentionally-public catalog fields stay served to everyone.
 */
function usageFields(
  authed: boolean,
  steadyRecurringTokens: number
): Pick<FreeTierSummary, "usedThisMonth" | "remaining"> {
  if (!authed) return { usedThisMonth: null, remaining: null };
  const usedThisMonth = sumUsageTokensThisMonth();
  return { usedThisMonth, remaining: Math.max(0, steadyRecurringTokens - usedThisMonth) };
}

export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const excludeTosAvoid = url.searchParams.get("excludeTosAvoid") === "1";

  // Resolve feed age and local model state in the shared catalog accessor.
  const catalog = getRadarCatalog();

  // #13679: wildcard CORS serves the public catalog. Authentication controls
  // access to the operator's local usage and remaining tokens.
  const authed = await isAuthenticated(req);
  const { overlay, servedEntries } = resolveServedCatalog(catalog);
  const totals = computeBudgetTotals(servedEntries, excludeTosAvoid);
  const servedAt = new Date();

  const body: FreeTierSummary = {
    ...totals,
    perModel: totals.perModel.map((row) => ({
      ...row,
      inRelease: RELEASE_BY_KEY.has(`${row.provider}:${row.modelId}`),
      routable: Object.hasOwn(REGISTRY, row.provider),
    })),
    ...usageFields(authed, totals.steadyRecurringTokens),
    ...describeSource(overlay, servedAt),
    // Computed here, not in the component: deriving it client-side would pull
    // the whole provider REGISTRY into the browser bundle.
    noCredentialProviders: listNoCredentialProviders(),
    ...resolveRowSum(overlay?.rowSum, overlay ? undefined : servedEntries, servedAt),
    ...computeServedHeadline(servedEntries),
    activePromotions: getActivePromotionsSummary(),
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}
