/**
 * Export-go-catalog — exports normalized, deterministic sorted JSON from the
 * TypeScript configuration sources into `internal/config/embed/` for Go
 * `//go:embed` consumption.
 *
 * Run: `npx tsx scripts/dev/export-go-catalog.ts`
 *
 * Output files (all deterministic, key-sorted):
 *   - internal/config/embed/provider-profiles.json   (from constants.ts PROVIDER_PROFILES)
 *   - internal/config/embed/http-status.json          (from constants.ts HTTP_STATUS)
 *   - internal/config/embed/provider-models.json      (from providerModels.ts PROVIDER_MODELS)
 *   - internal/config/embed/provider-registry.json    (from providers/index.ts REGISTRY)
 *   - internal/config/embed/provider-catalog.json     (from shared/constants/providers.ts)
 *   - internal/config/embed/pricing.json              (from shared/constants/pricing.ts)
 *   - internal/config/embed/zero-config-providers.json (copied from migration/zero-config-providers.json)
 *   - internal/config/embed/auto-catalog-ids.json     (from app/api/v1/models/autoCatalogIds.ts)
 */

import { existsSync, writeFileSync, mkdirSync, readFileSync } from "fs";
import { join, resolve } from "path";
import { pathToFileURL } from "url";
import { decodePublicCred } from "../../open-sse/utils/publicCreds.ts";

// Providers whose oauth defaults are read exclusively from environment variables
// with no literal embedded fallback (GitLab Duo client ID and secret).
const ENV_RESOLVED_OAUTH_DEFAULTS: Record<
  string,
  readonly ("clientIdDefault" | "clientSecretDefault")[]
> = {
  "gitlab-duo": ["clientIdDefault", "clientSecretDefault"],
};

// Providers whose oauth defaults pass an explicit envName to resolvePublicCred().
const ENV_OVERRIDE_OAUTH_DEFAULT_VARS: Record<
  string,
  Partial<Record<"clientIdDefault" | "clientSecretDefault", string>>
> = {
  "grok-cli": { clientIdDefault: "GROK_OAUTH_CLIENT_ID" },
  "xai-oauth": { clientIdDefault: "GROK_OAUTH_CLIENT_ID" },
};

const OAUTH_DEFAULT_ENV_PAIRS = [
  { defaultKey: "clientIdDefault", envKey: "clientIdEnv" },
  { defaultKey: "clientSecretDefault", envKey: "clientSecretEnv" },
] as const;

export function sanitizeOAuthForExport(
  providerId: string,
  oauth: Record<string, unknown>,
  env: NodeJS.ProcessEnv = process.env
): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(oauth)) {
    if (typeof v !== "function") {
      sanitized[k] = v;
    }
  }

  const alwaysOmit = new Set(ENV_RESOLVED_OAUTH_DEFAULTS[providerId] ?? []);
  for (const { defaultKey, envKey } of OAUTH_DEFAULT_ENV_PAIRS) {
    if (!(defaultKey in sanitized)) continue;
    if (alwaysOmit.has(defaultKey)) {
      delete sanitized[defaultKey];
      continue;
    }
    const defaultVal = sanitized[defaultKey];
    if (typeof defaultVal !== "string" || defaultVal === "") continue;

    const envName =
      ENV_OVERRIDE_OAUTH_DEFAULT_VARS[providerId]?.[defaultKey] ??
      (typeof sanitized[envKey] === "string" ? (sanitized[envKey] as string) : undefined);
    if (!envName) continue;
    const rawEnv = env[envName]?.trim();
    if (!rawEnv) continue;
    if (defaultVal === rawEnv || defaultVal === decodePublicCred(rawEnv)) {
      delete sanitized[defaultKey];
    }
  }

  return sanitized;
}

export function sanitizeRegistryEntry(
  providerId: string,
  value: unknown,
  env: NodeJS.ProcessEnv = process.env
): Record<string, unknown> {
  // Strip functions (urlBuilder, etc.) — JSON can't serialize them.
  const entry: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === "function") continue;
    if (k === "oauth" && v !== null && typeof v === "object" && !Array.isArray(v)) {
      entry[k] = sanitizeOAuthForExport(providerId, v as Record<string, unknown>, env);
      continue;
    }
    entry[k] = v;
  }
  return entry;
}

const isMainModule =
  Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMainModule) {
  await runExport();
}

async function runExport(): Promise<void> {
  const EMBED_DIR = join(process.cwd(), "internal", "config", "embed");
  mkdirSync(EMBED_DIR, { recursive: true });

  // Load zero-config-providers.json before writing any outputs so clean checkouts
  // without untracked migration/ artifacts fail early only if the tracked copy is missing.
  const migrationZeroConfigPath = join(process.cwd(), "migration", "zero-config-providers.json");
  const trackedZeroConfigPath = join(EMBED_DIR, "zero-config-providers.json");
  const zeroConfigSrcPath = existsSync(migrationZeroConfigPath)
    ? migrationZeroConfigPath
    : trackedZeroConfigPath;
  const zeroConfigData = JSON.parse(readFileSync(zeroConfigSrcPath, "utf8"));

  function sortedJson(value: unknown): string {
    return JSON.stringify(
      value,
      (key, value) => {
        // Sort object keys recursively for determinism.
        if (value !== null && typeof value === "object" && !Array.isArray(value)) {
          const sorted: Record<string, unknown> = {};
          for (const k of Object.keys(value).sort()) {
            sorted[k] = (value as Record<string, unknown>)[k];
          }
          return sorted;
        }
        return value;
      },
      2
    );
  }

  function writeEmbed(name: string, data: unknown): void {
    writeFileSync(join(EMBED_DIR, name), sortedJson(data) + "\n");
    console.log(`[export-go-catalog] wrote ${name}`);
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Import TS configuration sources.
  // ─────────────────────────────────────────────────────────────────────────────

  const { PROVIDER_PROFILES, HTTP_STATUS, DEFAULT_API_LIMITS, MAX_TOOLS_LIMIT } =
    await import("@omniroute/open-sse/config/constants.ts");

  const { PROVIDER_MODELS } = await import("@omniroute/open-sse/config/providerModels.ts");

  const { REGISTRY } = await import("@omniroute/open-sse/config/providers/index.ts");

  const { OAUTH_PROVIDERS, NOAUTH_PROVIDERS, APIKEY_PROVIDERS, FREE_APIKEY_PROVIDER_IDS } =
    await import("@/shared/constants/providers.ts");

  const { DEFAULT_PRICING } = await import("@/shared/constants/pricing.ts");

  const { getAdvertisedAutoIds } = await import("@/app/api/v1/models/autoCatalogIds.ts");

  // ─────────────────────────────────────────────────────────────────────────────
  // Export provider-profiles.json
  // ─────────────────────────────────────────────────────────────────────────────
  writeEmbed("provider-profiles.json", PROVIDER_PROFILES);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export http-status.json
  // ─────────────────────────────────────────────────────────────────────────────
  writeEmbed("http-status.json", HTTP_STATUS);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export provider-models.json
  // PROVIDER_MODELS is a Proxy; we need to materialize it.
  // ─────────────────────────────────────────────────────────────────────────────
  const providerModels: Record<string, unknown> = {};
  for (const key of Reflect.ownKeys(PROVIDER_MODELS)) {
    if (typeof key === "string") {
      providerModels[key] = (PROVIDER_MODELS as Record<string, unknown>)[key];
    }
  }
  writeEmbed("provider-models.json", providerModels);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export provider-registry.json
  // REGISTRY is a plain object.
  // ─────────────────────────────────────────────────────────────────────────────
  const registry: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(REGISTRY as Record<string, unknown>)) {
    registry[key] = sanitizeRegistryEntry(key, value);
  }
  writeEmbed("provider-registry.json", registry);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export provider-catalog.json
  // ─────────────────────────────────────────────────────────────────────────────
  const providerCatalog: Record<string, unknown> = {
    oauth: OAUTH_PROVIDERS,
    noauth: NOAUTH_PROVIDERS,
    apikey: APIKEY_PROVIDERS,
    free_apikey_provider_ids: Array.from(FREE_APIKEY_PROVIDER_IDS as Set<string>),
  };
  writeEmbed("provider-catalog.json", providerCatalog);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export pricing.json
  // ─────────────────────────────────────────────────────────────────────────────
  writeEmbed("pricing.json", DEFAULT_PRICING);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export zero-config-providers.json
  // ─────────────────────────────────────────────────────────────────────────────
  writeEmbed("zero-config-providers.json", zeroConfigData);

  // ─────────────────────────────────────────────────────────────────────────────
  // Export auto-catalog-ids.json
  // ─────────────────────────────────────────────────────────────────────────────
  const autoCatalogIds = Array.from(new Set(getAdvertisedAutoIds())).sort();
  writeEmbed("auto-catalog-ids.json", autoCatalogIds);

  console.log("[export-go-catalog] All exports complete.");
}
