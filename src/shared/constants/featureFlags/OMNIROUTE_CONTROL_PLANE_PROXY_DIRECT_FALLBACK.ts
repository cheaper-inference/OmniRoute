import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_CONTROL_PLANE_PROXY_DIRECT_FALLBACK",
  label: "Control-Plane Proxy Direct Fallback",
  description:
    "Allow OAuth and provider validation flows to bypass a pinned proxy and connect directly when proxy reachability pre-checks fail. Off by default because this can change account egress IP.",
  descriptionI18nKey: "featureFlagOmnirouteControlPlaneProxyDirectFallbackDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;
