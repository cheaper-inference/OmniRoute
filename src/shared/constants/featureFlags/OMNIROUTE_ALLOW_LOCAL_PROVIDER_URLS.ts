import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  label: "Allow Local Provider URLs",
  description:
    "Allow provider URLs on local/private addresses (127.0.0.1, localhost, LAN). On by default (OmniRoute is local-first): the guard then blocks cloud-metadata endpoints (all of 169.254.0.0/16 plus the known metadata hostnames). Disable for strict public-only blocking: private and loopback hosts are blocked too",
  descriptionI18nKey: "featureFlagOmnirouteAllowLocalProviderUrlsDescription",
  category: "network",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
