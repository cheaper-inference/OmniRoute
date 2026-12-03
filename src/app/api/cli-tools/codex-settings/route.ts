"use server";

import { NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import fs from "fs/promises";
import path from "path";
import type { z } from "zod";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  ensureCliConfigWriteAllowed,
  getCodexClientConfigHome,
  getCliRuntimeStatus,
} from "@/shared/services/cliRuntime";
import { createBackup, createMultiBackup } from "@/shared/services/backupService";
import { writePrivateConfigFile } from "@/lib/cli-helper/privateConfigFile";
import {
  saveCliToolLastConfigured,
  deleteCliToolLastConfigured,
  getCodexKeepOfficialLogin,
  setCodexKeepOfficialLogin,
} from "@/lib/db/cliToolState";
import { codexSettingsConfigSchema } from "@/shared/validation/schemas";
import { validateBody } from "@/shared/validation/helpers";
import { resolveApiKey } from "@/shared/services/apiKeyResolver";
import { isLocalCodexEndpoint, normalizeCodexBaseUrl } from "@/shared/utils/codexBaseUrl";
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
  getCodexCatalogPath,
  removeCodexModelCatalog,
  syncCodexConfigCatalog,
  usesOmniRouteCodexCatalog,
} from "@/lib/cliTools/codexModelCatalogWriter";
import {
  configClobberRefusalResponse,
  parseJsonObject,
  readExistingConfig,
} from "../_lib/readExistingConfig";

const getCodexConfigPath = () => path.join(getCodexClientConfigHome(), "config.toml");
const getCodexAuthPath = () => path.join(getCodexClientConfigHome(), "auth.json");
const protectedReasoningSchema = codexSettingsConfigSchema
  .pick({ reasoningEffort: true })
  .required();

const hasProtectedExternalRouting = (doc: TomlDoc, codexDir: string) =>
  doc.model_provider === "openai" &&
  typeof doc.openai_base_url === "string" &&
  isLocalCodexEndpoint(doc.openai_base_url) &&
  typeof doc.model_catalog_json === "string" &&
  doc.model_catalog_json.trim() !== "" &&
  !usesOmniRouteCodexCatalog(doc, codexDir);

const readConfigSnapshot = (configPath: string) =>
  readExistingConfig(configPath, (source) => ({ source, doc: parseCodexConfig(source) }));

// Recheck immediately before the write in case another program edited the file.
function configChangeConflict(configPath: string, originalSource: string | null) {
  let currentSource: string | null = null;
  try {
    currentSource = readFileSync(configPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  if (currentSource !== originalSource) {
    return NextResponse.json(
      { error: "The Codex config changed while saving. Apply again." },
      { status: 409 }
    );
  }
  return null;
}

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
  if (!modelCatalog && !(contextChanged && (owned || readCodexContextWindow(doc) !== null))) {
    return null;
  }
  const result = await syncCodexConfigCatalog(request, codexDir, doc);
  if (result.warning && contextChanged && owned) delete doc.model_catalog_json;
  return result;
}

function mergeModelSettings(
  doc: TomlDoc,
  settings: z.infer<typeof codexSettingsConfigSchema>,
  keepOfficialLogin: boolean
) {
  migrateFeatureFlags(doc);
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
  deleteOwnedRootUrl(doc, normalizedBaseUrl);
  doc.model_provider = "omniroute";
  doc.model_providers = {
    ...asRecord(doc.model_providers),
    omniroute: {
      name: "OmniRoute",
      base_url: normalizedBaseUrl,
      wire_api: wireApi,
      env_key: keepOfficialLogin ? "OMNIROUTE_API_KEY" : "OPENAI_API_KEY",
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

  return contextChanged;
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
        externalRoutingProtected: false,
        message:
          runtime.installed && !runtime.runnable
            ? "Codex CLI is installed but not runnable"
            : "Codex CLI is not installed",
      });
    }

    const config = await readConfig();
    const doc = tryParseCodexConfig(config);
    const codexDir = path.dirname(getCodexConfigPath());
    const externalRoutingProtected = doc !== null && hasProtectedExternalRouting(doc, codexDir);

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
      externalRoutingProtected,
      ...(externalRoutingProtected
        ? {
            reasoningEffort:
              typeof doc.model_reasoning_effort === "string" ? doc.model_reasoning_effort : null,
          }
        : {}),
      keepOfficialLogin: externalRoutingProtected || getCodexKeepOfficialLogin(),
      configPath: getCodexConfigPath(),
    });
  } catch (error) {
    console.log("Error checking codex settings:", error);
    return NextResponse.json({ error: "Failed to check codex settings" }, { status: 500 });
  }
}

// POST - Update OmniRoute settings (merge with existing config)
export async function POST(request: Request) {
  const authError = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return NextResponse.json({ error: writeGuard }, { status: 403 });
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
    // (#549) Extract keyId BEFORE validation — Zod strips unknown fields!
    // The dashboard sends masked key strings — resolving by ID guarantees
    // we always write the full key value to the config file.
    const keyId = typeof rawBody?.keyId === "string" ? rawBody.keyId.trim() : null;

    const validation =
      rawBody?.externalRoutingProtected === true
        ? { ...validateBody(protectedReasoningSchema, rawBody), reasoningOnly: true as const }
        : { ...validateBody(codexSettingsConfigSchema, rawBody), reasoningOnly: false as const };
    if (validation.success === false) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { reasoningEffort } = validation.data;
    const configPath = getCodexConfigPath();
    const codexDir = path.dirname(configPath);
    const configGuard = ensureCliConfigWriteAllowed(configPath);
    if (configGuard) return NextResponse.json({ error: configGuard }, { status: 403 });

    const existing = await readConfigSnapshot(configPath);
    const doc = existing?.doc ?? {};
    if (existing && hasProtectedExternalRouting(doc, codexDir)) {
      const requestedEffort = reasoningEffort === "none" ? undefined : reasoningEffort;
      if (reasoningEffort !== undefined && requestedEffort !== doc.model_reasoning_effort) {
        if (!(await createBackup("codex", configPath))) {
          return NextResponse.json(
            { error: "Could not back up the Codex config before saving." },
            { status: 409 }
          );
        }
        if (requestedEffort === undefined) delete doc.model_reasoning_effort;
        else doc.model_reasoning_effort = requestedEffort;
        const content = stringifyCodexConfig(doc);
        const conflict = configChangeConflict(configPath, existing.source);
        if (conflict) return conflict;
        writePrivateConfigFile(configPath, content);
      }
      return NextResponse.json({ success: true, configPath, externalRoutingProtected: true });
    }

    if (validation.reasoningOnly === true) {
      return NextResponse.json(
        { error: "The active Codex profile changed. Refresh its settings and apply again." },
        { status: 409 }
      );
    }
    const settings = validation.data;
    const { baseUrl, modelCatalog } = settings;
    const keepOfficialLogin = settings.keepOfficialLogin ?? getCodexKeepOfficialLogin();
    if (keepOfficialLogin && !isLocalCodexEndpoint(baseUrl)) {
      return NextResponse.json(
        { error: "Keeping official Codex login requires a local OmniRoute endpoint." },
        { status: 400 }
      );
    }
    const authPath = getCodexAuthPath();
    const targetGuard =
      (!keepOfficialLogin && ensureCliConfigWriteAllowed(authPath)) ||
      (modelCatalog === true && ensureCliConfigWriteAllowed(getCodexCatalogPath(codexDir)));
    if (targetGuard) return NextResponse.json({ error: targetGuard }, { status: 403 });

    // Canonical key resolution (#13563): by keyId -> submitted apiKey -> sk_omniroute.
    const apiKey = keepOfficialLogin ? null : await resolveApiKey(keyId, settings.apiKey);

    // Ensure directory exists
    await fs.mkdir(codexDir, { recursive: true });

    // Backup current configs before modifying
    await createMultiBackup("codex", keepOfficialLogin ? [configPath] : [configPath, authPath]);

    // Read BOTH files before writing either one. A file that exists but cannot
    // be read or parsed is not an empty config: the merge below writes the result
    // back, which would replace every provider/MCP server in config.toml and the
    // ChatGPT OAuth tokens in auth.json. Only ENOENT means "start fresh".
    const authData = keepOfficialLogin
      ? null
      : ((await readExistingConfig(authPath, parseJsonObject)) ?? {});

    const contextChanged = mergeModelSettings(doc, settings, keepOfficialLogin);
    const catalog = await applyCatalogSettings(
      request,
      codexDir,
      doc,
      modelCatalog,
      contextChanged
    );

    // Write merged config
    const configContent = stringifyCodexConfig(doc);
    const conflict = configChangeConflict(configPath, existing?.source ?? null);
    if (conflict) return conflict;
    writeFileSync(configPath, configContent);

    // Preserve the existing auth.json contract for profiles using a stored key.
    if (authData) {
      authData.OPENAI_API_KEY = apiKey;
      await fs.writeFile(authPath, JSON.stringify(authData, null, 2));
    }
    if (settings.keepOfficialLogin !== undefined) setCodexKeepOfficialLogin(keepOfficialLogin);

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
  const authError = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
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
    const authPath = getCodexAuthPath();
    const codexDir = path.dirname(configPath);
    const configGuard = ensureCliConfigWriteAllowed(configPath);
    if (configGuard) return NextResponse.json({ error: configGuard }, { status: 403 });

    // Read and parse existing config; a file that does not parse is refused, not rewritten.
    const existing = await readConfigSnapshot(configPath);
    if (existing === null) {
      return NextResponse.json({
        success: true,
        message: "No config file to reset",
      });
    }
    const { doc } = existing;
    if (hasProtectedExternalRouting(doc, codexDir)) {
      return NextResponse.json(
        { error: "Externally managed Codex routing cannot be reset here." },
        { status: 409 }
      );
    }
    const keepOfficialLogin = getCodexKeepOfficialLogin();
    const targetGuard =
      (!keepOfficialLogin && ensureCliConfigWriteAllowed(authPath)) ||
      ensureCliConfigWriteAllowed(getCodexCatalogPath(codexDir));
    if (targetGuard) return NextResponse.json({ error: targetGuard }, { status: 403 });

    // Backup current configs before resetting
    await createMultiBackup("codex", keepOfficialLogin ? [configPath] : [configPath, authPath]);

    // Carry the user's intent forward off the deprecated Codex feature flag (#1327).
    migrateFeatureFlags(doc);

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
    if (usesOmniRouteCodexCatalog(doc, codexDir)) {
      delete doc.model_catalog_json;
    }

    // Write updated config
    const configContent = stringifyCodexConfig(doc);
    const conflict = configChangeConflict(configPath, existing.source);
    if (conflict) return conflict;
    writeFileSync(configPath, configContent);

    if (!keepOfficialLogin) await removeCodexAuthKey(authPath);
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
