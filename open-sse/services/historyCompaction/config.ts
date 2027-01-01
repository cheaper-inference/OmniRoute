import {
  HISTORY_MODES,
  HISTORY_PROTOCOLS,
  type HistoryMode,
  type HistoryProtocol,
  type ValidatedHistoryConfig,
} from "./types.ts";

const ALLOWED_KEYS = new Set(["mode", "maxGroups", "targetGroups", "protocols"]);
const MODE_SET = new Set<string>(HISTORY_MODES);
const PROTOCOL_SET = new Set<string>(HISTORY_PROTOCOLS);

export type HistoryConfigResult =
  | { ok: true; config: ValidatedHistoryConfig }
  | { ok: false; code: "history_compaction_invalid_config"; message: string };

function fail(message: string): HistoryConfigResult {
  return { ok: false, code: "history_compaction_invalid_config", message };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseProtocols(raw: unknown): HistoryProtocol[] | null {
  if (raw === undefined) return [...HISTORY_PROTOCOLS];
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const seen = new Set<HistoryProtocol>();
  for (const entry of raw) {
    if (typeof entry !== "string" || !PROTOCOL_SET.has(entry)) return null;
    seen.add(entry as HistoryProtocol);
  }
  return HISTORY_PROTOCOLS.filter((protocol) => seen.has(protocol));
}

/**
 * Validates a combo `historyCompaction` parameter object. Closed field set,
 * integer bounds, and `1 <= targetGroups <= maxGroups - 2`.
 */
/** Exact integer floor(maxGroups * 0.8) = floor(4m/5) without float rounding. */
export function defaultTargetForMaxGroups(maxGroups: number): number {
  const whole = Math.floor(maxGroups / 5);
  const rem = maxGroups % 5;
  return Math.min(whole * 4 + Math.floor((rem * 4) / 5), maxGroups - 2);
}

export function validateHistoryConfig(raw: unknown): HistoryConfigResult {
  if (!isPlainRecord(raw)) return fail("historyCompaction must be a plain object");
  for (const key of Object.keys(raw)) {
    if (!ALLOWED_KEYS.has(key)) return fail(`unknown field: ${key}`);
  }

  const modeRaw = raw.mode === undefined ? "off" : raw.mode;
  if (typeof modeRaw !== "string" || !MODE_SET.has(modeRaw)) {
    return fail("mode must be off, shadow, or enforce");
  }
  if (!Number.isSafeInteger(raw.maxGroups) || (raw.maxGroups as number) < 3) {
    return fail("maxGroups must be a safe integer >= 3");
  }
  const maxGroups = raw.maxGroups as number;
  const defaultTarget = defaultTargetForMaxGroups(maxGroups);
  const targetRaw = raw.targetGroups === undefined ? defaultTarget : raw.targetGroups;
  if (
    !Number.isSafeInteger(targetRaw) ||
    (targetRaw as number) < 1 ||
    (targetRaw as number) > maxGroups - 2
  ) {
    return fail(`targetGroups must be an integer in 1..${maxGroups - 2}`);
  }

  const protocols = parseProtocols(raw.protocols);
  if (!protocols || protocols.length === 0) return fail("protocols must be a non-empty subset");

  return {
    ok: true,
    config: {
      mode: modeRaw as HistoryMode,
      maxGroups,
      targetGroups: targetRaw as number,
      protocols,
    },
  };
}

export class HistoryConfigError extends Error {
  readonly status = 400;
  readonly code = "history_compaction_invalid_config";

  constructor(message: string) {
    super(message);
    this.name = "HistoryConfigError";
  }
}
