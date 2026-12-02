import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { HIGGSFIELD_OAUTH_CONFIG } from "@/lib/oauth/constants/oauth";

export const HIGGSFIELD_MCP_MODEL_TYPES = ["image", "video", "audio", "3d"] as const;
export type HiggsfieldMcpModelType = (typeof HIGGSFIELD_MCP_MODEL_TYPES)[number];

export type HiggsfieldMcpDiscoveredModel = {
  id: string;
  name: string;
  apiFormat: "images-generations" | "video" | "audio-speech" | "chat";
  supportedEndpoints: string[];
  endpointCapabilitySource: "declared";
  supportsVision: boolean;
  modelType: "image" | "video" | "audio";
};

function looksLikeMusicModel(id: string, name: string): boolean {
  return /music/i.test(id) || /\bmusic\b/i.test(name);
}

function parseMcpJsonBody(contentType: string | null, text: string): unknown {
  if ((contentType || "").includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((line) => line.startsWith("data:"));
    const last = lines.length ? lines[lines.length - 1]!.slice(5).trim() : text;
    try {
      return JSON.parse(last);
    } catch {
      return { raw: last.slice(0, 4000) };
    }
  }
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text.slice(0, 4000) };
  }
}

function mcpContentToText(result: unknown): string {
  if (!result || typeof result !== "object") return String(result ?? "");
  const content = (result as { content?: unknown }).content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (
          part &&
          typeof part === "object" &&
          typeof (part as { text?: unknown }).text === "string"
        ) {
          return (part as { text: string }).text;
        }
        return typeof part === "string" ? part : JSON.stringify(part);
      })
      .filter(Boolean)
      .join("\n")
      .trim();
  }
  if (typeof (result as { text?: unknown }).text === "string") {
    return (result as { text: string }).text.trim();
  }
  return JSON.stringify(result);
}

/**
 * Map MCP `models_explore` output_type (+ id/name hints) to OmniRoute endpoint tags.
 * Never emit legacy `"audio"` — normalizeModelSupportedEndpoints expands it to both
 * `audio-speech` and `audio-transcriptions`, which falsely marks TTS/music rows as
 * transcription-capable and trips the no-adapter warning on the dashboard.
 */
export function capabilitiesForHiggsfieldMcpModel(
  outputType: string,
  id = "",
  name = ""
): Pick<
  HiggsfieldMcpDiscoveredModel,
  "apiFormat" | "supportedEndpoints" | "supportsVision" | "modelType"
> {
  const t = outputType.toLowerCase();
  if (t === "video") {
    return {
      apiFormat: "video",
      supportedEndpoints: ["videos"],
      supportsVision: false,
      modelType: "video",
    };
  }
  if (t === "audio") {
    if (looksLikeMusicModel(id, name)) {
      return {
        apiFormat: "audio-speech",
        supportedEndpoints: ["music"],
        supportsVision: false,
        modelType: "audio",
      };
    }
    return {
      apiFormat: "audio-speech",
      // Speech/TTS only — Plan MCP audio tools are not transcription endpoints.
      supportedEndpoints: ["audio-speech"],
      supportsVision: false,
      modelType: "audio",
    };
  }
  if (t === "3d") {
    // No dedicated 3d endpoint yet — keep discoverable as vision-capable media row.
    return {
      apiFormat: "chat",
      supportedEndpoints: ["chat"],
      supportsVision: true,
      modelType: "image",
    };
  }
  return {
    apiFormat: "images-generations",
    supportedEndpoints: ["images"],
    supportsVision: true,
    modelType: "image",
  };
}

/**
 * Parse one `models_explore` page. Upstream often truncates long parameter blobs mid-JSON,
 * so salvage complete `{id,name,output_type}` item blocks + `next_page_token` when needed.
 */
export function parseHiggsfieldMcpModelsExplorePage(text: string): {
  items: Array<{ id: string; name: string; output_type: string | null }>;
  nextPageToken: string | null;
} {
  try {
    const parsed = JSON.parse(text) as {
      items?: unknown;
      next_page_token?: unknown;
      after?: unknown;
    };
    if (parsed && typeof parsed === "object") {
      const rows = Array.isArray(parsed.items) ? parsed.items : [];
      const items = rows.flatMap((row) => {
        if (!row || typeof row !== "object") return [];
        const record = row as Record<string, unknown>;
        const id =
          typeof record.id === "string" && record.id.trim()
            ? record.id.trim()
            : typeof record.model_id === "string" && record.model_id.trim()
              ? record.model_id.trim()
              : "";
        if (!id) return [];
        const name =
          typeof record.name === "string" && record.name.trim()
            ? record.name.trim()
            : typeof record.title === "string" && record.title.trim()
              ? record.title.trim()
              : id;
        const outputType =
          typeof record.output_type === "string"
            ? record.output_type
            : typeof record.type === "string"
              ? record.type
              : null;
        return [{ id, name, output_type: outputType }];
      });
      const next =
        typeof parsed.next_page_token === "string" && parsed.next_page_token.trim()
          ? parsed.next_page_token.trim()
          : typeof parsed.after === "string" && parsed.after.trim()
            ? parsed.after.trim()
            : null;
      return { items, nextPageToken: next };
    }
  } catch {
    // truncated JSON — salvage below
  }

  const itemBlocks = [
    ...text.matchAll(
      /\{\s*"id"\s*:\s*"([^"]+)"[\s\S]*?"name"\s*:\s*"([^"]+)"[\s\S]*?"output_type"\s*:\s*"([^"]+)"/g
    ),
  ];
  const items = itemBlocks.map((m) => ({
    id: m[1]!,
    name: m[2]!,
    output_type: m[3]!,
  }));
  const nextMatch = text.match(/"next_page_token"\s*:\s*"([^"]+)"/);
  return { items, nextPageToken: nextMatch?.[1] ?? null };
}

function toDiscoveredModel(
  item: { id: string; name: string; output_type: string | null },
  fallbackType: HiggsfieldMcpModelType
): HiggsfieldMcpDiscoveredModel {
  const caps = capabilitiesForHiggsfieldMcpModel(
    item.output_type || fallbackType,
    item.id,
    item.name
  );
  return {
    id: item.id,
    name: item.name,
    ...caps,
    endpointCapabilitySource: "declared",
  };
}

async function callModelsExplorePage(opts: {
  accessToken: string;
  type: HiggsfieldMcpModelType;
  after?: string;
  session?: string | null;
  rpcId: number;
}): Promise<{ text: string; session: string | null }> {
  const mcpUrl = HIGGSFIELD_OAUTH_CONFIG.resource || "https://mcp.higgsfield.ai/mcp";
  const commonHeaders = {
    Authorization: `Bearer ${opts.accessToken}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };

  let session = opts.session ?? null;
  if (!session) {
    const initRes = await safeOutboundFetch(mcpUrl, {
      ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
      method: "POST",
      timeoutMs: 45_000,
      headers: commonHeaders,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: opts.rpcId,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "omniroute-higgsfield-mcp-models", version: "1.0.0" },
        },
      }),
    });
    const initText = await initRes.text();
    const initJson = parseMcpJsonBody(initRes.headers.get("content-type"), initText) as {
      error?: { message?: string };
    };
    if (!initRes.ok || initJson?.error) {
      throw new Error(initJson?.error?.message || `MCP initialize failed (HTTP ${initRes.status})`);
    }
    session = initRes.headers.get("mcp-session-id");
    await safeOutboundFetch(mcpUrl, {
      ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
      method: "POST",
      timeoutMs: 15_000,
      headers: {
        ...commonHeaders,
        ...(session ? { "Mcp-Session-Id": session } : {}),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "notifications/initialized",
        params: {},
      }),
    }).catch(() => undefined);
  }

  const args: Record<string, unknown> = {
    action: "list",
    type: opts.type,
    limit: 10,
  };
  if (opts.after) args.after = opts.after;

  const callRes = await safeOutboundFetch(mcpUrl, {
    ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
    method: "POST",
    timeoutMs: 45_000,
    headers: {
      ...commonHeaders,
      ...(session ? { "Mcp-Session-Id": session } : {}),
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: opts.rpcId + 1,
      method: "tools/call",
      params: { name: "models_explore", arguments: args },
    }),
  });
  const callText = await callRes.text();
  const callJson = parseMcpJsonBody(callRes.headers.get("content-type"), callText) as {
    error?: { message?: string };
    result?: unknown;
  };
  if (!callRes.ok || callJson?.error) {
    throw new Error(
      callJson?.error?.message || `MCP models_explore failed (HTTP ${callRes.status})`
    );
  }
  const text = mcpContentToText(callJson.result);
  if (!text) throw new Error("MCP models_explore returned empty content");
  return { text, session: callRes.headers.get("mcp-session-id") || session };
}

/** Live Plan MCP catalog via `models_explore` (paginated per output type). */
export async function discoverHiggsfieldMcpModels(accessToken: string): Promise<{
  models: HiggsfieldMcpDiscoveredModel[];
}> {
  const token = accessToken.trim();
  if (!token) throw new Error("Plan MCP OAuth token missing — Connect again");

  const byId = new Map<string, HiggsfieldMcpDiscoveredModel>();
  let session: string | null = null;
  let rpcId = 1;

  for (const type of HIGGSFIELD_MCP_MODEL_TYPES) {
    let after: string | undefined;
    for (let page = 0; page < 80; page++) {
      const result = await callModelsExplorePage({
        accessToken: token,
        type,
        after,
        session,
        rpcId,
      });
      session = result.session;
      rpcId += 2;
      const { items, nextPageToken } = parseHiggsfieldMcpModelsExplorePage(result.text);
      for (const item of items) {
        if (!byId.has(item.id)) byId.set(item.id, toDiscoveredModel(item, type));
      }
      if (!nextPageToken || nextPageToken === after || items.length === 0) break;
      after = nextPageToken;
    }
  }

  const models = [...byId.values()].sort((a, b) => a.id.localeCompare(b.id));
  if (models.length === 0) throw new Error("MCP models_explore returned no models");
  return { models };
}
