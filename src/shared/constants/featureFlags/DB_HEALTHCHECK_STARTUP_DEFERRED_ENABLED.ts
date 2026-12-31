import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED",
  label: "DB Health Check: Defer Startup Scan",
  description:
    "Run the startup DB integrity/health check after the server starts accepting requests (via setImmediate) instead of blocking startup until it completes. Off by default: a database under 128 MiB is checked before the first request is served. Databases of 128 MiB or more are always checked after startup, in a child process, because the scan can block the server for minutes. On: every database is checked that way.",
  descriptionI18nKey: "featureFlagDbHealthcheckStartupDeferredEnabledDescription",
  category: "health",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
