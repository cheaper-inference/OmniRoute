"use strict";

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
};

function getAgentRouteConfig(agentId) {
  return AGENT_ROUTE_CONFIG[agentId] || AGENT_ROUTE_CONFIG.antigravity;
}

// A pattern that starts with "/" is a whole path (so /v1/messages does not match
// /v1/messages/count_tokens or /v1/messages/batches); any other pattern (":generateContent") is
// a part of the path. The query string is not looked at.
function isChatUrl(config, reqUrl) {
  const path = String(reqUrl).split(/[?#]/, 1)[0];
  return config.chatUrlPatterns.some((p) => (p.startsWith("/") ? path === p : path.includes(p)));
}

function resolveForwardTargetForAgent({
  routerBaseUrl,
  routerMessagesUrl,
  body,
  agentId,
  fallbackResolver,
}) {
  const config = getAgentRouteConfig(agentId);
  if (config.routerPath === "/v1/messages") {
    return { format: "anthropic", url: routerMessagesUrl };
  }
  return fallbackResolver(routerBaseUrl, body);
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

function resolveMappedOverride(model, agentId, deps) {
  if (!model) return null;

  const config = getAgentRouteConfig(agentId);
  const { fs, dbFile, aliasConfigShim } = deps;

  const saved = readSavedMappings(config.aliasKey, deps);
  if (saved) return saved[model] || saved["*"] || null;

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
  getAgentRouteConfig,
  isChatUrl,
  resolveForwardTargetForAgent,
  resolveMappedOverride,
};
