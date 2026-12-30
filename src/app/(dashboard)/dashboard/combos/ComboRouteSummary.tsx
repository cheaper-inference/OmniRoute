"use client";

import { useTranslations } from "next-intl";

import Badge from "@/shared/components/Badge";
import {
  capabilityRouteEndpoints,
  type ComboCapabilityRoutes,
} from "@/lib/combos/capabilityRoutes";

/**
 * What a combo with no chat models shows on its card (#23977). A combo may serve only
 * capability routes (search, web-fetch, embeddings, …), so its `models` list is empty; the
 * card names those routes instead of saying "No models". Kept out of the frozen combos page
 * so the god-file does not grow.
 */
export default function ComboRouteSummary({ routes }: { routes: unknown }) {
  const t = useTranslations("combos");
  const endpoints = capabilityRouteEndpoints(routes);
  const plans = routes as ComboCapabilityRoutes;
  if (endpoints.length === 0) {
    return <span className="text-xs text-text-muted italic">{t("noModels")}</span>;
  }
  return (
    <>
      {endpoints.map((endpoint) => (
        <Badge
          key={endpoint}
          size="sm"
          variant="info"
          data-testid={`combo-route-summary-${endpoint}`}
        >
          {t("routeTargetCount", {
            endpoint: t(`endpointTabs.${endpoint}`),
            count: plans[endpoint]?.models.length ?? 0,
          })}
        </Badge>
      ))}
    </>
  );
}
