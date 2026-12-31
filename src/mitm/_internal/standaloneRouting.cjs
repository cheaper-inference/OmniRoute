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
  const rows = readAgentRows(config.aliasKey, deps);
  // Claude Code uses the Kiro mappings when it has none. Remember its own ones too, so that a failed
  // read before its first chat is not taken for a card without mappings.
  if (agentId === "kiro") readAgentRows("claude-code", deps);
  const saved = new Map(rows.saved.map((row) => [row.source_model, row.target_model]));
  const copy = new Map(Object.entries(parseAliasMappings(rows.copy, config, deps)));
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

function tryRead(read) {
  try {
    return read();
  } catch {
    return undefined;
  }
}

// What the database has for one agent: `copy`, its "mitmAlias" value ("" when it has none), and
// `saved`, its rows from the Agent Bridge screen. Each one is undefined when it could not be read.
function queryAgentRows(agentId, getSqliteDb) {
  const db = tryRead(getSqliteDb);
  if (!db) return {};
  const copy = tryRead(() => {
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'mitmAlias' AND key = ?")
      .get(agentId);
    return row?.value ?? "";
  });
  const saved = tryRead(() => {
    const table = db
      .prepare("SELECT 1 FROM sqlite_master WHERE name = 'agent_bridge_mappings'")
      .get();
    // A database from before migration 080 has no such table. A file without the other one either
    // is not a database yet, and says nothing about the mappings.
    if (!table) return copy === undefined ? undefined : [];
    const rows = db
      .prepare("SELECT source_model, target_model FROM agent_bridge_mappings WHERE agent_id = ?")
      .all(agentId);
    // Without the rows that have no target yet: the setup wizard saves the models it detects that way.
    return rows.filter((row) => row.target_model.trim());
  });
  return { saved, copy };
}

let failureReported = false;

// While the database cannot be read (a restore is replacing it, for example), these are the rows of
// the last good read: `lastMappings` keeps them for each agent. Rows that are gone in a good read
// were deleted by the user.
function readAgentRows(agentId, { getSqliteDb, lastMappings }) {
  const { saved, copy } = queryAgentRows(agentId, getSqliteDb);
  const last = lastMappings?.get(agentId);
  if (saved && copy !== undefined) {
    failureReported = false;
    lastMappings?.set(agentId, { saved, copy });
  } else if (last && !failureReported) {
    failureReported = true;
    console.warn("[MITM] Could not read the saved model mappings. Using the last ones read.");
  }
  return { saved: saved ?? last?.saved ?? [], copy: copy ?? last?.copy ?? "" };
}

function parseAliasMappings(copy, config, { fs, dbFile, aliasConfigShim }) {
  try {
    if (copy) return aliasConfigShim.normalizeAliasMappings(JSON.parse(copy));
  } catch {
    // Fall through to JSON fallback.
  }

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
