"use client";

import { useTranslations } from "next-intl";

import Badge from "@/shared/components/Badge";
import { summarizeCapabilityRoutes } from "@/lib/combos/capabilityRoutes";

/**
 * What a combo with no chat models shows on its card (#23977). A combo may serve only
 * capability routes (search, web-fetch, embeddings, …), so its `models` list is empty; the
 * card names those routes instead of saying "No models". Kept out of the frozen combos page
 * so the god-file does not grow.
 */
export default function ComboRouteSummary({ routes }: { routes: unknown }) {
  const t = useTranslations("combos");
  const summaries = summarizeCapabilityRoutes(routes);
  if (summaries.length === 0) {
    return <span className="text-xs text-text-muted italic">{t("noModels")}</span>;
  }
  return (
    <>
      {summaries.map((route) => (
        <span
          key={route.endpoint}
          className="inline-flex items-center gap-1 max-w-full"
          data-testid={`combo-route-summary-${route.endpoint}`}
        >
          <Badge size="sm" variant="info">
            {t(`endpointTabs.${route.endpoint}`)}
          </Badge>
          <span className="text-3xs text-text-muted">
            {t("liveTargetCount", { count: route.targetCount })}
          </span>
        </span>
      ))}
    </>
  );
}
