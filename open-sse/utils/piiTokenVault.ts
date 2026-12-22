/**
 * Reversible PII token vault, scoped to one client request.
 *
 * With PII_REDACTION_ENABLED and PII_REVERSIBLE_VAULT_ENABLED both on, the request-side
 * pii-masker replaces each detected value with a surrogate token such as
 * `<<PII_EMAIL_QWERTYUI_1>>` instead of the irreversible `[EMAIL_REDACTED]` placeholder, and
 * the chat handler swaps the tokens back to the original values on the way out
 * (`requestTokenVaultScope.ts`). The provider, every log written inside the pipeline, the
 * fusion judge and the semantic/idempotency caches only ever see tokens.
 *
 * Design constraints (owner decisions, 2026-11-08):
 * - One vault per client request, created in `handleChat` and handed to the masker
 *   explicitly through the guardrail context. There is no global singleton, so a request can
 *   never resolve another request's token.
 * - Legacy mode: a random per-request nonce of 8 uppercase letters (no built-in digit pattern).
 *   With PII_TOKEN_MODE=deterministic + PII_TOKEN_SECRET the body is instead derived from
 *   HMAC(secret, scope ‖ type ‖ retry ‖ value), which keeps the prompt prefix byte-stable;
 *   that trades cross-request linkability inside the scope for prompt-cache hits.
 * - Hard limits instead of eviction: once a limit is hit `tokenize()` returns null and the
 *   caller falls back to the irreversible placeholder. A mapping is never dropped mid-request.
 * - No timers. The vault lives until the response is drained, cancelled or errors, then
 *   `dispose()` clears it. In deterministic mode a later request may mint the *same* token for
 *   the same value and will then restore it; the old "later requests can never resolve a token"
 *   property only holds for the random mode.
 * - Values never leave through logging: the maps are `#private`, and `toJSON()` / `inspect`
 *   only report the size.
 *
 * @module open-sse/utils/piiTokenVault
 */

import { AsyncLocalStorage } from "node:async_hooks";
import { createHmac, randomInt } from "node:crypto";
import { inspect } from "node:util";
import { z } from "zod";

/**
 * Deterministic surrogate mode (owner design, 2026-12-15).
 *
 * A random per-request nonce makes every request's body differ, which destroys byte-level
 * prompt caching (measured: a single email in the system prompt dropped cache hits to ~4%).
 * With `PII_TOKEN_MODE=deterministic` and `PII_TOKEN_SECRET` set, the token body is derived
 * from HMAC(secret, scope ‖ type ‖ value), so the same value maps to the same surrogate on
 * every request and the prefix stays byte-stable. Without a secret the vault keeps the old
 * random behaviour, so existing deployments are unchanged.
 *
 * `PII_TOKEN_SCOPE` narrows who shares a surrogate: any stable string (session id, principal
 * id, ...). Default "global" means instance-wide stability, which is what prompt caching
 * needs; a session or principal scope trades hit rate for stronger unlinkability.
 */
export function getPiiTokenMode(): "deterministic" | "random" {
  try {
    const raw = (process.env.PII_TOKEN_MODE ?? "random").trim().toLowerCase();
    // Deterministic surrogates are opt-in: a deployment that merely sets a secret must not
    // silently change behaviour. "off"/"false"/"0" always mean the legacy random mode.
    return raw === "deterministic" || raw === "det" || raw === "1" || raw === "true"
      ? "deterministic"
      : "random";
  } catch {
    return "random";
  }
}

function getPiiTokenSecret(): string | null {
  const secret = process.env.PII_TOKEN_SECRET?.trim();
  if (!secret) return null;
  // Length alone would accept "                " or "0000000000000000": those are not keys.
  // Require 16+ characters, at least one non-space and two distinct characters, and warn when
  // a configured-but-weak secret silently degrades the vault back to random mode.
  const usable = secret.length >= 16 && /\S/.test(secret) && new Set(secret).size >= 2;
  if (!usable) {
    process.emitWarning(
      "PII_TOKEN_SECRET is set but too weak (need 16+ characters and two distinct characters); " +
        "falling back to random per-request surrogates, which breaks prompt caching."
    );
    return null;
  }
  return secret;
}

function getPiiTokenScope(): string {
  return (process.env.PII_TOKEN_SCOPE || "global").trim() || "global";
}

/**
 * True only when deterministic surrogates are actually in effect for this deployment:
 * the mode is opted in AND a usable secret is configured. A weak/missing secret degrades
 * the vault to random mode, so masked turns must not be treated as replayable.
 */
export function isDeterministicPiiModeActive(): boolean {
  return getPiiTokenMode() === "deterministic" && getPiiTokenSecret() !== null;
}

/**
 * 12 uppercase letters from HMAC(secret, scope ‖ typeLabel ‖ retry ‖ value); never the raw value.
 * `retry` makes a collision resolution depend only on the value, not on which other values
 * happen to be present in the same request, so the surrogate stays stable across requests.
 */
function deterministicCode(
  secret: string,
  scope: string,
  label: string,
  value: string,
  retry = 0
): string {
  const digest = createHmac("sha256", secret)
    .update(`${scope}\u0000${label}\u0000${retry}\u0000${value}`)
    .digest();
  let code = "";
  for (let i = 0; i < 12; i++) code += NONCE_ALPHABET[digest[i] % 26];
  return code;
}

export const TOKEN_VAULT_LIMITS = Object.freeze({
  maxEntries: 1000,
  maxValueLength: 256,
  maxTotalBytes: 64 * 1024,
});

const NONCE_LENGTH = 8;
const NONCE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MAX_TYPE_LABEL = 20;

/** Longest token the grammar allows: `<<PII_` + 40 body characters + `>>`. */
export const MAX_TOKEN_LENGTH = 48;

/** A complete surrogate token. The body is the type label, the nonce and the sequence. */
export const PII_TOKEN_PATTERN = /<<PII_[A-Z0-9_]{1,40}>>/g;

// A string that could still grow into a token: `<`, `<<`, `<<P`, ... `<<PII_ABC>`.
const TOKEN_PREFIX_PATTERN = /^<(?:<(?:P(?:I(?:I(?:_[A-Z0-9_]{0,40}>?)?)?)?)?)?$/;

export type TokenVaultLimits = {
  maxEntries: number;
  maxValueLength: number;
  maxTotalBytes: number;
};

export type TokenVaultStats = {
  minted: number;
  restored: number;
  unresolved: number;
  rejected: number;
};

/** How a restored value is written back: as-is, or escaped for a JSON string fragment. */
export type TokenReplaceMode = "raw" | "json";

export const transferToken = /^<<PII_([A-Z0-9_]{1,20})_([A-Z]{8})_([1-9]\d{0,3})>>$/;
export const tokenVaultTransfer = z
  .strictObject({
    version: z.literal(1),
    entries: z
      .array(
        z.strictObject({
          token: z.string().refine((token) => {
            const match = transferToken.exec(token);
            return (
              !!match &&
              typeLabel(match[1]) === match[1] &&
              Number(match[3]) <= TOKEN_VAULT_LIMITS.maxEntries
            );
          }),
          value: z
            .string()
            .min(1)
            .refine((v) => Buffer.byteLength(v, "utf8") <= TOKEN_VAULT_LIMITS.maxValueLength),
        })
      )
      .max(TOKEN_VAULT_LIMITS.maxEntries),
  })
  .refine(
    ({ entries }) =>
      new Set(entries.map(({ token }) => token)).size === entries.length &&
      new Set(entries.map(({ value }) => value)).size === entries.length &&
      transferUnits(entries) <= TOKEN_VAULT_LIMITS.maxTotalBytes
  );
export type TokenVaultTransfer = z.infer<typeof tokenVaultTransfer>;
export function transferUnits(entries: readonly { value: string }[]): number {
  // The limits are bytes; value.length counts UTF-16 units and under-counts
  // multi-byte text up to 4x.
  return entries.reduce((total, entry) => total + Buffer.byteLength(entry.value, "utf8"), 0);
}

export function replacePiiTokens(
  text: string,
  mode: TokenReplaceMode,
  resolve: (token: string) => string | undefined
): string {
  if (typeof text !== "string" || !text.includes("<<PII_")) return text;
  return text.replace(PII_TOKEN_PATTERN, (token) => {
    const value = resolve(token);
    if (value === undefined) return token;
    return mode === "json" ? JSON.stringify(value).slice(1, -1) : value;
  });
}

export function generateNonce(): string {
  let nonce = "";
  for (let i = 0; i < NONCE_LENGTH; i++) nonce += NONCE_ALPHABET[randomInt(NONCE_ALPHABET.length)];
  return nonce;
}

function typeLabel(type: string): string {
  const label = String(type ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, MAX_TYPE_LABEL)
    .replace(/_+$/, "");
  return label || "VALUE";
}

let liveVaults = 0;

/** Number of vaults created and not yet disposed (observability gauge). */
export function getLiveTokenVaultCount(): number {
  return liveVaults;
}

export class RequestTokenVault {
  readonly #nonce: string;
  readonly #explicitNonce: boolean;
  readonly #secret: string | null;
  readonly #scope: string;
  readonly #mode: "deterministic" | "random";
  readonly #limits: TokenVaultLimits;
  readonly #byToken = new Map<string, string>();
  readonly #byValue = new Map<string, string>();
  #seq = 0;
  #mintedTotal = 0;
  #bytes = 0;
  #disposed = false;
  #restored = 0;
  #unresolved = 0;
  #rejected = 0;

  constructor(options: { nonce?: string; limits?: Partial<TokenVaultLimits> } = {}) {
    this.#explicitNonce = typeof options.nonce === "string" && /^[A-Z]{8}$/.test(options.nonce);
    this.#nonce = this.#explicitNonce ? (options.nonce as string) : generateNonce();
    this.#limits = { ...TOKEN_VAULT_LIMITS, ...(options.limits ?? {}) };
    this.#secret = getPiiTokenSecret();
    this.#scope = getPiiTokenScope();
    this.#mode = getPiiTokenMode();
    liveVaults++;
  }

  /** Only for a temporary vault on the authenticated internal bridge. */
  importTransfer(input: unknown): void {
    const parsed = tokenVaultTransfer.safeParse(input);
    if (
      !parsed.success ||
      this.#disposed ||
      this.size ||
      parsed.data.entries.length > this.#limits.maxEntries ||
      transferUnits(parsed.data.entries) > this.#limits.maxTotalBytes ||
      parsed.data.entries.some(
        ({ token, value }) =>
          Buffer.byteLength(value, "utf8") > this.#limits.maxValueLength ||
          transferToken.exec(token)?.[2] === this.#nonce
      )
    )
      throw new Error("PII request context invalid");
    for (const { token, value } of parsed.data.entries) {
      this.#byToken.set(token, value);
      this.#byValue.set(value, token);
      this.#bytes += Buffer.byteLength(value, "utf8");
    }
  }

  exportTransfer(): TokenVaultTransfer {
    if (this.#disposed) throw new Error("PII request context invalid");
    return {
      version: 1,
      entries: Array.from(this.#byToken, ([token, value]) => ({ token, value })),
    };
  }

  get size(): number {
    return this.#byToken.size;
  }

  /** Cache eligibility follows the vault that actually minted the tokens. */
  get matchesDeterministicPolicy(): boolean {
    return (
      !this.#explicitNonce &&
      this.#mode === "deterministic" &&
      this.#secret !== null &&
      this.#secret === getPiiTokenSecret() &&
      this.#scope === getPiiTokenScope()
    );
  }

  get disposed(): boolean {
    return this.#disposed;
  }

  /**
   * Token for `value`, minting one on first sight. The same value always gets the same token
   * within this vault. Returns null when the vault is disposed or a limit would be exceeded;
   * the caller must then write the irreversible placeholder, never the raw value.
   */
  tokenize(type: string, value: string): string | null {
    if (this.#disposed || typeof value !== "string" || value.length === 0) return null;
    const existing = this.#byValue.get(value);
    if (existing) return existing;
    if (
      Buffer.byteLength(value, "utf8") > this.#limits.maxValueLength ||
      this.#byToken.size >= this.#limits.maxEntries ||
      this.#bytes + Buffer.byteLength(value, "utf8") > this.#limits.maxTotalBytes
    ) {
      this.#rejected++;
      return null;
    }
    this.#seq++;
    const token = this.#mintToken(type, value);
    if (token === null) {
      this.#rejected++;
      return null;
    }
    this.#byToken.set(token, value);
    this.#byValue.set(value, token);
    this.#mintedTotal++;
    this.#bytes += Buffer.byteLength(value, "utf8");
    return token;
  }

  /**
   * Mint a token for a new value. Deterministic mode derives the body from the value, so the
   * surrogate is stable across requests *unless two different values collide on the same code*.
   * Retries vary only the value's own digest, never the other values in the request, which
   * keeps the common (no-collision) case stable. Collisions are still possible: with 12 letters
   * (~56 bits) the expected number of ambiguous pairs is about 5e-6 at one million values, and
   * in that case a token can be order-dependent or restore to the wrong value. Callers that
   * cannot tolerate that must keep the random mode.
   */
  #mintToken(type: string, value: string): string | null {
    const label = typeLabel(type);
    // An explicitly supplied nonce always wins, whatever the configured mode is: the
    // constructor's contract must not depend on environment variables.
    if (this.#mode === "deterministic" && this.#secret && !this.#explicitNonce) {
      for (let retry = 0; retry < 100; retry++) {
        const code = deterministicCode(this.#secret, this.#scope, label, value, retry);
        const token = `<<PII_${label}_${code}_1>>`;
        const owner = this.#byToken.get(token);
        if (owner === undefined || owner === value) return token;
      }
      return null;
    }
    return `<<PII_${label}_${this.#nonce}_${this.#seq}>>`;
  }

  /** Original value of a token minted by this vault, or undefined. */
  resolve(token: string): string | undefined {
    if (this.#disposed) return undefined;
    return this.#byToken.get(token);
  }

  /**
   * Replace every complete token in `text`. Tokens this vault did not mint (hallucinated,
   * forged, or from another request) stay literal. In `json` mode the value is escaped for a
   * position inside a JSON string, which is where tool-call argument fragments put it.
   */
  replaceTokens(text: string, mode: TokenReplaceMode = "raw"): string {
    return replacePiiTokens(text, mode, (token) => {
      const value = this.resolve(token);
      if (value === undefined) this.#unresolved++;
      else this.#restored++;
      return value;
    });
  }

  /** Tokens minted over this vault's life, including after dispose(). */
  get mintedTotal(): number {
    return this.#mintedTotal;
  }

  /**
   * The tokens this vault has minted (token strings, not values). Read-only snapshot used
   * by the PII exact response cache to freeze the inbound-minted set at inbound completion;
   * the cache then requires every reversible token in a cached payload to belong to it.
   * Values are never exposed here.
   */
  mintedTokens(): string[] {
    return Array.from(this.#byToken.keys());
  }

  stats(): TokenVaultStats {
    return {
      minted: this.#byToken.size,
      restored: this.#restored,
      unresolved: this.#unresolved,
      rejected: this.#rejected,
    };
  }

  dispose(): void {
    if (this.#disposed) return;
    this.#disposed = true;
    this.#byToken.clear();
    this.#byValue.clear();
    this.#bytes = 0;
    liveVaults--;
  }

  toJSON(): { size: number } {
    return { size: this.size };
  }

  [inspect.custom](): string {
    return `RequestTokenVault { size: ${this.size} }`;
  }
}

/**
 * Start of a suffix of `text` that could still become a token once more characters arrive,
 * or -1. Only that suffix has to be held back while streaming; `a < b` or `<<EOF` release
 * at once because they can no longer match the grammar.
 */
export function findTokenPrefixStart(text: string): number {
  if (typeof text !== "string" || text.length === 0) return -1;
  const from = Math.max(0, text.length - MAX_TOKEN_LENGTH);
  for (let i = text.indexOf("<", from); i !== -1; i = text.indexOf("<", i + 1)) {
    if (TOKEN_PREFIX_PATTERN.test(text.slice(i))) return i;
  }
  return -1;
}

const requestVaultStorage = new AsyncLocalStorage<RequestTokenVault>();

/** Run `callback` with `vault` as the request's active vault. */
export function runWithTokenVault<T>(vault: RequestTokenVault, callback: () => T): T {
  return requestVaultStorage.run(vault, callback);
}

/** The vault of the client request this code runs for, if the reversible vault is active. */
export function getActiveRequestTokenVault(): RequestTokenVault | undefined {
  const vault = requestVaultStorage.getStore();
  return vault && !vault.disposed ? vault : undefined;
}

/**
 * True when the current request minted at least one token. chatCore reads this once per
 * attempt to skip memory extraction and the idempotency / semantic cache writes: those would
 * store tokens that no later request can resolve.
 */
export function hasMintedPiiTokens(): boolean {
  // Use the lifetime count, not the live map size: dispose() clears the maps at response end,
  // and the flag must still mean "this request minted tokens" afterwards.
  return (requestVaultStorage.getStore()?.mintedTotal ?? 0) > 0;
}
