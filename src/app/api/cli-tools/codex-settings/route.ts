"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { parse as parseToml, stringify as stringifyToml } from "smol-toml";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  ensureCliConfigWriteAllowed,
  getCliConfigPaths,
  getCliRuntimeStatus,
} from "@/shared/services/cliRuntime";
import { createMultiBackup } from "@/shared/services/backupService";
import { saveCliToolLastConfigured, deleteCliToolLastConfigured } from "@/lib/db/cliToolState";
import { codexSettingsConfigSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { resolveApiKey } from "@/shared/services/apiKeyResolver";
import { normalizeCodexBaseUrl } from "@/shared/utils/codexBaseUrl";
import { migrateCodexFeatureFlags } from "@/shared/utils/codexConfig";
import {
  getCodexCatalogPath,
  getCodexDesktopCatalogUrl,
  listOmniRouteChatModels,
  prepareCodexDesktopCatalog,
  removeCodexModelCatalog,
  writeCodexModelCatalog,
  type CodexCatalogWriteResult,
} from "@/lib/cliTools/codexModelCatalogWriter";
import {
  configClobberRefusalResponse,
  parseJsonObject,
  readExistingConfig,
} from "../_lib/readExistingConfig";

const getCodexConfigPath = () => getCliConfigPaths("codex").config;
const getCodexAuthPath = () => getCliConfigPaths("codex").auth;
const getCodexDir = () => path.dirname(getCodexConfigPath());
// The catalog path is stored with forward slashes (Codex accepts them on Windows).
const toTomlPath = (filePath: string) => filePath.replace(/\\/g, "/");

type TomlDoc = Record<string, unknown>;

const asRecord = (value: unknown): TomlDoc =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as TomlDoc) : {};

const CODEX_DESKTOP_KEY = "OMNIROUTE_API_KEY";

function isDesktopProvider(provider: TomlDoc) {
  return (
    provider.env_key === CODEX_DESKTOP_KEY &&
    typeof provider.base_url === "string" &&
    provider.model_catalog_url === getCodexDesktopCatalogUrl(provider.base_url)
  );
}

// The whole document is parsed and written back with a full TOML parser, so every value the
// merge does not own (arrays, inline tables, quoted keys, arrays of tables) stays valid TOML.
// A config.toml that Codex itself could not load throws here and is refused, never rewritten.
// shortcut: comments and formatting are not kept (smol-toml has no comment model), only values.
// Integers parse as BigInt and plain numbers write as floats, so `30.0` stays a float and `60`
// stays an integer. The merge only writes strings, so BigInt never reaches a key it owns.
const parseConfig = (content: string): TomlDoc =>
  parseToml(content, { integersAsBigInt: true }) as TomlDoc;
const toToml = (doc: TomlDoc) => stringifyToml(doc, { numbersAsFloat: true }) + "\n";

const ownsLocalCatalog = (value: unknown, codexDir: string) =>
  typeof value === "string" && toTomlPath(value) === toTomlPath(getCodexCatalogPath(codexDir));

function recordCodexConfigured() {
  try {
    saveCliToolLastConfigured("codex");
  } catch {
    /* non-critical */
  }
}

async function registerDesktopProvider(baseUrl: string) {
  const configPath = getCodexConfigPath();
  const codexDir = path.dirname(configPath);
  const doc = (await readExistingConfig(configPath, parseConfig)) ?? {};
  if ("model_catalog_json" in doc && !ownsLocalCatalog(doc.model_catalog_json, codexDir)) {
    return NextResponse.json(
      buildErrorBody(
        409,
        "Codex's model_catalog_json overrides provider-specific catalogs. Remove the setting before adding OmniRoute to Codex Desktop."
      ),
      { status: 409 }
    );
  }

  await fs.mkdir(codexDir, { recursive: true });
  await createMultiBackup("codex", [configPath]);
  try {
    await prepareCodexDesktopCatalog(codexDir);
  } catch (error) {
    console.log("Error preparing Codex Desktop model catalog:", error);
    return NextResponse.json(
      buildErrorBody(503, "Could not prepare the model catalog from the installed Codex CLI"),
      { status: 503 }
    );
  }

  const normalizedBaseUrl = normalizeCodexBaseUrl(baseUrl, "responses");
  delete doc.model_catalog_json;
  doc.model_providers = {
    ...asRecord(doc.model_providers),
    omniroute: {
      name: "OmniRoute",
      base_url: normalizedBaseUrl,
      wire_api: "responses",
      env_key: CODEX_DESKTOP_KEY,
      model_catalog_url: getCodexDesktopCatalogUrl(normalizedBaseUrl),
    },
  };
  await fs.writeFile(configPath, toToml(doc));
  recordCodexConfigured();
  return NextResponse.json({ success: true, configPath });
}

// migrateCodexFeatureFlags reads `[features]` from `_sections`; the parsed document is that map.
const migrateFeatureFlags = (doc: TomlDoc) =>
  migrateCodexFeatureFlags({
    _root: {},
    _sections: doc as Record<string, Record<string, unknown>>,
  });

// A root openai_base_url is OmniRoute's only when it equals the base_url OmniRoute wrote into
// [model_providers.omniroute] (or is about to write). Any other value is the user's own route.
const trimUrl = (url: unknown) => (typeof url === "string" ? url.trim().replace(/\/+$/, "") : null);
const deleteOwnedRootUrl = (doc: TomlDoc, ...ownedUrls: string[]) => {
  const current = trimUrl(doc.openai_base_url);
  const providers = asRecord(doc.model_providers);
  const owned = [asRecord(providers.omniroute).base_url, ...ownedUrls];
  if (current !== null && owned.some((url) => trimUrl(url) === current)) {
    delete doc.openai_base_url;
  }
};

// Read current config.toml
const readConfig = async () => {
  try {
    const configPath = getCodexConfigPath();
    const content = await fs.readFile(configPath, "utf-8");
    return content;
  } catch (error: any) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
};

// Check if config has OmniRoute settings
const hasOmniRouteConfig = (config: string | null) => {
  if (!config) return false;
  return (
    config.includes("openai_base_url") ||
    config.includes('model_provider = "omniroute"') ||
    config.includes("[model_providers.omniroute]")
  );
};

// GET - Check codex CLI and read current settings
export async function GET(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const runtime = await getCliRuntimeStatus("codex");

    if (!runtime.installed || !runtime.runnable) {
      return NextResponse.json({
        installed: runtime.installed,
        runnable: runtime.runnable,
        command: runtime.command,
        commandPath: runtime.commandPath,
        runtimeMode: runtime.runtimeMode,
        reason: runtime.reason,
        config: null,
        message:
          runtime.installed && !runtime.runnable
            ? "Codex CLI is installed but not runnable"
            : "Codex CLI is not installed",
      });
    }

    const config = await readConfig();

    return NextResponse.json({
      installed: runtime.installed,
      runnable: runtime.runnable,
      command: runtime.command,
      commandPath: runtime.commandPath,
      runtimeMode: runtime.runtimeMode,
      reason: runtime.reason,
      config,
      hasOmniRoute: hasOmniRouteConfig(config),
      configPath: getCodexConfigPath(),
    });
  } catch (error) {
    console.log("Error checking codex settings:", error);
    return NextResponse.json({ error: "Failed to check codex settings" }, { status: 500 });
  }
}

// POST - Update OmniRoute settings (merge with existing config)
export async function POST(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  let rawBody;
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
    const writeGuard = ensureCliConfigWriteAllowed();
    if (writeGuard) {
      return NextResponse.json({ error: writeGuard }, { status: 403 });
    }

    // (#549) Extract keyId BEFORE validation — Zod strips unknown fields!
    // The dashboard sends masked key strings — resolving by ID guarantees
    // we always write the full key value to the config file.
    const keyId = typeof rawBody?.keyId === "string" ? rawBody.keyId.trim() : null;

    const validation = validateBody(codexSettingsConfigSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    if (validation.data.mode === "desktop") {
      return await registerDesktopProvider(validation.data.baseUrl);
    }
    const { baseUrl, model, reasoningEffort, wireApi, modelMappings, modelCatalog } =
      validation.data;
    // Canonical key resolution (#13563): by keyId -> submitted apiKey -> sk_omniroute.
    // Matches cline/forge/openclaw/grok-build/jcode-settings.
    const apiKey = await resolveApiKey(keyId, validation.data.apiKey);

    const codexDir = getCodexDir();
    const configPath = getCodexConfigPath();
    const authPath = getCodexAuthPath();

    // Ensure directory exists
    await fs.mkdir(codexDir, { recursive: true });

    // Backup current configs before modifying
    await createMultiBackup("codex", [configPath, authPath]);

    // Read BOTH files before writing either one. A file that exists but cannot
    // be read or parsed is not an empty config: the merge below writes the result
    // back, which would replace every provider/MCP server in config.toml and the
    // ChatGPT OAuth tokens in auth.json. Only ENOENT means "start fresh".
    const doc: TomlDoc = (await readExistingConfig(configPath, parseConfig)) ?? {};
    const authData: Record<string, any> =
      (await readExistingConfig(authPath, parseJsonObject)) ?? {};

    // Carry the user's intent forward off the deprecated Codex feature flag (#1327).
    migrateFeatureFlags(doc);

    // Update only OmniRoute related fields (api_key goes to auth.json, not config.toml)
    doc.model = model;

    if (reasoningEffort && reasoningEffort !== "none") {
      // Optional Codex reasoning effort.
      doc.model_reasoning_effort = reasoningEffort;
    } else {
      delete doc.model_reasoning_effort;
    }

    const effectiveWireApi = wireApi ?? "responses";
    const normalizedBaseUrl = normalizeCodexBaseUrl(baseUrl, effectiveWireApi);

    // Read the previous OmniRoute URL before the provider section is replaced below.
    deleteOwnedRootUrl(doc, normalizedBaseUrl);

    // Always create a custom provider to reliably pass wire_api and use OMNIROUTE_API_KEY
    doc.model_provider = "omniroute";
    doc.model_providers = {
      ...asRecord(doc.model_providers),
      omniroute: {
        name: "OmniRoute",
        base_url: normalizedBaseUrl,
        wire_api: effectiveWireApi,
        env_key: "OPENAI_API_KEY",
      },
    };

    // Process model aliases into notice.model_migrations
    const notice = asRecord(doc.notice);
    if (modelMappings && Object.keys(modelMappings).length > 0) {
      doc.notice = {
        ...notice,
        model_migrations: { ...asRecord(notice.model_migrations), ...modelMappings },
      };
    } else if ("model_migrations" in notice) {
      delete notice.model_migrations;
      if (Object.keys(notice).length === 0) delete doc.notice;
    }

    // Point Codex's /model picker at an OmniRoute catalog. Fail-open: on any failure
    // Apply still succeeds, a previous value is left alone and a warning is returned.
    let catalog: CodexCatalogWriteResult | null = null;
    if (modelCatalog === true) {
      catalog = await writeCodexModelCatalog({
        codexDir,
        selectedModels: [model, ...Object.values(modelMappings ?? {})],
        listModels: () => listOmniRouteChatModels(request),
      });
      if (catalog.catalogPath) doc.model_catalog_json = toTomlPath(catalog.catalogPath);
    }

    // Write merged config
    const configContent = toToml(doc);
    await fs.writeFile(configPath, configContent);

    // Update auth.json with OPENAI_API_KEY (Codex reads this first)
    authData.OPENAI_API_KEY = apiKey;
    await fs.writeFile(authPath, JSON.stringify(authData, null, 2));

    recordCodexConfigured();

    return NextResponse.json({
      success: true,
      message: "Codex settings applied successfully!",
      configPath,
      ...(catalog?.catalogPath
        ? { catalogPath: catalog.catalogPath, catalogModelCount: catalog.count }
        : {}),
      ...(catalog?.warning ? { catalogWarning: catalog.warning } : {}),
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error updating codex settings:", error);
    return NextResponse.json({ error: "Failed to update codex settings" }, { status: 500 });
  }
}

async function removeLegacyAuthKey(authPath: string) {
  try {
    const existingAuth = await fs.readFile(authPath, "utf-8");
    const authData = JSON.parse(existingAuth);
    delete authData.OPENAI_API_KEY;
    if (Object.keys(authData).length === 0) {
      await fs.unlink(authPath);
    } else {
      await fs.writeFile(authPath, JSON.stringify(authData, null, 2));
    }
  } catch {
    /* No auth file */
  }
}

function removeOmniRouteConfig(doc: TomlDoc, codexDir: string) {
  const providers = asRecord(doc.model_providers);
  const desktop = isDesktopProvider(asRecord(providers.omniroute));
  const legacyAuth = !desktop && ("omniroute" in providers || doc.model_provider === "omniroute");
  if (!desktop) {
    migrateFeatureFlags(doc);
    deleteOwnedRootUrl(doc);
  }
  if (doc.model_provider === "omniroute") {
    if (!desktop) delete doc.model;
    delete doc.model_provider;
  }
  if ("omniroute" in providers) {
    delete providers.omniroute;
    if (Object.keys(providers).length === 0) delete doc.model_providers;
  }
  if (ownsLocalCatalog(doc.model_catalog_json, codexDir)) {
    delete doc.model_catalog_json;
  }
  return legacyAuth;
}

// DELETE - Remove OmniRoute settings only (keep other settings)
export async function DELETE(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const writeGuard = ensureCliConfigWriteAllowed();
    if (writeGuard) {
      return NextResponse.json({ error: writeGuard }, { status: 403 });
    }

    const configPath = getCodexConfigPath();

    // Backup current configs before resetting
    await createMultiBackup("codex", [configPath, getCodexAuthPath()]);

    // Read and parse existing config; a file that does not parse is refused, not rewritten.
    const doc = await readExistingConfig(configPath, parseConfig);
    if (doc === null) {
      return NextResponse.json({
        success: true,
        message: "No config file to reset",
      });
    }

    const codexDir = getCodexDir();
    const legacyAuth = removeOmniRouteConfig(doc, codexDir);

    // Write updated config
    const configContent = toToml(doc);
    await fs.writeFile(configPath, configContent);

    if (legacyAuth) await removeLegacyAuthKey(getCodexAuthPath());

    await removeCodexModelCatalog(codexDir);

    // Clear last-configured timestamp
    try {
      deleteCliToolLastConfigured("codex");
    } catch {
      /* non-critical */
    }

    return NextResponse.json({
      success: true,
      message: "OmniRoute settings removed successfully",
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error resetting codex settings:", error);
    return NextResponse.json({ error: "Failed to reset codex settings" }, { status: 500 });
  }
}
