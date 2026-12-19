#!/usr/bin/env node
// Smoke-test the loaded candidate image against a fresh container.
//
// Env:
//   IMAGE                local Docker image reference (required)
//   PORT                 HTTP port on the runner (default 20128)
//   TIMEOUT_SECONDS      health polling budget (default 180)
//   NAME                 container name (default omniroute-candidate-smoke)
//   GITHUB_STEP_SUMMARY  optional file for check results
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { appendFileSync } from "node:fs";
import { setTimeout as sleepFor } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const INITIAL_PASSWORD = "CHANGEME";
const POLL_INTERVAL_MS = 1_000;
const REQUEST_TIMEOUT_MS = 10_000;
const MODULE_ERROR = /Cannot find module|MODULE_NOT_FOUND|ERR_MODULE_NOT_FOUND|reflect polyfill/i;
const PROBES = [
  { path: "/api/auth/passkey/credentials", method: "GET", statuses: [200] },
  {
    path: "/api/auth/passkey/register/options",
    method: "POST",
    body: { currentPassword: INITIAL_PASSWORD },
    statuses: [200],
  },
  { path: "/api/auth/passkey/register/options", method: "POST", body: {}, statuses: [400] },
  { path: "/api/auth/passkey/login/options", method: "POST", body: {}, statuses: [404, 200] },
  { path: "/api/auth/passkey/credentials", method: "GET", anonymous: true, statuses: [401] },
];

function report(result, log, passed, message) {
  if (!passed) result.exitCode = 1;
  const line = `${passed ? "PASS" : "FAIL"} ${message}`;
  result.summary.push(`- ${line}`);
  log(passed ? line : `::error::${line}`);
}

function defaultRun(command, args) {
  return spawnSync(command, args, {
    encoding: "utf8",
    shell: false,
    timeout: 30_000,
    maxBuffer: 8 * 1024 * 1024,
  });
}

function docker(run, args) {
  try {
    return run("docker", args);
  } catch {
    // A runner error can contain the full argv, including the generated credentials.
    return { status: null };
  }
}

function startContainer(run, { image, name, port }) {
  // The default password is accepted only from loopback, which port publishing breaks.
  return docker(run, [
    "run",
    "-d",
    "--name",
    name,
    "--network",
    "host",
    "-e",
    `PORT=${port}`,
    "-e",
    `DASHBOARD_PORT=${port}`,
    "-e",
    `JWT_SECRET=${randomBytes(32).toString("hex")}`,
    "-e",
    `API_KEY_SECRET=${randomBytes(32).toString("hex")}`,
    "-e",
    `INITIAL_PASSWORD=${INITIAL_PASSWORD}`,
    "-e",
    "AUTH_COOKIE_SECURE=false",
    image,
  ]);
}

async function request(fetch, url, options, timeout = REQUEST_TIMEOUT_MS) {
  try {
    const response = await fetch(url, {
      ...options,
      redirect: "manual",
      signal: AbortSignal.timeout(timeout),
    });
    await response.body?.cancel();
    return response;
  } catch {
    // Report the absence of an HTTP status without dumping request or response data.
    return null;
  }
}

function httpStatus(response) {
  return response ? `HTTP ${response.status}` : "no response";
}

async function waitForHealth(origin, budget, { fetch, sleep, now }) {
  const deadline = now() + budget;
  let lastResponse = null;
  let remaining = deadline - now();
  while (remaining > 0) {
    const timeout = Math.ceil(Math.min(remaining, REQUEST_TIMEOUT_MS));
    lastResponse = await request(fetch, `${origin}/api/health`, { method: "GET" }, timeout);
    if (lastResponse?.status === 200) return lastResponse;
    remaining = deadline - now();
    if (remaining > 0) await sleep(Math.min(remaining, POLL_INTERVAL_MS));
    remaining = deadline - now();
  }
  return lastResponse;
}

export function authCookie(headers) {
  return headers
    ?.getSetCookie()
    .find((cookie) => /^auth_token=[^;]/.test(cookie))
    ?.split(";", 1)[0];
}

function authOptions(origin, { method, body }, cookie) {
  const headers = { Origin: origin };
  if (cookie) headers.Cookie = cookie;
  if (body === undefined) return { method, headers };
  headers["Content-Type"] = "application/json";
  return { method, headers, body: JSON.stringify(body) };
}

async function checkProbe(fetch, origin, probe, cookie, check) {
  const options = authOptions(origin, probe, probe.anonymous ? undefined : cookie);
  const response = await request(fetch, `${origin}${probe.path}`, options);
  const status = response?.status;
  const passed = status < 500 && probe.statuses.includes(status);
  const context = probe.anonymous ? " without cookie" : "";
  check(
    passed,
    `${probe.method} ${probe.path}${context} — ${httpStatus(response)} (expected ${probe.statuses.join(" or ")})`
  );
}

async function checkHttp({ origin, budget }, clock, check) {
  const health = await waitForHealth(origin, budget, clock);
  const ready = health?.status === 200;
  check(
    ready,
    `GET /api/health — ${ready ? "HTTP 200" : `timed out, last attempt: ${httpStatus(health)}`}`
  );
  if (!ready) return;

  const options = authOptions(origin, { method: "POST", body: { password: INITIAL_PASSWORD } });
  const login = await request(clock.fetch, `${origin}/api/auth/login`, options);
  const cookie = authCookie(login?.headers);
  check(
    login?.status === 200 && Boolean(cookie),
    `POST /api/auth/login — ${httpStatus(login)} (${cookie ? "auth_token received" : "missing auth_token"})`
  );
  if (login?.status !== 200 || !cookie) return;

  for (const probe of PROBES) await checkProbe(clock.fetch, origin, probe, cookie, check);
}

function checkLogs(run, name, check) {
  const { status, stdout, stderr } = docker(run, ["logs", name]);
  const found = MODULE_ERROR.test(`${stdout ?? ""}\n${stderr ?? ""}`);
  const detail = found ? "module-loading error detected" : "no module-loading errors detected";
  check(status === 0 && !found, `Docker log scan — exit ${status ?? "unavailable"}, ${detail}`);
}

function smokeConfig(env) {
  if (!env.IMAGE?.trim()) throw new Error("IMAGE is required.");
  const port = Number(env.PORT || 20128);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT is invalid.");
  const budget = Number(env.TIMEOUT_SECONDS || 180) * 1_000;
  if (!Number.isSafeInteger(budget) || budget < 1) throw new Error("TIMEOUT_SECONDS is invalid.");
  return {
    image: env.IMAGE,
    name: env.NAME || "omniroute-candidate-smoke",
    port,
    origin: `http://localhost:${port}`,
    budget,
  };
}

async function checkContainer(run, config, clock, check) {
  try {
    const { status } = startContainer(run, config);
    check(status === 0, `Docker run — exit ${status ?? "unavailable"}`);
    if (status !== 0) return;

    try {
      await checkHttp(config, clock, check);
    } finally {
      checkLogs(run, config.name, check);
    }
  } finally {
    const { status } = docker(run, ["rm", "-f", config.name]);
    check(status === 0, `Docker cleanup — exit ${status ?? "unavailable"}`);
  }
}

export async function smoke(
  env,
  {
    run = defaultRun,
    fetch = globalThis.fetch,
    sleep = sleepFor,
    now = Date.now,
    log = console.log,
  } = {}
) {
  const result = { exitCode: 0, summary: [] };
  const check = (passed, message) => report(result, log, passed, message);
  let config;
  try {
    config = smokeConfig(env);
  } catch (error) {
    check(false, error.message);
  }
  if (config) {
    try {
      await checkContainer(run, config, { fetch, sleep, now }, check);
    } catch {
      check(false, "Smoke checks ended unexpectedly.");
    }
  }
  return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const env = process.env;
  const result = await smoke(env);
  if (env.GITHUB_STEP_SUMMARY) {
    appendFileSync(
      env.GITHUB_STEP_SUMMARY,
      `### Candidate image smoke checks\n\n${result.summary.join("\n")}\n`
    );
  }
  process.exitCode = result.exitCode;
}
