"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import os from "os";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import { ensureCliConfigWriteAllowed, getCliRuntimeStatus } from "@/shared/services/cliRuntime";
import { createBackup } from "@/shared/services/backupService";
import { saveCliToolLastConfigured, deleteCliToolLastConfigured } from "@/lib/db/cliToolState";
import { cliModelConfigSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { resolveApiKey } from "@/shared/services/apiKeyResolver";
import { applyEdits, modify, parse, type ParseError } from "jsonc-parser";
import { readJsoncConfig } from "../_lib/jsoncConfig";
import {
  configClobberRefusalResponse,
  parseJsoncObject,
  readExistingConfig,
} from "../_lib/readExistingConfig";

const KILO_DATA_DIR = path.join(os.homedir(), ".local", "share", "kilo");
const AUTH_PATH = path.join(KILO_DATA_DIR, "auth.json");
const KILO_CONFIG_DIR = path.join(os.homedir(), ".config", "kilo");
const KILO_CONFIG_PATH = path.join(KILO_CONFIG_DIR, "kilo.jsonc");
// Kilo keys a stored credential by provider id: the entry in auth.json and the provider in kilo.jsonc.
const PROVIDER_ID = "omniroute";
const FORMAT = { formattingOptions: { insertSpaces: true, tabSize: 2 } };

// kilo.jsonc is JSONC (comments, trailing commas). Anything that is not a JSON object is refused.
const parseKiloConfig = (raw: string): Record<string, any> => {
  const errors: ParseError[] = [];
  const parsed = parse(raw, errors, { allowTrailingComma: true });
  if (errors.length > 0 || !parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("expected a JSONC object at the top level");
  }
  const providers = parsed.provider;
  if (
    providers !== undefined &&
    (!providers || typeof providers !== "object" || Array.isArray(providers))
  ) {
    throw new TypeError("expected `provider` to be an object");
  }
  return parsed;
};

// Read auth.json.
// Ported from upstream decolua/9router@6c10edf8: tolerate JSONC (trailing
// commas) and return null on any parse error so the dashboard renders
// "installed but not configured" instead of a 500 misread as "not installed".
const readAuth = async () => readJsoncConfig(AUTH_PATH);

// Check if the OmniRoute provider is in kilo.jsonc, the file Kilo builds its provider list from.
const hasOmniRouteConfig = async () => {
  const text = await fs.readFile(KILO_CONFIG_PATH, "utf-8").catch(() => null);
  if (!text) return false;
  const baseUrl = parse(text, [], { allowTrailingComma: true })?.provider?.[PROVIDER_ID]?.options
    ?.baseURL;
  return typeof baseUrl === "string" && baseUrl.length > 0;
};

// Put the OmniRoute provider into kilo.jsonc, keeping its comments, other keys and the models
// already listed under the provider. An unparsable file is refused (409) before anything is written.
const writeOmniRouteProvider = async (baseUrl: string, model: string) => {
  let text = "{}";
  const config = await readExistingConfig(KILO_CONFIG_PATH, (raw) => {
    text = raw;
    return parseKiloConfig(raw);
  });
  const current = config?.provider?.[PROVIDER_ID] ?? {};
  const provider = {
    ...current,
    npm: "@ai-sdk/openai-compatible",
    name: "OmniRoute",
    options: { ...(current.options ?? {}), baseURL: baseUrl },
    models: { ...(current.models ?? {}), [model]: current.models?.[model] ?? { name: model } },
  };
  await fs.mkdir(KILO_CONFIG_DIR, { recursive: true });
  await createBackup("kilo", KILO_CONFIG_PATH);
  const edits = modify(text, ["provider", PROVIDER_ID], provider, FORMAT);
  await fs.writeFile(KILO_CONFIG_PATH, applyEdits(text, edits));
};

// GET - Check kilo CLI and read current settings
export async function GET(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const runtime = await getCliRuntimeStatus("kilo");

    if (!runtime.installed || !runtime.runnable) {
      return NextResponse.json({
        installed: runtime.installed,
        runnable: runtime.runnable,
        command: runtime.command,
        commandPath: runtime.commandPath,
        runtimeMode: runtime.runtimeMode,
        reason: runtime.reason,
        settings: null,
        message:
          runtime.installed && !runtime.runnable
            ? "Kilo Code CLI is installed but not runnable"
            : "Kilo Code CLI is not installed",
      });
    }

    const auth = await readAuth();

    // Read kilo VS Code extension settings if available
    let extensionSettings = null;
    try {
      const vscodeSettingsPath = path.join(
        os.homedir(),
        ".config",
        "Code",
        "User",
        "settings.json"
      );
      const raw = await fs.readFile(vscodeSettingsPath, "utf-8");
      const allSettings = JSON.parse(raw);
      // Extract kilo-related settings
      extensionSettings = {};
      for (const [key, value] of Object.entries(allSettings)) {
        if (
          key.startsWith("kilocode.") ||
          key.startsWith("kilo-code.") ||
          key.startsWith("kilo.")
        ) {
          extensionSettings[key] = value;
        }
      }
    } catch {
      /* VS Code settings not available */
    }

    return NextResponse.json({
      installed: runtime.installed,
      runnable: runtime.runnable,
      command: runtime.command,
      commandPath: runtime.commandPath,
      runtimeMode: runtime.runtimeMode,
      reason: runtime.reason,
      settings: {
        auth: auth ? Object.keys(auth) : [],
        extensionSettings,
      },
      hasOmniRoute: await hasOmniRouteConfig(),
      authPath: AUTH_PATH,
    });
  } catch (error) {
    console.log("Error checking kilo settings:", error);
    return NextResponse.json({ error: "Failed to check kilo settings" }, { status: 500 });
  }
}

// POST - Configure Kilo Code to use OmniRoute as OpenAI-compatible provider
export async function POST(request) {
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
    const keyId = typeof rawBody?.keyId === "string" ? rawBody.keyId.trim() : null;

    const validation = validateBody(cliModelConfigSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { baseUrl, model } = validation.data;
    const apiKey = await resolveApiKey(keyId, validation.data.apiKey);

    // Ensure directories exist
    await fs.mkdir(KILO_DATA_DIR, { recursive: true });

    // Backup auth before modifying
    await createBackup("kilo", AUTH_PATH);

    // Read existing auth — only a missing file starts fresh; an unreadable or
    // unparsable one is refused (409) instead of being replaced.
    const auth: Record<string, any> = (await readExistingConfig(AUTH_PATH, parseJsoncObject)) ?? {};

    // Normalize baseUrl
    const normalizedBaseUrl = baseUrl.endsWith("/v1") ? baseUrl : `${baseUrl}/v1`;

    // The provider goes into kilo.jsonc; an unparsable kilo.jsonc is refused here, before auth.json is written.
    await writeOmniRouteProvider(normalizedBaseUrl, model);

    // The credential: an entry Kilo decodes (type "api"), bound to the provider id. The entry an
    // earlier version wrote (type "api-key") is one Kilo drops; replace it.
    if (auth["openai-compatible"]?.type === "api-key") delete auth["openai-compatible"];
    auth[PROVIDER_ID] = { type: "api", key: apiKey || "sk_omniroute" };

    await fs.writeFile(AUTH_PATH, JSON.stringify(auth, null, 2));

    // Also try to update VS Code extension settings if available
    try {
      const vscodeSettingsPath = path.join(
        os.homedir(),
        ".config",
        "Code",
        "User",
        "settings.json"
      );
      // VS Code settings.json is user-owned JSONC. If it cannot be parsed, the
      // refusal lands in the catch below and the (optional) extension write is
      // skipped — never replace the user's whole settings file.
      const vscodeSettings: Record<string, any> =
        (await readExistingConfig(vscodeSettingsPath, parseJsoncObject)) ?? {};

      // Set custom provider config for the extension
      vscodeSettings["kilocode.customProvider"] = {
        name: "OmniRoute",
        baseURL: normalizedBaseUrl,
        apiKey: apiKey || "sk_omniroute",
      };
      vscodeSettings["kilocode.defaultModel"] = model;

      await fs.writeFile(vscodeSettingsPath, JSON.stringify(vscodeSettings, null, 2));
    } catch {
      // VS Code settings not writable — not a problem for CLI
    }

    // Persist last-configured timestamp
    try {
      saveCliToolLastConfigured("kilo");
    } catch {
      /* non-critical */
    }

    return NextResponse.json({
      success: true,
      message: "Kilo Code settings applied successfully!",
      authPath: AUTH_PATH,
    });
  } catch (error) {
    const refusal = configClobberRefusalResponse(error);
    if (refusal) return refusal;
    console.log("Error updating kilo settings:", error);
    return NextResponse.json({ error: "Failed to update kilo settings" }, { status: 500 });
  }
}

// DELETE - Remove OmniRoute config from Kilo
export async function DELETE(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const writeGuard = ensureCliConfigWriteAllowed();
    if (writeGuard) {
      return NextResponse.json({ error: writeGuard }, { status: 403 });
    }

    // Take the provider out of kilo.jsonc, leaving the rest of the file (and its comments) as is.
    const configText = await fs.readFile(KILO_CONFIG_PATH, "utf-8").catch(() => null);
    if (configText) {
      const errors: ParseError[] = [];
      const config = parse(configText, errors, { allowTrailingComma: true });
      if (errors.length === 0 && config?.provider?.[PROVIDER_ID] !== undefined) {
        await createBackup("kilo", KILO_CONFIG_PATH);
        const edits = modify(configText, ["provider", PROVIDER_ID], undefined, FORMAT);
        await fs.writeFile(KILO_CONFIG_PATH, applyEdits(configText, edits));
      }
    }

    // Backup before reset
    await createBackup("kilo", AUTH_PATH);

    // Read existing auth
    let auth = {};
    try {
      const existing = await fs.readFile(AUTH_PATH, "utf-8");
      auth = JSON.parse(existing);
    } catch (error) {
      if (error.code === "ENOENT") {
        return NextResponse.json({ success: true, message: "No settings file to reset" });
      }
      throw error;
    }

    // Remove OmniRoute provider
    delete auth["openai-compatible"];
    delete auth["omniroute"];

    await fs.writeFile(AUTH_PATH, JSON.stringify(auth, null, 2));

    // Also clean up VS Code extension settings
    try {
      const vscodeSettingsPath = path.join(
        os.homedir(),
        ".config",
        "Code",
        "User",
        "settings.json"
      );
      const raw = await fs.readFile(vscodeSettingsPath, "utf-8");
      const vscodeSettings = JSON.parse(raw);
      delete vscodeSettings["kilocode.customProvider"];
      delete vscodeSettings["kilocode.defaultModel"];
      await fs.writeFile(vscodeSettingsPath, JSON.stringify(vscodeSettings, null, 2));
    } catch {
      /* ignore */
    }

    // Clear last-configured timestamp
    try {
      deleteCliToolLastConfigured("kilo");
    } catch {
      /* non-critical */
    }

    return NextResponse.json({
      success: true,
      message: "OmniRoute settings removed from Kilo Code",
    });
  } catch (error) {
    console.log("Error resetting kilo settings:", error);
    return NextResponse.json({ error: "Failed to reset kilo settings" }, { status: 500 });
  }
}
