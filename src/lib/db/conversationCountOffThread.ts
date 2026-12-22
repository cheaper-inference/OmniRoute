/**
 * Off-thread total for GET /api/conversations.
 *
 * The list total (`countMultiTurnConversations`) walks every conversation's turn nodes. On a
 * multi-GB storage.sqlite whose pages are not in the page cache, one run reads the whole
 * conversation_turn_nodes index from disk and holds the event loop for tens of seconds, and
 * the Conversations page polls it every few seconds. The count runs in a worker thread on its
 * own read-only connection: concurrent requests share one run (single flight), a result is
 * reused for OMNIROUTE_CONVERSATION_COUNT_CACHE_MS, and once it expires the previous total is
 * returned while one refresh runs. The page rows still come from the main connection; that
 * query reads only the requested page.
 *
 * Whenever the worker cannot give an answer (non better-sqlite3 driver, in-memory DB, worker
 * failure, timeout) the request falls back to the synchronous count, so the total is never
 * different from the event-loop count; only the wait moves off the event loop.
 * OMNIROUTE_CONVERSATION_COUNT_OFF_THREAD=false (or 0) restores the event-loop count.
 */
import {
  countMultiTurnConversations,
  listMultiTurnConversationPage,
  listMultiTurnConversations,
  type MultiTurnConversationRow,
} from "./agenticConversations";
import {
  createSharedRead,
  getReadQueryWorkerTarget,
  runReadQueryInWorker,
} from "./readQueryOffThread";

const DEFAULT_CACHE_MS = 300_000;
const DEFAULT_TIMEOUT_MS = 120_000;
const MAX_TIMEOUT_MS = 600_000;

export interface ConversationCountOffThreadConfig {
  enabled: boolean;
  cacheMs: number;
  timeoutMs: number;
}

function parseNonNegativeInt(raw: string | undefined, fallback: number, max: number): number {
  const value = raw?.trim() ?? "";
  if (!/^\d+$/.test(value)) return fallback;
  return Math.min(max, Number(value));
}

export function parseConversationCountOffThreadEnv(
  env: NodeJS.ProcessEnv = process.env
): ConversationCountOffThreadConfig {
  const flag = env.OMNIROUTE_CONVERSATION_COUNT_OFF_THREAD?.trim().toLowerCase() ?? "";
  return {
    enabled: flag !== "false" && flag !== "0",
    cacheMs: parseNonNegativeInt(
      env.OMNIROUTE_CONVERSATION_COUNT_CACHE_MS,
      DEFAULT_CACHE_MS,
      3_600_000
    ),
    timeoutMs: Math.max(
      1,
      parseNonNegativeInt(
        env.OMNIROUTE_CONVERSATION_COUNT_TIMEOUT_MS,
        DEFAULT_TIMEOUT_MS,
        MAX_TIMEOUT_MS
      )
    ),
  };
}

type CountRunner = (filePath: string) => Promise<number>;

async function runCountInWorker(filePath: string): Promise<number> {
  const [row] = (await runReadQueryInWorker(filePath, "multiTurnConversationCount")) as Array<{
    c?: unknown;
  }>;
  const total = Number(row?.c);
  if (!Number.isFinite(total)) throw new Error("Conversation count worker gave no total");
  return total;
}

let runner: CountRunner = runCountInWorker;
const sharedCount = createSharedRead<number>();

/** Test seam: replace the worker runner (null restores it) and clear shared state. */
export function __setConversationCountRunnerForTests(next: CountRunner | null): void {
  runner = next ?? runCountInWorker;
  sharedCount.reset();
}

async function countOffThread(config: ConversationCountOffThreadConfig): Promise<number> {
  const filePath = getReadQueryWorkerTarget();
  if (!filePath) return countMultiTurnConversations();
  try {
    return await sharedCount.read(() => runner(filePath), {
      waitMs: config.timeoutMs,
      reuseMs: config.cacheMs,
      // An expired total is still shown while one refresh runs; the count only labels the list.
      staleAfterMs: config.cacheMs > 0 ? 0 : undefined,
    });
  } catch {
    // Same answer as the event-loop count; failures are not cached.
    return countMultiTurnConversations();
  }
}

/**
 * GET /api/conversations data: the rows of listMultiTurnConversations() with the total counted
 * off the event loop. Disabled: exactly listMultiTurnConversations().
 */
export async function listMultiTurnConversationsForRoute(
  filter: { limit?: number; offset?: number } = {},
  config: ConversationCountOffThreadConfig = parseConversationCountOffThreadEnv()
): Promise<{ rows: MultiTurnConversationRow[]; total: number }> {
  if (!config.enabled) return listMultiTurnConversations(filter);
  const total = await countOffThread(config);
  return { total, rows: listMultiTurnConversationPage(filter) };
}
