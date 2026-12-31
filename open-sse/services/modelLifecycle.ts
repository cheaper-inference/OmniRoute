/**
 * Provider-scoped model lifecycle policy.
 *
 * Replacement model IDs are migration guidance only. This module never rewrites a
 * request: shutdown models are rejected, deprecated models remain callable until
 * their shutdown date, and untracked models pass through unchanged.
 *
 * Dated vendor rows in MODEL_LIFECYCLE_RECORDS (OpenAI, Mistral) cover the vendor's own
 * API only: a date on `openai` must not leak onto an aggregator that still serves the id,
 * nor onto an `openai` connection pointed at another server. Snapshot `status: "retired"`
 * ids from config/quality/model-lifecycle.json are id-scoped and prefix-stripped (#11625):
 * `openai/gpt-5.2-codex` on openrouter is the same retired vendor id as `gpt-5.2-codex`.
 */
import { readFileSync } from "node:fs";

export const OPENAI_MODEL_DEPRECATIONS_URL = "https://developers.openai.com/api/docs/deprecations";
export const MISTRAL_MODEL_DEPRECATIONS_URL = "https://docs.mistral.ai/getting-started/models/";

export type ModelLifecycleStatus = "untracked" | "deprecated" | "shutdown";
export type ModelLifecycleAction = "allow" | "warn" | "reject";
export type ModelLifecycleKind =
  | "audio"
  | "computer-use"
  | "deep-research"
  | "image"
  | "realtime"
  | "search"
  | "speech"
  | "text"
  | "transcription"
  | "video";

export type ModelLifecycleReplacement = {
  provider: string;
  model: string;
  notes?: string;
};

export type ModelLifecycleRecord = {
  provider: string;
  model: string;
  shutdownAt: string;
  replacement: ModelLifecycleReplacement | null;
  kind: ModelLifecycleKind;
  source: string;
  /** Domain of the API the row describes; see `reachesVendorApi`. */
  vendorDomain: string;
};

export type ModelLifecycleDecision = {
  provider: string;
  model: string;
  status: ModelLifecycleStatus;
  action: ModelLifecycleAction;
  shutdownAt: string | null;
  replacement: ModelLifecycleReplacement | null;
  source: string | null;
};

const OPENAI_SOURCE = OPENAI_MODEL_DEPRECATIONS_URL;

function openAiRecord(
  model: string,
  shutdownAt: string,
  replacement: string | null,
  kind: ModelLifecycleKind,
  notes?: string
): ModelLifecycleRecord {
  return {
    provider: "openai",
    model,
    shutdownAt,
    replacement: replacement
      ? {
          provider: "openai",
          model: replacement,
          ...(notes ? { notes } : {}),
        }
      : null,
    kind,
    source: OPENAI_SOURCE,
    vendorDomain: "openai.com",
  };
}

/**
 * A Mistral retirement, scoped to the provider ids that call Mistral's own API
 * (`mistral` = api.mistral.ai, `codestral` = codestral.mistral.ai). Resellers that
 * serve the same id keep their own lifecycle.
 */
function mistralRecord(
  provider: "mistral" | "codestral",
  model: string,
  shutdownAt: string,
  replacement: string | null,
  kind: ModelLifecycleKind
): ModelLifecycleRecord {
  return {
    provider,
    model,
    shutdownAt,
    replacement: replacement ? { provider: "mistral", model: replacement } : null,
    kind,
    source: MISTRAL_MODEL_DEPRECATIONS_URL,
    vendorDomain: "mistral.ai",
  };
}

/**
 * Shutdowns from the official OpenAI deprecations page, verified 2026-12-24. Where the page
 * offers two replacements, a row names the one that takes the same kind of request.
 */
export const MODEL_LIFECYCLE_RECORDS: readonly ModelLifecycleRecord[] = Object.freeze([
  openAiRecord("computer-use-preview-2025-03-11", "2026-07-23", "gpt-5.6-terra", "computer-use"),
  openAiRecord("computer-use-preview", "2026-07-23", "gpt-5.6-terra", "computer-use"),
  openAiRecord("gpt-4o-mini-search-preview-2025-03-11", "2026-07-23", "gpt-5.6-terra", "search"),
  openAiRecord("gpt-4o-search-preview-2025-03-11", "2026-07-23", "gpt-5.6-terra", "search"),
  openAiRecord("gpt-5-chat-latest", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5-codex", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5.1-chat-latest", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5.1-codex", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5.1-codex-max", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5.1-codex-mini", "2026-07-23", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-5.2-codex", "2026-07-23", "gpt-5.6-sol", "text"),
  openAiRecord("o3-deep-research-2025-06-26", "2026-07-23", "gpt-5.6-sol", "deep-research"),
  openAiRecord("o3-deep-research", "2026-07-23", "gpt-5.6-sol", "deep-research"),
  openAiRecord("o4-mini-deep-research-2025-06-26", "2026-07-23", "gpt-5.6-sol", "deep-research"),
  openAiRecord("o4-mini-deep-research", "2026-07-23", "gpt-5.6-sol", "deep-research"),
  openAiRecord("gpt-audio-mini-2025-10-06", "2026-07-23", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-realtime-mini-2025-10-06", "2026-07-23", "gpt-realtime-2.1-mini", "realtime"),
  openAiRecord("gpt-5.2-chat-latest", "2026-08-10", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-5.3-chat-latest", "2026-08-10", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-3.5-turbo-0125", "2026-10-23", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-4-0314", "2026-03-26", null, "text"),
  openAiRecord("gpt-4-0125-preview", "2026-03-26", null, "text"),
  openAiRecord("gpt-4-turbo-preview", "2026-03-26", null, "text"),
  openAiRecord("gpt-4o-realtime-preview-2025-06-03", "2026-05-07", "gpt-realtime-1.5", "realtime"),
  openAiRecord("gpt-4o-realtime-preview-2024-12-17", "2026-05-07", "gpt-realtime-1.5", "realtime"),
  openAiRecord("sora-2", "2026-09-24", null, "video"),
  openAiRecord("sora-2-pro", "2026-09-24", null, "video"),
  openAiRecord("sora-2-2025-10-06", "2026-09-24", null, "video"),
  openAiRecord("sora-2-2025-12-08", "2026-09-24", null, "video"),
  openAiRecord("sora-2-pro-2025-10-06", "2026-09-24", null, "video"),
  openAiRecord("gpt-3.5-turbo-instruct", "2026-09-28", "gpt-5.6-terra", "text"),
  openAiRecord("babbage-002", "2026-09-28", "gpt-5.6-terra", "text"),
  openAiRecord("davinci-002", "2026-09-28", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-3.5-turbo-1106", "2026-09-28", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-5.4-cyber", "2026-10-01", null, "text"),
  openAiRecord("gpt-3.5-turbo", "2026-10-23", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-4-0613", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-4", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-4-1106-preview", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-4-turbo", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-4-turbo-2024-04-09", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-4.1-nano", "2026-10-23", "gpt-5.6-luna", "text"),
  openAiRecord("gpt-4.1-nano-2025-04-14", "2026-10-23", "gpt-5.6-luna", "text"),
  openAiRecord("gpt-4o-2024-05-13", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("gpt-image-1", "2026-10-23", "gpt-image-2.5-sunburst", "image"),
  openAiRecord("o1-2024-12-17", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o1", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o1-pro-2025-03-19", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o1-pro", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o3-mini-2025-01-31", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o3-mini", "2026-10-23", "gpt-5.6-sol", "text"),
  openAiRecord("o4-mini-2025-04-16", "2026-10-23", "gpt-5.6-terra", "text"),
  openAiRecord("o4-mini", "2026-10-23", "gpt-5.6-terra", "text"),
  openAiRecord("gpt-image-1-mini", "2026-12-01", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("gpt-image-1.5", "2026-12-01", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("gpt-image-1.5-2025-12-16", "2026-12-01", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("chatgpt-image-latest", "2026-12-01", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("gpt-5", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-5-2025-08-07", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-5-mini", "2026-12-11", "gpt-6.1-terra", "text"),
  openAiRecord("gpt-5-mini-2025-08-07", "2026-12-11", "gpt-6.1-terra", "text"),
  openAiRecord("gpt-5-nano", "2026-12-11", "gpt-6-luna", "text"),
  openAiRecord("gpt-5-nano-2025-08-07", "2026-12-11", "gpt-6-luna", "text"),
  openAiRecord("gpt-5-pro", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-5-pro-2025-10-06", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("o3", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("o3-2025-04-16", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("o3-pro", "2026-12-11", "gpt-6.2-sol", "text"),
  openAiRecord("o3-pro-2025-06-10", "2026-12-11", "gpt-6.2-sol", "text"),
  // The page offers gpt-realtime-2.1-mini for these five. It runs on the Realtime API alone, so
  // nothing from OpenAI takes over /v1/audio/speech.
  openAiRecord("tts-1", "2027-01-06", null, "speech"),
  openAiRecord("tts-1-hd", "2027-01-06", null, "speech"),
  openAiRecord("gpt-4o-mini-tts", "2027-01-06", null, "speech"),
  openAiRecord("gpt-4o-mini-tts-2025-03-20", "2027-01-06", null, "speech"),
  openAiRecord("gpt-4o-mini-tts-2025-12-15", "2027-01-06", null, "speech"),
  openAiRecord("gpt-4o", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4o-2024-08-06", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4o-2024-11-20", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4o-mini", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4o-mini-2024-07-18", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4.1", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4.1-2025-04-14", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4.1-mini", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-4.1-mini-2025-04-14", "2027-01-14", "gpt-6-luna", "text"),
  openAiRecord("gpt-realtime", "2027-01-20", "gpt-realtime-2.1", "realtime"),
  openAiRecord("gpt-realtime-2025-08-28", "2027-01-20", "gpt-realtime-2.1", "realtime"),
  openAiRecord("gpt-audio", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-audio-2025-08-28", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-4o-audio", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-4o-realtime", "2027-01-20", "gpt-realtime-2.1", "realtime"),
  openAiRecord("gpt-realtime-mini", "2027-01-20", "gpt-realtime-2.1-mini", "realtime"),
  openAiRecord("gpt-realtime-mini-2025-12-15", "2027-01-20", "gpt-realtime-2.1-mini", "realtime"),
  openAiRecord("gpt-audio-mini", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-audio-mini-2025-12-15", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord("gpt-4o-mini-realtime", "2027-01-20", "gpt-realtime-2.1-mini", "realtime"),
  openAiRecord("gpt-4o-mini-audio", "2027-01-20", "gpt-audio-1.5", "audio"),
  openAiRecord(
    "gpt-4o-mini-transcribe-2025-03-20",
    "2027-01-20",
    "gpt-4o-mini-transcribe-2025-12-15",
    "transcription"
  ),
  openAiRecord("gpt-5.5-cyber-preview", "2027-02-01", null, "text"),
  openAiRecord("gpt-image-2", "2027-02-10", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("gpt-image-2-2026-04-21", "2027-02-10", "gpt-image-2.6-sunburst", "image"),
  openAiRecord("whisper-1", "2027-02-26", "gpt-transcribe", "transcription"),
  openAiRecord("gpt-4o-transcribe", "2027-02-26", "gpt-transcribe", "transcription"),
  openAiRecord("gpt-4o-mini-transcribe", "2027-02-26", "gpt-transcribe", "transcription"),
  openAiRecord(
    "gpt-4o-mini-transcribe-2025-12-15",
    "2027-02-26",
    "gpt-transcribe",
    "transcription"
  ),
  openAiRecord("gpt-4o-transcribe-diarize", "2027-02-26", "gpt-transcribe", "transcription"),
  openAiRecord("gpt-5.3-codex", "2027-04-01", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-5.4-nano", "2027-04-01", "gpt-6-luna", "text"),
  openAiRecord("gpt-5.4-nano-2026-03-17", "2027-04-01", "gpt-6-luna", "text"),
  openAiRecord("gpt-5.1", "2027-04-01", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-5.1-2025-11-13", "2027-04-01", "gpt-6.2-sol", "text"),
  openAiRecord("gpt-realtime-2", "2027-06-01", "gpt-realtime-2.1", "realtime"),
  openAiRecord("gpt-live-1", "2027-06-01", "gpt-live-1.1", "realtime"),
  // #21894: Mistral retires Codestral 25.08 (codestral-2508, alias codestral-latest) on
  // 2026-12-31 with no replacement ("Deprecated & retired models" table, verified
  // 2026-12-01). Requests warn until then and are rejected with 410 from that date.
  mistralRecord("mistral", "codestral-latest", "2026-12-31", null, "text"),
  mistralRecord("mistral", "codestral-2508", "2026-12-31", null, "text"),
  mistralRecord("codestral", "codestral-2508", "2026-12-31", null, "text"),
  mistralRecord("codestral", "codestral-latest", "2026-12-31", null, "text"),
  // Mistral Medium 3.5 retires 2027-04-30; Mistral names Large 4 as the replacement.
  mistralRecord("mistral", "mistral-medium-3-5", "2027-04-30", "mistral-large-4", "text"),
]);

const RECORDS_BY_KEY = new Map<string, ModelLifecycleRecord>();

function lifecycleKey(provider: string, model: string): string {
  return `${provider.trim().toLowerCase()}\0${model.trim().toLowerCase()}`;
}

for (const record of MODEL_LIFECYCLE_RECORDS) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.shutdownAt)) {
    throw new Error(
      `Invalid model lifecycle shutdown date for ${record.provider}/${record.model}: ${record.shutdownAt}`
    );
  }
  const key = lifecycleKey(record.provider, record.model);
  if (RECORDS_BY_KEY.has(key)) {
    throw new Error(`Duplicate model lifecycle record: ${record.provider}/${record.model}`);
  }
  if (record.replacement) Object.freeze(record.replacement);
  RECORDS_BY_KEY.set(key, Object.freeze(record));
}

let testClock: (() => number) | null = null;

/** Only the test suite sets this; see tests/_setup/modelLifecycleClock.ts. */
export function __setModelLifecycleClockForTests(clock: (() => number) | null): void {
  testClock = clock;
}

function lifecycleNow(): number {
  return testClock ? testClock() : Date.now();
}

function toTimestamp(asOf: Date | number | string): number {
  const value =
    asOf instanceof Date ? asOf.getTime() : typeof asOf === "number" ? asOf : Date.parse(asOf);
  if (!Number.isFinite(value)) {
    throw new TypeError(`Invalid model lifecycle date: ${String(asOf)}`);
  }
  return value;
}

function shutdownTimestamp(shutdownAt: string): number {
  return Date.parse(`${shutdownAt}T00:00:00.000Z`);
}

const SNAPSHOT_URL = new URL("../../config/quality/model-lifecycle.json", import.meta.url);
const SNAPSHOT_SOURCE = "config/quality/model-lifecycle.json";

type VendorRetiredEntry = {
  vendor?: string;
  status?: string;
  retiredOn?: string | null;
  replacement?: string | null;
};

let _retiredIds: Set<string> | null = null;
let _retiredEntries: Map<string, VendorRetiredEntry> | null = null;

function loadVendorRetiredSnapshot(): {
  ids: Set<string>;
  entries: Map<string, VendorRetiredEntry>;
} {
  if (_retiredIds && _retiredEntries) return { ids: _retiredIds, entries: _retiredEntries };
  const ids = new Set<string>();
  const entries = new Map<string, VendorRetiredEntry>();
  try {
    const parsed = JSON.parse(readFileSync(SNAPSHOT_URL, "utf8")) as {
      retired?: Record<string, VendorRetiredEntry>;
    };
    for (const [id, entry] of Object.entries(parsed.retired ?? {})) {
      if (entry?.status !== "retired") continue;
      const key = id.toLowerCase();
      ids.add(key);
      entries.set(key, entry);
    }
  } catch {
    // Snapshot missing → no id-scoped veto. Dated OpenAI rows still apply.
  }
  _retiredIds = ids;
  _retiredEntries = entries;
  return { ids, entries };
}

/** True when `modelId` or its last `vendor/` path segment is `status: "retired"` in the snapshot. */
export function isVendorRetiredId(modelId: string | null | undefined): boolean {
  if (typeof modelId !== "string" || modelId.length === 0) return false;
  const lower = modelId.toLowerCase();
  const { ids } = loadVendorRetiredSnapshot();
  if (ids.has(lower)) return true;
  const slash = lower.lastIndexOf("/");
  return slash !== -1 && ids.has(lower.slice(slash + 1));
}

function lookupVendorRetiredEntry(modelId: string): VendorRetiredEntry | null {
  const lower = modelId.toLowerCase();
  const { entries } = loadVendorRetiredSnapshot();
  return entries.get(lower) ?? entries.get(lower.slice(lower.lastIndexOf("/") + 1)) ?? null;
}

/**
 * Drop auto-combo candidates whose model id the vendor has retired (#11625), and those past their
 * shutdown date, which the request would be refused for. `baseUrlsOf` lists the endpoints that can
 * serve a candidate: the vendor's date does not bind another server. `sentModelOf` gives the model
 * the request would carry, after the user's aliases. When only shut down models are left they stay,
 * so the client still reads which model to use instead.
 */
export function rejectRetiredAutoComboCandidates<T extends { model: string; provider: string }>(
  candidates: readonly T[],
  baseUrlsOf: (candidate: T) => readonly unknown[] = () => [],
  sentModelOf: (candidate: T) => string = (candidate) => candidate.model
): T[] {
  const kept = candidates.filter((candidate) => !isVendorRetiredId(candidate.model));
  const running = kept.filter((candidate) => {
    const baseUrls = baseUrlsOf(candidate);
    const model = sentModelOf(candidate);
    return (baseUrls.length > 0 ? baseUrls : [undefined]).some(
      (baseUrl) =>
        getModelLifecycleDecision(candidate.provider, model, undefined, baseUrl).action !== "reject"
    );
  });
  return running.length > 0 ? running : kept;
}

function decisionFromSnapshot(provider: string, model: string): ModelLifecycleDecision {
  const entry = model ? lookupVendorRetiredEntry(model) : null;
  if (!entry) {
    return {
      provider,
      model,
      status: "untracked",
      action: "allow",
      shutdownAt: null,
      replacement: null,
      source: null,
    };
  }

  return {
    provider,
    model,
    status: "shutdown",
    action: "reject",
    shutdownAt: typeof entry.retiredOn === "string" ? entry.retiredOn : null,
    replacement:
      typeof entry.replacement === "string" && entry.replacement.length > 0
        ? { provider: entry.vendor ?? "", model: entry.replacement }
        : null,
    source: SNAPSHOT_SOURCE,
  };
}

/**
 * A connection can send its provider to another server with `providerSpecificData.baseUrl`
 * (#6147). The vendor's dates say nothing about what that server keeps.
 */
function reachesVendorApi(baseUrl: unknown, vendorDomain: string): boolean {
  if (typeof baseUrl !== "string" || !baseUrl.trim()) return true;
  try {
    const { hostname } = new URL(baseUrl);
    return hostname === vendorDomain || hostname.endsWith(`.${vendorDomain}`);
  } catch {
    return false;
  }
}

/** `baseUrl` is the connection's own `providerSpecificData.baseUrl`, when it has one. */
export function getModelLifecycleDecision(
  provider: string | null | undefined,
  model: string | null | undefined,
  asOf: Date | number | string = lifecycleNow(),
  baseUrl?: unknown
): ModelLifecycleDecision {
  const normalizedProvider = typeof provider === "string" ? provider.trim().toLowerCase() : "";
  const normalizedModel = typeof model === "string" ? model.trim() : "";
  const dated = RECORDS_BY_KEY.get(lifecycleKey(normalizedProvider, normalizedModel));
  const record = dated && reachesVendorApi(baseUrl, dated.vendorDomain) ? dated : null;

  if (!record) return decisionFromSnapshot(normalizedProvider, normalizedModel);

  const status =
    toTimestamp(asOf) >= shutdownTimestamp(record.shutdownAt) ? "shutdown" : "deprecated";
  return {
    provider: record.provider,
    model: record.model,
    status,
    action: status === "shutdown" ? "reject" : "warn",
    shutdownAt: record.shutdownAt,
    replacement: record.replacement,
    source: record.source,
  };
}

export function formatModelLifecycleMessage(decision: ModelLifecycleDecision): string | null {
  if (decision.status === "untracked") return null;

  const modelRef = `${decision.provider}/${decision.model}`;
  const replacement = decision.replacement
    ? ` Use "${decision.replacement.provider}/${decision.replacement.model}" instead.`
    : "";
  if (decision.status === "shutdown") {
    const when = decision.shutdownAt
      ? ` was shut down on ${decision.shutdownAt}`
      : " has been retired by its vendor";
    return `Model "${modelRef}"${when} and cannot be routed automatically.${replacement}`;
  }
  return `Model "${modelRef}" is deprecated and is scheduled to shut down on ${decision.shutdownAt}.${replacement}`;
}

export type ModelSelectionOptions = {
  asOf?: Date | number | string;
  /**
   * Off for automatic picks, which should not settle on a model about to leave. On for every
   * catalog: the model answers until its shutdown date, and routing refuses an id that the
   * synced catalog lacks.
   */
  includeDeprecated?: boolean;
  includeShutdown?: boolean;
  baseUrl?: unknown;
};

export function filterSelectableModels<T extends { id: string }>(
  provider: string,
  models: readonly T[],
  { asOf = lifecycleNow(), ...options }: ModelSelectionOptions = {}
): T[] {
  return models.filter((model) => isModelSelectable(provider, model.id, { asOf, ...options }));
}

export function isModelSelectable(
  provider: string,
  model: string,
  {
    asOf = lifecycleNow(),
    includeDeprecated = false,
    includeShutdown = false,
    baseUrl,
  }: ModelSelectionOptions = {}
): boolean {
  const decision = getModelLifecycleDecision(provider, model, asOf, baseUrl);
  if (decision.status === "deprecated") return includeDeprecated;
  if (decision.status === "shutdown") return includeShutdown;
  return true;
}
