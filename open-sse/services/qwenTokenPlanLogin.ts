/**
 * The console login that reads the quota of a Qwen (Alibaba) Token Plan connection. It is saved on
 * the connection, encrypted, and renews itself. It is used for the three read calls below only.
 */
import { randomUUID } from "node:crypto";
import { resolveAlibabaProviderRegion } from "@/shared/constants/alibabaProviderRegions";
import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";
import { fetchWithConnectionProxy } from "./connectionProxyFetch.ts";
import {
  ConsoleLoginError,
  callConsole,
  isConsoleLoginFresh,
  issueConsoleToken,
  renewConsoleLogin,
  revokeConsoleLogin,
  type ConsoleAnswer,
  type ConsoleFetch,
  type ConsoleLogin,
  type ConsoleRegion,
} from "./modelStudioConsole.ts";
import { throttleQuotaFetch } from "./quotaFetchThrottle.ts";

export const TOKEN_PLAN_PROVIDER = "qwen-cloud-token-plan";

/** How long a login rests after a failure, so that not every quota check sends or waits for it. */
const REST_MS = { ended: Infinity, expired: 60 * 60_000, unavailable: 30_000 } as const;
/** How long a reader waits for a renewal. The renewal itself goes on, because it has one answer. */
const RENEWAL_WAIT_MS = 10_000;
const API_PREFIX = "zeldaHttp.apikeyMgr./tokenplan/personal/api/v2/";
const COMMODITY_CODES: Readonly<Record<ConsoleRegion, string>> = {
  "global-sg": "sfm_tokenplansolo_public_intl",
  "china-beijing": "sfm_tokenplansolo_public_cn",
};

export type TokenPlanEndpoint = "usage" | "quota-config" | "subscription";
type Settings = Record<string, unknown>;

export interface TokenPlanLogin extends ConsoleLogin {
  /** Names one login of an operator. A renewal keeps it, a new login has another one. */
  id: string;
  region: ConsoleRegion;
  consoleToken: string;
}

/** Everything that a login saves on the connection. Undefined removes it. */
export function tokenPlanLoginFields(login: TokenPlanLogin | undefined): Settings {
  return {
    qwenConsoleLoginId: login?.id,
    qwenConsoleRefreshToken: login?.refreshToken,
    qwenConsoleAccessToken: login?.accessToken,
    qwenConsoleAccessTokenExpiresAt: login?.expiresAt,
    qwenConsoleToken: login?.consoleToken,
    qwenConsoleRegion: login?.region,
  };
}

const text = (value: unknown): string => (typeof value === "string" ? value : "");
const isRegion = (region: string): region is ConsoleRegion => region in COMMODITY_CODES;

function savedLogin(settings: Settings = {}): TokenPlanLogin | null {
  const refreshToken = text(settings.qwenConsoleRefreshToken);
  const region = text(settings.qwenConsoleRegion);
  if (!refreshToken || !isRegion(region)) return null;
  return {
    id: text(settings.qwenConsoleLoginId),
    region,
    refreshToken,
    accessToken: text(settings.qwenConsoleAccessToken),
    expiresAt: Number(settings.qwenConsoleAccessTokenExpiresAt) || 0,
    consoleToken: text(settings.qwenConsoleToken),
  };
}

interface LoginState {
  login: TokenPlanLogin;
  rest?: { status: keyof typeof REST_MS; until: number };
  renewal?: Promise<void>;
}

// A route can be compiled more than once, and two copies must not use up one refresh token.
const holder = globalThis as typeof globalThis & { __tokenPlanStates?: Map<string, LoginState> };
/** The newest login by connection. It also keeps a renewal that did not reach the database. */
const states = (holder.__tokenPlanStates ??= new Map<string, LoginState>());

/** A caller can hold settings from before the last renewal, or from after one of another process. */
function stateOf(connectionId: string, saved: TokenPlanLogin): LoginState {
  const known = states.get(connectionId);
  if (known?.login.id === saved.id && known.login.expiresAt >= saved.expiresAt) return known;
  const state: LoginState = { login: saved };
  states.set(connectionId, state);
  return state;
}

/** Sends over the egress of the connection. A committed answer carries tokens that exist only once. */
export const consoleFetcher =
  (connectionId: string, isCommitted = false): ConsoleFetch =>
  (url, init) =>
    fetchWithConnectionProxy(connectionId, url, init, { isCommitted });

/**
 * Writes a renewed login, unless the connection has another login, or none, by now. The login works
 * without the write, and the next renewal tries it again.
 */
async function saveRenewal(connectionId: string, login: TokenPlanLogin) {
  await getRegisteredConnectionStore()
    ?.mergeConnectionProviderSpecificData(connectionId, (current) =>
      text(current.qwenConsoleLoginId) === login.id && current.qwenConsoleRefreshToken
        ? tokenPlanLoginFields(login)
        : null
    )
    .catch(() => undefined);
}

/** The refresh token is used up or revoked, so only a new login helps. */
class LoginEndedError extends Error {}

async function renew(connectionId: string, state: LoginState): Promise<void> {
  const { region } = state.login;
  let isRenewed = false;
  const refresh = async () => {
    const { refreshToken } = state.login;
    const next = await renewConsoleLogin(
      region,
      refreshToken,
      consoleFetcher(connectionId, true)
    ).catch((error) => {
      throw error.code === "invalid_grant" ? new LoginEndedError() : error;
    });
    isRenewed = true;
    state.login = { ...state.login, ...next };
    // The old refresh token is used up, so the new one is saved before the next step can fail.
    await saveRenewal(connectionId, state.login);
  };
  const issue = () =>
    issueConsoleToken(region, state.login.accessToken, consoleFetcher(connectionId));

  if (!isConsoleLoginFresh(state.login)) await refresh();
  let consoleToken: string;
  try {
    consoleToken = await issue();
  } catch (error) {
    // The account can end an access token early. One that was just renewed is not tried again.
    if (isRenewed || !(error instanceof ConsoleLoginError) || error.reason !== "refused") {
      throw error;
    }
    await refresh();
    consoleToken = await issue();
  }
  state.login = { ...state.login, consoleToken };
  await saveRenewal(connectionId, state.login);
}

/** One renewal at a time: a refresh token may work only once. */
async function renewOnce(connectionId: string, state: LoginState): Promise<void> {
  state.renewal ??= renew(connectionId, state).finally(() => {
    state.renewal = undefined;
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooLong = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error("The renewal takes too long")), RENEWAL_WAIT_MS);
  });
  await Promise.race([state.renewal, tooLong]).finally(() => clearTimeout(timer));
}

async function callPlan(connectionId: string, login: TokenPlanLogin, endpoint: TokenPlanEndpoint) {
  await throttleQuotaFetch();
  return callConsole(
    login.region,
    login.consoleToken,
    `${API_PREFIX}${endpoint}`,
    { commodityCode: COMMODITY_CODES[login.region] },
    consoleFetcher(connectionId)
  );
}

/** The answer, and the login that it belongs to. Another reader can renew the login meanwhile. */
async function askPlan(
  connectionId: string,
  state: LoginState,
  endpoint: TokenPlanEndpoint
): Promise<{ answer: ConsoleAnswer | { status: "ended" }; login: TokenPlanLogin }> {
  const ask = async (login: TokenPlanLogin) => ({
    answer: await callPlan(connectionId, login, endpoint),
    login,
  });
  const { consoleToken } = state.login;
  if (consoleToken) {
    const first = await ask(state.login);
    if (first.answer.status !== "expired") return first;
  }
  try {
    // Another call can have renewed the login while this one was under way.
    if (state.login.consoleToken === consoleToken) await renewOnce(connectionId, state);
    return await ask(state.login);
  } catch (error) {
    const isRefused = error instanceof ConsoleLoginError && error.reason === "refused";
    const status =
      error instanceof LoginEndedError ? "ended" : isRefused ? "expired" : "unavailable";
    return { answer: { status }, login: state.login };
  }
}

/** The saved login, when it belongs to the region that the connection uses. */
function usableState(connectionId: string, settings: Settings | undefined): LoginState | null {
  const saved = savedLogin(settings);
  // The consoles of both regions know different accounts and plans.
  const isUsable = saved?.region === resolveAlibabaProviderRegion(TOKEN_PLAN_PROVIDER, settings);
  return isUsable ? stateOf(connectionId, saved) : null;
}

/** The stored settings. A caller can hold some from before a logout, which would use its login. */
async function currentSettings(
  connectionId: string,
  settings: Settings | undefined
): Promise<Settings | undefined> {
  const store = getRegisteredConnectionStore();
  if (!store || !savedLogin(settings)) return settings;
  const row = (await store.getProviderConnectionById(connectionId)) as {
    providerSpecificData?: Settings;
  } | null;
  return row?.providerSpecificData;
}

/** Whether the connection has a login that Alibaba did not end, as far as known. */
export function hasTokenPlanLogin(connectionId: string, settings: Settings | undefined): boolean {
  const state = usableState(connectionId, settings);
  return state !== null && state.rest?.status !== "ended";
}

/** Reads one part of the plan with the saved login, or null when that does not work. */
export async function readTokenPlanWithLogin(
  connectionId: string,
  settings: Settings | undefined,
  endpoint: TokenPlanEndpoint
): Promise<{ payload: unknown } | null> {
  const state = usableState(connectionId, await currentSettings(connectionId, settings));
  if (!state || (state.rest && state.rest.until > Date.now())) return null;
  const { answer, login } = await askPlan(connectionId, state, endpoint);
  if (answer.status === "ok") return answer;
  // A late failure of an older token says nothing about the one that replaced it.
  if (state.login === login) {
    state.rest = { status: answer.status, until: Date.now() + REST_MS[answer.status] };
  }
  return null;
}

/** Checks a new login by reading the quota with it. Throws when the plan cannot be read. */
export async function openTokenPlanLogin(
  connectionId: string,
  region: ConsoleRegion,
  login: ConsoleLogin
): Promise<TokenPlanLogin> {
  const consoleToken = await issueConsoleToken(
    region,
    login.accessToken,
    consoleFetcher(connectionId)
  );
  const opened = { ...login, id: randomUUID(), region, consoleToken };
  const answer = await callPlan(connectionId, opened, "usage");
  if (answer.status !== "ok") {
    throw new ConsoleLoginError(
      "unavailable",
      "The console did not return the quota. Try again in a moment."
    );
  }
  if (!answer.payload) {
    throw new ConsoleLoginError("refused", "This account has no personal Token Plan to read");
  }
  return opened;
}

/** Ends a login at Alibaba, after the caller removed it from the connection. */
export async function endTokenPlanLogin(
  connectionId: string,
  settings: Settings | undefined
): Promise<void> {
  const saved = savedLogin(settings);
  if (!saved) return;
  const state = stateOf(connectionId, saved);
  states.delete(connectionId);
  // A renewal that still runs replaces the refresh token.
  await state.renewal?.catch(() => undefined);
  const { region, refreshToken } = state.login;
  await revokeConsoleLogin(region, refreshToken, consoleFetcher(connectionId));
}
