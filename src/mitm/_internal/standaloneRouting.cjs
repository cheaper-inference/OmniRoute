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

// The mapping saved on the Agent Bridge screen comes first: the "mitmAlias" copy of antigravity is
// also rewritten by the CLI Code page and by the model sync. That copy still supplies the
// reasoning effort and the mappings that were never saved on the Agent Bridge screen.
function resolveMappedOverride(model, agentId, deps) {
  if (!model) return null;

  const config = getAgentRouteConfig(agentId);
  const target = savedTarget(model, config.aliasKey, deps.getSqliteDb);
  const alias = resolveAliasEntry(model, config, deps);
  return target ? { ...alias, model: target } : alias;
}

function savedTarget(model, agentId, getSqliteDb) {
  try {
    return getSqliteDb()
      ?.prepare(
        "SELECT target_model FROM agent_bridge_mappings WHERE agent_id = ? AND source_model IN (?, '*') ORDER BY source_model = '*' LIMIT 1"
      )
      .get(agentId, model)?.target_model;
  } catch {
    // A database from before migration 080 has no such table.
    return undefined;
  }
}

function resolveAliasEntry(model, config, deps) {
  const { fs, dbFile, getSqliteDb, aliasConfigShim } = deps;

  try {
    const db = getSqliteDb();
    if (db) {
      const row = db
        .prepare("SELECT value FROM key_value WHERE namespace = 'mitmAlias' AND key = ?")
        .get(config.aliasKey);
      if (row) {
        const mappings = aliasConfigShim.normalizeAliasMappings(JSON.parse(row.value));
        return mappings[model] || mappings["*"] || null;
      }
    }
  } catch {
    // Fall through to JSON fallback.
  }

  try {
    if (fs.existsSync(dbFile)) {
      const db = JSON.parse(fs.readFileSync(dbFile, "utf-8"));
      const mappings = aliasConfigShim.normalizeAliasMappings(db.mitmAlias?.[config.aliasKey]);
      return mappings[model] || mappings["*"] || null;
    }
  } catch {
    // Ignore malformed legacy state.
  }

  return null;
}

module.exports = {
  AGENT_ROUTE_CONFIG,
  CAPTURE_ONLY_AGENTS,
  getAgentRouteConfig,
  isChatUrl,
  resolveForwardTargetForAgent,
  resolveMappedOverride,
};
