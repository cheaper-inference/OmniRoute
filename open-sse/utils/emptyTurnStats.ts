// Empty-turn counters are process-local and reset on restart.
export type EmptyTurnSource = "empty_stream" | "buffered_retry";

type EmptyTurnStats = {
  total: number;
  emptyStream: number;
  bufferedRetry: number;
  lastAt: string;
};

const MAX_MODELS = 200;
const MAX_MODEL_ID_LENGTH = 200;
const statsByModel = new Map<string, EmptyTurnStats>();

function normalizeModelId(model: string | null | undefined): string {
  return model?.trim().slice(0, MAX_MODEL_ID_LENGTH) || "unknown";
}

function findOldestModel(): string | undefined {
  let oldestModel: string | undefined;
  let oldestTime = Infinity;
  for (const [key, stats] of statsByModel) {
    const time = Date.parse(stats.lastAt);
    if (time < oldestTime) {
      oldestTime = time;
      oldestModel = key;
    }
  }
  return oldestModel;
}

function evictOldestIfFull(model: string): void {
  if (statsByModel.has(model) || statsByModel.size < MAX_MODELS) return;
  const oldestModel = findOldestModel();
  if (oldestModel !== undefined) statsByModel.delete(oldestModel);
}

function buildNextStats(
  current: EmptyTurnStats | undefined,
  source: EmptyTurnSource,
  lastAt: string
): EmptyTurnStats {
  return {
    total: (current?.total ?? 0) + 1,
    emptyStream: (current?.emptyStream ?? 0) + (source === "empty_stream" ? 1 : 0),
    bufferedRetry: (current?.bufferedRetry ?? 0) + (source === "buffered_retry" ? 1 : 0),
    lastAt,
  };
}

export function recordEmptyTurn(input: {
  model?: string | null;
  source: EmptyTurnSource;
  nowMs?: number;
}): void {
  try {
    const model = normalizeModelId(input.model);
    const lastAt = new Date(input.nowMs ?? Date.now()).toISOString();
    evictOldestIfFull(model);
    statsByModel.set(model, buildNextStats(statsByModel.get(model), input.source, lastAt));
  } catch {
    // Recording is best-effort and must not interfere with the turn.
  }
}

export function getEmptyTurnsByModel(): Record<string, EmptyTurnStats> {
  return Object.fromEntries(
    Array.from(statsByModel, ([model, stats]) => [model, { ...stats }] as const)
  );
}

export function resetEmptyTurnStats(): void {
  statsByModel.clear();
}
