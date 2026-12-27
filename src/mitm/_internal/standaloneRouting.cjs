"use strict";

const CHAT = "/v1/chat/completions";
const RESPONSES = "/v1/responses";
const MESSAGES = "/v1/messages";
const ROUTER_FORMATS = {
  [CHAT]: "openai",
  [RESPONSES]: "openai-responses",
  [MESSAGES]: "anthropic",
};

// Path the agent calls → OmniRoute endpoint that speaks the same format.
const COPILOT_PATHS = {
  "/chat/completions": CHAT,
  [CHAT]: CHAT,
  "/responses": RESPONSES,
  [MESSAGES]: MESSAGES,
};
const CODEX_PATHS = {
  "/backend-api/codex/responses": RESPONSES,
  "/backend-api/codex/chat/completions": CHAT,
  [CHAT]: CHAT,
};
const OPEN_CODE_PATHS = {
  [CHAT]: CHAT,
  "/zen/v1/chat/completions": CHAT,
  "/zen/v1/responses": RESPONSES,
  "/zen/v1/messages": MESSAGES,
  "/zen/go/v1/chat/completions": CHAT,
  "/zen/go/v1/responses": RESPONSES,
  "/zen/go/v1/messages": MESSAGES,
};

function pathRoutes(aliasKey, routerPaths) {
  return { aliasKey, chatUrlPatterns: Object.keys(routerPaths), routerPaths };
}

// The agents whose saved model mappings the proxy applies. Every other registered agent goes in
// CAPTURE_ONLY_AGENTS.
const AGENT_ROUTE_CONFIG = {
  antigravity: {
    aliasKey: "antigravity",
    chatUrlPatterns: [":generateContent", ":streamGenerateContent"],
    routerPath: "/v1/chat/completions",
  },
  "claude-code": {
    aliasKey: "claude-code",
    chatUrlPatterns: ["/v1/messages"],
    routerPath: "/v1/messages",
  },
  kiro: {
    aliasKey: "kiro",
    chatUrlPatterns: ["/v1/messages"],
    routerPath: "/v1/messages",
  },
  copilot: pathRoutes("copilot", COPILOT_PATHS),
  "ghe-copilot": pathRoutes("ghe-copilot", COPILOT_PATHS),
  codex: pathRoutes("codex", CODEX_PATHS),
  "open-code": pathRoutes("open-code", OPEN_CODE_PATHS),
};

// Agents whose chat requests the proxy cannot change: it records them and forwards them as they are.
const CAPTURE_ONLY_AGENTS = ["cursor", "zed", "trae"];
const CAPTURE_ONLY_CONFIG = { chatUrlPatterns: [] };

function getAgentRouteConfig(agentId) {
  if (CAPTURE_ONLY_AGENTS.includes(agentId)) return CAPTURE_ONLY_CONFIG;
  return AGENT_ROUTE_CONFIG[agentId] || AGENT_ROUTE_CONFIG.antigravity;
}

function pathOf(reqUrl) {
  return String(reqUrl).split(/[?#]/, 1)[0];
}

// A pattern that starts with "/" is a whole path (so /v1/messages does not match
// /v1/messages/count_tokens or /v1/messages/batches); any other pattern (":generateContent") is
// a part of the path. The query string is not looked at.
function isChatUrl(config, reqUrl) {
  const path = pathOf(reqUrl);
  return config.chatUrlPatterns.some((p) => (p.startsWith("/") ? path === p : path.includes(p)));
}

function resolveForwardTargetForAgent({
  routerBaseUrl,
  routerMessagesUrl,
  body,
  agentId,
  requestUrl,
  fallbackResolver,
}) {
  const config = getAgentRouteConfig(agentId);
  const routerPath = config.routerPaths?.[pathOf(requestUrl)];
  if (routerPath) {
    return { format: ROUTER_FORMATS[routerPath], url: `${routerBaseUrl}${routerPath}` };
  }
  if (config.routerPath === "/v1/messages") {
    return { format: "anthropic", url: routerMessagesUrl };
  }
  return fallbackResolver(routerBaseUrl, body);
}

// Claude Code and Kiro both call api.anthropic.com, so the host does not say which one it is.
function agentForRequest(hostAgent, userAgent) {
  if (hostAgent !== "kiro" && hostAgent !== "claude-code") return hostAgent;
  return /^claude-(cli|code)\//i.test(String(userAgent)) ? "claude-code" : "kiro";
}

// The mapping saved on the Agent Bridge screen comes first: the "mitmAlias" copy of antigravity is
// also rewritten by the CLI Code page and by the model sync. That copy still supplies the
// reasoning effort and the mappings that were never saved on the Agent Bridge screen.
function resolveMappedOverride(model, agentId, deps) {
  if (!model) return null;

  const config = getAgentRouteConfig(agentId);
  const saved = savedMappings(config.aliasKey, deps.getSqliteDb);
  const copy = new Map(Object.entries(readAliasMappings(config, deps)));
  // The Kiro card used to be the only one that worked for Claude Code. It still applies while the
  // Claude Code card has no mapping at all.
  const hasTarget = saved.size || [...copy.values()].some((alias) => alias.model);
  if (agentId === "claude-code" && !hasTarget) {
    return resolveMappedOverride(model, "kiro", deps);
  }
  const target = saved.get(model) || saved.get("*");
  const alias = copy.get(model) || copy.get("*") || null;
  return target ? { ...alias, model: target } : alias;
}

// Without the rows that have no target yet: the setup wizard saves the models it detects that way.
function savedMappings(agentId, getSqliteDb) {
  try {
    const rows = getSqliteDb()
      ?.prepare("SELECT source_model, target_model FROM agent_bridge_mappings WHERE agent_id = ?")
      .all(agentId)
      .filter((row) => row.target_model.trim());
    return new Map(rows?.map((row) => [row.source_model, row.target_model]));
  } catch {
    // A database from before migration 080 has no such table.
    return new Map();
  }
}

// The agent's saved row, null when there is none, or undefined when the database could not be opened
// or read.
function readAliasRow(getSqliteDb, aliasKey) {
  try {
    const db = getSqliteDb();
    if (!db) return undefined;
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'mitmAlias' AND key = ?")
      .get(aliasKey);
    return row || null;
  } catch {
    return undefined;
  }
}

// The agent's mappings from the database, or null when it has none there. While the database cannot
// be read (a restore is replacing it, for example), these are the mappings of the last good read:
// `lastMappings` keeps them for each agent. A row that is gone means the user deleted the mappings.
function readSavedMappings(aliasKey, { getSqliteDb, aliasConfigShim, lastMappings }) {
  const row = readAliasRow(getSqliteDb, aliasKey);

  if (row === undefined) {
    const last = lastMappings?.get(aliasKey);
    if (!last) return null;
    if (!last.reported) {
      last.reported = true;
      console.warn("[MITM] Could not read the saved model mappings. Using the last ones read.");
    }
    return last.mappings;
  }

  lastMappings?.delete(aliasKey);
  if (!row) return null;
  try {
    const mappings = aliasConfigShim.normalizeAliasMappings(JSON.parse(row.value));
    lastMappings?.set(aliasKey, { mappings, reported: false });
    return mappings;
  } catch {
    return null; // Malformed value: fall through to the JSON fallback.
  }
}

function readAliasMappings(config, deps) {
  const { fs, dbFile, aliasConfigShim } = deps;

  const saved = readSavedMappings(config.aliasKey, deps);
  if (saved) return saved;

  try {
    if (fs.existsSync(dbFile)) {
      const db = JSON.parse(fs.readFileSync(dbFile, "utf-8"));
      return aliasConfigShim.normalizeAliasMappings(db.mitmAlias?.[config.aliasKey]);
    }
  } catch {
    // Ignore malformed legacy state.
  }

  return {};
}

module.exports = {
  AGENT_ROUTE_CONFIG,
  CAPTURE_ONLY_AGENTS,
  agentForRequest,
  getAgentRouteConfig,
  isChatUrl,
  resolveForwardTargetForAgent,
  resolveMappedOverride,
};
