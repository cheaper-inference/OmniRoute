"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { z } from "zod";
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
import { restartRunningCodexDaemon } from "@/lib/cliTools/codexModelCatalog";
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

const getCodexConfigPath = () => getCliConfigPaths("codex").config;
const getCodexAuthPath = () => getCliConfigPaths("codex").auth;
const getCodexDir = () => path.dirname(getCodexConfigPath());

const asRecord = (value: unknown): TomlDoc =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as TomlDoc) : {};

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

function mergeModelSettings(doc: TomlDoc, settings: z.infer<typeof codexSettingsConfigSchema>) {
  const {
    baseUrl,
    model,
    reasoningEffort,
    wireApi = "responses",
    modelMappings,
    contextWindow,
  } = settings;
  const contextChanged = updateContextWindow(doc, model, contextWindow);
  delete doc.model_max_output_tokens;
  doc.model = model;

  if (reasoningEffort && reasoningEffort !== "none") {
    doc.model_reasoning_effort = reasoningEffort;
  } else {
    delete doc.model_reasoning_effort;
  }

  const normalizedBaseUrl = normalizeCodexBaseUrl(baseUrl, wireApi);
  const providers = asRecord(doc.model_providers);
  const currentOmniRoute = asRecord(providers.omniroute);
  const keepEnvironmentKey =
    currentOmniRoute.base_url === normalizedBaseUrl &&
    currentOmniRoute.env_key === "OMNIROUTE_API_KEY";
  deleteOwnedRootUrl(doc, normalizedBaseUrl);
  doc.model_provider = "omniroute";
  doc.model_providers = {
    ...providers,
    omniroute: {
      name: "OmniRoute",
      base_url: normalizedBaseUrl,
      wire_api: wireApi,
      env_key: keepEnvironmentKey ? "OMNIROUTE_API_KEY" : "OPENAI_API_KEY",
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
      await fs.writeFile(authPath, JSON.stringify(authData, null, 2));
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
    const doc = tryParseCodexConfig(config);

    return NextResponse.json({
      installed: runtime.installed,
      runnable: runtime.runnable,
      command: runtime.command,
      commandPath: runtime.commandPath,
      runtimeMode: runtime.runtimeMode,
      reason: runtime.reason,
      config,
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

    const { contextChanged, normalizedBaseUrl } = mergeModelSettings(doc, validation.data);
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

    // Write merged config
    const configContent = stringifyCodexConfig(doc);
    await fs.writeFile(configPath, configContent);

    // Update auth.json with OPENAI_API_KEY (Codex reads this first)
    authData.OPENAI_API_KEY = apiKey;
    await fs.writeFile(authPath, JSON.stringify(authData, null, 2));

    const daemonReload = contextChanged
      ? { daemonRestarted: await restartRunningCodexDaemon(codexDir) }
      : {};

    // Persist last-configured timestamp
    try {
      saveCliToolLastConfigured("codex");
    } catch {
      /* non-critical */
    }

    const catalogDetails =
      catalog &&
      (catalog.catalogPath
        ? { catalogPath: catalog.catalogPath, catalogModelCount: catalog.count }
        : { catalogWarning: catalog.warning });

    return NextResponse.json({
      success: true,
      message: "Codex settings applied successfully!",
      configPath,
      ...catalogDetails,
      ...daemonReload,
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error updating codex settings:", error);
    return NextResponse.json({ error: "Failed to update codex settings" }, { status: 500 });
  }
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

    // Backup current configs before resetting
    await createMultiBackup("codex", [configPath, getCodexAuthPath()]);

    // Read and parse existing config; a file that does not parse is refused, not rewritten.
    const doc = await readExistingConfig(configPath, parseCodexConfig);
    if (doc === null) {
      await syncCodexNativeImages(false, {
        doc: {},
        codexDir: getCodexDir(),
        baseUrl: "",
        apiKey: "",
      });
      return NextResponse.json({
        success: true,
        message: "No config file to reset",
      });
    }

    // Carry the user's intent forward off the deprecated Codex feature flag (#1327).
    migrateFeatureFlags(doc);

    await syncCodexNativeImages(false, {
      doc,
      codexDir: getCodexDir(),
      baseUrl: "",
      apiKey: "",
    });

    // Remove OmniRoute related root fields
    deleteOwnedRootUrl(doc);

    const removedContext =
      doc.model_provider === "omniroute" && readCodexContextWindow(doc) !== null;
    if (doc.model_provider === "omniroute") {
      delete doc.model;
      delete doc.model_provider;
      delete doc.model_context_window;
    }

    // Remove omniroute provider section
    const providers = asRecord(doc.model_providers);
    if ("omniroute" in providers) {
      delete providers.omniroute;
      if (Object.keys(providers).length === 0) delete doc.model_providers;
    }

    // Remove the model catalog only when it is the one OmniRoute wrote
    const codexDir = getCodexDir();
    if (usesOmniRouteCodexCatalog(doc, codexDir)) {
      delete doc.model_catalog_json;
    }

    // Write updated config
    const configContent = stringifyCodexConfig(doc);
    await fs.writeFile(configPath, configContent);

    await removeCodexAuthKey(getCodexAuthPath());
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
