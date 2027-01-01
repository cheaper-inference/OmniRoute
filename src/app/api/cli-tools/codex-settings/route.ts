"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  ensureCliConfigWriteAllowed,
  getCliConfigPaths,
  getCliRuntimeStatus,
} from "@/shared/services/cliRuntime";
import { createMultiBackup } from "@/shared/services/backupService";
import { writeOwnerOnlyFile } from "@/lib/cli-helper/writeOwnerOnlyFile";
import { writeFilesWithRollback } from "@/lib/cli-helper/configTransaction";
import { saveCliToolLastConfigured, deleteCliToolLastConfigured } from "@/lib/db/cliToolState";
import { codexSettingsConfigSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { resolveApiKey } from "@/shared/services/apiKeyResolver";
import { normalizeCodexBaseUrl } from "@/shared/utils/codexBaseUrl";
import { migrateCodexFeatureFlags } from "@/shared/utils/codexConfig";
import { restartRunningCodexDaemon } from "@/lib/cliTools/codexModelCatalogRuntime";
import {
  parseCodexConfig,
  readCodexContextWindow,
  setCodexContextWindow,
  stringifyCodexConfig,
  tryParseCodexConfig,
  withCodexConfigWrite,
  type CodexConfigDocument as TomlDoc,
} from "@/lib/cliTools/codexContextWindow";
import {
  getCodexDesktopCatalogUrl,
  prepareCodexDesktopCatalog,
  removeCodexModelCatalog,
  syncCodexConfigCatalog,
  usesOmniRouteCodexCatalog,
} from "@/lib/cliTools/codexModelCatalogWriter";
import { syncCodexNativeImages } from "@/lib/cliTools/codexNativeImagesConfig";
import {
  configClobberRefusalResponse,
  parseJsonObject,
  readExistingConfig,
} from "../_lib/readExistingConfig";
import { maskCliConfigSecrets, maskCliConfigText } from "../_lib/maskCliConfig";

const getCodexConfigPath = () => getCliConfigPaths("codex").config;
const getCodexAuthPath = () => getCliConfigPaths("codex").auth;
const getCodexDir = () => path.dirname(getCodexConfigPath());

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
  const doc = (await readExistingConfig(configPath, parseCodexConfig)) ?? {};
  if ("model_catalog_json" in doc && !usesOmniRouteCodexCatalog(doc, codexDir)) {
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
  await writeOwnerOnlyFile(configPath, stringifyCodexConfig(doc));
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

function updateContextWindow(doc: TomlDoc, model: string, contextWindow?: number | null): boolean {
  const previous = readCodexContextWindow(doc);
  if (contextWindow !== undefined) {
    setCodexContextWindow(doc, contextWindow);
    return previous !== null || contextWindow !== null;
  }
  if (doc.model_provider === "omniroute" && doc.model !== model && previous !== null) {
    setCodexContextWindow(doc, null);
    return true;
  }
  return false;
}

async function applyCatalogSettings(
  request: Request,
  codexDir: string,
  doc: TomlDoc,
  modelCatalog: boolean | undefined,
  contextChanged: boolean
) {
  const owned = usesOmniRouteCodexCatalog(doc, codexDir);
  const contextWindow = readCodexContextWindow(doc);
  if (modelCatalog === false && contextWindow === null) {
    if (owned) delete doc.model_catalog_json;
    return null;
  }
  if (!modelCatalog && !(contextChanged && (owned || contextWindow !== null))) {
    return null;
  }
  const result = await syncCodexConfigCatalog(request, codexDir, doc);
  if (result.warning && contextChanged && owned) delete doc.model_catalog_json;
  return result;
}

type CodexCliSettings = Extract<z.infer<typeof codexSettingsConfigSchema>, { mode: "cli" }>;

function mergeModelSettings(doc: TomlDoc, settings: CodexCliSettings, apiKey: string) {
  // Codex CLI refuses wire_api = "chat" at config load. Older callers still send wireApi "chat",
  // so the schema accepts it, but the file always gets "responses".
  const { baseUrl, model, reasoningEffort, modelMappings, contextWindow } = settings;
  const contextChanged = updateContextWindow(doc, model, contextWindow);
  delete doc.model_max_output_tokens;
  doc.model = model;

  if (reasoningEffort && reasoningEffort !== "none") {
    doc.model_reasoning_effort = reasoningEffort;
  } else {
    delete doc.model_reasoning_effort;
  }

  const normalizedBaseUrl = normalizeCodexBaseUrl(baseUrl, "responses");
  deleteOwnedRootUrl(doc, normalizedBaseUrl);
  doc.model_provider = "omniroute";
  doc.model_providers = {
    ...asRecord(doc.model_providers),
    omniroute: {
      name: "OmniRoute",
      base_url: normalizedBaseUrl,
      wire_api: "responses",
      // Codex reads env_key from the environment only, never from auth.json, and stops when the
      // variable is missing. Apply cannot set a shell variable, so the key goes in the entry.
      experimental_bearer_token: apiKey,
    },
  };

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

  return { contextChanged, normalizedBaseUrl };
}

async function removeCodexAuthKey(authPath: string) {
  try {
    const authData = JSON.parse(await fs.readFile(authPath, "utf8"));
    delete authData.OPENAI_API_KEY;
    if (Object.keys(authData).length === 0) {
      await fs.unlink(authPath);
    } else {
      await writeOwnerOnlyFile(authPath, JSON.stringify(authData, null, 2));
    }
  } catch {
    /* No auth file */
  }
}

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

/**
 * The config text for the dashboard, with every stored key masked. The parsed document is masked,
 * because TOML can also hold a key in an inline table, a quoted name or a multi-line string. Text
 * that does not parse is masked line by line.
 */
function maskedConfigText(config: string | null) {
  const doc = tryParseCodexConfig(config);
  return doc ? stringifyCodexConfig(maskCliConfigSecrets(doc)) : maskCliConfigText(config);
}

// Check if config has OmniRoute settings
const hasOmniRouteConfig = (config: string | null) => {
  if (!config) return false;
  return (
    config.includes("openai_base_url") ||
    config.includes('model_provider = "omniroute"') ||
    config.includes("[model_providers.omniroute]")
  );
};

// The catalog file's mtime cannot prove that a running Codex picker re-read it, so an Apply that
// wrote a catalog can say "reload needed" (opt-in, advice only: OmniRoute never restarts Codex).
const CODEX_RELOAD_HINT = {
  reloadNeeded: true,
  reloadHint:
    "The model catalog was written. A running Codex session may still show the old model list: restart Codex or reload its model picker to see it.",
} as const;
const isCodexReloadHintEnabled = () =>
  /^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_CODEX_RELOAD_HINT?.trim() ?? "");

function catalogResponseDetails(catalog: Awaited<ReturnType<typeof applyCatalogSettings>>) {
  if (!catalog) return {};
  if (!catalog.catalogPath) return { catalogWarning: catalog.warning };
  return {
    catalogPath: catalog.catalogPath,
    catalogModelCount: catalog.count,
    ...(isCodexReloadHintEnabled() ? CODEX_RELOAD_HINT : {}),
  };
}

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
    const doc = tryParseCodexConfig(config);

    return NextResponse.json({
      installed: runtime.installed,
      runnable: runtime.runnable,
      command: runtime.command,
      commandPath: runtime.commandPath,
      runtimeMode: runtime.runtimeMode,
      reason: runtime.reason,
      config: maskedConfigText(config),
      contextWindow: readCodexContextWindow(doc),
      hasOmniRoute: hasOmniRouteConfig(config),
      modelCatalogEnabled: doc !== null && usesOmniRouteCodexCatalog(doc, getCodexDir()),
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
  return withCodexConfigWrite(() => applySettings(request));
}

async function applySettings(request: Request) {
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
    const doc: TomlDoc = (await readExistingConfig(configPath, parseCodexConfig)) ?? {};
    const authData: Record<string, any> =
      (await readExistingConfig(authPath, parseJsonObject)) ?? {};

    // Carry the user's intent forward off the deprecated Codex feature flag (#1327).
    migrateFeatureFlags(doc);

    const { contextChanged, normalizedBaseUrl } = mergeModelSettings(doc, validation.data, apiKey);
    const catalog = await applyCatalogSettings(
      request,
      codexDir,
      doc,
      validation.data.modelCatalog,
      contextChanged
    );

    await syncCodexNativeImages(validation.data.nativeImages, {
      doc,
      codexDir,
      baseUrl: normalizedBaseUrl,
      apiKey,
    });

    // Write merged config, then auth.json (the status check and `omniroute config disconnect`
    // look for the key there). If the second write fails the first is put back: new routing
    // must not meet old auth. Both files stay owner-only.
    authData.OPENAI_API_KEY = apiKey;
    await writeFilesWithRollback([
      { path: configPath, content: stringifyCodexConfig(doc) },
      { path: authPath, content: JSON.stringify(authData, null, 2) },
    ]);

    const daemonReload = contextChanged
      ? { daemonRestarted: await restartRunningCodexDaemon(codexDir) }
      : {};
    recordCodexConfigured();

    return NextResponse.json({
      success: true,
      message: "Codex settings applied successfully!",
      configPath,
      ...catalogResponseDetails(catalog),
      ...daemonReload,
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error updating codex settings:", error);
    return NextResponse.json({ error: "Failed to update codex settings" }, { status: 500 });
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
  const removedContext =
    !desktop && doc.model_provider === "omniroute" && readCodexContextWindow(doc) !== null;
  if (doc.model_provider === "omniroute") {
    if (!desktop) {
      delete doc.model;
      delete doc.model_context_window;
    }
    delete doc.model_provider;
  }
  if ("omniroute" in providers) {
    delete providers.omniroute;
    if (Object.keys(providers).length === 0) delete doc.model_providers;
  }
  if (usesOmniRouteCodexCatalog(doc, codexDir)) {
    delete doc.model_catalog_json;
  }
  return { legacyAuth, removedContext };
}

// DELETE - Remove OmniRoute settings only (keep other settings)
export async function DELETE(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;
  return withCodexConfigWrite(resetSettings);
}

async function resetSettings() {
  try {
    const writeGuard = ensureCliConfigWriteAllowed();
    if (writeGuard) {
      return NextResponse.json({ error: writeGuard }, { status: 403 });
    }

    const configPath = getCodexConfigPath();
    const codexDir = path.dirname(configPath);

    // Backup current configs before resetting
    await createMultiBackup("codex", [configPath, getCodexAuthPath()]);

    // Read and parse existing config; a file that does not parse is refused, not rewritten.
    const doc = await readExistingConfig(configPath, parseCodexConfig);
    await syncCodexNativeImages(false, {
      doc: doc ?? {},
      codexDir,
      baseUrl: "",
      apiKey: "",
    });
    if (doc === null) {
      return NextResponse.json({
        success: true,
        message: "No config file to reset",
      });
    }

    const { legacyAuth, removedContext } = removeOmniRouteConfig(doc, codexDir);

    // Write updated config
    const configContent = stringifyCodexConfig(doc);
    await writeOwnerOnlyFile(configPath, configContent);

    if (legacyAuth) await removeCodexAuthKey(getCodexAuthPath());
    await removeCodexModelCatalog(codexDir);

    const daemonReload = removedContext
      ? { daemonRestarted: await restartRunningCodexDaemon(codexDir) }
      : {};

    // Clear last-configured timestamp
    try {
      deleteCliToolLastConfigured("codex");
    } catch {
      /* non-critical */
    }

    return NextResponse.json({
      success: true,
      message: "OmniRoute settings removed successfully",
      ...daemonReload,
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error resetting codex settings:", error);
    return NextResponse.json({ error: "Failed to reset codex settings" }, { status: 500 });
  }
}
