/**
 * Dedicated PII exact response cache — single-process, non-streaming vertical slice.
 *
 * Design: docs/design/2026-12-15-pii-exact-response-cache-v2.md (v2.6, frozen).
 * Default OFF. Masked turns never enter the semantic/vector path; they use this
 * dedicated, caller-and-contract-bound, generation-scoped exact cache instead.
 *
 * Contract highlights implemented here:
 *  - Privacy classification happens BEFORE any response-cache read (idempotency,
 *    legacy exact, semantic/vector) and is shared by the read and write sides.
 *  - Replay permission is separate from the execution lock: disabling replay must
 *    NOT null the idempotency key (which would kill the turn execution lock).
 *  - Dedicated, versioned key binds a keyed fingerprint of the pre-redaction
 *    effective input + the masked effective request + caller/auth scope + response
 *    contract + policy/vault version + the current cache generation.
 *  - Generation: only a COMMITTED off+new-generation transaction revokes across
 *    restart; generation is captured at admission for write-back discard, and the
 *    READ side re-checks the CURRENT generation at lookup time.
 *  - Write object: the policy-approved, pre-client-restore masked copy, whitelisted
 *    fields only, and only when every reversible token was minted by THIS request's
 *    inbound processing (frozen inbound token set). Never persists mappings.
 *  - Read: restore message.content on a copy with the CURRENT request vault; missing
 *    mapping or any unresolved token => miss (no send, no hit count, no mutation).
 */
import { createHmac } from "node:crypto";
import { z } from "zod";
import {
  getActiveRequestTokenVault,
  isDeterministicPiiModeActive,
  PII_TOKEN_PATTERN,
  type RequestTokenVault,
} from "../../utils/piiTokenVault.ts";

export const PII_EXACT_CACHE_VERSION = "pii-exact-v1";

/** A persisted cache entry: whitelisted masked fields only, never raw values or mappings. */
export interface PiiCacheEntry {
  version: string;
  generation: number;
  /**
   * Masked, policy-approved response copy (pre client-restore), whitelisted client-facing
   * fields only — never the whole upstream object. Carries the full Chat Completions shape so a
   * cache hit returns a complete response (id/object/created/model/choices/usage), not just
   * choices. Raw values and vault mappings are never stored.
   */
  response: {
    id?: string;
    object?: string;
    created?: number;
    model?: string;
    choices: Array<{
      index: number;
      message: { role: string; content: string };
      finish_reason: string;
    }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
  };
  /** Tokens the cache asserts were all minted inbound by the originating request. */
  inboundTokens: string[];
  createdAt: number;
}

export interface PiiCacheKeyInput {
  /** HMAC key for the pre-redaction fingerprint (never stored). */
  fingerprintSecret: string;
  /** Pre-redaction effective input (canonical JSON string). */
  preRedactionCanonical: string;
  /** Masked effective request (canonical JSON string). */
  maskedCanonical: string;
  /** Authenticated caller id; shared keys must pass a trusted caller identity. */
  callerId: string | null;
  /** Authorization scope actually granted to this caller. */
  authScope: string;
  /** Response contract (endpoint + output shape). */
  responseContract: string;
  /** Policy + vault version identifier (explicit, non-reused). */
  policyVersion: string;
}

export function isPiiExactCacheEnabled(): boolean {
  return process.env.PII_RESPONSE_CACHE_ENABLED === "1";
}

/**
 * Classify the request BEFORE any response-cache read. A request is "masked" for
 * this feature only when deterministic surrogates are actually in effect AND the
 * request minted reversible tokens. Irreversible downgrade / unknown => bypass all
 * response caches (idempotency, legacy exact, semantic/vector) but keep the lock.
 */
export type PiiCacheAdmission =
  { kind: "not-masked" } | { kind: "bypass-all" } | { kind: "eligible"; generation: number };

export function classifyPiiRequest(args: {
  piiTokensMinted: boolean;
  reversibleTokensPresent: boolean;
  irreversibleDowngrade: boolean;
  generation: number;
}): PiiCacheAdmission {
  if (args.irreversibleDowngrade) return { kind: "bypass-all" };
  if (!args.piiTokensMinted) return { kind: "not-masked" };
  // Masked for this feature requires deterministic surrogates actually active.
  if (!isDeterministicPiiModeActive()) return { kind: "bypass-all" };
  if (!args.reversibleTokensPresent) return { kind: "bypass-all" };
  if (!isPiiExactCacheEnabled()) return { kind: "bypass-all" };
  return { kind: "eligible", generation: args.generation };
}

/** Build the dedicated, versioned cache key. Returns null when any required input is missing. */
export function buildPiiCacheKey(input: PiiCacheKeyInput, generation: number): string | null {
  if (!input.callerId) return null; // shared key without trusted caller identity => not eligible
  if (!input.fingerprintSecret || !input.policyVersion) return null;
  if (!input.authScope || !input.responseContract || !input.preRedactionCanonical) return null;
  // A tuple preserves field boundaries even when an identity contains a delimiter.
  const digest = createHmac("sha256", input.fingerprintSecret)
    .update(
      JSON.stringify([
        PII_EXACT_CACHE_VERSION,
        generation,
        input.callerId,
        input.authScope,
        input.responseContract,
        input.policyVersion,
        input.preRedactionCanonical,
        input.maskedCanonical,
      ])
    )
    .digest("hex");
  return `${PII_EXACT_CACHE_VERSION}:${digest}`;
}

// Per process: at most 16 MiB serialized payload, with a five-minute replay window.
export class PiiExactCache {
  #store = new Map<string, PiiCacheEntry>();
  #generation = 1;
  readonly #maxEntries: number;
  readonly #maxEntryBytes: number;
  readonly #ttlMs: number;
  readonly #now: () => number;
  hits = 0;

  constructor({
    maxEntries = 256,
    maxEntryBytes = 64 * 1024,
    ttlMs = 300_000,
    now = Date.now,
  } = {}) {
    if (![maxEntries, maxEntryBytes, ttlMs].every((n) => Number.isSafeInteger(n) && n > 0)) {
      throw new RangeError("Invalid cache limits");
    }
    this.#maxEntries = maxEntries;
    this.#maxEntryBytes = maxEntryBytes;
    this.#ttlMs = ttlMs;
    this.#now = now;
  }

  get generation(): number {
    return this.#generation;
  }

  commitShutdownAndReopen(): void {
    this.#generation++;
    this.#store.clear();
  }

  #current(key: string) {
    const entry = this.#store.get(key);
    if (!entry) return;
    const age = this.#now() - entry.createdAt;
    if (age < 0 || age >= this.#ttlMs) {
      this.#store.delete(key);
      return;
    }
    return entry;
  }

  has(key: string): boolean {
    return this.#current(key) !== undefined;
  }

  store(
    key: string,
    admissionGeneration: number,
    entry: Omit<PiiCacheEntry, "version" | "generation" | "createdAt">
  ): boolean {
    if (admissionGeneration !== this.#generation) return false;
    if (Buffer.byteLength(key) + Buffer.byteLength(JSON.stringify(entry)) > this.#maxEntryBytes)
      return false;
    this.#store.delete(key);
    if (this.#store.size >= this.#maxEntries) {
      const oldest = this.#store.keys().next();
      if (!oldest.done) this.#store.delete(oldest.value);
    }
    this.#store.set(key, {
      ...structuredClone(entry),
      version: PII_EXACT_CACHE_VERSION,
      generation: admissionGeneration,
      createdAt: this.#now(),
    });
    return true;
  }

  #read(key: string, vault: RequestTokenVault) {
    const entry = this.#current(key);
    if (
      entry &&
      entry.generation === this.#generation &&
      entry.version === PII_EXACT_CACHE_VERSION
    ) {
      const content = entry.response.choices[0]?.message.content;
      if (
        entry.response.choices.length === 1 &&
        typeof content === "string" &&
        allTokensInbound(content, new Set(entry.inboundTokens))
      ) {
        const text = restoreContent(content, vault);
        if (text !== null) {
          this.hits++;
          return { text, response: entry.response };
        }
      }
    }
    return null;
  }

  lookup(
    key: string,
    vault: RequestTokenVault
  ): { status: "hit"; text: string } | { status: "miss" } {
    const hit = this.#read(key, vault);
    return hit ? { status: "hit", text: hit.text } : { status: "miss" };
  }

  lookupMasked(key: string, vault: RequestTokenVault): PiiCacheEntry["response"] | null {
    const hit = this.#read(key, vault);
    return hit ? structuredClone(hit.response) : null;
  }
}

/**
 * Inbound token attribution: freeze the set of tokens minted by THIS request's inbound
 * processing, and require every reversible token in the cached payload to belong to it.
 * Never use vault.resolve() success at response end as proof of origin.
 */
export function freezeInboundTokens(vault: RequestTokenVault | undefined): Set<string> {
  // Capture the tokens the vault minted during inbound processing, NOW, at inbound
  // completion. The cache later requires every reversible token in a cached payload to
  // belong to this frozen set; values are never read or stored.
  return new Set<string>(vault?.mintedTokens() ?? []);
}

/** Verify every reversible token in `content` belongs to the frozen inbound set. */
export function allTokensInbound(content: string, inbound: Set<string>): boolean {
  const matches = content.match(PII_TOKEN_PATTERN);
  if (!matches) return true; // no tokens at all is fine (caller decides eligibility)
  return matches.every((t) => inbound.has(t));
}

/**
 * Restore message.content as plain text on a copy with the current vault. Returns null
 * when any token is unresolved (missing mapping) — caller treats that as a miss and must
 * not send, count a hit, or mutate the stored entry.
 */
export function restoreContent(content: string, vault: RequestTokenVault): string | null {
  if (!content.includes("<<PII_")) return content;
  let unresolved = false;
  const out = content.replace(PII_TOKEN_PATTERN, (token) => {
    const value = vault.resolve(token);
    if (value === undefined) {
      unresolved = true;
      return token;
    }
    return value;
  });
  return unresolved ? null : out;
}

export { getActiveRequestTokenVault };

// Bind the complete input before pre-call masking. Only a keyed digest survives;
// neither the log copy nor a later masked body can substitute for this step.
export interface PiiCacheHostPolicy {
  version(): string | null;
  credentialRedactionEnabled(): Promise<boolean>;
  isSensitiveIdentifier(value: string): boolean;
  isTruncatedCompletion(value: unknown): boolean;
  requiresExclusiveLease(key: { scopes?: readonly string[] | null } | null | undefined): boolean;
}

type CacheGuardrailResult = {
  guardrail: string;
  stage: string;
  skipped?: boolean;
  blocked?: boolean;
  modified?: boolean;
  error?: unknown;
};

const inputFingerprints = new WeakMap<RequestTokenVault, string>();
const hostPolicyByVault = new WeakMap<RequestTokenVault, PiiCacheHostPolicy>();

function currentHostPolicy(): PiiCacheHostPolicy | undefined {
  const vault = getActiveRequestTokenVault();
  return vault ? hostPolicyByVault.get(vault) : undefined;
}

export function piiCacheLeasePolicyMatches(
  key: { scopes?: readonly string[] | null } | null | undefined,
  managesLease: boolean
): boolean {
  return currentHostPolicy()?.requiresExclusiveLease(key) === managesLease;
}

export function capturePiiCacheInput(body: unknown, policy: PiiCacheHostPolicy): void {
  const vault = getActiveRequestTokenVault();
  if (!vault) return;
  inputFingerprints.delete(vault);
  hostPolicyByVault.delete(vault);
  piiCacheContextByVault.delete(vault);
  const secret = process.env.PII_TOKEN_SECRET;
  if (!secret || !isPiiExactCacheEnabled() || !isDeterministicPiiModeActive() || !body) return;
  const digest = createHmac("sha256", secret)
    .update("pii-exact:inbound:v1:")
    .update(JSON.stringify(body))
    .digest("hex");
  inputFingerprints.set(vault, digest);
  hostPolicyByVault.set(vault, policy);
}

/**
 * This slice does not replay current post-call hooks. A configured credential
 * masker, or an unreadable settings snapshot, must keep the request on the live path.
 */
export async function piiExactCacheAllowsCurrentOutputPolicy(): Promise<boolean> {
  try {
    return (await currentHostPolicy()?.credentialRedactionEnabled()) === false;
  } catch {
    return false;
  }
}

export function piiCacheHeaderContext(headers: Record<string, string> | null | undefined): string {
  // Do not log/store this string. It is consumed only by the keyed digest.
  return JSON.stringify(
    Object.entries(headers ?? {})
      .map(([name, value], i) => [name.toLowerCase(), value, i] as const)
      .sort(([left, , l], [right, , r]) => (left < right ? -1 : left > right ? 1 : l - r))
      .map(([name, value]) => [name, value])
  );
}

function currentPiiPolicy(): string | null {
  try {
    const version = currentHostPolicy()?.version();
    return version ? JSON.stringify([PII_EXACT_CACHE_VERSION, version]) : null;
  } catch {
    // A rules lookup failure cannot establish compatibility with any cached answer.
    return null;
  }
}

/**
 * Single-process backend instance. The vertical slice is explicitly single-process; this
 * module-level singleton is the whole persistence boundary. Multi-node deployments are out
 * of scope and must not enable the feature.
 */
let sharedCache: PiiExactCache | null = null;
export function getSharedPiiExactCache(): PiiExactCache {
  sharedCache ??= new PiiExactCache();
  return sharedCache;
}

/**
 * Request-scoped context for the dedicated cache, captured at the read point (after request
 * masking completes) and consumed at the write point. Keyed by the request's vault (which is
 * already request-scoped and disposed at request end), so the god-file does not have to thread
 * it through dozens of extracted-module parameters or wrap the rest of the flow in a callback.
 * `inboundTokens` is the set frozen at inbound completion; the write side requires every
 * reversible token in the response to belong to it.
 */
export interface PiiCacheRequestContext {
  key: string;
  generation: number;
  inboundTokens: Set<string>;
  policyVersion: string;
}
const piiCacheContextByVault = new WeakMap<RequestTokenVault, PiiCacheRequestContext>();

// A retry, follow-up, or account change cannot fill a previous attempt's slot.
export function discardPiiCacheWrite(): void {
  const vault = getActiveRequestTokenVault();
  if (vault) piiCacheContextByVault.delete(vault);
}

export function setPiiCacheContext(vault: RequestTokenVault, ctx: PiiCacheRequestContext): void {
  piiCacheContextByVault.set(vault, ctx);
}
export function getPiiCacheContext(
  vault: RequestTokenVault | undefined
): PiiCacheRequestContext | undefined {
  return vault ? piiCacheContextByVault.get(vault) : undefined;
}

/**
 * Read-side integration for the vertical slice (non-streaming, single-choice text Chat
 * Completions). Returns `{ success, response }` — the SAME shape as a semantic-cache hit and the
 * normal upstream path, because chat.ts destructures `result.success` / `result.response`. The
 * response carries the MASKED body (the single exit detokenizes it). Returns null to fall through.
 * On eligibility, also records the request-scoped context (key + generation + frozen inbound set)
 * for the write. Masked-but-not-eligible requests return null AND must skip every other cache.
 */
type PiiCacheReadArgs = {
  stream: boolean;
  piiTokensMinted: boolean;
  maskedBody: unknown;
  callerId: string | null;
  provider: string;
  model: string;
  endpoint: string;
  connectionId: string | null;
  headerContext?: readonly [string, string];
  lease: { leaseOwnerId: string; generation: number } | null;
};

function readCacheIdentity(args: PiiCacheReadArgs, vault: RequestTokenVault) {
  if (args.stream || !args.piiTokensMinted || !args.connectionId || !args.callerId) return null;
  const fingerprint = inputFingerprints.get(vault);
  if (!fingerprint || !vault.matchesDeterministicPolicy) return null;
  const policyVersion = currentPiiPolicy();
  if (!policyVersion) return null;
  return { fingerprint, policyVersion, callerId: args.callerId };
}

export function attemptPiiCacheRead(
  args: PiiCacheReadArgs
): { success: true; response: Response; maskedResponse: PiiCacheEntry["response"] } | null {
  const vault = getActiveRequestTokenVault();
  if (!vault) return null;
  piiCacheContextByVault.delete(vault);
  const identity = readCacheIdentity(args, vault);
  if (!identity) return null;
  const { fingerprint, policyVersion, callerId } = identity;
  const backend = getSharedPiiExactCache();
  const generation = backend.generation;
  const admission = classifyPiiRequest({
    piiTokensMinted: args.piiTokensMinted,
    reversibleTokensPresent: vault.size > 0,
    // Irreversible downgrade is real when the vault rejected any value (limit/oversize), not a
    // hardcoded false: a rejected value becomes an irreversible placeholder, so this request
    // must bypass every response cache (spec §1) instead of being served.
    irreversibleDowngrade: (vault.stats().rejected ?? 0) > 0,
    generation,
  });
  if (admission.kind !== "eligible") return null;
  const key = buildPiiCacheKey(
    {
      fingerprintSecret: process.env.PII_TOKEN_SECRET ?? "",
      preRedactionCanonical: fingerprint,
      maskedCanonical: JSON.stringify(args.maskedBody),
      callerId,
      authScope: JSON.stringify([
        args.connectionId,
        args.lease?.leaseOwnerId,
        args.lease?.generation,
        args.headerContext,
      ]),
      responseContract: JSON.stringify([args.endpoint, args.provider, args.model, "single-text"]),
      policyVersion,
    },
    generation
  );
  if (!key) return null;
  const masked = backend.lookupMasked(key, vault);
  if (!masked) {
    setPiiCacheContext(vault, {
      key,
      generation,
      policyVersion,
      inboundTokens: freezeInboundTokens(vault),
    });
    return null;
  }
  return {
    success: true,
    maskedResponse: masked,
    response: new Response(JSON.stringify(masked), {
      status: 200,
      headers: { "Content-Type": "application/json", "X-OmniRoute-Pii-Exact-Cache": "hit" },
    }),
  };
}

// Response masking skips identifiers. Only message content is eligible for token restoration.
const cacheIdentifier = z
  .string()
  .refine(
    (value) =>
      !value.includes("<<PII_") && currentHostPolicy()?.isSensitiveIdentifier(value) === false
  );

// Parse the client-facing copy; never persist arbitrary nested usage or tool metadata.
const textCompletion = z.object({
  id: cacheIdentifier.optional(),
  object: z.literal("chat.completion").optional(),
  model: cacheIdentifier.optional(),
  created: z.number().optional(),
  usage: z
    .object({
      prompt_tokens: z.number().optional(),
      completion_tokens: z.number().optional(),
      total_tokens: z.number().optional(),
    })
    .optional(),
  choices: z
    .array(
      z.object({
        index: z.literal(0),
        finish_reason: z.literal("stop"),
        logprobs: z.null().optional(),
        message: z.strictObject({ role: z.literal("assistant"), content: z.string() }),
      })
    )
    .length(1),
});

// A configured guardrail can still be disabled per request, or fail open. A response
// rewrite (including irreversible masking of a new value) is outside this slice.
function approvedResponse(results: readonly CacheGuardrailResult[]) {
  return (
    results.some((row) => row.guardrail === "pii-masker") &&
    results.every(
      (row) =>
        row.stage === "post" &&
        row.skipped === false &&
        row.blocked === false &&
        row.error === undefined &&
        row.modified === false
    )
  );
}

export function attemptPiiCacheWrite(args: {
  stream: boolean;
  translatedResponse: unknown;
  results: readonly CacheGuardrailResult[];
}): boolean {
  if (args.stream) return false;
  const vault = getActiveRequestTokenVault();
  const ctx = getPiiCacheContext(vault);
  if (!vault || !ctx) return false;
  piiCacheContextByVault.delete(vault);
  if (
    !isPiiExactCacheEnabled() ||
    !vault.matchesDeterministicPolicy ||
    ctx.policyVersion !== currentPiiPolicy()
  )
    return false;
  if (!approvedResponse(args.results)) return false;
  if (currentHostPolicy()?.isTruncatedCompletion(args.translatedResponse) !== false) return false;
  const parsed = textCompletion.safeParse(args.translatedResponse);
  if (!parsed.success) return false;
  const response = parsed.data;
  if (!allTokensInbound(response.choices[0].message.content, ctx.inboundTokens)) return false;
  return getSharedPiiExactCache().store(ctx.key, ctx.generation, {
    response,
    inboundTokens: [...ctx.inboundTokens],
  });
}
