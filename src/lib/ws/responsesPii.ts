import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import {
  generateNonce,
  replacePiiTokens,
  transferToken,
  transferUnits,
  TOKEN_VAULT_LIMITS,
  type TokenVaultTransfer,
} from "../../../open-sse/utils/piiTokenVault.ts";
import { createDetokenizeProcessor } from "../pii/detokenizeProcessor";
import { createResponsesSseText } from "../responsesSseText";
import {
  contextFits,
  correlationOf,
  resultSchema,
  sameBinding,
  type WsBinding,
  type WsContext,
} from "./responsesPiiProtocol";

export { sameBinding, bindingSchema } from "./responsesPiiProtocol";

type Body = Record<string, unknown>;
type Pair = Readonly<TokenVaultTransfer["entries"][number]>;
type View = Readonly<{ parent: View | null; tokens: readonly string[]; nonce: string }>;
type Turn = {
  turnId: string;
  stream: string | null;
  response: string | null;
  view: View | null;
  lanes: ReturnType<typeof createResponsesSseText> | null;
  items: Set<string>;
  indexes: Set<number>;
  started: number;
  first: number | null;
  history: Body;
  added: View | null;
  reversible: boolean;
  /** Whether masking was on when this turn was prepared. */
  masked: boolean;
};

/** Returned by route() when a frame names a response this owner already finished;
 * the caller must drop it rather than forward it past the detokenizer. */
export const DROP_FRAME = Symbol("drop-frame");

export class PiiWsError extends Error {
  readonly code: string;
  constructor(capacity = false) {
    super(
      capacity
        ? "PII ownership capacity reached; reconnect required"
        : "PII request context invalid"
    );
    this.code = capacity ? "pii_ws_capacity" : "pii_ws_invalid_context";
  }
}
function check(condition: unknown): asserts condition {
  if (!condition) throw new PiiWsError();
}
function id(value: unknown) {
  if (typeof value !== "string" || !value) return null;
  if (value.length > 512) throw new PiiWsError(true);
  return value;
}
function object(value: unknown): Body | undefined {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Body) : undefined;
}
function checkIds(body: Body) {
  for (const key of ["previous_response_id", "response_id", "item_id", "stream_id", "id"])
    id(body[key]);
  for (const list of [body.input, body.output]) {
    if (Array.isArray(list)) for (const item of list) id(object(item)?.id);
  }
}

/** Each immutable node owns only the entries introduced by one successful prepare. */
class LineageStore {
  readonly entries = new Map<string, Pair>();
  readonly namespaces = new Set<string>();
  units = 0;

  reserve(draw: () => string) {
    for (let attempt = 0; attempt < 8; attempt++) {
      const nonce = draw();
      if (/^[A-Z]{8}$/.test(nonce) && !this.namespaces.has(nonce)) {
        this.namespaces.add(nonce);
        return nonce;
      }
    }
    throw new PiiWsError();
  }
  transfer(view: View | null): TokenVaultTransfer {
    const entries: Pair[] = [];
    for (let node = view; node; node = node.parent) {
      for (const token of node.tokens) {
        const entry = this.entries.get(token);
        check(entry);
        entries.push(entry);
      }
    }
    return { version: 1, entries };
  }
  adopt(
    context: Pick<WsContext, "nonce" | "remainingEntries" | "remainingUnits">,
    parent: View | null,
    transfer: TokenVaultTransfer
  ) {
    const inherited = new Map(
      this.transfer(parent).entries.map((pair) => [pair.token, pair.value])
    );
    const added: Pair[] = [];
    for (const pair of transfer.entries) {
      if (inherited.has(pair.token)) {
        check(inherited.get(pair.token) === pair.value);
        inherited.delete(pair.token);
      } else {
        check(
          !this.entries.has(pair.token) && transferToken.exec(pair.token)?.[2] === context.nonce
        );
        added.push(Object.freeze(pair));
      }
    }
    const units = transferUnits(added);
    check(
      !inherited.size && added.length <= context.remainingEntries && units <= context.remainingUnits
    );
    check(
      this.units + units <= TOKEN_VAULT_LIMITS.maxTotalBytes &&
        this.entries.size + added.length <= TOKEN_VAULT_LIMITS.maxEntries
    );
    if (!added.length) {
      this.namespaces.delete(context.nonce);
      return parent;
    }
    for (const pair of added) this.entries.set(pair.token, pair);
    this.units += units;
    return Object.freeze({
      parent,
      nonce: context.nonce,
      tokens: Object.freeze(added.map((pair) => pair.token)),
    });
  }
  resolve(view: View | null, token: string) {
    const pair = this.entries.get(token);
    if (!pair) return;
    for (let node = view; node; node = node.parent) {
      if (node.tokens.includes(token)) return pair.value;
    }
  }
  discard(view: View) {
    for (const token of view.tokens) {
      const pair = this.entries.get(token);
      if (pair) this.units -= Buffer.byteLength(pair.value, "utf8");
      this.entries.delete(token);
    }
    this.namespaces.delete(view.nonce);
  }
  clear() {
    this.entries.clear();
    this.namespaces.clear();
    this.units = 0;
  }
}

function output(store: LineageStore, view: View | null) {
  const swap = createDetokenizeProcessor(
    {
      replaceTokens(text, mode = "raw") {
        return replacePiiTokens(text, mode, (token) => store.resolve(view, token));
      },
    },
    { pruneEmptyBuffers: true }
  );
  return createResponsesSseText(swap.processor, {
    processToolArgs: true,
    buffered: (key) => swap.store.buffers.has(key),
    release: (key) => swap.store.buffers.delete(key),
  });
}

type Projection = Partial<Record<"body" | "payload" | "flat", Body>>;
function splitCreate(frame: Body) {
  checkIds(frame);
  const flat = { ...frame };
  delete flat.type;
  const projections: Projection = {};
  let selected: "response" | "body" | "payload" | "flat" = "flat";
  let response = flat;
  for (const key of ["response", "body", "payload"] as const) {
    const body = object(frame[key]);
    if (!body) continue;
    checkIds(body);
    delete flat[key];
    if (selected === "flat") {
      selected = key;
      response = body;
    } else if (key !== "response") projections[key] = body;
  }
  if (selected !== "flat" && Object.keys(flat).length) projections.flat = flat;
  return { response, projections, selected };
}

type Pending = {
  turnId: string;
  stream: string | null;
  started: number;
  parent: View | null;
  selected: ReturnType<typeof splitCreate>["selected"];
  expected: string[];
  correlation: ReturnType<typeof correlationOf>;
  remainingEntries: number;
  remainingUnits: number;
};

/** One instance per authenticated upgrade. Never use the connection union for lookup. */
export class ResponseOwner {
  private readonly ownerId = randomUUID();
  private generation = 1;
  private epoch = 0;
  private readonly store = new LineageStore();
  private readonly anchors = new Map<string, View | null>();
  private readonly turns = new Set<Turn>();
  private pending: Pending | null = null;
  private closed = false;
  private readonly draw: () => string;
  constructor(draw: () => string = generateNonce) {
    this.draw = draw;
  }

  private room(extra: number) {
    let aliases = extra;
    if (this.pending?.stream) aliases++;
    for (const t of this.turns) aliases += t.items.size + t.indexes.size + Number(!!t.stream);
    if (aliases > 1024) throw new PiiWsError(true);
  }

  begin(frame: Body, binding: WsBinding | null) {
    check(!this.closed && !this.pending && frame.type === "response.create");
    const { response, projections, selected } = splitCreate(frame);
    const parentId = id(response.previous_response_id);
    // An anchored turn whose view is null is a known lineage with nothing to
    // resolve; only a genuinely unknown id is a continuation we cannot serve.
    const anchored = parentId !== null && this.anchors.has(parentId);
    const parent = anchored ? (this.anchors.get(parentId) ?? null) : null;
    // Continuing an unknown lineage would let the provider echo tokens this
    // owner can no longer resolve. With an empty store there is nothing to leak,
    // and refusing would break every multi-turn session without a reversible
    // vault (masking off, or reversible vault disabled).
    if (parentId && !anchored && this.store.entries.size > 0) throw new PiiWsError();
    const stream = id(response.stream_id) ?? id(frame.stream_id);
    if (stream && [...this.turns].some((t) => t.stream === stream)) throw new PiiWsError();
    if (this.turns.size >= 32) throw new PiiWsError(true);
    this.room(Number(!!stream));
    const piiContext: WsContext = {
      version: 1,
      ownerId: this.ownerId,
      generation: this.generation,
      epoch: this.epoch,
      turnId: randomUUID(),
      parentId,
      nonce: this.store.reserve(this.draw),
      binding,
      principal: binding?.principal ?? null,
      transfer: this.store.transfer(parent),
      remainingEntries: TOKEN_VAULT_LIMITS.maxEntries - this.store.entries.size,
      remainingUnits: TOKEN_VAULT_LIMITS.maxTotalBytes - this.store.units,
    };
    check(contextFits(piiContext));
    this.pending = {
      turnId: piiContext.turnId,
      stream,
      started: Date.now(),
      parent,
      selected,
      expected: Object.keys(projections).sort(),
      correlation: correlationOf(piiContext),
      remainingEntries: piiContext.remainingEntries,
      remainingUnits: piiContext.remainingUnits,
    };
    return { response, projections, piiContext };
  }

  /** Drop the pending prepare when the server answered without a PII result. */
  abandon() {
    this.pending = null;
  }

  /** Track timing and usage for a fresh unbound turn when masking is off. */
  trackUnmasked(clientRequest: Body, reply: Body) {
    const pending = this.pending;
    check(!this.closed && pending && this.epoch === pending.correlation.epoch);
    this.pending = null;
    this.turns.add({
      turnId: pending.turnId,
      stream: pending.stream,
      response: null,
      view: null,
      added: null,
      reversible: false,
      masked: false,
      lanes: null,
      items: new Set(),
      indexes: new Set(),
      started: pending.started,
      first: null,
      history: Object.freeze({
        clientRequest,
        providerRequest: object(reply.response),
        connectionId: reply.connectionId,
        upstreamUrl: reply.upstreamUrl,
        provider: reply.provider,
        model: reply.model,
        requestedModel: clientRequest.model,
        reasoningRouting: reply.reasoningRouting,
        serviceTier: clientRequest.service_tier ?? clientRequest.serviceTier,
      }),
    });
  }

  adopt(reply: Body, binding: WsBinding) {
    const pending = this.pending;
    check(!this.closed && pending && this.epoch === pending.correlation.epoch);
    const result = verifyReply(reply, binding, pending, this.ownerId, this.generation);
    const prepared = object(reply.response) as Body;
    const frame = buildFrame(pending, result, prepared);
    const { view, drain } = this.adoptView(result, pending);
    const turn = buildTurn(this.store, pending, binding, reply, result, prepared, view);
    this.pending = null;
    this.turns.add(turn);
    return { frame, drain };
  }

  /** Adopt the prepared lineage, or retire the token state when it is not reversible. */
  private adoptView(result: ReplyResult, pending: Pending): { view: View | null; drain: Body[] } {
    if (!result.reversible) {
      check(!result.entries);
      this.retireTokens();
      return { view: null, drain: [] };
    }
    check(result.enabled);
    const view = this.store.adopt(
      { ...pending, nonce: result.nonce },
      pending.parent,
      result.transfer
    );
    return { view, drain: [] };
  }

  /** Record only timing for an unlabelled delta on a lone plain turn. */
  private trackUnlabelledOutput(frame: FrameIds, terminal: boolean, carriesOutput: boolean) {
    if (
      !carriesOutput ||
      terminal ||
      frame.rid ||
      frame.item ||
      frame.stream ||
      this.turns.size !== 1
    ) {
      return;
    }
    const only = this.turns.values().next().value;
    if (only && !isMaskedTurn(only)) only.first ??= Date.now();
  }

  /** Attribute the event before advancing any buffer, clock or identifier. */
  route(event: Body, terminal: boolean, success: boolean, carriesOutput: boolean) {
    const frame = readFrameIds(event);
    // Ids that disagree cannot be attributed; with a masked turn live the frame could be its.
    if (!frame) return this.hasMaskedTurn() ? DROP_FRAME : null;
    if (this.closed) return null;
    // Any frame naming a response this owner already finished is dropped, whatever
    // its type: forwarding it raw would skip the detokenizer, and nothing more for
    // that response is expected to reach the client.
    if (frame.rid && this.anchors.has(frame.rid)) return DROP_FRAME;
    const turn =
      this.attribute(frame, event.type === "response.created", terminal) ??
      this.unscopedTerminal(frame, terminal);
    if (!turn) return this.unattributed(frame, terminal, carriesOutput);
    if (!this.accepts(event, frame, turn)) {
      return this.unaccepted(event, frame, turn, terminal, success);
    }
    this.track(turn, frame, carriesOutput);
    const tails = terminal ? drainTurn(turn) : [];
    const downstream = this.transform(event, frame.response, turn, terminal, tails);
    if (terminal) this.finish(turn, success);
    return { messages: [...tails, downstream], history: terminal ? turnHistory(turn) : null };
  }

  /** A frame no live turn owns: dropped when it names a masked turn, otherwise raw. */
  private unattributed(frame: FrameIds, terminal: boolean, carriesOutput: boolean) {
    if (this.touchesMaskedTurn(frame, null)) return DROP_FRAME;
    this.trackUnlabelledOutput(frame, terminal, carriesOutput);
    return null;
  }

  /**
   * The frame is this turn's but cannot be routed through its lanes: forwarding it would
   * skip the detokenizer, so it is dropped like a late echo. When no turn the frame touches
   * was masked there is nothing to detokenize: it passes through unchanged, and a terminal
   * still closes its turn.
   */
  private unaccepted(
    event: Body,
    frame: FrameIds,
    turn: Turn,
    terminal: boolean,
    success: boolean
  ) {
    if (this.touchesMaskedTurn(frame, turn)) return DROP_FRAME;
    if (!terminal) return null;
    this.finish(turn, success);
    return { messages: [event], history: turnHistory(turn) };
  }

  private hasMaskedTurn(): boolean {
    return [...this.turns].some(isMaskedTurn);
  }

  /** Which live turn, if any, this frame belongs to. */
  private attribute(frame: FrameIds, created: boolean, terminal: boolean): Turn | null {
    const live = [...this.turns];
    const streams = frame.stream ? live.filter((t) => t.stream === frame.stream) : null;
    if (streams && streams.length !== 1) return null;
    const byStream = streams?.[0];
    const byResponse = frame.rid ? live.find((t) => t.response === frame.rid) : undefined;
    const byItem = frame.item ? live.find((t) => t.items.has(frame.item)) : undefined;
    // Legacy unmasked providers may reply with only a terminal frame. This is accounting only;
    // never infer a masked turn's identity without its normal response.created correlation.
    const opensLegacyTurn = terminal && isLoneUnmaskedTurn(live);
    const opensTurn = created || opensLegacyTurn;
    const turn = byResponse ?? byItem ?? byStream ?? loneTurn(live, frame, opensTurn);
    if (!turn) return null;
    if (conflicts(turn, byItem, byStream)) return null;
    return admitsResponse(frame, turn, byResponse, opensTurn) ? turn : null;
  }

  /**
   * A terminal naming no response, item or stream (a bare upstream `error`) settles the
   * only live turn; left live, that turn would keep the next response.created from
   * binding. With several live turns the owner cannot tell which one failed.
   */
  private unscopedTerminal(frame: FrameIds, terminal: boolean): Turn | null {
    if (!terminal || frame.rid || frame.item || frame.stream || !this.turns.size) return null;
    const live = [...this.turns];
    if (live.length === 1) return live[0];
    if (live.some(isMaskedTurn)) throw new PiiWsError();
    // No live turn was masked. The error settles the newest turn still waiting for its id,
    // as the single-request path records it against the latest request. Older waiting turns
    // are retired so the next turn can bind; turns that already have an id keep their own.
    const waiting = live.filter((t) => !t.response);
    const newest = waiting.at(-1);
    for (const t of waiting) if (t !== newest) this.finish(t, false);
    return newest ?? null;
  }

  /** Whether the frame's turn, or a turn owning a response or item it names, was masked. */
  private touchesMaskedTurn(frame: FrameIds, turn: Turn | null): boolean {
    const cited = new Set<string>();
    if (frame.item) cited.add(frame.item);
    if (Array.isArray(frame.response.output)) {
      for (const value of frame.response.output) {
        const key = id(object(value)?.id);
        if (key) cited.add(key);
      }
    }
    return [...this.turns].some(
      (t) =>
        isMaskedTurn(t) &&
        (t === turn ||
          (frame.rid !== null && t.response === frame.rid) ||
          [...cited].some((key) => t.items.has(key)))
    );
  }

  /** Identity and per-turn uniqueness the lane transform depends on. */
  private accepts(event: Body, frame: FrameIds, turn: Turn): boolean {
    if (turn.lanes && !turn.lanes.acceptsIdentity(event)) return false;
    if (!Array.isArray(frame.response.output)) return true;
    return frame.response.output.every((value) => {
      const key = id(object(value)?.id);
      return !key || ![...this.turns].some((t) => t !== turn && t.items.has(key));
    });
  }

  private track(turn: Turn, frame: FrameIds, carriesOutput: boolean) {
    this.room(
      Number(!!frame.item && !turn.items.has(frame.item)) +
        Number(typeof frame.index === "number" && !turn.indexes.has(frame.index))
    );
    if (frame.rid) turn.response = frame.rid;
    if (frame.item) turn.items.add(frame.item);
    if (typeof frame.index === "number") turn.indexes.add(frame.index);
    if (carriesOutput) turn.first ??= Date.now();
  }

  /** Pass the frame through the turn's lane transform, collecting held tails. */
  private transform(
    event: Body,
    response: Body,
    turn: Turn,
    terminal: boolean,
    tails: Body[]
  ): Body {
    const downstream = structuredClone(event);
    if (!turn.lanes) return downstream;
    const originalType = downstream.type;
    if (terminal && response.output && originalType !== "response.completed")
      downstream.type = "response.done";
    const flushed = turn.lanes.transform(downstream);
    if (originalType === undefined) delete downstream.type;
    else downstream.type = originalType;
    tails.push(...flushed.map((tail) => withIdentity(turn, tail)));
    return downstream;
  }

  /** Retire a finished turn: anchor its response and release what cannot be resolved. */
  private finish(turn: Turn, success: boolean) {
    this.turns.delete(turn);
    // Anchor every response this turn reported, failed ones included, so a
    // duplicate or late frame is recognised and dropped instead of bypassing the
    // detokenizer. A null view means the turn left nothing to resolve.
    if (turn.response) {
      // Anchors only answer "duplicate frame?" and "known lineage?" for recent
      // turns, so evict the oldest instead of letting a long session refuse to
      // start new turns once the bound is reached.
      while (this.anchors.size >= 1024) {
        const oldest = this.anchors.keys().next().value;
        if (oldest === undefined) break;
        this.anchors.delete(oldest);
      }
      this.anchors.set(turn.response, success && turn.reversible ? turn.view : null);
    }
    // Minted entries are discarded unless a view will hold them: a failed turn,
    // or a success that reported no id (client-supplied stream_id) and so cannot
    // be anchored. A non-reversible turn never adopts, so it has nothing to keep.
    if (!(success && turn.response) && turn.added) this.store.discard(turn.added);
  }

  /**
   * A plain prepare ends the reversible lineage: finished responses stay anchored, so
   * duplicates are still dropped, but continuing one resolves nothing. Turns still
   * streaming keep their routing, call history and the entries their own view needs.
   */
  private retireTokens() {
    const live = new Set<View>();
    for (const turn of this.turns) {
      for (let node = turn.view; node; node = node.parent) live.add(node);
    }
    const stale = new Set<View>();
    for (const [response, view] of this.anchors) {
      for (let node = view; node; node = node.parent) if (!live.has(node)) stale.add(node);
      if (view) this.anchors.set(response, null);
    }
    for (const node of stale) this.store.discard(node);
  }
  close() {
    this.closed = true;
    this.generation++;
    this.pending = null;
    this.turns.clear();
    this.anchors.clear();
    this.store.clear();
  }
}

type ReplyResult = ReturnType<typeof resultSchema.parse>;

/** Everything the owner must agree with before it accepts a prepared reply. */
function verifyReply(
  reply: Body,
  binding: WsBinding,
  pending: Pending,
  ownerId: string,
  generation: number
): ReplyResult {
  const parsed = resultSchema.safeParse(reply.piiResult);
  check(parsed.success);
  const result = parsed.data;
  for (const [field, value] of Object.entries(pending.correlation)) {
    check(Reflect.get(result, field) === value);
  }
  const bound =
    sameBinding(result.binding, binding) &&
    result.principal === binding.principal &&
    binding.ownerId === ownerId &&
    binding.generation === generation &&
    reply.connectionId === binding.connectionId &&
    reply.leaseId === binding.leaseId &&
    reply.provider === binding.provider &&
    reply.upstreamUrl === binding.upstreamUrl;
  check(bound);
  check(
    result.entries === result.transfer.entries.length &&
      result.units === transferUnits(result.transfer.entries)
  );
  check(isDeepStrictEqual(Object.keys(result.projections).sort(), pending.expected));
  check(object(reply.response));
  return result;
}

/** Rebuild the provider frame the client asked for, around the prepared body. */
function buildFrame(pending: Pending, result: ReplyResult, prepared: Body): Body {
  const { body, payload, flat } = result.projections;
  const frame: Body = { ...flat, type: "response.create" };
  if (body) frame.body = body;
  if (payload) frame.payload = payload;
  if (pending.selected === "flat") Object.assign(frame, prepared, { type: "response.create" });
  else frame[pending.selected] = prepared;
  return frame;
}

function buildTurn(
  store: LineageStore,
  pending: Pending,
  binding: WsBinding,
  reply: Body,
  result: ReplyResult,
  prepared: Body,
  view: View | null
): Turn {
  const clientRequest = result.clientRequest;
  return {
    turnId: pending.turnId,
    stream: pending.stream,
    response: null,
    view,
    added: view !== pending.parent ? view : null,
    reversible: result.reversible,
    masked: result.enabled,
    lanes: result.reversible ? output(store, view) : null,
    items: new Set(),
    indexes: new Set(),
    started: pending.started,
    first: null,
    history: Object.freeze({
      clientRequest,
      providerRequest: prepared,
      connectionId: binding.connectionId,
      upstreamUrl: binding.upstreamUrl,
      provider: binding.provider,
      model: reply.model,
      requestedModel: clientRequest.model,
      reasoningRouting: reply.reasoningRouting,
      serviceTier: clientRequest.service_tier ?? clientRequest.serviceTier,
    }),
  };
}

function turnHistory(turn: Turn) {
  return { turnId: turn.turnId, started: turn.started, first: turn.first, ...turn.history };
}

function isMaskedTurn(turn: Turn): boolean {
  return turn.masked || turn.lanes !== null;
}

function isLoneUnmaskedTurn(live: readonly Turn[]): boolean {
  return live.length === 1 && !isMaskedTurn(live[0]);
}

function conflicts(turn: Turn, byItem?: Turn, byStream?: Turn): boolean {
  return Boolean((byItem && byItem !== turn) || (byStream && byStream !== turn));
}

/** A frame naming a response is accepted only by that response's turn, or by one it opens. */
function admitsResponse(
  frame: FrameIds,
  turn: Turn,
  byResponse: Turn | undefined,
  created: boolean
): boolean {
  if (!frame.rid || byResponse) return true;
  return created && !turn.response;
}

/** The single turn still waiting for its response id, when a created frame can only mean it. */
function loneTurn(live: Turn[], frame: FrameIds, created: boolean): Turn | undefined {
  if (!created || frame.item) return undefined;
  const pending = live.filter((t) => !t.response);
  return pending.length === 1 ? pending[0] : undefined;
}

type FrameIds = {
  response: Body;
  rid: string | null;
  item: string | null;
  stream: string | null;
  index: unknown;
};

/** A declared id and the one carried in the payload must agree, and be strings. */
function idsAgree(declared: unknown, carried: unknown): boolean {
  if (declared != null && !id(declared)) return false;
  if (carried != null && !id(carried)) return false;
  return !(declared && carried && declared !== carried);
}

function validIndex(index: unknown): boolean {
  return (
    index === undefined || (typeof index === "number" && Number.isSafeInteger(index) && index >= 0)
  );
}

/** Validate the identifier fields of a frame once, before touching any state. */
function readFrameIds(event: Body): FrameIds | null {
  checkIds(event);
  const response = object(event.response) ?? {};
  checkIds(response);
  if (!idsAgree(event.response_id, response.id)) return null;
  if (!idsAgree(event.item_id, object(event.item)?.id)) return null;
  if (!idsAgree(event.stream_id, response.stream_id)) return null;
  const index = event.output_index;
  if (!validIndex(index)) return null;
  return {
    response,
    rid: id(event.response_id) ?? id(response.id),
    item: id(event.item_id) ?? id(object(event.item)?.id),
    stream: id(event.stream_id) ?? id(response.stream_id),
    index,
  };
}

function withIdentity(turn: Turn, tail: Body) {
  return {
    ...tail,
    ...(turn.response ? { response_id: turn.response } : {}),
    ...(turn.stream ? { stream_id: turn.stream } : {}),
  };
}
function drainTurn(turn: Turn) {
  return turn.lanes?.drain().map((tail) => withIdentity(turn, tail)) ?? [];
}
