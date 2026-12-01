/**
 * "Import to CC Switch" links for OmniRoute API keys.
 *
 * CC Switch (github.com/farion1231/cc-switch, MIT) is a desktop app that writes provider
 * settings for Claude Code, Codex, Gemini CLI and other coding tools. Opening a
 * `ccswitch://v1/import?resource=provider&…` link shows its import dialog, prefilled with
 * an endpoint, a key and a model. Format: cc-switch
 * `docs/guides/deeplink-site-integration-guide-en.md` (CC Switch 4.0.10 and later).
 *
 * The link carries the API key itself, so it is built only on a click in the dashboard
 * and never rendered into the page.
 */

export type CcSwitchAppId =
  "claude" | "codex" | "gemini" | "grokbuild" | "opencode" | "openclaw" | "hermes" | "pi";

type CcSwitchApiFormat = "anthropic" | "openai_chat" | "openai_responses" | "gemini_native";

export interface CcSwitchAppSpec {
  id: CcSwitchAppId;
  label: string;
  /**
   * `root`: the tool appends its own path (`/v1/messages`, `/v1beta/models/…`).
   * `v1`: the endpoint is an OpenAI SDK base URL, so it ends in `/v1`.
   * Same forms as OmniRoute's own setup commands (docs/guides/CLI-INTEGRATIONS.md).
   */
  endpoint: "root" | "v1";
  /** The format OmniRoute serves this app in; each is the app's native one. */
  apiFormat: CcSwitchApiFormat;
  /** Without a model the app has nothing OmniRoute can route (Pi refuses the link). */
  modelRequired: boolean;
}

export const CC_SWITCH_APPS: readonly CcSwitchAppSpec[] = [
  {
    id: "claude",
    label: "Claude Code",
    endpoint: "root",
    apiFormat: "anthropic",
    modelRequired: false,
  },
  {
    id: "codex",
    label: "Codex",
    endpoint: "v1",
    apiFormat: "openai_responses",
    modelRequired: true,
  },
  {
    id: "gemini",
    label: "Gemini CLI",
    endpoint: "root",
    apiFormat: "gemini_native",
    modelRequired: true,
  },
  {
    id: "grokbuild",
    label: "Grok Build",
    endpoint: "v1",
    apiFormat: "openai_responses",
    modelRequired: true,
  },
  {
    id: "opencode",
    label: "OpenCode",
    endpoint: "v1",
    apiFormat: "openai_chat",
    modelRequired: true,
  },
  {
    id: "openclaw",
    label: "OpenClaw",
    endpoint: "v1",
    apiFormat: "openai_chat",
    modelRequired: true,
  },
  { id: "hermes", label: "Hermes", endpoint: "v1", apiFormat: "openai_chat", modelRequired: true },
  { id: "pi", label: "Pi", endpoint: "v1", apiFormat: "openai_chat", modelRequired: true },
];

export const CC_SWITCH_DOWNLOAD_URL = "https://github.com/farion1231/cc-switch/releases";

/** Square PNG under `public/`, small enough for CC Switch's 256 KB icon limit. */
const OMNIROUTE_ICON_PATH = "/icon-512.png";

/**
 * Usage query script for the CC Switch provider card. CC Switch runs it in a QuickJS
 * sandbox: the script only describes one request and parses the JSON answer, and CC Switch
 * sends the request itself, HTTPS and same-origin only. `{{baseUrl}}` is the provider
 * endpoint, with or without `/v1`, so the trailing `/v1` is stripped before the path is
 * added. It reads GET /v1/me/status, which needs the key's `self:usage` scope.
 * Plain ES5 on purpose, so older CC Switch builds can run it.
 */
export const CC_SWITCH_USAGE_SCRIPT = `({
  request: {
    url: "{{baseUrl}}".replace(/\\/+$/, "").replace(/\\/v1$/, "") + "/v1/me/status",
    method: "GET",
    headers: { "Authorization": "Bearer {{apiKey}}" }
  },
  extractor: function (response) {
    if (!response || typeof response !== "object" || response.error) {
      return {
        isValid: false,
        invalidMessage: response && response.error ? String(response.error) : "Query failed"
      };
    }
    var names = { minute: "Per-minute", daily: "Daily", weekly: "Weekly", monthly: "Monthly" };
    var lines = [];
    var limits = Array.isArray(response.limits) ? response.limits : [];
    for (var i = 0; i < limits.length; i++) {
      var limit = limits[i];
      if (limit && limit.metric === "usd" && limit.scope && limit.scope.type === "global") {
        lines.push({
          planName: (names[limit.window] || limit.window) + " limit",
          used: limit.used,
          total: limit.limit,
          remaining: limit.remaining,
          unit: "USD"
        });
      }
    }
    if (lines.length > 0) return lines;
    var cost = response.usage && response.usage.cost;
    if (!cost) return { isValid: true };
    var line = {
      planName: (names[cost.period] || "This period") + " spend",
      used: cost.usedUsd,
      unit: "USD"
    };
    if (typeof cost.remainingUsd === "number") {
      line.remaining = cost.remainingUsd;
      line.total = cost.limitUsd;
    }
    return line;
  }
})`;

export type CcSwitchLinkErrorCode =
  "unsupported_app" | "missing_key" | "invalid_base_url" | "model_required";

export class CcSwitchLinkError extends Error {
  readonly code: CcSwitchLinkErrorCode;

  constructor(code: CcSwitchLinkErrorCode) {
    super(`Cannot build the CC Switch link: ${code}`);
    this.name = "CcSwitchLinkError";
    this.code = code;
  }
}

export interface CcSwitchLinkInput {
  app: CcSwitchAppId;
  /** OmniRoute's public base URL, with any deploy base path and without `/v1`. */
  baseUrl: string;
  apiKey: string;
  /** The OmniRoute key's name; shown in CC Switch as "OmniRoute (<name>)". */
  keyName?: string;
  model?: string;
  /** Add the usage query script; pass true only for a key with the `self:usage` scope. */
  withUsage?: boolean;
}

export function getCcSwitchApp(app: string): CcSwitchAppSpec | null {
  return CC_SWITCH_APPS.find((spec) => spec.id === app) ?? null;
}

/** Root URL (origin plus base path, no trailing slash, no `/v1`), or null when not http(s). */
export function normalizeCcSwitchBaseUrl(baseUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(String(baseUrl ?? "").trim());
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  const path = url.pathname.replace(/\/+$/, "").replace(/\/v1$/i, "");
  return `${url.origin}${path}`;
}

/**
 * CC Switch only runs a usage script against an HTTPS endpoint of the same origin, so the
 * balance can show on the card only when OmniRoute is reached over HTTPS.
 */
export function canShowCcSwitchUsage(baseUrl: string): boolean {
  return normalizeCcSwitchBaseUrl(baseUrl)?.startsWith("https://") === true;
}

/**
 * OpenCode, OpenClaw, Hermes and Pi expand `{env:…}`, `${…}`, `$NAME` and a leading `!` in
 * their config, and CC Switch refuses a link that carries any of them. A key name is
 * free text, so those characters are dropped from the provider name.
 */
function providerName(keyName: string | undefined): string {
  const cleaned = String(keyName ?? "")
    .replace(/[${}!<>"'`\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  return cleaned ? `OmniRoute (${cleaned})` : "OmniRoute";
}

function utf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function buildCcSwitchImportLink(input: CcSwitchLinkInput): string {
  const spec = getCcSwitchApp(input.app);
  if (!spec) throw new CcSwitchLinkError("unsupported_app");

  const apiKey = String(input.apiKey ?? "").trim();
  if (!apiKey) throw new CcSwitchLinkError("missing_key");

  const root = normalizeCcSwitchBaseUrl(input.baseUrl);
  if (!root) throw new CcSwitchLinkError("invalid_base_url");

  const model = String(input.model ?? "").trim();
  if (spec.modelRequired && !model) throw new CcSwitchLinkError("model_required");

  const params = new URLSearchParams({
    resource: "provider",
    app: spec.id,
    name: providerName(input.keyName),
    endpoint: spec.endpoint === "v1" ? `${root}/v1` : root,
    apiKey,
    apiFormat: spec.apiFormat,
    homepage: root,
  });

  if (model) {
    params.set("model", model);
    if (spec.id === "claude") {
      // Claude Code asks for its haiku / sonnet / opus aliases by name; point all three
      // at the chosen model so none of them falls back to a model OmniRoute may not route.
      params.set("haikuModel", model);
      params.set("sonnetModel", model);
      params.set("opusModel", model);
    }
  }

  if (root.startsWith("https://")) {
    params.set("iconUrl", `${root}${OMNIROUTE_ICON_PATH}`);
    if (input.withUsage) {
      params.set("usageScript", utf8Base64(CC_SWITCH_USAGE_SCRIPT));
      // Older CC Switch builds (before 4.0.10) need this to turn the script on.
      params.set("usageEnabled", "true");
    }
  }

  return `ccswitch://v1/import?${params.toString()}`;
}
