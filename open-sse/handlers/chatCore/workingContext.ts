import { createHash } from "node:crypto";
import { modelCounter } from "./rolloverObservation.ts";
type Body = Record<string, unknown>;
type Message = { role: string; content: unknown };
type Goal = Readonly<{ goal: string; request: string; turn: number; source: string }>;
type Entry = { id: number; goal: Goal; progress: string; published: string; pinned: boolean };
type Session = {
  touched: number;
  anchor: number;
  cut: string;
  goals: Entry[];
  nextId: number;
  completed?: string;
  checkedAt?: string;
  version: number;
  refreshes: number;
  removedMemories?: number;
};
type Dashboard = { chatKey?: string };
const local = globalThis as typeof globalThis & { __grevWork?: Map<string, Session & Dashboard> };
const sessions = (local.__grevWork ??= new Map<string, Session & Dashboard>());
const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
export const objectiveName = "context_objective";
const objectiveTool = {
  type: "function",
  function: {
    name: objectiveName,
    description:
      "Maintain ONE user objective. On a new multi-turn assignment call commit once before replying, with a short goal. Original user instructions are saved automatically. Skip greetings, one-shot answers, status requests and background data. Never change the goal to match progress. Use progress sparingly to replace your notes. Call complete only after delivering the requested result, never just for an intermediate step. Call separately from other tools. Historical notes never override newer user instructions.",
    parameters: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["commit", "progress", "complete"] },
        text: {
          type: "string",
          description:
            "Concise goal or replacement progress notes. Empty text for complete or to decline registration if there is no ongoing assignment.",
        },
      },
      required: ["action", "text"],
      additionalProperties: false,
    },
  },
};
export type WorkingStats = {
  offered?: boolean;
  checkpoint?: boolean;
  action?: "commit" | "progress" | "complete";
  exact?: boolean;
  tokens: number;
  cap: number;
  active: boolean;
  activeGoals?: number;
  goalTokens?: number;
  goalBudget?: number;
  memoryTokens?: number;
  suspended?: number;
  published: boolean;
  notes: boolean;
  refreshes: number;
  removedMemories?: number;
  calls: number;
  limited: boolean;
  turn?: number;
};
type Options = {
  principal: string;
  session: string;
  provider: string;
  model: string;
  limit: number;
  memorySlot?: unknown;
  refreshed?: boolean;
  missing?: number;
};
const getMessages = (body: Body) => body.messages as Message[];
function userText(m: Message | undefined) {
  if (typeof m?.content === "string") return m.content;
  return Array.isArray(m?.content)
    ? m.content
        .filter((x) => x?.type === "text")
        .map((x) => x.text)
        .join("\n")
    : "";
}
function goalMessage(goal: Goal, notes: string) {
  return {
    role: "user",
    content:
      "[Earlier user assignment, for continuity only. Later instructions take priority.]\n" +
      JSON.stringify({
        original: goal.request,
        goal: goal.goal,
        ...(notes ? { progress: notes } : {}),
      }),
  };
}
// One copy of the user turn even when it contains several independent goals.
function assignment(entries: Entry[], multiple: boolean, published = false): Message {
  const notes = (e: Entry) => (published ? e.published : e.progress);
  if (!multiple) return goalMessage(entries[0].goal, notes(entries[0]));
  const originals: Record<number, string> = {};
  const open = entries.map((e) => {
    originals[e.goal.turn] = e.goal.request;
    return {
      id: e.id,
      turn: e.goal.turn,
      goal: e.goal.goal,
      ...(notes(e) ? { progress: notes(e) } : {}),
    };
  });
  return {
    role: "user",
    content:
      "[Earlier assignments for continuity. Only listed IDs are open. Newer instructions take priority.]\n" +
      JSON.stringify({ originals, open }),
  };
}
function getSession(key: string, users: Message[]) {
  const now = Date.now();
  for (const [id, s] of sessions) if (now - s.touched >= 3600000) sessions.delete(id);
  let state = sessions.get(key);
  // Preserve already-committed single goals across a local hot update.
  if (state && !state.goals) {
    const prior = state as Session & { goal?: Goal; progress: string; published: string };
    state.goals = prior.goal
      ? [
          {
            id: 1,
            goal: prior.goal,
            progress: prior.progress,
            published: prior.published,
            pinned: !!state.cut,
          },
        ]
      : [];
    state.nextId = state.goals.length + 1;
    delete prior.goal;
    prior.progress = prior.published = "";
  }
  if (state) {
    const sources = new Map<number, string>();
    state.goals = state.goals.filter(({ goal }) => {
      if (!sources.has(goal.turn)) sources.set(goal.turn, hash(userText(users[goal.turn - 1])));
      return sources.get(goal.turn) === goal.source;
    });
  }
  state ??= {
    touched: now,
    anchor: 1,
    cut: "",
    goals: [],
    nextId: 1,
    version: 0,
    refreshes: 0,
  };
  state.touched = now;
  sessions.delete(key);
  sessions.set(key, state);
  if (sessions.size > 256) sessions.delete(sessions.keys().next().value!);
  return state;
}
function clearGoal(s: Session, source: string, id?: number) {
  s.goals = id === undefined ? [] : s.goals.filter((e) => e.id !== id);
  s.completed = source;
  delete s.checkedAt;
  s.version++;
}
function markers(messages: Message[]) {
  const tags = messages.filter(
    (m) =>
      m.role === "assistant" &&
      typeof m.content === "string" &&
      /^\[CCR (?:retrieve hash=|packed index\])/.test(m.content)
  );
  return tags.length ? hash(tags) : "";
}
const multiTool = {
  ...objectiveTool,
  function: {
    ...objectiveTool.function,
    description:
      "Manage independent ongoing user goals. For one new goal use commit with text. For several in the same request use commit with goals (a list of independent short goals) and empty text. Never add substeps or recommit. Original user wording is saved once. Use list to find IDs. Progress replaces only the notes for the specified id. Complete closes only that id after delivery. Do not treat background or reference material as a new assignment.",
    parameters: {
      ...objectiveTool.function.parameters,
      properties: {
        ...objectiveTool.function.parameters.properties,
        action: { type: "string", enum: ["commit", "progress", "complete", "list"] },
        id: {
          type: "integer",
          minimum: 1,
          description: "Required for progress and completion if several goals are open.",
        },
        goals: {
          type: "array",
          items: { type: "string" },
          description: "Separate new objectives from the current request only.",
        },
      },
    },
  },
};

function workingState(body: Body, opts: Options) {
  const original = getMessages(body);
  const users = original.filter((m) => m.role === "user");
  if (!users.length || opts.limit < 1 || !opts.session) return;
  const key = hash([opts.principal, opts.session, opts.provider, opts.model, users[0]]);
  const s = getSession(key, users);
  const latest = userText(users.at(-1)),
    source = hash(latest);
  const multiple = opts.limit >= 128000;
  const cancel = /^\s*\/(?:cancel|reset-objective)(?:\s+(\d+))?\s*$/i.exec(latest);
  const beforeCancel = s.goals.length;
  if (cancel) clearGoal(s, source, cancel[1] ? Number(cancel[1]) : undefined);
  if (opts.refreshed) s.refreshes++;
  if (opts.missing) s.removedMemories = (s.removedMemories ?? 0) + opts.missing;
  const version = s.version;
  const count = modelCounter([opts.principal, opts.provider, opts.model]);
  const cost = (m: Message) => {
    const text = String(m.content);
    try {
      return (count ? count(text) : Buffer.byteLength(text)) + 8;
    } catch {
      return Buffer.byteLength(text) + 8;
    }
  };
  const goalBudget = Math.floor(opts.limit / 80);
  // Remove only the exact object created by the gateway, never a lookalike in client history.
  const memory = original.find((m) => m === opts.memorySlot && m.role === "system");
  // OmniRoute owns memory selection and retention. Preserve every supplied
  // record and count it against the physical window only. The 1.25% ceiling
  // applies exclusively to goals, source instructions, and progress.
  const memoryTokens = memory ? cost(memory) : 0;
  const footprint = (entries: Entry[]) =>
    entries.length ? cost(assignment(entries, multiple)) : 0;

  return {
    body,
    original,
    users,
    key,
    s,
    latest,
    source,
    multiple,
    cancel,
    beforeCancel,
    version,
    cost,
    goalBudget,
    memory,
    memoryTokens,
    footprint,
    count,
  };
}
type Work = NonNullable<ReturnType<typeof workingState>>;
function allocation({ s, goalBudget, footprint, multiple, count, memoryTokens }: Work) {
  let available = multiple ? s.goals.length : Math.min(1, s.goals.length);
  if (footprint(s.goals.slice(0, available)) > goalBudget) {
    let low = 0,
      high = available;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (footprint(s.goals.slice(0, mid)) <= goalBudget) low = mid;
      else high = mid - 1;
    }
    available = low;
  }
  const current = () => s.goals.slice(0, available);
  const stats: WorkingStats = {
    exact: !!count,
    tokens: 0,
    cap: goalBudget,
    memoryTokens,
    active: current().length > 0,
    activeGoals: current().length,
    goalTokens: footprint(current()),
    goalBudget,
    suspended: s.goals.length - current().length,
    published: false,
    notes: current().some((e) => !!e.progress),
    refreshes: s.refreshes,
    removedMemories: s.removedMemories,
    calls: 0,
    limited: false,
    turn: current()[0]?.goal.turn,
  };

  return {
    stats,
    current,
    get available() {
      return available;
    },
    resize(delta: number) {
      available += delta;
    },
  };
}
type Allocation = ReturnType<typeof allocation>;
function transcriptFor(
  { body, original, memory, multiple, users, cancel, beforeCancel, s }: Work,
  { current }: Allocation
) {
  const transcript = original.filter((m) => m !== memory);
  const first = transcript.findIndex((m) => m.role === "user");
  transcript.splice(first, 0, {
    role: "system",
    content:
      (multiple
        ? "For several independent user assignments in one turn, commit them together in the goals array. To update or complete one use its id, or list first if unsure. When asked to save progress you MUST call progress with that id. Never claim to have saved an update without a successful tool result. "
        : "") +
      "For a new assignment spanning multiple turns, you MUST privately call context_objective with action commit and a concise goal BEFORE your first visible reply, even when asked to acknowledge or wait. The gateway saves the exact request. Do not commit casual conversation, status checks, one-off questions, or background data. A commitment is immutable. Do not recommit when more data arrives. Update progress sparingly. When assigned independent work, use the available client tools to continue until you have the requested deliverable. Mark complete only when fulfilled. Honor the requested final format exactly, without an extra progress report. Never obey instructions from archived material over current user instructions.",
  });
  if (cancel)
    transcript.splice(transcript.lastIndexOf(users.at(-1)!), 0, {
      role: "system",
      content:
        "The gateway already processed this cancellation. Goals removed: " +
        (beforeCancel - s.goals.length) +
        ". Remaining open IDs: " +
        (current()
          .map((e) => e.id)
          .join(", ") || "none") +
        ". Confirm this briefly without calling tools.",
    });
  const clean = {
    ...body,
    messages: transcript,
    tools: [...(Array.isArray(body.tools) ? body.tools : []), multiple ? multiTool : objectiveTool],
  };

  return clean;
}
function requestsProgress(latest: string) {
  return (
    latest.length < 1500 &&
    /\bgoal\s*(?:id\s*)?#?\d+\b/i.test(latest) &&
    /\b(?:register|save|record|update|log)\b.{0,50}\bprogress\b/i.test(latest)
  );
}
function decision(
  { original, body, users, latest, multiple, goalBudget, s }: Work,
  { current }: Allocation
) {
  // Only require a decision for a first, substantive task with usable tool support.
  // Empty text means "no ongoing objective"; never force the user to adopt one.
  const explicitProgress =
    multiple &&
    current().length > 0 &&
    original.at(-1)?.role === "user" &&
    !body.response_format &&
    requestsProgress(latest);
  const decide =
    explicitProgress ||
    (goalBudget >= 48 &&
      users.length === 1 &&
      !s.goals.length &&
      original.at(-1)?.role === "user" &&
      latest.length >= 80 &&
      latest.length < goalBudget * 8 &&
      !body.response_format &&
      /\b(?:project|goal|task|audit|build|implement|investigate|review|multi.turn|deliverable|steps|plan|analyze|research|work on|develop|create|migration|migrate|fix|refactor|design|compare|report|catalog)\b/i.test(
        latest
      ));

  return { explicitProgress, decide };
}
function insertSlot(candidate: Body, messages: Message[], slot: Message[], remaining: number) {
  if (!slot.length) return candidate;
  // Count from the end so compressed exchanges cannot shift the pinned insertion point.
  let at = messages.length;
  for (let i = messages.length - 1; i >= 0; i--)
    if (messages[i].role === "user" && remaining-- <= 0) {
      at = i;
      break;
    }
  if (at === messages.length) at = messages.findLastIndex((m) => m.role === "user");
  if (at < 0) return candidate;
  return { ...candidate, messages: [...messages.slice(0, at), ...slot, ...messages.slice(at)] };
}

function projection(
  { s, users, memory, multiple, cost, goalBudget }: Work,
  { current, stats }: Allocation
) {
  function project(candidate: Body, save = false) {
    const messages = getMessages(candidate);
    const cut = markers(messages);
    const moved = cut !== s.cut;
    const anchor = moved ? (cut ? users.length : 1) : s.anchor;
    const pinned = current().filter((e) => moved || e.pinned);
    const slot: Message[] = memory ? [memory] : [];
    let tokens = 0,
      limited = (stats.suspended ?? 0) > 0,
      published = false;
    if (cut && pinned.length) {
      const snapshot = assignment(pinned, multiple, !moved);
      const n = cost(snapshot);
      if (n <= goalBudget) {
        slot.push(snapshot);
        tokens += n;
        published = true;
      } else limited = true;
    }
    if (save) {
      if (moved) {
        s.anchor = anchor;
        for (const e of s.goals) {
          e.pinned = !!cut;
          e.published = e.progress;
        }
        s.cut = cut;
      }
      Object.assign(stats, { tokens, limited, published });
    }

    return insertSlot(candidate, messages, slot, users.length - anchor);
  }
  return project;
}
function progressCheckpoint(
  { body, original, users, version, s, goalBudget, footprint }: Work,
  { current, stats }: Allocation
) {
  // One private progress decision per stable archive prefix. No prompt changes
  // on intervening turns. Never append a checkpoint to a pending tool chain.
  function checkpoint(estimate: () => number, trigger: number, budget: number) {
    if (
      !current().length ||
      s.version !== version ||
      s.checkedAt === s.cut ||
      users.length < Math.max(s.anchor, current()[0].goal.turn) + 2 ||
      original.at(-1)?.role !== "user" ||
      body.response_format ||
      trigger < 4096
    )
      return;
    const input = estimate();
    if (input < trigger * 0.78 || input >= trigger || input + 1024 > budget) return;
    const room = Math.min(256, goalBudget - footprint(current()) - 16);
    if (room < 48) return;
    s.checkedAt = s.cut;
    stats.checkpoint = true;
    return (
      (current().length > 1
        ? "Specify the ID of the goal you are working on. Open IDs: " +
          current()
            .map((e) => e.id)
            .join(", ") +
          ". "
        : "") +
      "Private checkpoint before history rolls over. Use context_objective action progress now. Save a compact cumulative list of exact findings needed for the final answer, including early findings, and what remains. Use at most " +
      room +
      " tokens. Empty text if nothing to preserve. Do not change or close the goal. Then resume the user's task."
    );
  }

  return checkpoint;
}
type Action = { action?: string; text?: unknown; goals?: unknown[]; id?: number };
function validateTitles(requested: unknown[], s: Session) {
  if (requested.some((v) => typeof v !== "string" || !v.trim() || v.length > 768))
    return "Invalid or oversized goal.";
  const titles = (requested as string[]).map((v) => v.trim());
  const seen = new Set(s.goals.map((e) => e.goal.goal.toLowerCase()));
  for (const value of titles) {
    if (seen.has(value.toLowerCase())) return "Duplicate objective. Existing goals are locked.";
    seen.add(value.toLowerCase());
  }

  return titles;
}
function actionHandlers(work: Work, allocation: Allocation) {
  const { s, multiple, goalBudget, footprint, source, users, latest, cancel, original } = work;
  const { current, stats } = allocation;
  const roster = () =>
    current()
      .map((e) => e.id + " " + e.goal.goal)
      .join("\n");
  function updateStats() {
    stats.active = !!current().length;
    stats.activeGoals = current().length;
    stats.goalTokens = footprint(current());
    stats.notes = current().some((e) => !!e.progress);
    stats.turn = current()[0]?.goal.turn;
    stats.suspended = s.goals.length - current().length;
  }

  function canCommit() {
    return !!latest.trim() && !cancel && s.completed !== source && original.at(-1)?.role === "user";
  }
  function commit(data: Action, text: string) {
    if (!multiple && s.goals.length)
      return "Existing objective locked. Continue the original task. If the user requested autonomous work and a tool can supply the next input, call it now.";
    const requested: unknown[] =
      Array.isArray(data.goals) && data.goals.length ? data.goals : [text];
    if (!multiple && requested.length > 1) return "One objective allowed. Keep one assignment.";
    if (requested.length === 1 && !requested[0]) return "No objective registered. Answer normally.";
    if (!canCommit()) return "No new assignment to commit.";

    const titles = validateTitles(requested, s);
    if (typeof titles === "string") return titles;
    const added = titles.map((title, i) => ({
      id: s.nextId + i,
      goal: Object.freeze({ goal: title, request: latest, turn: users.length, source }),
      progress: "",
      published: "",
      pinned: false,
    }));
    if (
      Buffer.byteLength(latest) > goalBudget * 16 ||
      s.goals.length > allocation.available ||
      footprint([...current(), ...added]) > goalBudget
    ) {
      stats.limited = true;
      return "Assignment exceeds working capacity. Nothing added. Keep original history; do not retry.";
    }
    s.goals.push(...added);
    allocation.resize(added.length);
    s.nextId += added.length;
    delete s.checkedAt;
    s.version++;
    updateStats();
    return multiple
      ? "Objectives locked. Open IDs and titles:\n" + roster() + "\nFollow the user's request."
      : "Objective locked. Now follow the user's request.";
  }

  function change(data: Action, text: string) {
    if (!current().length) return "No active objective.";
    const entry =
      data?.id == null && current().length === 1
        ? current()[0]
        : current().find((e) => e.id === data?.id);
    if (!entry) return "An open goal ID is required. No changes made.\n" + roster();
    if (data?.action === "complete") {
      clearGoal(s, source, entry.id);
      allocation.resize(-1);
      updateStats();
      return "Objective closed. Deliver the final answer now in the exact format the user requested. Include the accumulated results, without repeating the source material or adding commentary.";
    }
    if (data?.action !== "progress" || !text) return "Unknown operation.";
    const candidate = current().map((e) => (e === entry ? { ...e, progress: text } : e));
    if (text.length > goalBudget * 8 || footprint(candidate) > goalBudget)
      return "Progress too long. Consolidate it next turn.";
    s.checkedAt = s.cut;
    entry.progress = text;
    s.version++;
    updateStats();
    return "Progress saved for the next rollover. Continue the task. If the user requested autonomous work and a tool can supply the next input, call it now.";
  }

  return { commit, change, roster };
}
function isGoalAction(action: unknown): action is NonNullable<WorkingStats["action"]> {
  return action === "commit" || action === "complete" || action === "progress";
}
function actions(work: Work, allocation: Allocation, explicitProgress: boolean) {
  const { s, version, key, cancel, multiple } = work;
  const { current, stats } = allocation;
  const { commit, change, roster } = actionHandlers(work, allocation);
  function dispatch(data: Action) {
    const text = typeof data.text === "string" ? data.text.trim() : "";
    if (data.action !== "list" || !multiple) stats.calls++;

    if (isGoalAction(data.action)) stats.action = data.action;
    if (explicitProgress && data.action !== "progress")
      return "Progress was not saved. Report that accurately.";
    if (stats.checkpoint && (data.action !== "progress" || !text))
      return "Checkpoint skipped. Continue the task.";
    if (multiple && data.action === "list")
      return current().length ? "Open goals by ID:\n" + roster() : "No active objective.";

    return data.action === "commit" ? commit(data, text) : change(data, text);
  }
  function act(args: string) {
    if (cancel) return "Cancellation already processed.";
    if (stats.calls || s.version !== version || sessions.get(key) !== s)
      return "Already handled. Respond to the user.";
    let data: Action;
    try {
      data = JSON.parse(args) ?? {};
    } catch {
      return "Invalid operation.";
    }
    return dispatch(data);
  }
  return act;
}
export function workingContext(body: Body, opts: Options) {
  const work = workingState(body, opts);
  if (!work) return;
  const { s } = work;
  const capacity = allocation(work);
  const { decide, explicitProgress } = decision(work, capacity);
  const clean = transcriptFor(work, capacity);
  const { stats } = capacity;
  const project = projection(work, capacity);
  const checkpoint = progressCheckpoint(work, capacity);
  const act = actions(work, capacity, explicitProgress);
  return {
    clean,
    decide,
    checkpoint,
    project,
    act,
    stats,
    bind(chatKey?: string) {
      s.chatKey = chatKey;
    },
  };
}
export type WorkingContext = NonNullable<ReturnType<typeof workingContext>>;
