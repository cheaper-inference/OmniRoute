/**
 * Official `codex-app-server` runtime capability discovery (CLI version, auth state,
 * `model/list` supported efforts) and active Persistent turn lifecycle registry
 * (status snapshot, `turn/steer`, and `turn/interrupt` cancellation).
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import { buildErrorBody, sanitizeErrorMessage } from "../../utils/error.ts";
import { CodexAppServerClient, type CodexAppServerWebsocketFn } from "./appServerClient.ts";
import type { CodexAppServerConfig } from "./appServerConfig.ts";
import { CODEX_APPSERVER_METHODS, mapUsage } from "./appServerEvents.ts";
import {
  PERSISTENT_CAPABILITY_DEFAULT_TTL_MS,
  PERSISTENT_DEADLINE_SUPPORTED,
  asAppServerEligibilityFailure,
  asPersistentValidationFailure,
  evaluateCodexAppServerPersistentEligibility,
  extractCodexCliVersion,
  validateCodexAppServerPersistentRequest,
  type CodexAppServerPersistentCapability,
  type PersistentModeFailureCode,
  type PersistentModeIntent,
} from "./persistentMode.ts";

export interface AppServerPersistentExecutionContext {
  ownerKeyId?: string | null;
  noLog?: boolean;
}

const persistentContextStorage = new AsyncLocalStorage<AppServerPersistentExecutionContext>();

/** Run a callback with owner/noLog metadata for app-server Persistent tracking. */
export function runWithAppServerPersistentContext<T>(
  context: AppServerPersistentExecutionContext,
  fn: () => T
): T {
  return persistentContextStorage.run(context, fn);
}

/** Read active owner/noLog metadata for app-server Persistent tracking, if any. */
export function getAppServerPersistentContext(): AppServerPersistentExecutionContext | undefined {
  return persistentContextStorage.getStore();
}

const MAX_CAPABILITY_CACHE_ENTRIES = 64;
const capabilityCache = new Map<string, CodexAppServerPersistentCapability>();

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function extractSupportedEfforts(rawEfforts: unknown): string[] {
  if (!Array.isArray(rawEfforts)) return [];
  const efforts: string[] = [];
  for (const opt of rawEfforts) {
    if (typeof opt === "string" && opt.trim().length > 0) {
      efforts.push(opt.trim());
      continue;
    }
    const optRec = asRecord(opt);
    const eff = nonEmptyString(optRec?.reasoningEffort) ?? nonEmptyString(optRec?.effort);
    if (eff) efforts.push(eff);
  }
  return efforts;
}

function parseModelListEntry(
  item: unknown
): { id: string; supportedEfforts: string[]; showInPicker: boolean } | null {
  const rec = asRecord(item);
  if (!rec) return null;
  const id = nonEmptyString(rec.model) ?? nonEmptyString(rec.id);
  if (!id) return null;
  const showInPicker =
    rec.hidden === true ? false : typeof rec.showInPicker === "boolean" ? rec.showInPicker : true;
  return {
    id,
    supportedEfforts: extractSupportedEfforts(rec.supportedReasoningEfforts),
    showInPicker,
  };
}

function parseModelList(
  rawResult: unknown
): Map<string, { supportedEfforts: string[]; showInPicker?: boolean }> {
  const models = new Map<string, { supportedEfforts: string[]; showInPicker?: boolean }>();
  const resultRec = asRecord(rawResult);
  const rawList = Array.isArray(resultRec?.data)
    ? resultRec.data
    : Array.isArray(resultRec?.models)
      ? resultRec.models
      : Array.isArray(rawResult)
        ? rawResult
        : [];

  for (const item of rawList) {
    const parsed = parseModelListEntry(item);
    if (parsed) {
      models.set(parsed.id, {
        supportedEfforts: parsed.supportedEfforts,
        showInPicker: parsed.showInPicker,
      });
    }
  }
  return models;
}

function storeCapabilityCache(url: string, snapshot: CodexAppServerPersistentCapability): void {
  if (capabilityCache.size >= MAX_CAPABILITY_CACHE_ENTRIES && !capabilityCache.has(url)) {
    const oldestKey = capabilityCache.keys().next().value;
    if (oldestKey !== undefined) capabilityCache.delete(oldestKey);
  }
  capabilityCache.set(url, snapshot);
}

/** Invalidate cached capability snapshot for a specific app-server URL. */
export function invalidateCodexAppServerCapability(url: string): void {
  capabilityCache.delete(url);
}

/** Clear all cached app-server capability snapshots (primarily for unit tests). */
export function clearCodexAppServerCapabilityCache(): void {
  capabilityCache.clear();
}

/** Seed a discovery snapshot cleanly (for testing stale/revoked/mismatch states). */
export function seedCodexAppServerCapabilityForTest(
  url: string,
  snapshot: CodexAppServerPersistentCapability
): void {
  storeCapabilityCache(url, snapshot);
}

async function runCapabilityProbeRpc(
  config: CodexAppServerConfig,
  websocketFn: CodexAppServerWebsocketFn,
  timeoutMs: number,
  nowFn: () => number
): Promise<CodexAppServerPersistentCapability> {
  const client = new CodexAppServerClient({ websocketFn, defaultTimeoutMs: timeoutMs });
  try {
    await client.connect(config.url, config.token);
    const initRes = await client.request(
      "initialize",
      {
        clientInfo: { name: "omniroute-codex-app-server-discovery", title: null, version: "1.0" },
        capabilities: { experimentalApi: true, requestAttestation: false },
      },
      timeoutMs
    );
    const initRec = asRecord(initRes);
    const cliVersion = extractCodexCliVersion(
      initRec?.userAgent ?? initRec?.serverVersion ?? initRec?.version
    );

    const accountRes = await client.request("account/read", {}, timeoutMs);
    if (!asRecord(asRecord(accountRes)?.account)) {
      const revoked: CodexAppServerPersistentCapability = {
        authState: "logged_out",
        cliVersion,
        models: new Map(),
        discoveredAtMs: nowFn(),
        url: config.url,
        reason: "Codex app-server reachable, but account is signed out or revoked.",
      };
      storeCapabilityCache(config.url, revoked);
      return revoked;
    }

    const modelsRes = await client.request("model/list", { includeHidden: false }, timeoutMs);
    const snapshot: CodexAppServerPersistentCapability = {
      authState: "authenticated",
      cliVersion,
      models: parseModelList(modelsRes),
      discoveredAtMs: nowFn(),
      url: config.url,
    };
    storeCapabilityCache(config.url, snapshot);
    return snapshot;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const isAuthFailure = /auth|login|sign|unauthor|401|revok/i.test(msg);
    const failureSnapshot: CodexAppServerPersistentCapability = {
      authState: isAuthFailure ? "logged_out" : "unknown",
      cliVersion: null,
      models: new Map(),
      discoveredAtMs: nowFn(),
      url: config.url,
      reason: msg,
    };
    if (isAuthFailure) storeCapabilityCache(config.url, failureSnapshot);
    return failureSnapshot;
  } finally {
    client.close();
  }
}

/**
 * Probe a live `codex-app-server` endpoint for version, authentication state, and
 * advertised `model/list` reasoning capabilities, with bounded TTL caching.
 */
export async function probeCodexAppServerPersistentCapability(
  config: CodexAppServerConfig,
  options?: {
    websocketFn?: CodexAppServerWebsocketFn | null;
    timeoutMs?: number;
    forceRefresh?: boolean;
    maxAgeMs?: number;
    nowFn?: () => number;
  }
): Promise<CodexAppServerPersistentCapability> {
  const nowFn = options?.nowFn ?? (() => Date.now());
  const maxAgeMs = options?.maxAgeMs ?? PERSISTENT_CAPABILITY_DEFAULT_TTL_MS;
  if (!options?.forceRefresh) {
    const cached = capabilityCache.get(config.url);
    if (cached && nowFn() - cached.discoveredAtMs <= maxAgeMs) return cached;
  }
  const websocketFn = options?.websocketFn ?? null;
  if (!websocketFn) {
    return {
      authState: "unknown",
      cliVersion: null,
      models: new Map(),
      discoveredAtMs: nowFn(),
      url: config.url,
      reason: "Codex app-server WebSocket transport is unavailable.",
    };
  }
  return runCapabilityProbeRpc(config, websocketFn, options?.timeoutMs ?? 8000, nowFn);
}

/** Validate and verify app-server Persistent eligibility prior to launching a turn. */
export async function preflightAppServerPersistentTurn(params: {
  body: unknown;
  baseModel: string;
  config: CodexAppServerConfig;
  websocketFn?: CodexAppServerWebsocketFn | null;
}): Promise<{
  intent?: PersistentModeIntent;
  errorResponse?: Response;
}> {
  const validation = validateCodexAppServerPersistentRequest(params.body);
  const valFailure = asPersistentValidationFailure(validation);
  if (valFailure) {
    return {
      errorResponse: Response.json(
        buildErrorBody(valFailure.status, valFailure.message, undefined, { code: valFailure.code }),
        { status: valFailure.status }
      ),
    };
  }
  if (!validation.ok || !validation.intent.active) {
    return {
      intent: validation.ok
        ? validation.intent
        : {
            active: false,
            source: "none",
            hasExplicitExperimental: false,
            hasClockTool: false,
            hasFixedEffort: false,
            hasTruncation: false,
            hasConversation: false,
            background: false,
            hasConfigurationUpdateRenewal: false,
          },
    };
  }

  const snapshot = await probeCodexAppServerPersistentCapability(params.config, {
    websocketFn: params.websocketFn,
  });
  const eligibility = evaluateCodexAppServerPersistentEligibility({
    model: params.baseModel,
    capabilitySnapshot: snapshot,
  });
  const eligFailure = asAppServerEligibilityFailure(eligibility);
  if (eligFailure) {
    if (eligFailure.code === "persistent_access_revoked") {
      invalidateCodexAppServerCapability(params.config.url);
    }
    return {
      errorResponse: Response.json(
        buildErrorBody(eligFailure.status, eligFailure.message, undefined, {
          code: eligFailure.code,
        }),
        { status: eligFailure.status }
      ),
    };
  }

  return { intent: validation.intent };
}

export type PersistentTurnLifecycleStatus =
  "in_progress" | "completed" | "incomplete" | "failed" | "cancelled";

export interface RegisteredAppServerTurn {
  responseId: string;
  ownerKeyId: string | null;
  connectionId: string | null;
  model: string;
  threadId: string;
  turnId: string;
  deadline: string;
  noLog: boolean;
  status: PersistentTurnLifecycleStatus;
  textOutput: string;
  usage: Record<string, unknown> | null;
  incompleteDetails: { reason: string } | null;
  error: { message: string; code?: string } | null;
  createdAt: number;
  updatedAt: number;
  client: CodexAppServerClient | null;
  onStatusChange?: ((turn: RegisteredAppServerTurn) => void) | null;
}

export interface PersistentResponseView {
  id: string;
  object: "response";
  created_at: number;
  status: PersistentTurnLifecycleStatus;
  model: string;
  output: Array<{
    type: "message";
    id: string;
    role: "assistant";
    status: "completed" | "in_progress" | "incomplete";
    content: Array<{ type: "output_text"; text: string }>;
  }>;
  usage: Record<string, unknown> | null;
  incomplete_details: { reason: string } | null;
  error: { message: string; code?: string } | null;
  metadata: {
    persistent_mode: true;
    transport: "codex-app-server";
    deadline: string;
    thread_id: string;
    turn_id: string;
  };
}

export type RegistryActionFailure = {
  ok: false;
  status: number;
  code: PersistentModeFailureCode | "not_found" | "conflict";
  message: string;
};

export type RegistryActionResult =
  { ok: true; response: PersistentResponseView } | RegistryActionFailure;

/** Narrowing helper compatible with non-strict `strictNullChecks: false` workspaces. */
export function asRegistryActionFailure(
  result: RegistryActionResult
): RegistryActionFailure | null {
  return result.ok ? null : (result as RegistryActionFailure);
}

const MAX_TERMINAL_TURNS = 256;
const TERMINAL_RETENTION_MS = 24 * 60 * 60 * 1000;

export function createPersistentResponseId(): string {
  return `resp_codex_${randomUUID().replace(/-/g, "").slice(0, 24)}`;
}

function toResponseView(turn: RegisteredAppServerTurn): PersistentResponseView {
  const outputText = turn.noLog ? "" : turn.textOutput;
  const output: PersistentResponseView["output"] =
    outputText.length > 0
      ? [
          {
            type: "message",
            id: `msg_${turn.responseId}`,
            role: "assistant",
            status:
              turn.status === "completed"
                ? "completed"
                : turn.status === "incomplete"
                  ? "incomplete"
                  : "in_progress",
            content: [{ type: "output_text", text: outputText }],
          },
        ]
      : [];

  return {
    id: turn.responseId,
    object: "response",
    created_at: Math.floor(turn.createdAt / 1000),
    status: turn.status,
    model: turn.model,
    output,
    usage: turn.usage,
    incomplete_details: turn.incompleteDetails,
    error: turn.error,
    metadata: {
      persistent_mode: true,
      transport: "codex-app-server",
      deadline: turn.deadline || PERSISTENT_DEADLINE_SUPPORTED,
      thread_id: turn.threadId,
      turn_id: turn.turnId,
    },
  };
}

class CodexAppServerPersistentRegistry {
  private readonly turns = new Map<string, RegisteredAppServerTurn>();

  private evictExpiredTerminalTurns(nowMs: number): number {
    let terminalCount = 0;
    for (const [id, turn] of this.turns) {
      if (turn.status === "in_progress") continue;
      if (nowMs - turn.updatedAt > TERMINAL_RETENTION_MS) {
        this.turns.delete(id);
      } else {
        terminalCount++;
      }
    }
    return terminalCount;
  }

  private evictExcessTerminalTurns(terminalCount: number): void {
    let remaining = terminalCount;
    for (const [id, turn] of this.turns) {
      if (remaining <= MAX_TERMINAL_TURNS) break;
      if (turn.status === "in_progress") continue;
      this.turns.delete(id);
      remaining--;
    }
  }

  register(turn: RegisteredAppServerTurn): void {
    const surviving = this.evictExpiredTerminalTurns(Date.now());
    if (surviving > MAX_TERMINAL_TURNS) this.evictExcessTerminalTurns(surviving);
    this.turns.set(turn.responseId, turn);
  }

  remove(responseId: string): void {
    this.turns.delete(responseId);
  }

  private getOwned(responseId: string, ownerKeyId: string | null): RegisteredAppServerTurn | null {
    const turn = this.turns.get(responseId);
    if (!turn) return null;
    if ((turn.ownerKeyId ?? null) !== (ownerKeyId ?? null)) return null;
    return turn;
  }

  setTurnId(responseId: string, turnId: string): void {
    const turn = this.turns.get(responseId);
    if (!turn || !turnId) return;
    turn.turnId = turnId;
    turn.updatedAt = Date.now();
  }

  appendText(responseId: string, delta: string): void {
    const turn = this.turns.get(responseId);
    if (!turn || turn.noLog || !delta) return;
    turn.textOutput += delta;
    turn.updatedAt = Date.now();
  }

  markTerminal(
    responseId: string,
    updates: {
      status: Exclude<PersistentTurnLifecycleStatus, "in_progress">;
      usage?: Record<string, unknown> | null;
      incompleteDetails?: { reason: string } | null;
      error?: { message: string; code?: string } | null;
    }
  ): void {
    const turn = this.turns.get(responseId);
    if (!turn || turn.status !== "in_progress") return;
    turn.status = updates.status;
    if (updates.usage !== undefined) turn.usage = updates.usage;
    if (updates.incompleteDetails !== undefined) {
      turn.incompleteDetails = updates.incompleteDetails;
    }
    if (updates.error !== undefined) turn.error = updates.error;
    if (turn.noLog) turn.textOutput = "";
    turn.updatedAt = Date.now();
    turn.client = null;
    try {
      turn.onStatusChange?.(turn);
    } catch {
      /* best-effort persistence callback */
    }
  }

  getSnapshot(responseId: string, ownerKeyId: string | null): PersistentResponseView | null {
    const turn = this.getOwned(responseId, ownerKeyId);
    return turn ? toResponseView(turn) : null;
  }

  async steerTurn(
    responseId: string,
    ownerKeyId: string | null,
    inputText: string
  ): Promise<RegistryActionResult> {
    const turn = this.getOwned(responseId, ownerKeyId);
    if (!turn) {
      return {
        ok: false,
        status: 404,
        code: "not_found",
        message: `Response "${responseId}" was not found for the authenticated caller.`,
      };
    }
    if (turn.status !== "in_progress" || !turn.client || !turn.turnId) {
      return {
        ok: false,
        status: 409,
        code: "persistent_steering_unsupported",
        message:
          "Active Codex app-server turn is disconnected, finalized, or missing expectedTurnId; cannot steer.",
      };
    }
    try {
      await turn.client.request("turn/steer", {
        threadId: turn.threadId,
        expectedTurnId: turn.turnId,
        input: [{ type: "text", text: inputText, text_elements: [] }],
      });
      turn.updatedAt = Date.now();
      return { ok: true, response: toResponseView(turn) };
    } catch (err) {
      return {
        ok: false,
        status: 409,
        code: "persistent_steering_unsupported",
        message: err instanceof Error ? err.message : "Failed to steer Codex app-server turn.",
      };
    }
  }

  async cancelTurn(responseId: string, ownerKeyId: string | null): Promise<RegistryActionResult> {
    const turn = this.getOwned(responseId, ownerKeyId);
    if (!turn) {
      return {
        ok: false,
        status: 404,
        code: "not_found",
        message: `Response "${responseId}" was not found for the authenticated caller.`,
      };
    }
    if (turn.status !== "in_progress") {
      return { ok: true, response: toResponseView(turn) };
    }

    const activeClient = turn.client;
    // Mark terminal BEFORE closing the socket so synchronous onclose -> __transport_closed__
    // notifications never overwrite "cancelled" with "failed".
    this.markTerminal(responseId, { status: "cancelled", error: null });
    if (activeClient) {
      try {
        activeClient.notify("turn/interrupt", {
          threadId: turn.threadId,
          turnId: turn.turnId,
        });
      } catch {
        /* interrupt best-effort before close */
      }
      activeClient.close();
    }
    return { ok: true, response: toResponseView(turn) };
  }

  clear(): void {
    for (const turn of this.turns.values()) {
      turn.client?.close();
    }
    this.turns.clear();
  }
}

export const persistentTurnRegistry = new CodexAppServerPersistentRegistry();

/** Extract `turnId` from `turn/started` or `turn/start` payloads. */
export function extractAppServerTurnId(payload: unknown): string {
  const p = asRecord(payload);
  const turn = asRecord(p?.turn);
  return nonEmptyString(turn?.id) ?? nonEmptyString(p?.turnId) ?? "";
}

function resolveCompletedTurnStatus(
  rawStatus: string
): Exclude<PersistentTurnLifecycleStatus, "in_progress"> {
  if (rawStatus === "incomplete" || rawStatus === "failed" || rawStatus === "cancelled") {
    return rawStatus;
  }
  return "completed";
}

function resolveIncompleteDetails(
  turnObj: Record<string, unknown> | null,
  termStatus: Exclude<PersistentTurnLifecycleStatus, "in_progress">
): { reason: string } | null {
  const rawInc = asRecord(turnObj?.incomplete_details);
  const explicitReason = nonEmptyString(rawInc?.reason);
  if (explicitReason) return { reason: explicitReason };
  return termStatus === "incomplete" ? { reason: "reasoning_deadline_exceeded" } : null;
}

function handleCompletedBackgroundTurn(
  responseId: string,
  p: Record<string, unknown>,
  markTerminated: () => void
): void {
  const turnObj = asRecord(p.turn);
  const rawStatus = nonEmptyString(turnObj?.status) ?? "completed";
  const termStatus = resolveCompletedTurnStatus(rawStatus);
  const incompleteDetails = resolveIncompleteDetails(turnObj, termStatus);
  const rawUsage = turnObj?.usage ?? turnObj?.tokenUsage ?? turnObj?.token_usage ?? p.usage;
  const mappedUsage = mapUsage(rawUsage);
  persistentTurnRegistry.markTerminal(responseId, {
    status: termStatus,
    usage: mappedUsage ? { ...mappedUsage } : null,
    incompleteDetails,
  });
  markTerminated();
}

/** Handle one JSON-RPC notification for an active background Persistent turn. */
export function handleBackgroundPersistentNotification(
  responseId: string,
  method: string,
  params: unknown,
  markTerminated: () => void
): boolean {
  const p = asRecord(params) ?? {};
  if (method === CODEX_APPSERVER_METHODS.agentMessageDelta && typeof p.delta === "string") {
    persistentTurnRegistry.appendText(responseId, p.delta);
    return true;
  }
  if (method === CODEX_APPSERVER_METHODS.turnCompleted) {
    handleCompletedBackgroundTurn(responseId, p, markTerminated);
    return true;
  }
  if (method === "__transport_closed__" || method === CODEX_APPSERVER_METHODS.error) {
    if (method === CODEX_APPSERVER_METHODS.error && p.willRetry === true) return true;
    const errRec = asRecord(p.error);
    const rawMsg =
      nonEmptyString(p.reason) ??
      nonEmptyString(errRec?.message) ??
      "Codex app-server reported an error";
    persistentTurnRegistry.markTerminal(responseId, {
      status: "failed",
      error: { message: sanitizeErrorMessage(rawMsg), code: "codex_app_server_turn_failed" },
    });
    markTerminated();
    return true;
  }
  return false;
}
