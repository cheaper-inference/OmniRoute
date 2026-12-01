"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  ensureCliConfigWriteAllowed,
  getCodexClientConfigHome,
} from "@/shared/services/cliRuntime";
import { resolveDataDir } from "@/lib/dataPaths";
import { getCodexKeepOfficialLogin } from "@/lib/db/cliToolState";
import { isLocalCodexEndpoint } from "@/shared/utils/codexBaseUrl";
import { compareTr } from "@/shared/utils/turkishText";
import {
  codexContextWindowSchema,
  codexProfileIdSchema,
  codexProfileNameSchema,
} from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { restartRunningCodexDaemon } from "@/lib/cliTools/codexModelCatalog";
import {
  readCodexContextWindow,
  setCodexContextWindow,
  stringifyCodexConfig,
  tryParseCodexConfig,
  withCodexConfigWrite,
  type CodexConfigDocument,
} from "@/lib/cliTools/codexContextWindow";
import {
  syncCodexConfigCatalog,
  usesOmniRouteCodexCatalog,
} from "@/lib/cliTools/codexModelCatalogWriter";

const PROFILES_DIR = path.join(resolveDataDir(), "codex-profiles");
const profileContextWindowSchema = codexProfileIdSchema.extend({
  contextWindow: codexContextWindowSchema,
});

function editableProfileModel(doc: CodexConfigDocument | null, codexDir: string): string | null {
  if (doc?.model_provider !== "omniroute" || typeof doc.model !== "string") return null;
  if (doc.model_catalog_json && !usesOmniRouteCodexCatalog(doc, codexDir)) return null;
  return doc.model.trim() || null;
}

async function restoreProfileConfig(request: Request, configPath: string, configToml: string) {
  const doc = tryParseCodexConfig(configToml);
  const codexDir = path.dirname(configPath);
  if (!doc || !editableProfileModel(doc, codexDir)) {
    await fs.writeFile(configPath, configToml);
    return null;
  }

  const owned = usesOmniRouteCodexCatalog(doc, codexDir);
  const needsCatalog = owned || readCodexContextWindow(doc) !== null;
  const catalog = needsCatalog ? await syncCodexConfigCatalog(request, codexDir, doc) : null;
  if (catalog?.warning && owned) delete doc.model_catalog_json;
  await fs.writeFile(configPath, catalog ? stringifyCodexConfig(doc) : configToml);
  return catalog;
}

function getCodexProfilePaths() {
  const home = getCodexClientConfigHome();
  return { config: path.join(home, "config.toml"), auth: path.join(home, "auth.json") };
}

/**
 * Resolve a path inside PROFILES_DIR and verify it stays within bounds.
 * Throws on path traversal attempts.
 */
function safeProfilePath(...segments: string[]): string {
  const resolved = path.resolve(PROFILES_DIR, ...segments);
  const base = path.resolve(PROFILES_DIR);
  if (resolved !== base && !resolved.startsWith(base + path.sep)) {
    throw new Error("Invalid path: directory traversal detected");
  }
  return resolved;
}

/**
 * Ensure profiles directory exists
 */
async function ensureProfilesDir() {
  await fs.mkdir(PROFILES_DIR, { recursive: true });
  return PROFILES_DIR;
}

/**
 * Extract a label from auth.json content (email or auth_mode)
 */
function extractAuthLabel(authJson) {
  try {
    const data = JSON.parse(authJson);
    // ChatGPT-style auth
    if (data.tokens?.id_token) {
      const payload = data.tokens.id_token.split(".")[1];
      const decoded = JSON.parse(Buffer.from(payload, "base64").toString());
      if (decoded.email) return decoded.email;
    }
    if (data.auth_mode) return data.auth_mode;
    if (data.OPENAI_API_KEY) return `API Key: ${data.OPENAI_API_KEY.slice(0, 8)}...`;
    return "unknown";
  } catch {
    return "unknown";
  }
}

// GET - List all saved profiles
export async function GET(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    await ensureProfilesDir();

    let entries;
    try {
      entries = await fs.readdir(PROFILES_DIR);
    } catch {
      return NextResponse.json({ profiles: [] });
    }

    const profileFiles = entries.filter((e) => e.endsWith(".json"));
    const profiles = [];
    const codexDir = getCodexClientConfigHome();

    for (const file of profileFiles) {
      try {
        const raw = await fs.readFile(path.join(PROFILES_DIR, file), "utf-8");
        const profile = JSON.parse(raw);
        const config = tryParseCodexConfig(profile.configToml);
        profiles.push({
          id: file.replace(".json", ""),
          name: profile.name,
          authLabel: profile.authLabel || "unknown",
          createdAt: profile.createdAt,
          hasConfig: !!profile.configToml,
          hasAuth: !!profile.authJson,
          model: editableProfileModel(config, codexDir),
          contextWindow: readCodexContextWindow(config),
        });
      } catch {
        // Skip corrupt files
      }
    }

    // Sort by name
    profiles.sort((a, b) => compareTr(a.name, b.name));
    return NextResponse.json({ profiles });
  } catch (error) {
    console.log("Error listing codex profiles:", error.message);
    return NextResponse.json({ error: "Failed to list profiles" }, { status: 500 });
  }
}

// POST - Save current config as a named profile
export async function POST(request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;
  return withCodexConfigWrite(() => saveProfile(request));
}

async function saveProfile(request: Request) {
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

    const validation = validateBody(codexProfileNameSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { name } = validation.data;

    const paths = getCodexProfilePaths();

    // Read current files
    let configToml = null;
    let authJson = null;

    try {
      configToml = await fs.readFile(paths.config, "utf-8");
    } catch {
      // No config file
    }

    try {
      authJson = await fs.readFile(paths.auth, "utf-8");
    } catch {
      // No auth file
    }

    if (!configToml && !authJson) {
      return NextResponse.json(
        { error: "No Codex configuration files found to save" },
        { status: 400 }
      );
    }

    const profileId = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const profile = {
      name: name.trim(),
      createdAt: new Date().toISOString(),
      authLabel: authJson ? extractAuthLabel(authJson) : "no-auth",
      configToml,
      authJson,
    };

    await ensureProfilesDir();
    const profilePath = safeProfilePath(`${profileId}.json`);
    await fs.writeFile(profilePath, JSON.stringify(profile, null, 2));

    return NextResponse.json({
      success: true,
      message: `Profile "${name}" saved successfully`,
      profileId,
    });
  } catch (error) {
    console.log("Error saving codex profile:", error.message);
    return NextResponse.json({ error: "Failed to save profile" }, { status: 500 });
  }
}

// PATCH - Update the saved context window without activating the profile.
export async function PATCH(request: Request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;
  return withCodexConfigWrite(() => editProfileContextWindow(request));
}

async function editProfileContextWindow(request: Request) {
  const validation = validateBody(
    profileContextWindowSchema,
    await request.json().catch(() => null)
  );
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { profileId, contextWindow } = validation.data;
  try {
    const writeGuard = ensureCliConfigWriteAllowed();
    if (writeGuard) return NextResponse.json({ error: writeGuard }, { status: 403 });

    const profilePath = safeProfilePath(`${profileId}.json`);
    const profile = JSON.parse(await fs.readFile(profilePath, "utf8"));
    const doc = tryParseCodexConfig(profile.configToml);
    const codexDir = getCodexClientConfigHome();
    if (!doc || !editableProfileModel(doc, codexDir)) {
      return NextResponse.json(buildErrorBody(400, "Profile has no editable OmniRoute model"), {
        status: 400,
      });
    }

    setCodexContextWindow(doc, contextWindow);
    profile.configToml = stringifyCodexConfig(doc);
    await fs.writeFile(profilePath, JSON.stringify(profile, null, 2));
    return NextResponse.json({ success: true, contextWindow });
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code === "ENOENT") {
      return NextResponse.json(buildErrorBody(404, "Profile not found"), { status: 404 });
    }
    console.log("Error updating Codex profile context window:", error);
    return NextResponse.json(buildErrorBody(500, "Failed to update profile"), { status: 500 });
  }
}

// PUT - Activate a saved profile (restore its config + auth)
export async function PUT(request) {
  const authError = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  return withCodexConfigWrite(() => activateProfile(request));
}

async function activateProfile(request: Request) {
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

    const validation = validateBody(codexProfileIdSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { profileId } = validation.data;

    const profilePath = safeProfilePath(`${profileId}.json`);
    let profile;
    try {
      const raw = await fs.readFile(profilePath, "utf-8");
      profile = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: `Profile "${profileId}" not found` }, { status: 404 });
    }

    const paths = getCodexProfilePaths();
    const keepOfficialLogin = getCodexKeepOfficialLogin();
    const targetGuard =
      ensureCliConfigWriteAllowed(paths.config) ||
      (!keepOfficialLogin && ensureCliConfigWriteAllowed(paths.auth));
    if (targetGuard) return NextResponse.json({ error: targetGuard }, { status: 403 });

    let configToml = profile.configToml;
    if (configToml && keepOfficialLogin) {
      const doc = tryParseCodexConfig(configToml);
      if (!doc) {
        return NextResponse.json(buildErrorBody(422, "Profile has invalid Codex config"), {
          status: 422,
        });
      }
      const providers = doc.model_providers;
      const provider =
        providers && typeof providers === "object" && "omniroute" in providers
          ? providers.omniroute
          : undefined;
      if (doc.model_provider === "omniroute") {
        if (
          !provider ||
          typeof provider !== "object" ||
          !("base_url" in provider) ||
          typeof provider.base_url !== "string" ||
          !isLocalCodexEndpoint(provider.base_url)
        ) {
          return NextResponse.json(
            buildErrorBody(
              422,
              "Keeping official Codex login requires a local OmniRoute endpoint."
            ),
            { status: 422 }
          );
        }
        const route = provider as Record<string, unknown>;
        if (route.env_key !== "OMNIROUTE_API_KEY") {
          route.env_key = "OMNIROUTE_API_KEY";
          configToml = stringifyCodexConfig(doc);
        }
      }
    }

    // Create backup of current config before switching
    const { createMultiBackup } = await import("@/shared/services/backupService");
    await createMultiBackup(
      "codex",
      keepOfficialLogin ? [paths.config] : [paths.config, paths.auth]
    );

    // Ensure codex dir exists
    await fs.mkdir(path.dirname(paths.config), { recursive: true });

    const currentConfig = await fs.readFile(paths.config, "utf8").catch(() => null);
    const previousContext = readCodexContextWindow(tryParseCodexConfig(currentConfig));
    const catalog = configToml
      ? await restoreProfileConfig(request, paths.config, configToml)
      : null;
    const restoredAuth = !keepOfficialLogin && !!profile.authJson;
    if (restoredAuth) {
      await fs.writeFile(paths.auth, profile.authJson);
    }

    const daemonReload =
      profile.configToml && (catalog || previousContext !== null)
        ? { daemonRestarted: await restartRunningCodexDaemon(path.dirname(paths.config)) }
        : {};

    return NextResponse.json({
      success: true,
      message: `Profile "${profile.name}" activated`,
      profileId,
      restoredConfig: !!profile.configToml,
      restoredAuth,
      ...(catalog?.warning ? { catalogWarning: catalog.warning } : {}),
      ...daemonReload,
    });
  } catch (error) {
    console.log("Error activating codex profile:", error.message);
    return NextResponse.json({ error: "Failed to activate profile" }, { status: 500 });
  }
}

// DELETE - Remove a saved profile
export async function DELETE(request) {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;
  return withCodexConfigWrite(() => deleteProfile(request));
}

async function deleteProfile(request: Request) {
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
    const validation = validateBody(codexProfileIdSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { profileId } = validation.data;

    const profilePath = safeProfilePath(`${profileId}.json`);
    try {
      await fs.unlink(profilePath);
    } catch (err) {
      if (err.code === "ENOENT") {
        return NextResponse.json({ error: `Profile "${profileId}" not found` }, { status: 404 });
      }
      throw err;
    }

    return NextResponse.json({
      success: true,
      message: `Profile "${profileId}" deleted`,
    });
  } catch (error) {
    console.log("Error deleting codex profile:", error.message);
    return NextResponse.json({ error: "Failed to delete profile" }, { status: 500 });
  }
}
