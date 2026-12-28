import { setTimeout as wait } from "node:timers/promises";
import { z } from "zod";

import { apiFetch } from "../api.mjs";
import { UnknownContextError } from "../contexts.mjs";
import { t } from "../i18n.mjs";
import { emit } from "../output.mjs";
import { maybePrintStarHint } from "../starHint.mjs";

const statusSchema = [
  { key: "feed", header: "Feed" },
  { key: "available", header: "Available" },
  { key: "version", header: "Version" },
  { key: "tier", header: "Tier" },
  { key: "fetchedAt", header: "Fetched" },
];

const syncSchema = [
  { key: "feed", header: "Feed" },
  { key: "status", header: "Status" },
  { key: "version", header: "Version" },
  { key: "reason", header: "Reason" },
];

// Durations must fit in a Node timer when converted to milliseconds.
const positiveSeconds = z.int().positive().max(2_147_483);
const starLogin = z.string().regex(/^[a-z0-9][a-z0-9-]{0,38}$/i);
const starDate = z.iso.datetime({ offset: true });
const starStartSchema = z.object({
  flowId: z.string().min(1),
  userCode: z.string().regex(/^[a-z0-9-]{1,32}$/i),
  verificationUri: z.literal("https://github.com/login/device"),
  expiresInSeconds: positiveSeconds,
  intervalSeconds: positiveSeconds,
});
const starStatusSchema = z.object({
  star: z.object({
    state: z.enum(["unlocked", "locked", "announced", "not_required"]),
    login: starLogin.nullable(),
    expiresAt: starDate.nullable(),
    enforceAfter: starDate.nullable(),
  }),
});
const starResultSchema = z.discriminatedUnion("state", [
  z.object({ state: z.literal("unlocked"), login: starLogin, expiresAt: starDate }),
  z.object({ state: z.literal("slow_down"), intervalSeconds: positiveSeconds }),
  z.object({
    state: z.enum(["pending", "expired", "denied", "not_starred", "token_invalid", "unavailable"]),
  }),
  z.object({
    state: z.literal("rate_limited"),
    retryAfterSeconds: z.int().nonnegative().optional(),
  }),
]);
const starExitCodes = {
  unlocked: 0,
  locked: 0,
  announced: 0,
  not_required: 0,
  forgotten: 0,
  not_starred: 2,
  expired: 3,
  denied: 3,
  rate_limited: 4,
  unavailable: 4,
};

function starResultMessage(result) {
  const messages = {
    unlocked: result.login ? t("radar.star.unlocked", result) : t("radar.star.unlockedStatus"),
    locked: t("radar.star.locked"),
    announced: t("radar.star.announced", result),
    not_required: t("radar.star.notRequired"),
    forgotten: t("radar.star.forgotten"),
    not_starred: `${t("radar.star.not_starred")} ${t("radar.star.recheckHint")}`,
    expired: t("radar.star.expired"),
    denied: t("radar.star.denied"),
    rate_limited: t("radar.star.tryLater"),
    unavailable: t("radar.star.tryLater"),
    token_invalid: t("radar.star.tokenInvalid"),
    not_configured: t("radar.star.notConfigured"),
    login_required: t("radar.star.loginRequired"),
    conflicting_options: t("radar.star.conflictingOptions"),
  };
  return messages[result.state] ?? t("radar.star.error");
}

async function starApi(path, opts, init) {
  const response = await apiFetch(path, {
    ...opts,
    ...init,
    acceptNotOk: true,
    retry: false,
    redirect: "error",
  });
  const body = await response.json().catch(() => null);
  return { status: response.status, body };
}

const starConflictStates = {
  star_login_required: "login_required",
  star_not_required: "not_required",
};

function readStarConflict({ status, body }) {
  const state = status === 409 ? starConflictStates[body?.error?.code] : undefined;
  return state ? { state } : null;
}

function readStarResult({ status, body }) {
  const parsed = starResultSchema.safeParse(body);
  return status === 200 && parsed.success ? parsed.data : { state: "error" };
}

async function pollForStar(api, { flowId, expiresInSeconds, intervalSeconds }, sleep) {
  let remainingMs = expiresInSeconds * 1000;
  let intervalMs = intervalSeconds * 1000;
  while (intervalMs < remainingMs) {
    const beforeSleep = performance.now();
    await sleep(intervalMs);
    const beforePoll = performance.now();
    remainingMs -= Math.max(intervalMs, beforePoll - beforeSleep);
    if (remainingMs <= 0) return { state: "expired" };

    const result = readStarResult(
      await api("/api/radar/star/poll", { method: "POST", body: { flowId } })
    );
    remainingMs -= performance.now() - beforePoll;
    if (result.state === "pending") continue;
    if (result.state !== "slow_down") return result;
    intervalMs = Math.max(intervalMs + 5000, result.intervalSeconds * 1000);
  }
  if (remainingMs > 0) await sleep(remainingMs);
  return { state: "expired" };
}

async function authorizeStar(api, sleep, showPrompt) {
  const response = await api("/api/radar/star/start", { method: "POST", body: {} });
  const conflict = readStarConflict(response);
  if (conflict) return conflict;
  const { status, body } = response;
  if (status === 502) return { state: "unavailable" };
  if (status === 503 && body?.error?.code === "star_not_configured")
    return { state: "not_configured" };
  const start = starStartSchema.safeParse(body);
  if (status !== 200 || !start.success) return { state: "error" };
  showPrompt(start.data);
  return pollForStar(api, start.data, sleep);
}

async function runStarAction({ status, forget, recheck }, api, authorize) {
  if ([status, forget, recheck].filter(Boolean).length > 1) return { state: "conflicting_options" };
  if (status) {
    const response = await api("/api/radar/status", { method: "GET" });
    const parsed = starStatusSchema.safeParse(response.body);
    return response.status === 200 && parsed.success ? parsed.data.star : { state: "error" };
  }
  if (forget) {
    const response = await api("/api/radar/star", { method: "DELETE" });
    return response.status === 200 && response.body?.ok === true
      ? { state: "forgotten" }
      : { state: "error" };
  }
  if (recheck) {
    const response = await api("/api/radar/star/recheck", { method: "POST", body: {} });
    return readStarConflict(response) ?? readStarResult(response);
  }
  return authorize();
}

/**
 * @param {{ status?: boolean, forget?: boolean, recheck?: boolean, json?: boolean, output?: string }} opts
 * @param {{
 *   api?: (path: string, init?: { method?: string, body?: object }) => Promise<{ status: number, body: unknown }>,
 *   write?: (line: string) => void,
 *   sleep?: (ms: number) => Promise<void>
 * }} deps
 * @returns {Promise<number>}
 */
export async function runRadarStarCommand(opts = {}, deps = {}) {
  const api = deps.api ?? ((path, init) => starApi(path, opts, init));
  const write = deps.write ?? ((line) => process.stdout.write(`${line}\n`));
  const json = opts.json || opts.output === "json";
  const showPrompt = ({ userCode, verificationUri, expiresInSeconds }) => {
    if (json) {
      // Keep stdout available for the final result while the user authorizes.
      process.stderr.write(`${JSON.stringify({ userCode, verificationUri, expiresInSeconds })}\n`);
    } else {
      write(t("radar.star.prompt", { userCode, verificationUri }));
    }
  };

  let result;
  try {
    result = await runStarAction(opts, api, () =>
      authorizeStar(api, deps.sleep ?? wait, showPrompt)
    );
  } catch (error) {
    if (error instanceof UnknownContextError) throw error;
    // The API's error text can contain request or response data.
    result = { state: "error" };
  }
  write(json ? JSON.stringify(result) : starResultMessage(result));
  return starExitCodes[result.state] ?? 1;
}

function exitCodeFor(response) {
  return Number.isInteger(response.exitCode) ? response.exitCode : response.status === 401 ? 4 : 1;
}

export async function runRadarStatusCommand(opts = {}) {
  const response = await apiFetch("/api/radar/status", { acceptNotOk: true });
  if (!response.ok) return exitCodeFor(response);
  const data = await response.json();
  if (opts.output === "json") {
    emit(data, opts);
    return 0;
  }
  const rows = Object.entries(data.feeds ?? {}).map(([feed, value]) => ({
    feed,
    ...(value && typeof value === "object" ? value : { available: false }),
  }));
  emit(rows, opts, statusSchema);
  return 0;
}

export async function runRadarSyncCommand(opts = {}) {
  const response = await apiFetch("/api/radar/sync-all", {
    method: "POST",
    body: {},
    acceptNotOk: true,
  });
  if (!response.ok) return exitCodeFor(response);
  const data = await response.json();
  if (opts.output === "json") {
    emit(data, opts);
    return 0;
  }
  const rows = Object.entries(data).map(([feed, value]) => ({
    feed,
    ...(value && typeof value === "object" ? value : { status: "error" }),
  }));
  emit(rows, opts, syncSchema);
  maybePrintStarHint(opts);
  return 0;
}

export function registerRadar(program) {
  const radar = program.command("radar").description(t("radar.description"));
  radar
    .command("status")
    .description(t("radar.status"))
    .action(async (_opts, command) => {
      const code = await runRadarStatusCommand(command.optsWithGlobals());
      if (code !== 0) process.exitCode = code;
    });
  radar
    .command("sync")
    .description(t("radar.sync"))
    .action(async (_opts, command) => {
      const code = await runRadarSyncCommand(command.optsWithGlobals());
      if (code !== 0) process.exitCode = code;
    });
  radar
    .command("star")
    .description(t("radar.star.description"))
    .option("--status", t("radar.star.statusOption"))
    .option("--forget", t("radar.star.forgetOption"))
    .option("--recheck", t("radar.star.recheckOption"))
    .option("--json", t("radar.star.jsonOption"))
    .action(async (_opts, command) => {
      const code = await runRadarStarCommand(command.optsWithGlobals());
      if (code !== 0) process.exitCode = code;
    });
}
