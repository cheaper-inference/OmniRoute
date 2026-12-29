/**
 * Deterministic quality watchdog for active SSE streams.
 *
 * Unlike the idle timeout, this only makes a decision after a warm-up period and
 * a complete rolling window. Heartbeats/metadata and tool/reasoning phases do not
 * count as assistant output (and tool/reasoning phases suspend judgement).
 */

import { hasAnyReasoningSignal, hasUnsupportedReasoningSignal } from "../utils/reasoningFields.ts";

export interface ThroughputWatchdogOptions {
  enabled?: boolean;
  warmupMs?: number;
  windowMs?: number;
  minUsefulBytesPerSecond?: number;
  minUsefulBytes?: number;
  now?: () => number;
}

export interface ThroughputWatchdogDecision {
  abort: boolean;
  reason?: "throughput_too_low";
  usefulBytes: number;
  rateBytesPerSecond: number;
  protectedPhase: boolean;
}

export class ThroughputWatchdogError extends Error {
  readonly code = "STREAM_THROUGHPUT_TOO_LOW";

  constructor(message = "Upstream stream throughput remained below the configured minimum") {
    super(message);
    this.name = "ThroughputWatchdogError";
  }
}

type ParsedEvent = { usefulBytes: number; protectedPhase: boolean };

const PROTECTED_TYPE_RE = /(reasoning|thinking|tool|function_call)/i;

function parseSseEnvelope(
  event: string
): { eventName?: string; record: Record<string, unknown> } | null {
  const lines = event.split(/\r?\n/);
  const eventName = lines
    .find((line) => /^event:\s*/i.test(line))
    ?.replace(/^event:\s*/i, "")
    .trim();
  const data = lines
    .filter((line) => /^data:\s*/i.test(line))
    .map((line) => line.replace(/^data:\s*/i, "").trim())
    .join("\n");
  if (!data || data === "[DONE]") return null;
  try {
    return { eventName, record: JSON.parse(data) as Record<string, unknown> };
  } catch {
    return null;
  }
}

function isProtectedDelta(deltaRecord: Record<string, unknown>): boolean {
  return Boolean(
    Array.isArray(deltaRecord.tool_calls) ||
    deltaRecord.function_call ||
    hasAnyReasoningSignal(deltaRecord) ||
    // A non-empty reasoning_details with no readable text (encrypted reasoning) is still reasoning.
    hasUnsupportedReasoningSignal(deltaRecord) ||
    typeof deltaRecord.reasoning_content === "string" ||
    typeof deltaRecord.reasoning === "string"
  );
}

function scanChoices(choices: unknown[]): { useful: string; protectedPhase: boolean } {
  let useful = "";
  let protectedPhase = false;
  for (const choice of choices) {
    const delta = (choice as Record<string, unknown>).delta;
    if (!delta || typeof delta !== "object") continue;
    const deltaRecord = delta as Record<string, unknown>;
    if (isProtectedDelta(deltaRecord)) protectedPhase = true;
    for (const key of ["content", "text"]) {
      if (typeof deltaRecord[key] === "string") useful += deltaRecord[key] as string;
    }
  }
  return { useful, protectedPhase };
}

function scanNestedDeltaAndBlock(record: Record<string, unknown>): {
  useful: string;
  protectedPhase: boolean;
} {
  let useful = typeof record.delta === "string" ? record.delta : "";
  let protectedPhase = false;
  if (record.delta && typeof record.delta === "object") {
    const nested = record.delta as Record<string, unknown>;
    if (typeof nested.type === "string" && PROTECTED_TYPE_RE.test(nested.type)) {
      protectedPhase = true;
    }
    if (typeof nested.text === "string") useful += nested.text;
  }
  if (record.content_block && typeof record.content_block === "object") {
    const blockType = (record.content_block as Record<string, unknown>).type;
    if (typeof blockType === "string" && /(reasoning|thinking|tool_use)/i.test(blockType)) {
      protectedPhase = true;
    }
  }
  return { useful, protectedPhase };
}

function parseEvent(event: string): ParsedEvent {
  const envelope = parseSseEnvelope(event);
  if (!envelope) return { usefulBytes: 0, protectedPhase: false };
  const { eventName, record } = envelope;
  const type = typeof record.type === "string" ? record.type : eventName;
  if (type && PROTECTED_TYPE_RE.test(type)) {
    return { usefulBytes: 0, protectedPhase: true };
  }

  const choicesResult = scanChoices(Array.isArray(record.choices) ? record.choices : []);
  const nestedResult = scanNestedDeltaAndBlock(record);
  const gemini = scanGeminiCandidates(record);
  const protectedPhase =
    choicesResult.protectedPhase || nestedResult.protectedPhase || gemini.protectedPhase;
  const useful = protectedPhase ? "" : choicesResult.useful + nestedResult.useful + gemini.useful;
  return {
    usefulBytes: useful ? new TextEncoder().encode(useful).byteLength : 0,
    protectedPhase,
  };
}

function extractCandidateParts(candidate: unknown): unknown[] {
  if (!candidate || typeof candidate !== "object") return [];
  const content = (candidate as Record<string, unknown>).content;
  if (!content || typeof content !== "object") return [];
  const parts = (content as Record<string, unknown>).parts;
  return Array.isArray(parts) ? parts : [];
}

function isProtectedGeminiPart(part: Record<string, unknown>): boolean {
  return Boolean(
    part.thought === true ||
    typeof part.thoughtSignature === "string" ||
    part.functionCall ||
    part.executableCode ||
    part.codeExecutionResult
  );
}

function scanGeminiCandidates(record: Record<string, unknown>): {
  useful: string;
  protectedPhase: boolean;
} {
  const direct = record.candidates;
  const resp = record.response;
  const nested =
    resp && typeof resp === "object" ? (resp as Record<string, unknown>).candidates : undefined;
  const candidates = Array.isArray(direct) ? direct : Array.isArray(nested) ? nested : [];
  let useful = "";
  let protectedPhase = false;
  for (const candidate of candidates) {
    for (const part of extractCandidateParts(candidate)) {
      if (!part || typeof part !== "object") continue;
      const partRecord = part as Record<string, unknown>;
      if (isProtectedGeminiPart(partRecord)) protectedPhase = true;
      else if (typeof partRecord.text === "string") useful += partRecord.text;
    }
  }
  return { useful, protectedPhase };
}

export class ThroughputWatchdog {
  private readonly enabled: boolean;
  private readonly warmupMs: number;
  private readonly windowMs: number;
  private readonly minimumRate: number;
  private readonly minimumBytes: number;
  private readonly now: () => number;
  private startedAt: number | null = null;
  /** Set by restartWindow(): no verdict until a full window has passed since then. */
  private windowRestartedAt: number | null = null;
  private buffer = "";
  private readonly decoder = new TextDecoder();
  private samples: Array<{ at: number; bytes: number }> = [];
  private protectedPhase = false;
  private lastProtectedAt: number | null = null;

  constructor(options: ThroughputWatchdogOptions = {}) {
    this.enabled = options.enabled === true;
    this.warmupMs = Math.max(0, Math.floor(options.warmupMs ?? 30_000));
    this.windowMs = Math.max(1, Math.floor(options.windowMs ?? 30_000));
    this.minimumRate = Math.max(0, options.minUsefulBytesPerSecond ?? 1);
    this.minimumBytes = Math.max(1, Math.floor(options.minUsefulBytes ?? 1));
    this.now = options.now ?? (() => Date.now());
  }

  /**
   * Forget the rolling samples and wait a full window before judging again. For an interval in
   * which the stream was held back on purpose (not upstream silence), so it must not count
   * against the throughput. A stream that stays slow after the restart is still aborted.
   */
  restartWindow(): void {
    this.samples = [];
    this.windowRestartedAt = this.now();
  }

  observe(chunk: Uint8Array | string): ThroughputWatchdogDecision {
    const at = this.now();
    if (this.startedAt === null) this.startedAt = at;
    if (!this.enabled) return this.decision(false, 0);
    this.buffer += typeof chunk === "string" ? chunk : this.decoder.decode(chunk, { stream: true });
    const events = this.buffer.split(/\r?\n\r?\n/);
    this.buffer = events.pop() ?? "";
    let useful = 0;
    for (const event of events) {
      const parsed = parseEvent(event);
      useful += parsed.usefulBytes;
      if (parsed.protectedPhase) {
        this.protectedPhase = true;
      } else if (parsed.usefulBytes > 0) {
        // Useful text ends the protected phase: readiness waits one full window of output.
        if (this.protectedPhase) this.lastProtectedAt = at;
        this.protectedPhase = false;
      }
    }
    if (this.protectedPhase) {
      this.lastProtectedAt = at;
    }
    if (useful > 0) this.samples.push({ at, bytes: useful });
    const cutoff = at - this.windowMs;
    this.samples = this.samples.filter((sample) => sample.at >= cutoff);
    const windowBytes = this.samples.reduce((sum, sample) => sum + sample.bytes, 0);
    const elapsed = at - (this.startedAt ?? at);
    const rate = windowBytes / Math.max(1, this.windowMs / 1000);
    const ready = this.isReady(at, elapsed);
    const measurable = windowBytes === 0 || windowBytes >= this.minimumBytes;
    const abort = ready && !this.protectedPhase && measurable && rate < this.minimumRate;
    return this.decision(abort, windowBytes, rate);
  }

  /** Warm-up and a full window are over, and any restartWindow()/protected phase has had a full window too. */
  private isReady(at: number, elapsed: number): boolean {
    if (elapsed < this.warmupMs + this.windowMs) return false;
    if (this.windowRestartedAt !== null && at - this.windowRestartedAt < this.windowMs) {
      return false;
    }
    return this.lastProtectedAt === null || at - this.lastProtectedAt >= this.windowMs;
  }

  private decision(
    abort: boolean,
    usefulBytes: number,
    rateBytesPerSecond = 0
  ): ThroughputWatchdogDecision {
    return {
      abort,
      reason: abort ? "throughput_too_low" : undefined,
      usefulBytes,
      rateBytesPerSecond,
      protectedPhase: this.protectedPhase,
    };
  }
}

export function createThroughputWatchdog(
  options: ThroughputWatchdogOptions = {}
): ThroughputWatchdog {
  return new ThroughputWatchdog(options);
}
