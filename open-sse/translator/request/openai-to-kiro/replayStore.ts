// Opt-in (KIRO_REPLAY_SENT_TURNS) in-memory store of what OmniRoute injected into each Kiro user
// turn the first time it was sent: the thinking directive and the clock line. The client never
// resends those lines, so without this a turn changes bytes the moment it moves from the current
// message into history. Only the injected pieces and a digest of the turn are kept, never its text.
// Lost on restart and not shared between replicas: the next call is then built as before.
import { createHash } from "node:crypto";

export const KIRO_REPLAY_SENT_TURNS_FLAG = "KIRO_REPLAY_SENT_TURNS";
export const KIRO_REPLAY_MAX_CONVERSATIONS = 200;
export const KIRO_REPLAY_MAX_TURNS = 500;
export const KIRO_REPLAY_TTL_MS = 60 * 60 * 1000;

type KiroUserTurn = {
  content?: string;
  userInputMessageContext?: { toolResults?: unknown };
};
type Injected = { digest: string; docsLen: number; directive: string; clock: string };

const store = new Map<string, { at: number; turns: Map<number, Injected> }>();

function digestTurn(content: string, toolResults: unknown): string {
  return createHash("sha256")
    .update(content)
    .update("\0")
    .update(JSON.stringify(toolResults ?? null))
    .digest("hex")
    .slice(0, 32);
}

export function resetKiroReplayStore(): void {
  store.clear();
}

/**
 * Give every user turn in `history` the bytes it had when it was last sent as the current turn,
 * then record the current turn. `docsLen` is the length of the tool-documentation block at the
 * start of the turn's history form (0 when it carries none); `clock` goes right after it and
 * `directive` in front of everything. A turn whose content no longer matches is left as built.
 */
export function replayKiroSentTurns(
  key: string,
  history: Array<{ userInputMessage?: KiroUserTurn }>,
  current: {
    form: string;
    toolResults: unknown;
    docsLen: number;
    directive: string;
    clock: string;
  },
  now = Date.now()
): void {
  for (const [k, v] of store) {
    if (v.at >= now - KIRO_REPLAY_TTL_MS) break;
    store.delete(k);
  }
  const entry = store.get(key) ?? { at: now, turns: new Map<number, Injected>() };
  store.delete(key);
  entry.at = now;
  store.set(key, entry);
  while (store.size > KIRO_REPLAY_MAX_CONVERSATIONS) store.delete(store.keys().next().value!);

  history.forEach((item, index) => {
    const turn = item.userInputMessage;
    const saved = entry.turns.get(index);
    const text = turn?.content ?? "";
    if (
      !turn ||
      !saved ||
      saved.digest !== digestTurn(text, turn.userInputMessageContext?.toolResults)
    )
      return;
    turn.content = `${saved.directive}${text.slice(0, saved.docsLen)}${saved.clock}${text.slice(saved.docsLen)}`;
  });

  // Latest send wins: a turn re-sent as the current turn is what the model saw last.
  entry.turns.delete(history.length);
  entry.turns.set(history.length, {
    digest: digestTurn(current.form, current.toolResults),
    docsLen: current.docsLen,
    directive: current.directive,
    clock: current.clock,
  });
  if (entry.turns.size > KIRO_REPLAY_MAX_TURNS)
    entry.turns.delete(entry.turns.keys().next().value!);
}
