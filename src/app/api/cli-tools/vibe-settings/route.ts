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

/** `null` when the file does not exist, so a rollback can remove what it created. */
async function readIfPresent(filePath: string): Promise<string | null> {
  try {
    return await fs.readFile(filePath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function readOptionalFile(filePath: string): Promise<string> {
  return (await readIfPresent(filePath)) ?? "";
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

type FileChange = { filePath: string; previous: string | null; next: string };

/**
 * Replace every file or none. `config.toml` names the endpoint and `.env` holds
 * its key, so a failure half-way puts the files already replaced back as they
 * were: an endpoint must never stay behind with another endpoint's key, or none.
 */
async function commitFiles(changes: FileChange[]): Promise<void> {
  const replaced: FileChange[] = [];
  try {
    for (const change of changes) {
      await writeAtomic(change.filePath, change.next);
      replaced.push(change);
    }
  } catch (error) {
    for (const { filePath, previous } of replaced.reverse()) {
      try {
        if (previous === null) await fs.rm(filePath, { force: true });
        else await writeAtomic(filePath, previous);
      } catch (rollbackError) {
        logger.error({ err: rollbackError }, "Failed to roll back a Mistral Vibe config file");
      }
    }
    throw error;
  }
}

// One writer per Vibe home. Apply and Reset read both files, back one up and
// replace both; interleaved, two requests pair one's endpoint with the other's key.
const vibeHomeQueues = new Map<string, Promise<void>>();

async function withVibeHomeLock<T>(home: string, operation: () => Promise<T>): Promise<T> {
  const previous = vibeHomeQueues.get(home) ?? Promise.resolve();
  let release: () => void = () => undefined;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  vibeHomeQueues.set(home, current);
  await previous;
  try {
    return await operation();
  } finally {
    release();
    if (vibeHomeQueues.get(home) === current) vibeHomeQueues.delete(home);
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
    await withVibeHomeLock(path.dirname(configPath), async () => {
      const [currentToml, currentEnv] = await Promise.all([
        readIfPresent(configPath),
        readIfPresent(envPath),
      ]);
      const nextToml = applyMistralVibeConfig(currentToml ?? "", {
        baseUrl: normalizeBaseUrl(validation.data.baseUrl),
        model: validation.data.model,
        apiKeyEnvVar: MISTRAL_VIBE_API_KEY_ENV_VAR,
      });
      const nextEnv = upsertVibeEnvKey(currentEnv ?? "", MISTRAL_VIBE_API_KEY_ENV_VAR, apiKey);

      await fs.mkdir(path.dirname(configPath), { recursive: true });
      await createBackup(MISTRAL_VIBE_TOOL_ID, configPath);
      await commitFiles([
        { filePath: configPath, previous: currentToml, next: nextToml },
        { filePath: envPath, previous: currentEnv, next: nextEnv },
      ]);
    });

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

    const hadConfig = await withVibeHomeLock(path.dirname(configPath), async () => {
      const [currentToml, currentEnv] = await Promise.all([
        readIfPresent(configPath),
        readIfPresent(envPath),
      ]);
      const changes: FileChange[] = [];
      if (currentToml) {
        await createBackup(MISTRAL_VIBE_TOOL_ID, configPath);
        changes.push({
          filePath: configPath,
          previous: currentToml,
          next: resetMistralVibeConfig(currentToml),
        });
      }
      if (currentEnv) {
        changes.push({
          filePath: envPath,
          previous: currentEnv,
          next: removeVibeEnvKey(currentEnv, MISTRAL_VIBE_API_KEY_ENV_VAR),
        });
      }
      await commitFiles(changes);
      return changes.length > 0;
    });
    if (!hadConfig) {
      return NextResponse.json({ success: true, message: "No config file to reset" });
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
