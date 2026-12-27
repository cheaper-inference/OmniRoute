/**
 * Reproducible Programmatic Zero-Requirement Provider Audit
 *
 * Inspects every provider across:
 *   - open-sse/config/providerRegistry.ts (REGISTRY — 381+ chat/API providers)
 *   - src/shared/constants/providers/* (NOAUTH, LOCAL, WEB_COOKIE, OAUTH, APIKEY, SEARCH, AUDIO, etc.)
 *   - open-sse/config/*Registry*.ts (audio, embedding, image, moderation, music, ocr, rerank, search, upscale, video)
 *   - open-sse/config/freeModelCatalog.ts & freeTierCatalog.ts
 *   - open-sse/executors/* & open-sse/utils/publicCreds.ts
 *
 * Generates:
 *   - migration/zero-config-providers.json
 *   - migration/ZERO_CONFIG_PROVIDERS.md
 *
 * Usage:
 *   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/dev/audit-zero-config-providers.ts
 *   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/dev/audit-zero-config-providers.ts --no-probe
 */

import fs from "node:fs";
import path from "node:path";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import {
  AUDIO_TRANSCRIPTION_PROVIDERS,
  AUDIO_TRANSLATION_PROVIDERS,
  AUDIO_SPEECH_PROVIDERS,
} from "../../open-sse/config/audioRegistry.ts";
import { EMBEDDING_PROVIDERS } from "../../open-sse/config/embeddingRegistry.ts";
import { IMAGE_PROVIDERS } from "../../open-sse/config/imageRegistry.ts";
import { MODERATION_PROVIDERS } from "../../open-sse/config/moderationRegistry.ts";
import { MUSIC_PROVIDERS } from "../../open-sse/config/musicRegistry.ts";
import { OCR_PROVIDERS } from "../../open-sse/config/ocrRegistry.ts";
import { RERANK_PROVIDERS } from "../../open-sse/config/rerankRegistry.ts";
import { SEARCH_PROVIDERS as ENGINE_SEARCH_PROVIDERS } from "../../open-sse/config/searchRegistry.ts";
import { UPSCALE_PROVIDERS } from "../../open-sse/config/upscaleRegistry.ts";
import { VIDEO_PROVIDERS } from "../../open-sse/config/videoRegistry.ts";
import { NOAUTH_PROVIDERS } from "../../src/shared/constants/providers/noauth.ts";
import { LOCAL_PROVIDERS } from "../../src/shared/constants/providers/local.ts";
import { WEB_COOKIE_PROVIDERS } from "../../src/shared/constants/providers/web-cookie.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { SEARCH_PROVIDERS as UI_SEARCH_PROVIDERS } from "../../src/shared/constants/providers/search.ts";
import { AUDIO_ONLY_PROVIDERS } from "../../src/shared/constants/providers/audio.ts";
import { UPSTREAM_PROXY_PROVIDERS } from "../../src/shared/constants/providers/upstream-proxy.ts";
import { CLOUD_AGENT_PROVIDERS } from "../../src/shared/constants/providers/cloud-agent.ts";
import { SYSTEM_PROVIDERS } from "../../src/shared/constants/providers/system.ts";
import {
  getCredentialRequirement,
  type CredentialRequirement,
} from "../../src/shared/utils/providerCredentialRequirement.ts";

export type ZeroConfigBucket =
  | "TRUE_ZERO_CONFIG_READY"
  | "KEYLESS_WEB_SCRAPER"
  | "LOCAL_DAEMON_REQUIRED"
  | "CREDENTIALS_REQUIRED";

export interface ProbeResult {
  attempted: boolean;
  url?: string;
  method?: string;
  httpStatus?: number;
  ok?: boolean;
  latencyMs?: number;
  liveModelCount?: number | null;
  error?: string;
}

export interface AuditedProvider {
  id: string;
  alias: string | null;
  name: string;
  bucket: ZeroConfigBucket;
  classificationReason: string;
  registrySource: "llm_registry" | "noauth_only" | "local_only" | "ui_only" | "modality_only";
  credentialRequirement: CredentialRequirement;
  registryAuthType: string | null;
  authHeader: string | null;
  executor: string | null;
  goMigrationTier: string;
  baseUrl: string | null;
  modelsUrl: string | null;
  staticModelCount: number;
  sampleModels: string[];
  hasAnonymousApiKey: boolean;
  hasAnonymousFallback: boolean;
  isLocalCli: boolean;
  browserBacked: boolean;
  requiresCustomBaseUrl: boolean;
  usesScraperOrPowOrCookie: boolean;
  rateLimitCaveat: string | null;
  tosVerdict: string | null;
  evidenceFiles: string[];
  modalitySurfaces: string[];
  probe?: ProbeResult;
}

const ROOT = process.cwd();
const PROBE_ENABLED = !process.argv.includes("--no-probe");
const PROBE_TIMEOUT_MS = 5000;

const BUCKET_A_EXECUTORS = new Set([
  "default",
  "openai-compatible",
  "anthropic-compatible",
  "muse-code",
  "ollama-cloud",
  "digitalocean",
]);

function walkFiles(dir: string, exts: Set<string>, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (entry.isFile() && exts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function buildRegistryEvidenceIndex(): Map<string, string> {
  const index = new Map<string, string>();
  const regDir = path.join(ROOT, "open-sse", "config", "providers", "registry");
  for (const file of walkFiles(regDir, new Set([".ts"]))) {
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^\s*id:\s*["']([^"']+)["']/);
      if (m && !index.has(m[1])) {
        const rel = path.relative(ROOT, file).replace(/\\/g, "/");
        index.set(m[1], `${rel}:${i + 1}`);
      }
    }
  }
  return index;
}

function buildUiEvidenceIndex(): Map<string, string> {
  const index = new Map<string, string>();
  const uiDir = path.join(ROOT, "src", "shared", "constants", "providers");
  for (const file of walkFiles(uiDir, new Set([".ts"]))) {
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^\s*id:\s*["']([^"']+)["']/);
      if (m && !index.has(m[1])) {
        const rel = path.relative(ROOT, file).replace(/\\/g, "/");
        index.set(m[1], `${rel}:${i + 1}`);
      }
    }
  }
  return index;
}

function inspectExecutorSignals(executorName: string | null): {
  executorFile: string | null;
  mentionsBrowser: boolean;
  mentionsPowOrScraping: boolean;
  mentionsLocalProfileOrCli: boolean;
} {
  if (!executorName) {
    return {
      executorFile: null,
      mentionsBrowser: false,
      mentionsPowOrScraping: false,
      mentionsLocalProfileOrCli: false,
    };
  }
  const candidates = [
    path.join(ROOT, "open-sse", "executors", `${executorName}.ts`),
    path.join(ROOT, "open-sse", "executors", `${executorName.replace(/-/g, "")}.ts`),
  ];
  const file = candidates.find((p) => fs.existsSync(p)) ?? null;
  if (!file) {
    return {
      executorFile: null,
      mentionsBrowser: false,
      mentionsPowOrScraping: false,
      mentionsLocalProfileOrCli: false,
    };
  }
  const src = fs.readFileSync(file, "utf8");
  return {
    executorFile: path.relative(ROOT, file).replace(/\\/g, "/"),
    mentionsBrowser: /\b(?:playwright|cloakbrowser|browserPool|launchBrowser)\b/i.test(src),
    mentionsPowOrScraping:
      /\b(?:wreq|proof-of-work|cake\s*credits|__client|batchexecute|admin-ajax\.php)\b/i.test(src),
    mentionsLocalProfileOrCli:
      /\b(?:spawn\(|execFile|opencode\s+serve|\.minimax|codex\s+app-server)\b/i.test(src),
  };
}

function isLoopbackOrLocalUrl(urlStr: string | null): boolean {
  if (!urlStr) return false;
  return /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?(?:\/|$)/i.test(urlStr);
}

function extractRateLimitCaveat(
  uiDef: Record<string, unknown> | undefined,
  registryCommentHint: string | null
): string | null {
  const parts: string[] = [];
  if (typeof uiDef?.freeNote === "string" && uiDef.freeNote.trim()) {
    parts.push(uiDef.freeNote.trim());
  }
  if (uiDef?.notice && typeof (uiDef.notice as { text?: unknown }).text === "string") {
    const noticeText = ((uiDef.notice as { text: string }).text || "").trim();
    if (noticeText && !parts.includes(noticeText)) parts.push(noticeText);
  }
  if (registryCommentHint && !parts.some((p) => p.includes(registryCommentHint))) {
    parts.push(registryCommentHint);
  }
  return parts.length > 0 ? parts.join(" | ") : null;
}

function readRegistryCommentHint(evidenceLoc: string | undefined): string | null {
  if (!evidenceLoc) return null;
  const [relPath] = evidenceLoc.split(":");
  const abs = path.join(ROOT, relPath);
  if (!fs.existsSync(abs)) return null;
  const text = fs.readFileSync(abs, "utf8");
  if (/proof-of-work|cake\s*credits/i.test(text)) {
    return "Code comment: anonymous requests require proof-of-work cake credits.";
  }
  if (/1 request per model,\s*per IP,\s*per year/i.test(text)) {
    return "Code comment (ovhcloud): anonymous tier capped at 1 request per model, per IP, per year (403 on bad key).";
  }
  if (/internal-6\.pubyar\.com|__client/i.test(text)) {
    return "Code comment (uc): uses Clerk __client cookie + session JWT over WebSocket (browserless email-code login required).";
  }
  if (/Free models share 100 requests a day/i.test(text)) {
    return "Free models share 100 requests a day; docs/signup at naga.ac.";
  }
  return null;
}

function classifyGoTier(executor: string | null, bucket: ZeroConfigBucket): string {
  if (bucket === "KEYLESS_WEB_SCRAPER") return "Keep on TS (Tier 3 scraper / session)";
  if (bucket === "LOCAL_DAEMON_REQUIRED") return "Keep on TS or Tier 3 local CLI/daemon";
  if (!executor || BUCKET_A_EXECUTORS.has(executor)) {
    return "Bucket A (DefaultExecutor -> Track 2 Go)";
  }
  return `Bucket B (${executor} -> Track 4 Go or TS)`;
}

function findUiDefinition(id: string): {
  source: string | null;
  def: Record<string, unknown> | undefined;
} {
  const maps: Array<[string, Record<string, Record<string, unknown>>]> = [
    ["NOAUTH_PROVIDERS", NOAUTH_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
    ["LOCAL_PROVIDERS", LOCAL_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
    [
      "WEB_COOKIE_PROVIDERS",
      WEB_COOKIE_PROVIDERS as unknown as Record<string, Record<string, unknown>>,
    ],
    ["OAUTH_PROVIDERS", OAUTH_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
    ["APIKEY_PROVIDERS", APIKEY_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
    ["SEARCH_PROVIDERS", UI_SEARCH_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
    [
      "AUDIO_ONLY_PROVIDERS",
      AUDIO_ONLY_PROVIDERS as unknown as Record<string, Record<string, unknown>>,
    ],
    [
      "UPSTREAM_PROXY_PROVIDERS",
      UPSTREAM_PROXY_PROVIDERS as unknown as Record<string, Record<string, unknown>>,
    ],
    [
      "CLOUD_AGENT_PROVIDERS",
      CLOUD_AGENT_PROVIDERS as unknown as Record<string, Record<string, unknown>>,
    ],
    ["SYSTEM_PROVIDERS", SYSTEM_PROVIDERS as unknown as Record<string, Record<string, unknown>>],
  ];
  for (const [source, map] of maps) {
    if (Object.hasOwn(map, id)) return { source, def: map[id] };
  }
  return { source: null, def: undefined };
}

function collectModalityMap(): Map<
  string,
  Array<{ surface: string; authType: string; baseUrl?: string }>
> {
  const out = new Map<string, Array<{ surface: string; authType: string; baseUrl?: string }>>();
  const sources: Array<
    [string, Record<string, { id?: string; authType?: string; baseUrl?: string }>]
  > = [
    [
      "audio-transcription",
      AUDIO_TRANSCRIPTION_PROVIDERS as Record<
        string,
        { id?: string; authType?: string; baseUrl?: string }
      >,
    ],
    [
      "audio-translation",
      AUDIO_TRANSLATION_PROVIDERS as Record<
        string,
        { id?: string; authType?: string; baseUrl?: string }
      >,
    ],
    [
      "audio-speech",
      AUDIO_SPEECH_PROVIDERS as Record<
        string,
        { id?: string; authType?: string; baseUrl?: string }
      >,
    ],
    [
      "embedding",
      EMBEDDING_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    [
      "image",
      IMAGE_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    [
      "moderation",
      MODERATION_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    [
      "music",
      MUSIC_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    ["ocr", OCR_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>],
    [
      "rerank",
      RERANK_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    [
      "search",
      ENGINE_SEARCH_PROVIDERS as Record<
        string,
        { id?: string; authType?: string; baseUrl?: string }
      >,
    ],
    [
      "upscale",
      UPSCALE_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
    [
      "video",
      VIDEO_PROVIDERS as Record<string, { id?: string; authType?: string; baseUrl?: string }>,
    ],
  ];

  for (const [surface, map] of sources) {
    for (const [key, entry] of Object.entries(map)) {
      const id = entry.id || key;
      const list = out.get(id) ?? [];
      list.push({
        surface,
        authType: entry.authType ?? "unknown",
        baseUrl: entry.baseUrl,
      });
      out.set(id, list);
    }
  }
  return out;
}

async function probeCandidateUrl(
  providerId: string,
  modelsUrl: string | null,
  baseUrl: string | null
): Promise<ProbeResult> {
  const custom =
    providerId === "keenable-search"
      ? {
          url: "https://api.keenable.ai/v1/search/public",
          method: "POST",
          body: JSON.stringify({ query: "ping" }),
          headers: { "Content-Type": "application/json", "X-Keenable-Title": "OmniRoute-Audit" },
        }
      : null;
  const targetUrl =
    custom?.url || modelsUrl || (baseUrl && baseUrl.startsWith("https://") ? baseUrl : null);
  if (!targetUrl) {
    return { attempted: false, error: "No HTTPS modelsUrl or baseUrl" };
  }
  const method = custom?.method || (modelsUrl ? "GET" : "HEAD");
  const start = performance.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
  try {
    const res = await fetch(targetUrl, {
      method,
      headers: {
        Accept: "application/json",
        "User-Agent": "OmniRoute-ZeroConfig-Audit/1.0",
        ...(custom?.headers || {}),
      },
      ...(custom?.body ? { body: custom.body } : {}),
      signal: controller.signal,
    });
    const latencyMs = Math.round(performance.now() - start);
    let liveModelCount: number | null = null;
    if (modelsUrl && res.ok) {
      try {
        const json = (await res.json()) as { data?: unknown[]; models?: unknown[] } | unknown[];
        if (Array.isArray(json)) liveModelCount = json.length;
        else if (Array.isArray(json?.data)) liveModelCount = json.data.length;
        else if (Array.isArray(json?.models)) liveModelCount = json.models.length;
      } catch {
        liveModelCount = null;
      }
    } else {
      await res.body?.cancel().catch(() => {});
    }
    return {
      attempted: true,
      url: targetUrl,
      method,
      httpStatus: res.status,
      ok: res.ok,
      latencyMs,
      liveModelCount,
    };
  } catch (err) {
    return {
      attempted: true,
      url: targetUrl,
      method,
      ok: false,
      latencyMs: Math.round(performance.now() - start),
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

function classifyProvider(params: {
  id: string;
  entry: (typeof REGISTRY)[string] | undefined;
  uiSource: string | null;
  uiDef: Record<string, unknown> | undefined;
  credReq: CredentialRequirement;
  executorSignals: ReturnType<typeof inspectExecutorSignals>;
  commentHint: string | null;
  modalities: Array<{ surface: string; authType: string; baseUrl?: string }>;
}): { bucket: ZeroConfigBucket; reason: string; isScraper: boolean; requiresCustomUrl: boolean } {
  const { id, entry, uiSource, uiDef, credReq, executorSignals, commentHint, modalities } = params;
  const baseUrl =
    entry?.baseUrl || (typeof uiDef?.localDefault === "string" ? uiDef.localDefault : null) || null;
  const isLocalCli = uiDef?.isLocalCli === true;
  const browserBacked = uiDef?.browserBacked === true;
  const inLocalMap = uiSource === "LOCAL_PROVIDERS";
  const inWebCookieMap = uiSource === "WEB_COOKIE_PROVIDERS";
  const requiresCustomUrl =
    Boolean(baseUrl && /\{[^}]+\}|<[^>]+>/.test(baseUrl)) ||
    Boolean(uiDef?.passthroughBaseUrl === true);

  // 1. Local daemons / local CLIs / loopback servers
  if (inLocalMap || isLocalCli || isLoopbackOrLocalUrl(baseUrl) || id === "opencode-server") {
    return {
      bucket: "LOCAL_DAEMON_REQUIRED",
      reason: isLocalCli
        ? `Requires local CLI binary/bridge (${id})`
        : `Requires local server/daemon (${baseUrl || "localhost"})`,
      isScraper: false,
      requiresCustomUrl,
    };
  }

  // 2. Providers requiring user account/API key/OAuth/cookie
  if (id === "uc") {
    return {
      bucket: "CREDENTIALS_REQUIRED",
      reason:
        "Uses Clerk __client session cookie + account UID via email-code login (despite authType: none)",
      isScraper: true,
      requiresCustomUrl: false,
    };
  }
  if (id === "minimax-code") {
    return {
      bucket: "CREDENTIALS_REQUIRED",
      reason: "Reads local ~/.minimax profile credential / device-code login (not anonymous HTTP)",
      isScraper: false,
      requiresCustomUrl: false,
    };
  }
  if (id === "naga-ac") {
    return {
      bucket: "CREDENTIALS_REQUIRED",
      reason:
        "authType='optional' in registry metadata for key validation, but live POST /v1/chat/completions even on :free models returns 401 authentication_required (requires free account API key from naga.ac)",
      isScraper: false,
      requiresCustomUrl: false,
    };
  }
  if (inWebCookieMap && uiDef?.noAuth !== true) {
    return {
      bucket: "CREDENTIALS_REQUIRED",
      reason: "Requires user browser session cookies (WEB_COOKIE_PROVIDERS)",
      isScraper: true,
      requiresCustomUrl: false,
    };
  }
  if (
    credReq === "oauth" &&
    uiDef?.noAuth !== true &&
    !entry?.anonymousApiKey &&
    uiDef?.anonymousFallback !== true
  ) {
    return {
      bucket: "CREDENTIALS_REQUIRED",
      reason: `Requires OAuth login (authType=${entry?.authType ?? "oauth"})`,
      isScraper: false,
      requiresCustomUrl,
    };
  }

  // 3. Keyless web scrapers / Playwright / PoW / TLS-fingerprint gateways
  if (
    browserBacked ||
    executorSignals.mentionsBrowser ||
    executorSignals.mentionsPowOrScraping ||
    id.startsWith("g4f-") ||
    (entry?.executor && entry.executor.endsWith("-web") && !entry.anonymousApiKey) ||
    id === "veoaifree-web"
  ) {
    const reasons: string[] = [];
    if (browserBacked || executorSignals.mentionsBrowser)
      reasons.push("Playwright/browser-backed transport");
    if (id.startsWith("g4f-"))
      reasons.push("g4f anonymous path requires Proof-of-Work cake credits");
    if (commentHint && !reasons.length) reasons.push(commentHint);
    if (!reasons.length) reasons.push(`Web-session/AJAX scraper (${entry?.executor || id})`);
    return {
      bucket: "KEYLESS_WEB_SCRAPER",
      reason: reasons.join("; "),
      isScraper: true,
      requiresCustomUrl,
    };
  }

  // 4. OpenCode Zen / Go special check (opencodeFreeTierContract)
  if (id === "opencode-zen" || id === "opencode-go") {
    if (id === "opencode-go") {
      return {
        bucket: "CREDENTIALS_REQUIRED",
        reason: "opencode-go has no free tier — all models require an API key",
        isScraper: false,
        requiresCustomUrl: false,
      };
    }
    return {
      bucket: "KEYLESS_WEB_SCRAPER",
      reason:
        "opencode-zen free lane requires spoofed User-Agent (opencode/v1.17+), descending ses_ header, injected placeholder tools, and Bun TLS/relay (OPENCODE_FREE_TIER_RELAY_URL) to avoid 429 FreeUsageLimitError",
      isScraper: true,
      requiresCustomUrl: false,
    };
  }

  // 5. Evaluate credential requirement in registry / noauth
  const worksNoCred = credReq === "none" || credReq === "optional";
  const hasAnonFallback = uiDef?.anonymousFallback === true || Boolean(entry?.anonymousApiKey);

  if (worksNoCred || hasAnonFallback) {
    if (requiresCustomUrl) {
      return {
        bucket: "CREDENTIALS_REQUIRED",
        reason: `Requires user-supplied base URL / deployment parameter (${baseUrl})`,
        isScraper: false,
        requiresCustomUrl: true,
      };
    }
    // Note extreme IP/year limits explicitly rather than misclassifying or silently enabling traps
    if (id === "ovhcloud") {
      return {
        bucket: "TRUE_ZERO_CONFIG_READY",
        reason:
          "authType='optional' standard OpenAI REST with no key required, CAVEAT: strict 1 req/model/IP/year anonymous quota (do not blindly auto-enable in default routing without user visibility)",
        isScraper: false,
        requiresCustomUrl: false,
      };
    }
    return {
      bucket: "TRUE_ZERO_CONFIG_READY",
      reason: entry?.anonymousApiKey
        ? `Built-in literal anonymousApiKey (${entry.anonymousApiKey}) over standard HTTPS REST`
        : `Verified authType='${entry?.authType ?? "none"}' (${credReq}) over standard HTTPS REST with fixed baseUrl`,
      isScraper: false,
      requiresCustomUrl: false,
    };
  }

  // 6. Modality-only remote authType=none services (e.g. context7/duckduckgo-free/keenable-search)
  if (
    !entry &&
    modalities.some((m) => m.authType === "none" && m.baseUrl?.startsWith("https://"))
  ) {
    const remoteNone = modalities.filter(
      (m) => m.authType === "none" && m.baseUrl?.startsWith("https://")
    );
    if (id === "gtts") {
      return {
        bucket: "KEYLESS_WEB_SCRAPER",
        reason: "Unofficial Google Translate batchexecute RPC (per-IP rate limited without SLA)",
        isScraper: true,
        requiresCustomUrl: false,
      };
    }
    if (id === "duckduckgo-free") {
      return {
        bucket: "KEYLESS_WEB_SCRAPER",
        reason: "Scrapes HTML from https://lite.duckduckgo.com/lite/",
        isScraper: true,
        requiresCustomUrl: false,
      };
    }
    return {
      bucket: "TRUE_ZERO_CONFIG_READY",
      reason: `Modality (${remoteNone.map((m) => m.surface).join(",")}) with authType='none' over HTTPS`,
      isScraper: false,
      requiresCustomUrl: false,
    };
  }

  return {
    bucket: "CREDENTIALS_REQUIRED",
    reason: `Requires ${credReq === "oauth" ? "OAuth login" : "API key / credentials"} (authType=${entry?.authType ?? "apikey"})`,
    isScraper: false,
    requiresCustomUrl,
  };
}

async function main() {
  const regIndex = buildRegistryEvidenceIndex();
  const uiIndex = buildUiEvidenceIndex();
  const modalityMap = collectModalityMap();

  const allIds = new Set<string>([
    ...Object.keys(REGISTRY),
    ...Object.keys(NOAUTH_PROVIDERS),
    ...Object.keys(LOCAL_PROVIDERS),
    ...Object.keys(WEB_COOKIE_PROVIDERS),
    ...Object.keys(OAUTH_PROVIDERS),
    ...Object.keys(APIKEY_PROVIDERS),
    ...Object.keys(UI_SEARCH_PROVIDERS),
    ...Object.keys(AUDIO_ONLY_PROVIDERS),
    ...Object.keys(UPSTREAM_PROXY_PROVIDERS),
    ...Object.keys(CLOUD_AGENT_PROVIDERS),
    ...Object.keys(SYSTEM_PROVIDERS),
  ]);

  // Also include modality-only authType=none remote entries not in LLM registry
  for (const [id, mods] of modalityMap.entries()) {
    if (mods.some((m) => m.authType === "none")) {
      allIds.add(id);
    }
  }

  const budgetCounts = new Map<string, { count: number; freeTypes: Set<string> }>();
  for (const row of FREE_MODEL_BUDGETS) {
    const existing = budgetCounts.get(row.provider) ?? { count: 0, freeTypes: new Set<string>() };
    if (row.freeType !== "discontinued") {
      existing.count++;
      existing.freeTypes.add(row.freeType);
    }
    budgetCounts.set(row.provider, existing);
  }

  const audited: AuditedProvider[] = [];
  for (const id of [...allIds].sort()) {
    const entry = REGISTRY[id];
    const { source: uiSource, def: uiDef } = findUiDefinition(id);
    const modalities = modalityMap.get(id) ?? [];
    const credReq = getCredentialRequirement(id);
    const executorSignals = inspectExecutorSignals(entry?.executor ?? null);
    const regEv = regIndex.get(id);
    const uiEv = uiIndex.get(id);
    const commentHint = readRegistryCommentHint(regEv);

    const { bucket, reason, isScraper, requiresCustomUrl } = classifyProvider({
      id,
      entry,
      uiSource,
      uiDef,
      credReq,
      executorSignals,
      commentHint,
      modalities,
    });

    const registrySource: AuditedProvider["registrySource"] = entry
      ? "llm_registry"
      : uiSource === "NOAUTH_PROVIDERS"
        ? "noauth_only"
        : uiSource === "LOCAL_PROVIDERS"
          ? "local_only"
          : uiSource
            ? "ui_only"
            : "modality_only";

    const evidenceFiles = [regEv, uiEv, executorSignals.executorFile].filter((x): x is string =>
      Boolean(x)
    );

    const modalityNone = modalities.find((m) => m.authType === "none")?.authType ?? null;
    audited.push({
      id,
      alias: entry?.alias ?? (typeof uiDef?.alias === "string" ? uiDef.alias : null) ?? null,
      name: (typeof uiDef?.name === "string" ? uiDef.name : null) ?? id,
      bucket,
      classificationReason: reason,
      registrySource,
      credentialRequirement: credReq,
      registryAuthType: entry?.authType ?? modalityNone,
      authHeader: entry?.authHeader ?? null,
      executor: entry?.executor ?? null,
      goMigrationTier: classifyGoTier(entry?.executor ?? null, bucket),
      baseUrl:
        entry?.baseUrl ??
        (typeof uiDef?.localDefault === "string" ? uiDef.localDefault : null) ??
        modalities.find((m) => m.baseUrl)?.baseUrl ??
        null,
      modelsUrl: entry?.modelsUrl ?? null,
      staticModelCount: entry?.models?.length ?? 0,
      sampleModels: (entry?.models ?? []).slice(0, 8).map((m) => m.id),
      hasAnonymousApiKey: Boolean(entry?.anonymousApiKey),
      hasAnonymousFallback: uiDef?.anonymousFallback === true,
      isLocalCli: uiDef?.isLocalCli === true,
      browserBacked: uiDef?.browserBacked === true,
      requiresCustomBaseUrl: requiresCustomUrl,
      usesScraperOrPowOrCookie: isScraper,
      rateLimitCaveat: extractRateLimitCaveat(uiDef, commentHint),
      tosVerdict: FREE_TIER_TOS[id] ?? null,
      evidenceFiles,
      modalitySurfaces: modalities.map((m) => `${m.surface}(${m.authType})`),
    });
  }

  // Non-destructive live GET/HEAD probes ONLY for TRUE_ZERO_CONFIG_READY and KEYLESS_WEB_SCRAPER
  const probeTargets = audited.filter(
    (p) =>
      (p.bucket === "TRUE_ZERO_CONFIG_READY" || p.bucket === "KEYLESS_WEB_SCRAPER") &&
      (p.modelsUrl || (p.baseUrl && p.baseUrl.startsWith("https://")))
  );

  if (PROBE_ENABLED) {
    console.log(
      `[audit] Probing ${probeTargets.length} zero-config/scraper candidates live (non-destructive)...`
    );
    await Promise.all(
      probeTargets.map(async (item) => {
        item.probe = await probeCandidateUrl(item.id, item.modelsUrl, item.baseUrl);
      })
    );
  }

  const byBucket = {
    TRUE_ZERO_CONFIG_READY: audited.filter((p) => p.bucket === "TRUE_ZERO_CONFIG_READY"),
    KEYLESS_WEB_SCRAPER: audited.filter((p) => p.bucket === "KEYLESS_WEB_SCRAPER"),
    LOCAL_DAEMON_REQUIRED: audited.filter((p) => p.bucket === "LOCAL_DAEMON_REQUIRED"),
    CREDENTIALS_REQUIRED: audited.filter((p) => p.bucket === "CREDENTIALS_REQUIRED"),
  };

  // Recommended auto-enable subset: exclude ovhcloud (1 req/model/IP/year) & modality-only non-LLM
  const recommendedAutoEnableIds = byBucket.TRUE_ZERO_CONFIG_READY.filter(
    (p) => p.registrySource === "llm_registry" && p.id !== "ovhcloud"
  ).map((p) => p.id);

  const summary = {
    generatedAt: new Date().toISOString(),
    totalAuditedProviders: audited.length,
    totalRegistryProviders: Object.keys(REGISTRY).length,
    bucketCounts: {
      TRUE_ZERO_CONFIG_READY: byBucket.TRUE_ZERO_CONFIG_READY.length,
      KEYLESS_WEB_SCRAPER: byBucket.KEYLESS_WEB_SCRAPER.length,
      LOCAL_DAEMON_REQUIRED: byBucket.LOCAL_DAEMON_REQUIRED.length,
      CREDENTIALS_REQUIRED: byBucket.CREDENTIALS_REQUIRED.length,
    },
    recommendedAutoEnableDefaultIds: recommendedAutoEnableIds,
    caveatedZeroConfigIds: byBucket.TRUE_ZERO_CONFIG_READY.filter(
      (p) => !recommendedAutoEnableIds.includes(p.id)
    ).map((p) => ({ id: p.id, reason: p.classificationReason })),
    providers: audited,
  };

  const jsonOutPath = path.join(ROOT, "migration", "zero-config-providers.json");
  const mdOutPath = path.join(ROOT, "migration", "ZERO_CONFIG_PROVIDERS.md");
  fs.mkdirSync(path.dirname(jsonOutPath), { recursive: true });
  fs.writeFileSync(jsonOutPath, JSON.stringify(summary, null, 2) + "\n", "utf8");

  const lines: string[] = [
    "# OmniRoute Zero-Requirement Provider Audit",
    "",
    `> **Generated:** \`${summary.generatedAt}\` by \`scripts/audit-zero-config-providers.ts\``,
    `> **Scope:** ${summary.totalRegistryProviders} chat/API registry providers + all UI/modality provider catalogs (${summary.totalAuditedProviders} total unique IDs audited)`,
    "",
    "## Summary Counts",
    "",
    "| Bucket | Count | Auto-Enable Default? | Policy |",
    "| :--- | ---: | :---: | :--- |",
    `| \`TRUE_ZERO_CONFIG_READY\` | ${summary.bucketCounts.TRUE_ZERO_CONFIG_READY} | **Selective (LLM)** | No user key/OAuth/cookie/local CLI/PoW; standard HTTPS REST (${recommendedAutoEnableIds.length} recommended LLM providers: \`${recommendedAutoEnableIds.join("`, `")}\`) |`,
    `| \`KEYLESS_WEB_SCRAPER\` | ${summary.bucketCounts.KEYLESS_WEB_SCRAPER} | **No** | Keyless upstream access, but depends on Playwright/browser, PoW cake credits (\`g4f-*\`), TLS/Bun relay (\`opencode-zen\`), or HTML scraping |`,
    `| \`LOCAL_DAEMON_REQUIRED\` | ${summary.bucketCounts.LOCAL_DAEMON_REQUIRED} | **No** | Requires localhost server or installed local CLI (\`ollama-local\`, \`lm-studio\`, \`vllm\`, \`auggie\`, \`codex-app-server\`, \`opencode-server\`, etc.) |`,
    `| \`CREDENTIALS_REQUIRED\` | ${summary.bucketCounts.CREDENTIALS_REQUIRED} | **No** | Requires user API key, OAuth flow, browser cookie, or local account profile (\`minimax-code\`, \`uc\`, etc.) |`,
    "",
    "---",
    "",
    "## 1. `TRUE_ZERO_CONFIG_READY` Providers",
    "",
    "| Provider ID | Surface / Type | Executor & Go Tier | Auth Mechanism | Static Models (Samples) | Live Probe | Caveats & Recommendation | Evidence |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
  ];

  for (const p of byBucket.TRUE_ZERO_CONFIG_READY) {
    const modelsText =
      p.staticModelCount > 0
        ? `${p.staticModelCount} (\`${p.sampleModels.slice(0, 3).join("`, `")}\`)`
        : "0 (dynamic / passthrough)";
    const probeText = p.probe?.attempted
      ? p.probe.httpStatus
        ? `${p.probe.method} ${p.probe.httpStatus} (${p.probe.latencyMs}ms${p.probe.liveModelCount != null ? `, ${p.probe.liveModelCount} live models` : ""})`
        : `${p.probe.method} ERR (${p.probe.error})`
      : "Skipped";
    const autoRec = recommendedAutoEnableIds.includes(p.id)
      ? "**Auto-enable safe**"
      : "**Exclude from LLM auto-enable**";
    const caveat = `${autoRec}. ${p.rateLimitCaveat || p.classificationReason}`;
    lines.push(
      `| \`${p.id}\` | ${p.registrySource} | \`${p.executor || "-"}\` (${p.goMigrationTier}) | \`${p.registryAuthType || p.credentialRequirement}\` | ${modelsText} | ${probeText} | ${caveat.replace(/\|/g, "\\|")} | ${p.evidenceFiles.map((f) => `\`${f}\``).join(", ")} |`
    );
  }

  lines.push(
    "",
    "---",
    "",
    "## 2. `KEYLESS_WEB_SCRAPER` Providers (Not Auto-Enabled)",
    "",
    "| Provider ID | Executor | Auth / Transport Mechanism | Live Probe | Why Excluded from Auto-Enable | Evidence |",
    "| :--- | :--- | :--- | :--- | :--- | :--- |"
  );

  for (const p of byBucket.KEYLESS_WEB_SCRAPER) {
    const probeText = p.probe?.attempted
      ? p.probe.httpStatus
        ? `${p.probe.method} ${p.probe.httpStatus} (${p.probe.latencyMs}ms${p.probe.liveModelCount != null ? `, ${p.probe.liveModelCount} models` : ""})`
        : `${p.probe.method} ERR (${p.probe.error})`
      : "Skipped";
    lines.push(
      `| \`${p.id}\` | \`${p.executor || "-"}\` | \`${p.registryAuthType || p.credentialRequirement}\` | ${probeText} | ${p.classificationReason.replace(/\|/g, "\\|")} | ${p.evidenceFiles.map((f) => `\`${f}\``).join(", ")} |`
    );
  }

  lines.push(
    "",
    "---",
    "",
    "## 3. `LOCAL_DAEMON_REQUIRED` Providers (Not Auto-Enabled)",
    "",
    "| Provider ID | Default Local URL / CLI | Executor | Reason | Evidence |",
    "| :--- | :--- | :--- | :--- | :--- |"
  );

  for (const p of byBucket.LOCAL_DAEMON_REQUIRED) {
    lines.push(
      `| \`${p.id}\` | \`${p.baseUrl || "local-cli"}\` | \`${p.executor || "-"}\` | ${p.classificationReason.replace(/\|/g, "\\|")} | ${p.evidenceFiles.map((f) => `\`${f}\``).join(", ")} |`
    );
  }

  lines.push(
    "",
    "---",
    "",
    "## 4. `CREDENTIALS_REQUIRED` Summary (Selected Noteworthy Edge Cases)",
    "",
    `Total in \`CREDENTIALS_REQUIRED\`: **${byBucket.CREDENTIALS_REQUIRED.length}** providers (full machine-readable list in \`migration/zero-config-providers.json\`). Notable false-positive traps ruled out by code inspection:`,
    "",
    "| Provider ID | Registry `authType` | Why Credentials Are Required | Evidence |",
    "| :--- | :--- | :--- | :--- |"
  );

  for (const trapId of [
    "uc",
    "minimax-code",
    "naga-ac",
    "opencode-go",
    "codex",
    "github",
    "pollinations",
    "dahl",
    "qoder",
    "freeaiapikey",
    "freeinference",
    "freemodel-dev",
    "freetheai",
    "free-ai",
    "freebuff",
    "zenmux-free",
  ]) {
    const p = byBucket.CREDENTIALS_REQUIRED.find((x) => x.id === trapId);
    if (!p) continue;
    lines.push(
      `| \`${p.id}\` | \`${p.registryAuthType || "-"}\` | ${p.classificationReason.replace(/\|/g, "\\|")} | ${p.evidenceFiles.map((f) => `\`${f}\``).join(", ")} |`
    );
  }

  fs.writeFileSync(mdOutPath, lines.join("\n") + "\n", "utf8");
  console.log(
    `[audit] Wrote ${path.relative(ROOT, mdOutPath)} and ${path.relative(ROOT, jsonOutPath)}`
  );
  console.log("[audit] Bucket counts:", summary.bucketCounts);
  console.log("[audit] Recommended LLM auto-enable IDs:", recommendedAutoEnableIds);
}

main().catch((err) => {
  console.error("[audit] Fatal error:", err);
  process.exit(1);
});
