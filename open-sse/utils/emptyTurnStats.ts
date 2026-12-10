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

export function recordEmptyTurn(input: {
  model?: string | null;
  source: EmptyTurnSource;
  nowMs?: number;
}): void {
  try {
    const model = input.model?.trim().slice(0, MAX_MODEL_ID_LENGTH) || "unknown";
    const lastAt = new Date(input.nowMs ?? Date.now()).toISOString();
    const current = statsByModel.get(model);

    if (!current && statsByModel.size >= MAX_MODELS) {
      let oldestModel: string | undefined;
      let oldestTime = Infinity;
      for (const [key, stats] of statsByModel) {
        const time = Date.parse(stats.lastAt);
        if (time < oldestTime) {
          oldestTime = time;
          oldestModel = key;
        }
      }
      if (oldestModel !== undefined) statsByModel.delete(oldestModel);
    }

    statsByModel.set(model, {
      total: (current?.total ?? 0) + 1,
      emptyStream: (current?.emptyStream ?? 0) + (input.source === "empty_stream" ? 1 : 0),
      bufferedRetry: (current?.bufferedRetry ?? 0) + (input.source === "buffered_retry" ? 1 : 0),
      lastAt,
    });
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
