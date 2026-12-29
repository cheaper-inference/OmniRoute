"use server";

import { NextResponse } from "next/server";
import fs from "fs/promises";
import pino from "pino";

import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";

import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import { CLI_TOOLS } from "@/shared/constants/cliTools";
import {
  ensureCliLookupPaths,
  getCliConfigHome,
  getCliRuntimeStatus,
  getCliPrimaryConfigPath,
} from "@/shared/services/cliRuntime";
import { getAllCliToolLastConfigured } from "@/lib/db/cliToolState";
import { checkToolConfigStatus } from "@/lib/cliTools/checkToolConfigStatus";
import { findOmniRouteQwenCodeModel } from "@/shared/services/qwenCodeConfig";
import {
  parseGrokBuildConfig,
  resolveGrokBuildConfigPath,
} from "@/shared/services/grokBuildConfig";
import {
  parseMistralVibeConfig,
  resolveMistralVibeConfigPath,
} from "@/shared/services/mistralVibeConfig";
import { readAtomCodeOmniRouteBaseUrl } from "@/shared/services/cliRuntimeAtomCode";
import { getCached, setCached } from "@/lib/cliTools/batchStatusCache";
import type { ToolBatchStatus, ToolBatchStatusMap } from "@/shared/types/cliBatchStatus";

const logger = pino({ name: "cli-tools-all-statuses-api" });

const TOOL_CHECK_TIMEOUT_MS = 5000; // 5s per tool max, counted from when its check starts
// A cold batch used to start one detection probe per catalog tool (39) at once.
const TOOL_CHECK_CONCURRENCY = 4;

/** At most `limit` holders at once; `acquire` waits for a free slot, `release` frees one. */
function createSlots(limit: number) {
  let free = limit;
  const waiting: Array<() => void> = [];
  return {
    async acquire(): Promise<void> {
      if (free > 0) free--;
      else await new Promise<void>((resolve) => waiting.push(resolve));
    },
    release(): void {
      const next = waiting.shift();
      if (next) next();
      else free++;
    },
  };
}

const getConfigPath = (toolId: string): string | null =>
  toolId === "grok-build"
    ? resolveGrokBuildConfigPath(process.env, getCliConfigHome())
    : toolId === "mistral-vibe"
      ? resolveMistralVibeConfigPath(process.env)
      : getCliPrimaryConfigPath(toolId);

/**
 * Attempt to extract the endpoint from a config file for a given toolId.
 * Returns null if extraction is not possible or the file is not parseable.
 */
async function extractEndpointFromConfig(
  toolId: string,
  configPath: string
): Promise<string | null> {
  try {
    const content = await fs.readFile(configPath, "utf-8");

    if (toolId === "grok-build") {
      return parseGrokBuildConfig(content).model?.base_url ?? null;
    }

    if (toolId === "mistral-vibe") {
      return parseMistralVibeConfig(content).provider?.api_base ?? null;
    }

    if (toolId === "atomcode") {
      return readAtomCodeOmniRouteBaseUrl(content);
    }

    // TOML-based tools (codex, WhyCodes) — do a best-effort text search
    if (toolId === "codex" || toolId === "whycodes") {
      const match = content.match(/(?:base_url|api_base)\s*=\s*["']([^"'\n]+)["']/i);
      return match ? match[1] : null;
    }

    const config = JSON.parse(content) as Record<string, unknown>;

    switch (toolId) {
      case "claude": {
        const env = config.env as Record<string, unknown> | undefined;
        return (env?.ANTHROPIC_BASE_URL as string | undefined) ?? null;
      }
      case "qwen": {
        const managed = findOmniRouteQwenCodeModel(config);
        return typeof managed?.baseUrl === "string" ? managed.baseUrl : null;
      }
      case "cline":
        return (config.openAiBaseUrl as string | undefined) ?? null;
      case "droid":
      case "openclaw":
      case "kilo": {
        // Generic search for common endpoint key patterns
        for (const key of ["baseUrl", "apiBase", "openaiBaseUrl", "baseURL", "endpoint"]) {
          const value = config[key];
          if (typeof value === "string" && value.startsWith("http")) return value;
        }
        return null;
      }
      case "hermes": {
        // Hermes uses a text/TOML-like config; already handled via raw text above
        const match = content.match(/base_url\s*=\s*["']([^"'\n]+)["']/i);
        return match ? match[1] : null;
      }
      case "omp": {
        const omnirouteBlock = content.match(
          /omniroute:\s*\n(?:[^\n]+\n)*?\s*baseUrl:\s*["']?([^"'\r\n]+)["']?/i
        );
        if (omnirouteBlock) return omnirouteBlock[1].trim();
        const match =
          content.match(/baseUrl:\s*["']?([^"'\r\n]*(?:omniroute|20128)[^"'\r\n]*)["']?/i) ||
          content.match(/baseUrl:\s*["']?([^"'\r\n]+)["']?/i);
        return match ? match[1].trim() : null;
      }
      case "pi": {
        // models.json: providers.<name>.baseUrl. Prefer the OmniRoute entry,
        // fall back to the first provider that looks like us.
        const piConfig = config as { providers?: Record<string, { baseUrl?: string }> };
        const providers = piConfig.providers || {};
        const omniroute = providers.omniroute;
        if (omniroute?.baseUrl) return omniroute.baseUrl;
        const firstMatch = Object.values(providers).find(
          (provider) => typeof provider?.baseUrl === "string" && provider.baseUrl.startsWith("http")
        );
        return firstMatch?.baseUrl ?? null;
      }
      default:
        return null;
    }
  } catch {
    return null;
  }
}

/**
 * GET /api/cli-tools/all-statuses
 *
 * Returns detection + config status for ALL CLI tools in one batch round-trip.
 * Uses mtime-based in-memory cache so repeated calls don't re-execute runtime checks.
 *
 * Auth: requireCliToolsAuth (management-level)
 * Response 200: Record<toolId, ToolBatchStatus>
 * Response 401: { error: "Unauthorized" }
 * Response 500: { error: sanitizeErrorMessage(err) }
 */
export async function GET(request: Request): Promise<Response> {
  const authError = await requireCliToolsAuth(request);
  if (authError) return authError;

  try {
    const forceRefresh = new URL(request.url).searchParams.get("refresh") === "true";
    const toolIds = Object.keys(CLI_TOOLS);
    const statuses: ToolBatchStatusMap = {};

    // Resolve mtime for each tool's primary config path
    const mtimesMap: Record<string, number> = {};
    await Promise.allSettled(
      toolIds.map(async (toolId) => {
        const configPath = getConfigPath(toolId);
        if (!configPath) {
          mtimesMap[toolId] = 0;
          return;
        }
        try {
          const stat = await fs.stat(configPath);
          mtimesMap[toolId] = stat.mtimeMs;
        } catch {
          mtimesMap[toolId] = 0;
        }
      })
    );

    // For each tool: use cache hit, or run detection + config check. At most
    // TOOL_CHECK_CONCURRENCY uncached checks run at once; the rest wait for a free slot.
    const slots = createSlots(TOOL_CHECK_CONCURRENCY);
    await Promise.allSettled(
      toolIds.map(async (toolId) => {
        const mtimeMs = mtimesMap[toolId] ?? 0;
        const cached = forceRefresh ? null : getCached(toolId, mtimeMs);

        if (cached) {
          statuses[toolId] = cached;
          return;
        }

        await slots.acquire();

        try {
          // The shared PATH probes have their own timeouts. Keep the per-tool
          // budget for detection after both probes have settled.
          await ensureCliLookupPaths();
          const runtimePromise = Promise.race<Awaited<ReturnType<typeof getCliRuntimeStatus>>>([
            getCliRuntimeStatus(toolId),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error("Timeout")), TOOL_CHECK_TIMEOUT_MS)
            ),
          ]);

          const configStatusPromise = checkToolConfigStatus(toolId);

          const [runtimeResult, configStatusResult] = await Promise.allSettled([
            runtimePromise,
            configStatusPromise,
          ]);

          const runtime =
            runtimeResult.status === "fulfilled"
              ? runtimeResult.value
              : { installed: false, runnable: false, reason: "Timeout" };

          const configStatus =
            configStatusResult.status === "fulfilled" ? configStatusResult.value : "unknown";

          // Determine effective config status
          const effectiveConfigStatus =
            !runtime.installed || !runtime.runnable ? "not_installed" : configStatus;

          // Try to extract endpoint from config file
          const configPath = getConfigPath(toolId);
          const endpoint = configPath ? await extractEndpointFromConfig(toolId, configPath) : null;

          const result: ToolBatchStatus = {
            detection: {
              installed: runtime.installed,
              runnable: runtime.runnable,
              version: (runtime as Record<string, unknown>).version as string | undefined,
              command: "command" in runtime ? runtime.command : undefined,
              commandPath: (runtime as Record<string, unknown>).commandPath as string | undefined,
              reason: runtime.reason ?? undefined,
            },
            config: {
              status: effectiveConfigStatus,
              endpoint: endpoint ?? null,
            },
          };

          setCached(toolId, mtimeMs, result);
          statuses[toolId] = result;
        } catch (toolErr) {
          const errMsg =
            toolErr instanceof Error && toolErr.message === "Timeout" ? "Timeout" : "Check failed";
          logger.warn({ toolId, err: toolErr }, "Failed to check CLI tool status");

          const result: ToolBatchStatus = {
            detection: { installed: false, runnable: false, reason: errMsg },
            config: { status: "unknown" },
            error: errMsg,
          };
          statuses[toolId] = result;
        } finally {
          slots.release();
        }
      })
    );

    // Merge last-configured timestamps from SQLite (non-critical)
    try {
      const lastConfigured = getAllCliToolLastConfigured();
      for (const [toolId, timestamp] of Object.entries(lastConfigured)) {
        if (statuses[toolId]) {
          statuses[toolId].config.lastConfiguredAt = timestamp;
        }
      }
    } catch (dbErr) {
      logger.warn({ err: dbErr }, "Failed to fetch lastConfiguredAt timestamps");
    }

    return NextResponse.json(statuses);
  } catch (err) {
    logger.error({ err }, "Unexpected error in /api/cli-tools/all-statuses");
    return NextResponse.json(
      buildErrorBody(500, err instanceof Error ? err.message : String(err)),
      {
        status: 500,
      }
    );
  }
}
