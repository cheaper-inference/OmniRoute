#!/usr/bin/env node
/**
 * Zero-dependency Streamable HTTP MCP client for battle.training.
 * Supports both application/json and text/event-stream (SSE) responses
 * as well as Mcp-Session-Id propagation and optional Bearer authentication.
 */

export const DEFAULT_MCP_URL = "https://api.battle.training/mcp";
export const PROTOCOL_VERSION = "2025-03-26";

/**
 * Parse a Streamable HTTP MCP payload from either JSON or SSE text/event-stream.
 * @param {string} rawText
 * @param {string} contentType
 * @returns {Record<string, unknown>}
 */
export function parseMcpResponse(rawText, contentType = "application/json") {
  if (contentType.toLowerCase().includes("text/event-stream")) {
    const dataPayloads = [];
    for (const line of rawText.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        const chunk = line.slice(5).trim();
        if (chunk) dataPayloads.push(chunk);
      }
    }
    for (let i = dataPayloads.length - 1; i >= 0; i -= 1) {
      const parsed = JSON.parse(dataPayloads[i]);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    }
    throw new Error("SSE response contained no JSON-RPC payload");
  }
  const parsed = JSON.parse(rawText);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("JSON-RPC response must be an object");
  }
  return parsed;
}

/**
 * Send a single JSON-RPC 2.0 request to a Streamable HTTP MCP endpoint.
 */
export async function sendMcpRequest({
  url = DEFAULT_MCP_URL,
  method,
  params = undefined,
  id = 1,
  sessionId = null,
  apiKey = null,
  timeoutMs = 20_000,
}) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "omniroute-battle-training-mcp-example/1.0",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const body = { jsonrpc: "2.0", id, method };
  if (params !== undefined) body.params = params;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} on ${method}`);
    }
    const nextSession = res.headers.get("mcp-session-id") || sessionId;
    const contentType = res.headers.get("content-type") || "application/json";
    const payload = parseMcpResponse(await res.text(), contentType);
    if (payload.error) {
      throw new Error(`MCP error on ${method}: ${JSON.stringify(payload.error)}`);
    }
    return { payload, sessionId: nextSession };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Run initialize, tools/list, and optionally tools/call("list_ladders").
 */
export async function probeBattleTraining({
  url = DEFAULT_MCP_URL,
  apiKey = null,
  listLadders = false,
  timeoutMs = 20_000,
} = {}) {
  const init = await sendMcpRequest({
    url,
    method: "initialize",
    params: {
      protocolVersion: PROTOCOL_VERSION,
      capabilities: {},
      clientInfo: { name: "omniroute-example", version: "1.0.0" },
    },
    id: 1,
    apiKey,
    timeoutMs,
  });

  const toolsRes = await sendMcpRequest({
    url,
    method: "tools/list",
    params: {},
    id: 2,
    sessionId: init.sessionId,
    apiKey,
    timeoutMs,
  });

  const tools = (toolsRes.payload.result?.tools ?? []).map((t) => t.name);
  const summary = {
    url,
    serverInfo: init.payload.result?.serverInfo ?? {},
    sessionId: toolsRes.sessionId,
    authenticated: Boolean(apiKey),
    toolCount: tools.length,
    tools,
  };

  if (listLadders) {
    const laddersRes = await sendMcpRequest({
      url,
      method: "tools/call",
      params: { name: "list_ladders", arguments: {} },
      id: 3,
      sessionId: toolsRes.sessionId,
      apiKey,
      timeoutMs,
    });
    summary.laddersResult = laddersRes.payload.result ?? {};
  }
  return summary;
}

const isMain =
  typeof process !== "undefined" &&
  process.argv[1] &&
  import.meta.url === new URL(`file:///${process.argv[1].replace(/\\/g, "/")}`).href;

if (isMain) {
  const args = new Set(process.argv.slice(2));
  const urlFlagIdx = process.argv.indexOf("--url");
  const url = urlFlagIdx !== -1 ? process.argv[urlFlagIdx + 1] : DEFAULT_MCP_URL;
  const apiKey = process.env.BATTLE_TRAINING_API_KEY || null;
  const listLadders = args.has("--list-ladders");

  probeBattleTraining({ url, apiKey, listLadders })
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((err) => {
      console.error(`ERROR: ${err.message}`);
      process.exitCode = 1;
    });
}
