import fs from "node:fs/promises";
import path from "node:path";

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { NextResponse } from "next/server";
import pino from "pino";
import { z } from "zod";

import { guardCliConfigWrite } from "@/lib/api/cliConfigWriteGuard";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import { deleteCliToolLastConfigured, saveCliToolLastConfigured } from "@/lib/db/cliToolState";
import { parseVibeEnv } from "@/lib/oauth/utils/vibeAuthImport";
import { resolveApiKey } from "@/shared/services/apiKeyResolver";
import { createBackup } from "@/shared/services/backupService";
import { getCliRuntimeStatus } from "@/shared/services/cliRuntime";
import {
  MISTRAL_VIBE_API_KEY_ENV_VAR,
  MISTRAL_VIBE_TOOL_ID,
  applyMistralVibeConfig,
  parseMistralVibeConfig,
  removeVibeEnvKey,
  resetMistralVibeConfig,
  resolveMistralVibeConfigPath,
  resolveMistralVibeEnvPath,
  upsertVibeEnvKey,
} from "@/shared/services/mistralVibeConfig";

const logger = pino({ name: "vibe-settings-api" });

const vibeConfigSchema = z.object({
  baseUrl: z
    .string()
    .trim()
    .url()
    .refine((value) => ["http:", "https:"].includes(new URL(value).protocol), {
      message: "baseUrl must use HTTP or HTTPS",
    }),
  apiKey: z.string().nullable().optional(),
  keyId: z.string().trim().min(1).nullable().optional(),
  model: z.string().trim().min(1),
});

async function readOptionalFile(filePath: string): Promise<string> {
  try {
    return await fs.readFile(filePath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  }
}

async function writeAtomic(filePath: string, content: string): Promise<void> {
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  const mode = process.platform === "win32" ? undefined : 0o600;
  try {
    await fs.writeFile(tempPath, content, { encoding: "utf8", mode });
    if (mode !== undefined) await fs.chmod(tempPath, mode);
    await fs.rename(tempPath, filePath);
  } catch (error) {
    await fs.unlink(tempPath).catch(() => undefined);
    throw error;
  }
}

function normalizeBaseUrl(baseUrl: string): string {
  const url = new URL(baseUrl);
  url.pathname = `${url.pathname.replace(/(?:\/v1)*\/?$/, "")}/v1`.replace(/\/+/g, "/");
  url.search = "";
  url.hash = "";
  return url.toString().replace(/\/$/, "");
}

/** Return Mistral Vibe CLI runtime and OmniRoute config status. */
export async function GET(request: Request): Promise<Response> {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const configPath = resolveMistralVibeConfigPath();
    const envPath = resolveMistralVibeEnvPath();
    const [runtime, toml, envText] = await Promise.all([
      getCliRuntimeStatus(MISTRAL_VIBE_TOOL_ID),
      readOptionalFile(configPath),
      readOptionalFile(envPath),
    ]);
    const settings = parseMistralVibeConfig(toml);
    const envEntries = parseVibeEnv(envText);
    const apiKeyEnvVar = settings.provider?.api_key_env_var || MISTRAL_VIBE_API_KEY_ENV_VAR;
    const apiKeyConfigured = Boolean((envEntries[apiKeyEnvVar] || "").trim());

    return NextResponse.json({
      ...runtime,
      config: settings,
      settings,
      hasOmniRoute: settings.hasOmniRoute,
      apiKeyConfigured,
      configPath,
      envPath,
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to read Mistral Vibe settings");
    return NextResponse.json({ error: { message: sanitizeErrorMessage(error) } }, { status: 500 });
  }
}

/** Apply OmniRoute provider + model entries to `$VIBE_HOME/config.toml` and `.env`. */
export async function POST(request: Request): Promise<Response> {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: { message: "Invalid JSON body" } }, { status: 400 });
  }

  const validation = vibeConfigSchema.safeParse(rawBody);
  if (!validation.success) {
    return NextResponse.json(
      { error: { message: "Invalid request", details: validation.error.issues } },
      { status: 400 }
    );
  }

  try {
    const configPath = resolveMistralVibeConfigPath();
    const envPath = resolveMistralVibeEnvPath();
    const writeError = guardCliConfigWrite(configPath, { toolLabel: "Mistral Vibe" });
    if (writeError) return writeError;

    const apiKey = await resolveApiKey(validation.data.keyId, validation.data.apiKey);
    const [currentToml, currentEnv] = await Promise.all([
      readOptionalFile(configPath),
      readOptionalFile(envPath),
    ]);
    const nextToml = applyMistralVibeConfig(currentToml, {
      baseUrl: normalizeBaseUrl(validation.data.baseUrl),
      model: validation.data.model,
      apiKeyEnvVar: MISTRAL_VIBE_API_KEY_ENV_VAR,
    });
    const nextEnv = upsertVibeEnvKey(currentEnv, MISTRAL_VIBE_API_KEY_ENV_VAR, apiKey);

    await fs.mkdir(path.dirname(configPath), { recursive: true });
    await createBackup(MISTRAL_VIBE_TOOL_ID, configPath);
    await writeAtomic(configPath, nextToml);
    await writeAtomic(envPath, nextEnv);

    try {
      saveCliToolLastConfigured(MISTRAL_VIBE_TOOL_ID);
    } catch {
      logger.warn("Failed to record Mistral Vibe config time");
    }

    return NextResponse.json({
      success: true,
      message: "Mistral Vibe settings applied successfully!",
      configPath,
      envPath,
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to apply Mistral Vibe settings");
    return NextResponse.json({ error: { message: sanitizeErrorMessage(error) } }, { status: 500 });
  }
}

/** Remove OmniRoute provider + model entries from `$VIBE_HOME/config.toml` and `.env`. */
export async function DELETE(request: Request): Promise<Response> {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const configPath = resolveMistralVibeConfigPath();
    const envPath = resolveMistralVibeEnvPath();
    const writeError = guardCliConfigWrite(configPath, { toolLabel: "Mistral Vibe" });
    if (writeError) return writeError;

    const [currentToml, currentEnv] = await Promise.all([
      readOptionalFile(configPath),
      readOptionalFile(envPath),
    ]);
    if (!currentToml && !currentEnv) {
      return NextResponse.json({ success: true, message: "No config file to reset" });
    }

    if (currentToml) {
      await createBackup(MISTRAL_VIBE_TOOL_ID, configPath);
      await writeAtomic(configPath, resetMistralVibeConfig(currentToml));
    }
    if (currentEnv) {
      await writeAtomic(envPath, removeVibeEnvKey(currentEnv, MISTRAL_VIBE_API_KEY_ENV_VAR));
    }

    try {
      deleteCliToolLastConfigured(MISTRAL_VIBE_TOOL_ID);
    } catch {
      logger.warn("Failed to clear Mistral Vibe config time");
    }

    return NextResponse.json({
      success: true,
      message: "OmniRoute entries removed from Mistral Vibe",
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to reset Mistral Vibe settings");
    return NextResponse.json({ error: { message: sanitizeErrorMessage(error) } }, { status: 500 });
  }
}
