/**
 * browserPool.ts — Shared stealth browser pool for web-cookie providers.
 *
 * The DuckDuckGo VQD challenge and Claude web's Cloudflare Turnstile both
 * validate values that only a real browser can produce (DOM layout
 * measurements like offsetWidth/Height, getBoundingClientRect,
 * getComputedStyle, iframe contentWindow probes). Plain Node fetch + a
 * VM-stubs solver structurally runs the JS but cannot match those values,
 * so the server rejects the request.
 *
 * This pool keeps one Chromium instance warm and serves "browser contexts"
 * (one per caller-defined isolation key) on demand. Each context owns one or more pages; the
 * caller is expected to be polite (one page per request, close on done).
 *
 * The pool prefers `cloakbrowser` (npm) when available — its binary-level
 * fingerprint patches (--fingerprint-timezone, --fingerprint-locale, and
 * dozens more) are the only thing that gets past DuckDuckGo's anti-bot
 * in this environment. Falls back to plain `playwright` if cloakbrowser
 * is not installed; the fallback works for Claude web (which only needs
 * valid cookies) but not for DDG's VQD challenge.
 *
 * Opt-in: pool only launches Chromium when an executor explicitly asks
 * for a context, so users who never use the browser-backed path pay zero
 * startup cost. Set OMNIROUTE_BROWSER_POOL=off to fully disable.
 */

import { Buffer } from "node:buffer";

import { hasPlaywrightChromium, resolveChromiumOverride } from "../utils/playwrightChromium.ts";
import { connectObscuraBrowser, hasObscuraRuntime } from "./obscura.ts";
import { ensureVirtualDisplay, stopVirtualDisplay } from "./virtualDisplay.ts";
import { toPlaywrightProxy, isRelayProxyRecord } from "../utils/playwrightProxy.ts";

type Browser = import("playwright").Browser;
type BrowserContext = import("playwright").BrowserContext;
type Page = import("playwright").Page;

export interface BrowserPoolContextOptions {
  cookieDomain: string;
  cookieString?: string | null;
  storageState?: import("playwright").BrowserContextOptions["storageState"];
  localStorage?: Record<string, string>;
  localStorageOrigin?: string;
  warmupUrl?: string | null;
  userAgent?: string;
  locale?: string;
  timezone?: string;
  preferCloakbrowser?: boolean;
  proxyProviderKey?: string;
  /** Test seam: resolve the context proxy without touching the database. */
  proxyDeps?: ResolvePlaywrightProxyDeps;
  /** Some first-party anti-bot flows reject Chromium's headless mode even with valid cookies. */
  headless?: boolean;
  /**
   * Optional system Chrome/Chromium path. Applied in BOTH modes: headless installs
   * frequently have no Playwright-managed `chromium_headless_shell`, and an executor
   * that resolved a working system Chrome must not be overridden by a missing
   * bundled binary (that mismatch surfaced as a launch error rather than a fallback).
   */
  executablePath?: string;
}

export interface PooledContext {
  id: string;
  context: BrowserContext;
  warmupPage: Page | null;
  lastUsed: number;
  isStealth: boolean;
}

// #3368 PR7 — lightweight, cumulative browser-pool telemetry. Counters are
// incremented at lifecycle points and surfaced via getBrowserPoolMetrics()
// (and the omniroute_browser_pool_status MCP tool), giving the previously
// caller-less getBrowserPoolStatus() an observability home.
export interface BrowserPoolMetrics {
  browserLaunches: number;
  browserLaunchFailures: number;
  contextsCreated: number;
  contextsReused: number;
  contextsEvicted: number;
  contextsReleased: number;
  contextCreateFailures: number;
  shutdowns: number;
  lastShutdownReason: string | null;
}

function createBrowserPoolMetrics(): BrowserPoolMetrics {
  return {
    browserLaunches: 0,
    browserLaunchFailures: 0,
    contextsCreated: 0,
    contextsReused: 0,
    contextsEvicted: 0,
    contextsReleased: 0,
    contextCreateFailures: 0,
    shutdowns: 0,
    lastShutdownReason: null,
  };
}

type PoolEngine = "obscura" | "cloakbrowser" | "chromium";

interface PendingContextEntry {
  promise: Promise<PooledContext>;
  createdAt: number;
}

interface PoolState {
  browser: Browser | null;
  /** Engine backing the headless browser, for metrics and stealth detection. */
  engine: PoolEngine | null;
  headedBrowser: Browser | null;
  contexts: Map<string, PooledContext>;
  pendingContexts: Map<string, PendingContextEntry>;
  launching: Promise<Browser> | null;
  headedLaunching: Promise<Browser> | null;
  generation: number;
  lastActivity: number;
  idleTimer: NodeJS.Timeout | null;
  evictTimer: NodeJS.Timeout | null;
  cloakLaunch: ((opts: unknown) => Promise<Browser>) | null;
  /** The one cloakbrowser import every caller awaits, so none reads it before it settles. */
  cloakLaunchResolution: Promise<((opts: unknown) => Promise<Browser>) | null> | null;
  metrics: BrowserPoolMetrics;
}

const POOL_IDLE_TIMEOUT_MS = 5 * 60 * 1000;
const CONTEXT_TTL_MS = 10 * 60 * 1000; // 10 min — evict stale contexts
const EVICT_INTERVAL_MS = 60 * 1000; // check every 60s
const DEFAULT_USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36";

const state: PoolState = {
  browser: null,
  engine: null,
  headedBrowser: null,
  contexts: new Map(),
  pendingContexts: new Map<string, { promise: Promise<PooledContext>; createdAt: number }>(),
  launching: null,
  headedLaunching: null,
  generation: 0,
  lastActivity: 0,
  idleTimer: null,
  evictTimer: null,
  cloakLaunch: null,
  cloakLaunchResolution: null,
  metrics: createBrowserPoolMetrics(),
};

function getCloakbrowserModuleId(): string {
  // Keep this computed: cloakbrowser is an optional runtime enhancer, and a literal
  // dynamic import with the package name makes Turbopack resolve it during route compilation.
  return ["cloak", "browser"].join("");
}

type CloakbrowserModule = { launch?: (opts: unknown) => Promise<Browser> };

const importCloakbrowser = async (): Promise<CloakbrowserModule> =>
  (await import(
    /* webpackIgnore: true */
    getCloakbrowserModuleId()
  )) as unknown as CloakbrowserModule;

let loadCloakbrowser: () => Promise<CloakbrowserModule> = importCloakbrowser;

function resolveCloakLaunch(): Promise<((opts: unknown) => Promise<Browser>) | null> {
  // Cache the pending import, not a "resolved" flag: a concurrent caller (a launch or the
  // availability probe below) must not read a null launcher while the import is in flight.
  state.cloakLaunchResolution ??= (async () => {
    try {
      state.cloakLaunch = (await loadCloakbrowser()).launch ?? null;
    } catch {
      state.cloakLaunch = null;
    }
    return state.cloakLaunch;
  })();
  return state.cloakLaunchResolution;
}

/** Test seam: replace the cloakbrowser import (undefined restores it) and forget the cached result. */
export function __setCloakbrowserLoaderForTesting(
  loader: (() => Promise<CloakbrowserModule>) | undefined
): void {
  loadCloakbrowser = loader ?? importCloakbrowser;
  state.cloakLaunch = null;
  state.cloakLaunchResolution = null;
}

export type HeadlessBrowserAvailability = "available" | "pool_disabled" | "no_engine";

/**
 * Whether acquireBrowserContext() can run a default headless launch: the pool must be on, and
 * one engine must be present, checked in the order launchBrowserInstance tries them (Obscura,
 * cloakbrowser, then Playwright Chromium). Nothing is launched.
 */
export async function headlessBrowserAvailability(): Promise<HeadlessBrowserAvailability> {
  if (!isPoolEnabled()) return "pool_disabled";
  if (await hasObscuraRuntime()) return "available";
  if (await resolveCloakLaunch()) return "available";
  return (await hasPlaywrightChromium(resolveChromiumOverride())) ? "available" : "no_engine";
}

function isPoolEnabled(): boolean {
  const flag = process.env.OMNIROUTE_BROWSER_POOL;
  if (flag === undefined) return true;
  return flag !== "off" && flag !== "0" && flag !== "false";
}

function hasActiveRequestPage({ context, warmupPage }: PooledContext): boolean {
  return context.pages().some((page) => !page.isClosed() && page !== warmupPage);
}

function resetIdleTimer(): void {
  if (state.idleTimer) clearTimeout(state.idleTimer);
  state.idleTimer = setTimeout(() => {
    for (const pooled of state.contexts.values()) {
      if (!hasActiveRequestPage(pooled)) continue;
      resetIdleTimer();
      return;
    }
    void shutdownPool("idle-timeout");
  }, POOL_IDLE_TIMEOUT_MS);
  state.idleTimer.unref?.();
}

function evictStaleContexts(): void {
  const now = Date.now();
  for (const [key, pooled] of state.contexts) {
    if (now - pooled.lastUsed <= CONTEXT_TTL_MS || hasActiveRequestPage(pooled)) continue;
    console.log(
      "[BrowserPool] Evicted stale context",
      "(idle",
      ((now - pooled.lastUsed) / 1000).toFixed(0) + "s)"
    );
    state.contexts.delete(key);
    state.metrics.contextsEvicted++;
    pooled.context.close().catch(() => {});
  }
  // #12179: also evict pendingContexts entries that never resolved, so a hung
  // launch cannot pin the map (and the pool) open forever.
  const PENDING_TTL_MS = 5 * 60 * 1000;
  for (const [key, pending] of state.pendingContexts) {
    if (now - pending.createdAt > PENDING_TTL_MS) {
      state.pendingContexts.delete(key);
      state.metrics.contextsEvicted++;
    }
  }
  if (
    state.contexts.size === 0 &&
    state.pendingContexts.size === 0 &&
    !state.launching &&
    !state.headedLaunching
  ) {
    void shutdownPool("all-contexts-evicted");
  }
}

function startEvictTimer(): void {
  if (state.evictTimer) clearInterval(state.evictTimer);
  state.evictTimer = setInterval(() => evictStaleContexts(), EVICT_INTERVAL_MS);
  state.evictTimer.unref?.();
}

interface ProxyRecord {
  type?: string;
  host: string;
  port: number;
  username?: string | null;
  password?: string | null;
}

interface ResolvePlaywrightProxyDeps {
  resolveProxy?: (providerId: string) => Promise<ProxyRecord | null | undefined>;
  /** Connection-scoped lookup. Resolving null means "no account-level proxy", which
   * falls back to the provider proxy; throwing means the assignment is blocking and
   * the call must fail closed. */
  resolveConnectionProxy?: (connectionId: string) => Promise<ProxyRecord | null | undefined>;
}

export type ConnectionProxyLookup = (
  connectionId: string
) => Promise<{ proxy?: unknown } | null | undefined>;

export interface ConnectionProxyDeps {
  resolveProxyForConnection?: ConnectionProxyLookup;
  hasBlockingProxyAssignment?: (connectionId: string) => boolean;
}

/**
 * Narrow an untyped lookup result into a ProxyRecord.
 *
 * The settings layer hands the payload back as `unknown`; casting it straight to
 * ProxyRecord would let a record with no host, or a port that is not a number, reach
 * Playwright, which then builds `http://undefined:undefined` and fails the request with
 * a misleading error. Validate the two fields the URL depends on instead.
 */
function toProxyRecord(value: unknown): ProxyRecord | null {
  if (!value || typeof value !== "object") return null;
  const rec = value as Record<string, unknown>;
  const host = typeof rec.host === "string" ? rec.host.trim() : "";
  // Only numbers and numeric strings are ports. Number() alone would also accept
  // `true` (1) and `[3128]` (3128), which are not port values anyone can configure.
  const rawPort = rec.port;
  const port =
    typeof rawPort === "number"
      ? rawPort
      : typeof rawPort === "string"
        ? Number(rawPort)
        : Number.NaN;
  if (!host || !Number.isInteger(port) || port <= 0 || port > 65535) return null;
  const record: ProxyRecord = { host, port };
  if (typeof rec.type === "string") record.type = rec.type;
  if (typeof rec.username === "string") record.username = rec.username;
  if (typeof rec.password === "string") record.password = rec.password;
  return record;
}

/**
 * Resolve the proxy assigned to one account.
 *
 * Returns null when the account has no proxy of its own (the caller then falls back to
 * the provider proxy). Throws when the account HAS an assignment but every member is
 * dead, so the caller fails closed instead of egressing from the host IP -- the same
 * rule the non-browser path applies (#6246, #13470).
 */
export async function resolveConnectionScopedProxy(
  connectionId: string,
  deps?: ConnectionProxyDeps
): Promise<ProxyRecord | null> {
  // Through connectionProxyFetch, which already owns the open-sse -> settings import: a direct
  // import of src/lib/db/settings from here would add a new open-sse -> src edge (boundary ratchet).
  const lookup: ConnectionProxyLookup =
    deps?.resolveProxyForConnection ??
    (async (id: string) => ({
      proxy: await (await import("./connectionProxyFetch")).resolveConnectionProxy(id),
    }));

  const resolved = await lookup(connectionId);
  const proxy = toProxyRecord(resolved?.proxy);
  if (proxy) return proxy;

  // Only reach for the guard once the lookup came back empty: resolving it earlier
  // would let a guard import failure break accounts that have a perfectly good proxy.
  const hasBlocking: (connectionId: string) => boolean =
    deps?.hasBlockingProxyAssignment ??
    // src/lib/db/proxies re-exports the guard; this module already imports it for the provider proxy.
    (await import("../../src/lib/db/proxies")).hasBlockingProxyAssignment;

  if (hasBlocking(connectionId)) {
    throw new Error(
      "PROXY_ASSIGNED_UNAVAILABLE: assigned proxy is inactive/unreachable; refusing to egress on a direct connection"
    );
  }
  return null;
}

/**
 * Whether the account has a proxy assignment whose members are all dead, for callers that
 * resolve their own context proxy (gemini-web) and must fail closed like this module does.
 * This module already owns the open-sse -> src/lib/db/proxies import, so callers here add no
 * new boundary edge.
 */
export async function hasBlockingConnectionProxy(connectionId: string): Promise<boolean> {
  const { hasBlockingProxyAssignment } = await import("../../src/lib/db/proxies");
  return hasBlockingProxyAssignment(connectionId);
}

/**
 * The raw provider-scoped proxy record, for callers that build their own Playwright proxy
 * (gemini-web bridges authenticated SOCKS5). Same import rule as hasBlockingConnectionProxy.
 */
export async function loadProviderProxyRecord(providerId: string): Promise<unknown> {
  const { resolveProxyForProvider } = await import("../../src/lib/db/proxies");
  return resolveProxyForProvider(providerId);
}

// Exported for tests (deps injection avoids mock.module()).
export async function resolvePlaywrightProxy(
  providerKey: string,
  deps?: ResolvePlaywrightProxyDeps
): Promise<import("playwright").LaunchOptions["proxy"] | undefined> {
  try {
    const resolver =
      deps?.resolveProxy ??
      (async (id: string): Promise<ProxyRecord | null> => {
        const { resolveProxyForProvider } = await import("../../src/lib/db/proxies");
        return (await resolveProxyForProvider(id)) as ProxyRecord | null;
      });
    const p = await resolver(providerKey);
    // No record at all means no proxy; a record that carries one but cannot be
    // used throws below instead of falling through to a direct connection.
    if (!p) return undefined;
    if (isRelayProxyRecord(p)) {
      throw new Error("proxy is an edge relay and cannot carry a browser connection");
    }
    const proxy = toPlaywrightProxy(p);
    if (!proxy) {
      throw new Error("proxy has no usable host and port");
    }
    return proxy;
  } catch (err) {
    throw new Error(
      `[BrowserPool] Proxy resolution failed for ${providerKey}; refusing direct connection (fail-closed): ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }
}

/**
 * Resolve the Playwright proxy for one account, falling back to the provider-level
 * proxy when the connection has none of its own.
 *
 * The gemini-web executor used to resolve only the provider proxy, so every account of
 * that provider shared one egress IP even though the non-browser path already honoured
 * per-connection assignments. That is a provenance difference for a provider that ties
 * a session to its address, so this executor resolves the account first.
 *
 * The generic browser-pool path (resolveBrowserContextProxy) still resolves provider
 * scope only; widening it needs the context options to carry a connection id first.
 */
export async function resolvePlaywrightProxyForConnection(
  providerKey: string,
  connectionId: string | null | undefined,
  deps?: ResolvePlaywrightProxyDeps
): Promise<import("playwright").LaunchOptions["proxy"] | undefined> {
  const accountId = typeof connectionId === "string" ? connectionId.trim() : connectionId;
  if (!accountId) return resolvePlaywrightProxy(providerKey, deps);
  try {
    const resolver = deps?.resolveConnectionProxy ?? resolveConnectionScopedProxy;
    const p = await resolver(accountId);
    if (p?.host) {
      // The shared conversion (playwrightProxy.ts) refuses relays and records without a
      // usable host and port; refusing here keeps the account path fail-closed too.
      const proxy = toPlaywrightProxy(p);
      if (!proxy) throw new Error("proxy is an edge relay or has no usable host and port");
      return proxy;
    }
  } catch (err) {
    throw new Error(
      `[BrowserPool] Proxy resolution failed for connection ${connectionId} (provider ${providerKey}); refusing direct connection (fail-closed): ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }
  return resolvePlaywrightProxy(providerKey, deps);
}

export async function resolveBrowserContextProxy(
  contextKey: string,
  options: Pick<BrowserPoolContextOptions, "proxyProviderKey">,
  deps?: ResolvePlaywrightProxyDeps
): Promise<import("playwright").LaunchOptions["proxy"] | undefined> {
  return resolvePlaywrightProxy(options.proxyProviderKey ?? contextKey, deps);
}

function currentBrowser(headless: boolean): Browser | null {
  const browser = headless ? state.browser : state.headedBrowser;
  if (browser?.isConnected()) return browser;
  if (browser) setCurrentBrowser(headless, null);
  return null;
}

function setCurrentBrowser(headless: boolean, browser: Browser | null): void {
  if (headless) state.browser = browser;
  else state.headedBrowser = browser;
}

function currentBrowserLaunch(headless: boolean): Promise<Browser> | null {
  return headless ? state.launching : state.headedLaunching;
}

function setBrowserLaunch(headless: boolean, launch: Promise<Browser> | null): void {
  if (headless) state.launching = launch;
  else state.headedLaunching = launch;
}

function clearBrowserLaunch(headless: boolean, launch: Promise<Browser>): void {
  if (currentBrowserLaunch(headless) === launch) setBrowserLaunch(headless, null);
}

export function resolvePlainBrowserLaunchOptions(
  options: Pick<BrowserPoolContextOptions, "headless" | "executablePath">
): import("playwright").LaunchOptions {
  const headless = options.headless !== false;
  const executablePath = resolveChromiumOverride(options.executablePath);
  return {
    headless,
    // Honour an explicit system Chrome in headless mode too. Without this, a host
    // that has Chrome installed but no Playwright-managed headless shell fails to
    // launch at all, even though the executor already resolved a working binary.
    ...(executablePath ? { executablePath } : {}),
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--disable-blink-features=AutomationControlled",
      ...(!headless ? ["--window-position=-32000,-32000"] : []),
    ],
  };
}

async function launchBrowserInstance(
  options: BrowserPoolContextOptions,
  headless: boolean
): Promise<Browser> {
  // A headed browser must be a real windowed Chromium, so the engine
  // preference below applies to the headless path only.
  if (!headless) {
    const { chromium } = await import("playwright");
    // #15300: no X server (Docker -web image / bare VPS) → start a private Xvfb.
    const display = await ensureVirtualDisplay();
    return chromium.launch({
      ...resolvePlainBrowserLaunchOptions(options),
      ...(display ? { env: { ...process.env, DISPLAY: display } as Record<string, string> } : {}),
    });
  }

  // #12274: prefer Obscura (lightweight, browser-grade CDP) over a full
  // Chromium; fall back to cloakbrowser, then plain Chromium. Obscura's
  // lifecycle (one shared `obscura serve` per process) lives in ./obscura.ts,
  // so executors like cloudflare-playground reuse the same server.
  const obscura = await connectObscuraBrowser();
  if (obscura) {
    state.engine = "obscura";
    return obscura.browser;
  }

  const cloakLaunch = await resolveCloakLaunch();
  if (cloakLaunch) {
    state.engine = "cloakbrowser";
    return cloakLaunch({
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });
  }

  // Fallback: plain Playwright. Works for Claude web (cookie-only auth) but
  // DDG's VQD challenge will detect this Chromium build.
  state.engine = "chromium";
  const { chromium } = await import("playwright");
  return chromium.launch(resolvePlainBrowserLaunchOptions(options));
}

async function launchBrowser(options: BrowserPoolContextOptions): Promise<Browser> {
  const headless = options.headless !== false;
  const existing = currentBrowser(headless);
  if (existing) return existing;
  const pending = currentBrowserLaunch(headless);
  if (pending) return pending;
  const generation = state.generation;
  const launch = (async () => {
    const browser = await launchBrowserInstance(options, headless);

    if (state.generation !== generation) {
      await browser.close().catch(() => {});
      throw new Error("Pool shut down during browser launch");
    }
    setCurrentBrowser(headless, browser);
    state.metrics.browserLaunches++;
    return browser;
  })();
  setBrowserLaunch(headless, launch);
  try {
    const browser = await launch;
    clearBrowserLaunch(headless, launch);
    return browser;
  } catch (err) {
    clearBrowserLaunch(headless, launch);
    state.metrics.browserLaunchFailures++;
    throw err;
  }
}

function parseCookieString(
  raw: string,
  domain: string
): Array<{
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: number;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "Lax" | "Strict" | "None";
}> {
  return raw
    .split(";")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((pair) => {
      const eq = pair.indexOf("=");
      if (eq < 0) return null;
      const name = pair.slice(0, eq).trim();
      const value = pair.slice(eq + 1).trim();
      if (!name || !value) return null;
      return {
        name,
        value,
        domain: domain.startsWith(".") ? domain : `.${domain}`,
        path: "/",
        expires: -1,
        httpOnly: false,
        secure: true,
        sameSite: "Lax" as const,
      };
    })
    .filter(Boolean) as Array<{
    name: string;
    value: string;
    domain: string;
    path: string;
    expires: number;
    httpOnly: boolean;
    secure: boolean;
    sameSite: "Lax" | "Strict" | "None";
  }>;
}

// Clear a key from the pending-creation map once its promise settles, counting
// failures. Kept as a leaf helper so acquireBrowserContext stays under the
// function-length ceiling (#3368 PR7 metrics).
function settlePendingContext(key: string, failed: boolean): void {
  if (failed) state.metrics.contextCreateFailures++;
  state.pendingContexts.delete(key);
}

// Seed a freshly created context with whatever session material the caller
// supplied — cookies for cookie-auth providers, localStorage for the ones (zai-web)
// whose session is a Bearer JWT the page reads at boot. Kept as a leaf helper so
// the creation closure stays under the complexity ceiling.
async function seedContextSession(
  context: BrowserContext,
  options: BrowserPoolContextOptions
): Promise<void> {
  if (options.cookieString) {
    const cookies = parseCookieString(options.cookieString, options.cookieDomain);
    if (cookies.length > 0) {
      await context.addCookies(cookies);
    }
  }

  if (!options.localStorage || Object.keys(options.localStorage).length === 0) return;

  const origin = new URL(options.localStorageOrigin || options.warmupUrl || "").origin;
  await context.addInitScript(
    ({ expectedOrigin, entries }) => {
      if (window.location.origin !== expectedOrigin) return;
      for (const [name, value] of entries) {
        window.localStorage.setItem(name, value);
      }
    },
    {
      expectedOrigin: origin,
      entries: Object.entries(options.localStorage),
    }
  );
}

async function createWarmupPage(
  context: BrowserContext,
  warmupUrl: string | null | undefined
): Promise<Page | null> {
  if (!warmupUrl) return null;
  let page: Page | null = null;
  try {
    page = await context.newPage();
    await page.goto(warmupUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
    // Give the warmup a moment for upstream status/auth/country requests. The
    // first chat request otherwise pays this cost on the hot path.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return page;
  } catch {
    await page?.close().catch(() => {});
    return null;
  }
}

export async function acquireBrowserContext(
  key: string,
  options: BrowserPoolContextOptions
): Promise<PooledContext> {
  if (!isPoolEnabled()) {
    throw new Error(
      "browserPool: OMNIROUTE_BROWSER_POOL=off — context requested but pool is disabled"
    );
  }
  const headless = options.headless !== false;
  const poolKey = `${headless ? "headless" : "headed"}:${key}`;
  const existing = state.contexts.get(poolKey);
  if (existing) {
    existing.lastUsed = Date.now();
    state.lastActivity = Date.now();
    state.metrics.contextsReused++;
    resetIdleTimer();
    return existing;
  }

  // Dedup concurrent creations for the same key
  const pending = state.pendingContexts.get(poolKey);
  if (pending) return pending.promise;

  const createPromise = (async (): Promise<PooledContext> => {
    // Resolve the proxy first: a record that cannot be used must fail before a
    // browser is launched, or the launch would finish ownerless with no idle
    // timer scheduled for it.
    const proxy = await resolveBrowserContextProxy(key, options, options.proxyDeps);
    const browser = await launchBrowser(options);
    const isStealth = headless && (state.engine === "obscura" || state.cloakLaunch !== null);
    const context = await browser.newContext({
      userAgent: options.userAgent || DEFAULT_USER_AGENT,
      locale: options.locale || "en-US",
      timezoneId: options.timezone || "America/New_York",
      viewport: { width: 1280, height: 800 },
      ...(options.storageState ? { storageState: options.storageState } : {}),
      ...(proxy ? { proxy } : {}),
    });

    await seedContextSession(context, options);
    const warmupPage = await createWarmupPage(context, options.warmupUrl);

    // Guard: if shutdownPool() ran while we were creating this context,
    // the browser we obtained is now closed. Close our temp context and
    // throw so the caller knows to retry.
    if (currentBrowser(headless) !== browser) {
      await context.close().catch(() => {});
      if (warmupPage) {
        await warmupPage.close().catch(() => {});
      }
      throw new Error("Pool shut down during context creation");
    }

    const pooled: PooledContext = {
      id: poolKey,
      context,
      warmupPage,
      lastUsed: Date.now(),
      isStealth,
    };
    state.contexts.set(poolKey, pooled);
    state.metrics.contextsCreated++;
    state.lastActivity = Date.now();
    resetIdleTimer();
    startEvictTimer();
    return pooled;
  })();

  state.pendingContexts.set(poolKey, { promise: createPromise, createdAt: Date.now() });
  createPromise
    .then(() => settlePendingContext(poolKey, false))
    .catch(() => settlePendingContext(poolKey, true));

  return createPromise;
}

export async function openPage(pooled: PooledContext): Promise<Page> {
  return pooled.context.newPage();
}

export async function releaseBrowserContext(key: string): Promise<void> {
  const resolvedKey = [key, `headless:${key}`, `headed:${key}`].find((candidate) =>
    state.contexts.has(candidate)
  );
  if (!resolvedKey) return;
  const pooled = state.contexts.get(resolvedKey);
  if (!pooled) return;
  state.contexts.delete(resolvedKey);
  state.metrics.contextsReleased++;
  try {
    await pooled.context.close();
  } catch {
    /* ignore */
  }
  if (state.contexts.size === 0) {
    await shutdownPool("last-context-closed");
  }
}

export async function shutdownPool(reason: string): Promise<void> {
  state.generation++;
  state.metrics.shutdowns++;
  state.metrics.lastShutdownReason = reason;
  if (state.idleTimer) {
    clearTimeout(state.idleTimer);
    state.idleTimer = null;
  }
  if (state.evictTimer) {
    clearInterval(state.evictTimer);
    state.evictTimer = null;
  }
  state.pendingContexts.clear();
  for (const [key, pooled] of state.contexts) {
    try {
      await pooled.context.close();
    } catch {
      /* ignore */
    }
    state.contexts.delete(key);
  }
  if (state.browser) {
    try {
      await state.browser.close();
    } catch {
      /* ignore */
    }
    state.browser = null;
  }
  if (state.headedBrowser) {
    try {
      await state.headedBrowser.close();
    } catch {
      /* ignore */
    }
    state.headedBrowser = null;
  }
  state.launching = null;
  state.headedLaunching = null;
  stopVirtualDisplay();
  // A SOCKS bridge belongs to the executor that acquired it, not to this pool:
  // gemini-web keeps its own browser lease, so a pool shutdown triggered by an
  // unrelated context must not tear its loopback listener down.
  // #12274: the shared Obscura server is owned by ./obscura.ts and reused by
  // executors (cloudflare-playground), so closing the pool's CDP connection is
  // enough — never kill the server here.
  state.engine = null;
  state.lastActivity = Date.now();
  // Avoid unused-parameter lint: log reason via debug if anyone hooks
  // process.on('exit') and prints state.
  void reason;
}

export function getBrowserPoolStatus(): {
  enabled: boolean;
  contexts: number;
  browserRunning: boolean;
  engine: PoolEngine | null;
  stealthAvailable: boolean;
  lastActivityAgoMs: number;
} {
  return {
    enabled: isPoolEnabled(),
    contexts: state.contexts.size,
    browserRunning: state.browser !== null || state.headedBrowser !== null,
    engine: state.engine,
    stealthAvailable: state.engine === "obscura" || state.cloakLaunch !== null,
    lastActivityAgoMs: state.lastActivity === 0 ? -1 : Date.now() - state.lastActivity,
  };
}

/**
 * #3368 PR7 — browser-pool observability. Returns live status plus cumulative
 * lifecycle telemetry (launches, context create/reuse/evict/release counts,
 * failures, shutdowns). Surfaced via the omniroute_browser_pool_status MCP tool.
 */
export function getBrowserPoolMetrics(): {
  status: ReturnType<typeof getBrowserPoolStatus>;
  metrics: BrowserPoolMetrics;
} {
  return { status: getBrowserPoolStatus(), metrics: { ...state.metrics } };
}

/** Test-only: reset cumulative metrics so assertions start from a clean slate. */
export function __resetBrowserPoolMetricsForTest(): void {
  state.metrics = createBrowserPoolMetrics();
}

export async function readPageResponseBody(
  response: import("playwright").Response
): Promise<{ status: number; headers: Record<string, string>; body: Buffer<ArrayBuffer> }> {
  const headers: Record<string, string> = {};
  for (const [name, value] of Object.entries(response.headers())) {
    headers[name] = value;
  }
  const body = await response.body();
  return { status: response.status(), headers, body: Buffer.from(body) };
}
