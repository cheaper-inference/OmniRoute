import type { SavingsPin } from "@omniroute/open-sse/services/savingsOnlyConnection.ts";

type Source = { provider?: string | null; model?: string | null };
type Route = { provider: string; model: string; connectionId: string };

export interface SavingsSelection {
  modelStr: string;
  apiKeyInfo: unknown;
  request: Request | null | undefined;
  savingsCandidate?: boolean;
}

interface Checks {
  lookup: (provider: string, model: string) => Route | null;
  resolve: (target: string) => Promise<Source | null>;
  connection: (id: string) => Promise<{ provider?: unknown; isActive?: unknown } | null>;
  permits: (provider: string, model: string, target: string) => Promise<boolean>;
}

function isUnpinned(opts: SavingsSelection): boolean {
  const request = opts.request;
  if (!opts.savingsCandidate || !request || request.headers.has("x-route-model")) return false;
  if (!/^\/(?:api\/)?v1\/chat\/completions\/?$/.test(new URL(request.url).pathname)) return false;
  const key = opts.apiKeyInfo as Record<string, unknown> | null;
  if (key?.forcedModel) return false;
  return ![key?.allowedQuotas, key?.preferredConnections, key?.allowedConnections].some(
    (scope) => Array.isArray(scope) && scope.length > 0
  );
}

function eligibleSource(
  opts: SavingsSelection,
  source: Source | null
): source is { provider: string; model: string } {
  return Boolean(
    source?.provider &&
    source.model &&
    source.provider !== "cheaperinference" &&
    source.model === opts.modelStr &&
    !opts.modelStr.includes("/") &&
    isUnpinned(opts)
  );
}

async function targetAvailable(route: Route, target: string, checks: Checks): Promise<boolean> {
  const resolved = await checks.resolve(target);
  if (resolved?.provider !== route.provider || resolved.model !== route.model) return false;
  const account = await checks.connection(route.connectionId);
  return account?.provider === route.provider && account.isActive === true;
}

function sameRoute(current: Route | null, approved: Route): boolean {
  return (
    current?.provider === approved.provider &&
    current.model === approved.model &&
    current.connectionId === approved.connectionId
  );
}

// The dashboard authorizes one exact source, destination and account. A matching
// bare name alone does not authorize an alias rewrite, a hidden model, or a
// different account. Re-read after asynchronous checks so Undo takes effect
// even if the preference changed while resolving the target.
export async function savingsPreference(
  opts: SavingsSelection,
  source: Source | null,
  checks: Checks
): Promise<{ target: string; connectionId: string; savingsPin: SavingsPin } | null> {
  if (!eligibleSource(opts, source)) return null;
  const { provider, model } = source;
  const route = checks.lookup(provider, model);
  if (!route?.connectionId || route.provider !== "cheaperinference" || route.model !== model)
    return null;

  const target = `${route.provider}/${model}`;
  if (!(await targetAvailable(route, target, checks))) return null;
  if (!(await checks.permits(provider, model, opts.modelStr))) return null;
  if (!(await checks.permits(route.provider, model, target))) return null;

  if (!sameRoute(checks.lookup(provider, model), route)) return null;
  // Credential selection can run again after a quota preflight or a retry.
  // Confirm that this exact account is still authorized on each selection.
  const savingsPin: SavingsPin = (candidateProvider, candidateModel, id) =>
    candidateProvider === route.provider &&
    candidateModel === model &&
    id === route.connectionId &&
    sameRoute(checks.lookup(provider, model), route);
  return { target, connectionId: route.connectionId, savingsPin };
}

// Only a text challenge was benchmarked. Do not infer support for attachments,
// native tools or output modalities from a successful text response.
const mediaFields = new Set([
  "audio",
  "image",
  "images",
  "video",
  "videos",
  "file",
  "files",
  "media",
  "attachments",
  "image_url",
  "video_url",
  "audio_url",
  "file_id",
  "file_data",
  "input_audio",
  "input_image",
  "image_config",
  "audio_config",
  "video_config",
  "multi_modal_data",
  "input",
  "contents",
]);

function hasMediaFields(value: Record<string, unknown>): boolean {
  return Object.keys(value).some((key) => mediaFields.has(key) && value[key] != null);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function functionTools(value: unknown): boolean {
  return (
    value == null ||
    (Array.isArray(value) && value.every((tool) => isRecord(tool) && tool.type === "function"))
  );
}

function isTextPart(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.type === "text" &&
    typeof value.text === "string" &&
    Object.keys(value).every((key) => ["type", "text", "cache_control"].includes(key))
  );
}

function isTextMessage(value: unknown): boolean {
  if (!isRecord(value) || hasMediaFields(value) || !functionTools(value.tool_calls)) return false;
  const { content } = value;
  if (typeof content === "string") return true;
  if (content == null)
    return (
      value.role === "assistant" && Array.isArray(value.tool_calls) && value.tool_calls.length > 0
    );
  return Array.isArray(content) && content.length > 0 && content.every(isTextPart);
}

function textOutput(body: Record<string, unknown>): boolean {
  const { modalities, response_format: format } = body;
  if (
    modalities != null &&
    !(Array.isArray(modalities) && modalities.length === 1 && modalities[0] === "text")
  )
    return false;
  return (
    format == null ||
    (isRecord(format) &&
      typeof format.type === "string" &&
      ["text", "json_object", "json_schema"].includes(format.type))
  );
}

export function isTextSavingsChat(body: Record<string, unknown>): boolean {
  return (
    (body.service_tier == null || body.service_tier === "default") &&
    !hasMediaFields(body) &&
    textOutput(body) &&
    functionTools(body.tools) &&
    Array.isArray(body.messages) &&
    body.messages.length > 0 &&
    body.messages.every(isTextMessage)
  );
}
