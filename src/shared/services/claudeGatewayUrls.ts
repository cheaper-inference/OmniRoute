import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { resolveDataDir } from "@/lib/dataPaths";
import { writePrivateConfigFile } from "@/lib/cli-helper/privateConfigFile";
import { getRuntimePorts } from "@/lib/runtime/ports";

/**
 * Which `env.ANTHROPIC_BASE_URL` values in Claude Code's settings.json are OmniRoute's own.
 *
 * A user can point Claude Code at another provider before applying OmniRoute, so a non-empty
 * URL alone does not mean "connected to OmniRoute" (#22815). A URL is OmniRoute's when it is a
 * loopback address on OmniRoute's API port, or when OmniRoute itself wrote it into settings.json
 * (the dashboard Apply, `/api/cli-tools/apply` and `omniroute config set claude` record every URL
 * they write). The record also covers remote, tunnel and cloud URLs, which no fixed rule can tell
 * apart from a third-party provider.
 *
 * One test for every reader: the dashboard card (claude-settings route `hasOmniRoute`), the
 * batch status (checkToolConfigStatus) and `omniroute config disconnect|reconnect claude`
 * (bin/cli/commands/config-connection.mjs), which also uses it to tell which backups were
 * connected. The record is a plain file under DATA_DIR so the CLI can read it with OmniRoute
 * stopped.
 */

/** Enough for every gateway one user switches between (local, tunnel, cloud, remote servers). */
const MAX_RECORDED_URLS = 20;
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

const recordSchema = z.object({ urls: z.array(z.string()) });

export interface ClaudeGatewayContext {
  /** URLs OmniRoute wrote into Claude Code's settings.json, newest first. */
  recordedUrls: readonly string[];
  /** OmniRoute's API port: a loopback URL on this port is OmniRoute's. */
  apiPort: number;
}

function recordFilePath(): string {
  return path.join(resolveDataDir(), "cli-tools", "claude-gateway-urls.json");
}

/**
 * Comparable form of a base URL: origin plus path, without trailing slashes, query or fragment.
 * `URL` lower-cases the scheme and host and drops a default port. Null when not an HTTP(S) URL.
 */
export function canonicalClaudeBaseUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
}

function isLoopbackOnPort(canonicalUrl: string, apiPort: number): boolean {
  const url = new URL(canonicalUrl);
  const port = url.port || (url.protocol === "https:" ? "443" : "80");
  return LOOPBACK_HOSTS.has(url.hostname) && port === String(apiPort);
}

/** The URLs OmniRoute recorded writing, newest first. A missing or unreadable record is empty. */
export function readRecordedClaudeGatewayUrls(): string[] {
  let raw: string;
  try {
    raw = fs.readFileSync(recordFilePath(), "utf8");
  } catch {
    return [];
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  const result = recordSchema.safeParse(parsed);
  if (!result.success) return [];
  return result.data.urls.map(canonicalClaudeBaseUrl).filter((url): url is string => url !== null);
}

/**
 * Records a URL OmniRoute wrote as Claude Code's `ANTHROPIC_BASE_URL`. Call it after writing
 * settings.json. Values that are not HTTP(S) URLs are ignored. Throws when the record cannot be
 * written; callers decide whether that fails their request.
 */
export function recordClaudeGatewayUrl(value: unknown): void {
  const canonical = canonicalClaudeBaseUrl(value);
  if (!canonical) return;
  const urls = [
    canonical,
    ...readRecordedClaudeGatewayUrls().filter((url) => url !== canonical),
  ].slice(0, MAX_RECORDED_URLS);
  // Temp file + rename: a crash mid-write leaves the previous record, never a truncated one.
  writePrivateConfigFile(recordFilePath(), `${JSON.stringify({ urls }, null, 2)}\n`);
}

/**
 * Records the `env.ANTHROPIC_BASE_URL` of a settings.json text OmniRoute just wrote, for writers
 * that produce the whole file. Text that is not a JSON object with that value is ignored.
 */
export function recordClaudeGatewayUrlFromSettings(settingsJson: string): void {
  let doc: unknown;
  try {
    doc = JSON.parse(settingsJson);
  } catch {
    return;
  }
  const env = (doc as { env?: Record<string, unknown> } | null)?.env;
  recordClaudeGatewayUrl(env?.ANTHROPIC_BASE_URL);
}

/** Reads the record and the API port once, for a caller that checks several documents. */
export function loadClaudeGatewayContext(): ClaudeGatewayContext {
  return { recordedUrls: readRecordedClaudeGatewayUrls(), apiPort: getRuntimePorts().apiPort };
}

/** True when `baseUrl` (Claude Code's `env.ANTHROPIC_BASE_URL`) points at OmniRoute. */
export function isOmniRouteClaudeBaseUrl(
  baseUrl: unknown,
  context: ClaudeGatewayContext = loadClaudeGatewayContext()
): boolean {
  const canonical = canonicalClaudeBaseUrl(baseUrl);
  if (!canonical) return false;
  if (isLoopbackOnPort(canonical, context.apiPort)) return true;
  return context.recordedUrls.some((url) => canonicalClaudeBaseUrl(url) === canonical);
}

/** True when Claude Code's settings.json document is connected to OmniRoute. */
export function isClaudeSettingsConnectedToOmniRoute(
  settings: unknown,
  context: ClaudeGatewayContext = loadClaudeGatewayContext()
): boolean {
  const env = (settings as { env?: Record<string, unknown> } | null | undefined)?.env;
  return isOmniRouteClaudeBaseUrl(env?.ANTHROPIC_BASE_URL, context);
}
