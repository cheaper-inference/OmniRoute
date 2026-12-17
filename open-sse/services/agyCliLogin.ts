/**
 * agyCliLogin.ts — bring another agy account in from the dashboard.
 *
 * The ACP transport holds no token of OmniRoute's own: the CLI signs in and
 * keeps the token. A second account therefore cannot be added by pasting
 * credentials — agy has to sign in itself, in a home of its own. `agy acp
 * --login` is that entry point (1.5+, "ACP terminal auth"): it prints Google's
 * link and reads the code from stdin, then stores the token where agy keeps it,
 * which for a home started with SSH_CONNECTION set is
 * `<home>/.gemini/antigravity-cli/antigravity-oauth-token` rather than the
 * keyring entry every account would share (agyCliPlatform.ts:accountEnv).
 *
 * The process must outlive the request that starts it: the operator needs the
 * link before the code exists. One login is kept here at a time (magpie's
 * login.mjs keeps exactly one too), a session is dropped after 15 minutes, and
 * neither the code nor the token is ever logged or returned.
 *
 * Spawning is reachable only from the loopback-only route that imports this
 * module (Hard Rules #15 + #17). `spawn` is a test seam so the flow is covered
 * without a real agy.
 */
import fs from "node:fs";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";

import { sanitizeErrorMessage } from "../utils/error.ts";

import {
  agySpawnSpec,
  childEnv,
  dropHome,
  ensureAgyBinary,
  getOfficialAgyInstallCommand,
  inAccount,
  newHome,
  readAccountToken,
} from "./agyCliPlatform.ts";
import { agyVersion, compareVersions, MIN_AGY_VERSION } from "./usage/agyCli.ts";

// Google's sign-in link, as agy prints it. Anchored on the host agy uses so a
// line of unrelated output cannot be mistaken for the link.
const SIGN_IN_LINK = /https:\/\/accounts\.google\.com\/[^\s"'<>]+/;
/**
 * How long a link that ends the buffer must stop growing before it is handed
 * out. The CLI usually prints a whole line, but nothing guarantees a URL lands
 * in one chunk, and a truncated link sends the operator to a broken page.
 */
const LINK_QUIET_MS = 300;
/** What an agy without `acp --login` answers instead of a link. */
const NO_LOGIN = /Prompts are read only from|unexpected argument "acp|Usage:/;
const MAX_OUTPUT_BYTES = 64 * 1024;
const LINK_TIMEOUT_MS = 30_000;
const FINISH_TIMEOUT_MS = 60_000;
const SESSION_TTL_MS = 15 * 60 * 1000;
const MAX_CODE_BYTES = 4096;

/** A failure the route can map to a status and a stable `code`. */
export class AgyLoginError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status = 500, code = "agy_login_failed") {
    super(message);
    this.name = "AgyLoginError";
    this.status = status;
    this.code = code;
  }
}

/**
 * The part of a child process this module uses. Structural on purpose: the
 * tests hand in streams without a real process, and `spawn()`'s result
 * satisfies it as it is.
 */
export type AgyLoginChild = {
  stdout: NodeJS.ReadableStream | null;
  stderr: NodeJS.ReadableStream | null;
  stdin: NodeJS.WritableStream | null;
  once(event: "exit", listener: (code: number | null) => void): unknown;
  once(event: "error", listener: (error: Error) => void): unknown;
  kill(signal?: NodeJS.Signals | number): boolean;
};

/** A spawn environment as childEnv builds it (`NodeJS.ProcessEnv` needs NODE_ENV). */
type EnvRecord = Record<string, string | undefined>;

export type AgyLoginSpawn = (input: {
  binary: string;
  args: string[];
  env: EnvRecord;
}) => AgyLoginChild;

export type AgyLoginOptions = {
  env?: NodeJS.ProcessEnv;
  binary?: string | null;
  linkTimeoutMs?: number;
  finishTimeoutMs?: number;
  sessionTtlMs?: number;
  spawn?: AgyLoginSpawn;
};

export type StartedAgyLogin = { loginId: string; url: string };

export type FinishedAgyLogin = { email: string; homeId: string };

type PendingLogin = {
  id: string;
  homeId: string;
  home: string;
  child: AgyLoginChild;
  exit: Promise<number | null>;
  /** Set when the link arrives: the sign-in's own 15-minute window. */
  ttl?: NodeJS.Timeout;
  settled: boolean;
  /** Told when a newer start or the operator takes this sign-in away. */
  onCancel?: () => void;
};

// One sign-in at a time: a second start ends the first, exactly as magpie does.
const pending = new Map<string, PendingLogin>();

const defaultSpawn: AgyLoginSpawn = ({ binary, args, env }) => {
  const spec = agySpawnSpec(binary, args, process.platform, env as NodeJS.ProcessEnv);
  return spawn(spec.file, spec.args, {
    ...spec.options,
    env: env as NodeJS.ProcessEnv,
    stdio: ["pipe", "pipe", "pipe"],
    windowsHide: true,
  }) as unknown as AgyLoginChild;
};

function killQuietly(child: AgyLoginChild): void {
  try {
    child.kill();
  } catch {
    /* already gone */
  }
}

/**
 * Remove a home whose sign-in never completed.
 *
 * It is removed twice on purpose. The first attempt runs right away so a
 * cancelled or failed sign-in leaves nothing behind even when the caller does
 * not wait; the second runs after the child has actually exited, because a
 * killed agy can still recreate `.gemini` under its `HOME` while it is winding
 * down (observed on Windows: the delete wins, then agy writes its config dir
 * back). A home that survives both holds no credential — it was never signed
 * in — and the next operator sweep or cancel removes it.
 */
function discardHome(home: string, exit?: Promise<number | null>): void {
  const remove = () => {
    try {
      fs.rmSync(home, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
      return true;
    } catch {
      return false;
    }
  };
  if (remove()) return;
  setTimeout(() => dropHome(home), 5_000).unref?.();
  if (!exit) return;
  void exit.then(() => {
    if (remove()) return;
    setTimeout(() => dropHome(home), 5_000).unref?.();
  });
}

function forget(login: PendingLogin, { dropHomeFolder }: { dropHomeFolder: boolean }): void {
  clearTimeout(login.ttl);
  pending.delete(login.id);
  if (dropHomeFolder) discardHome(login.home, login.exit);
}

/** Stop the sign-in in flight and remove the home it was made for. */
export function cancelAgyLogin(loginId: string): boolean {
  const login = pending.get(loginId);
  if (!login) return false;
  login.settled = true;
  // A start that is still waiting for its link has to answer its caller too;
  // killing the child alone would leave that request open until the timeout.
  login.onCancel?.();
  killQuietly(login.child);
  forget(login, { dropHomeFolder: true });
  return true;
}

/** Test seam: forget every session without leaving the homes behind. */
export function clearAgyLogins(): void {
  for (const login of pending.values()) {
    clearTimeout(login.ttl);
    killQuietly(login.child);
  }
  pending.clear();
}

/** Test seam: the sign-ins in flight or waiting for a code, oldest first. */
export function pendingLoginIds(): string[] {
  return [...pending.keys()];
}

function textOf(chunk: unknown): string {
  if (typeof chunk === "string") return chunk;
  if (chunk instanceof Uint8Array) return Buffer.from(chunk).toString("utf8");
  return "";
}

/**
 * The sign-in link in what the CLI printed so far, and whether it is known to
 * be whole: a link followed by whitespace ended; one that ends the buffer may
 * still be growing.
 */
export function signInLinkIn(output: string): { url: string; complete: boolean } | null {
  const match = SIGN_IN_LINK.exec(output);
  if (!match) return null;
  const after = output[match.index + match[0].length];
  return { url: match[0], complete: after !== undefined && /\s/.test(after) };
}

/**
 * The account a stored sign-in names, or null when the file is not one. Only
 * the shape agy writes is read: a token without a refresh token stops working
 * within the hour, so it is refused rather than stored as an account.
 */
export function parseAgySignIn(raw: string): { email: string } | null {
  let doc: unknown;
  try {
    doc = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) return null;
  const record = doc as Record<string, unknown>;
  const token =
    record.token && typeof record.token === "object" && !Array.isArray(record.token)
      ? (record.token as Record<string, unknown>)
      : record;
  if (!token.refresh_token) return null;
  const email =
    typeof record.id_token_email === "string"
      ? record.id_token_email.trim()
      : typeof record.email === "string"
        ? record.email.trim()
        : "";
  return { email };
}

type LoginLaunch = { env: NodeJS.ProcessEnv; spawnLogin: AgyLoginSpawn; binary: string };

async function resolveLoginLaunch(options: AgyLoginOptions): Promise<LoginLaunch> {
  const env = options.env ?? process.env;
  const spawnLogin = options.spawn ?? defaultSpawn;
  const binary =
    options.binary ??
    (await ensureAgyBinary(env).catch((error) => {
      throw new AgyLoginError(sanitizeErrorMessage(error), 502, "agy_install_failed");
    }));
  if (!binary) {
    throw new AgyLoginError(
      `No agy CLI found on this host. Install it manually (${getOfficialAgyInstallCommand()}) or enable explicit install, then try again.`,
      409,
      "agy_not_found"
    );
  }
  // `acp --login` is 1.5+; below that the child answers with its usage text.
  const version = await agyVersion(binary, { env });
  if (version && compareVersions(version, MIN_AGY_VERSION) < 0) {
    throw new AgyLoginError(
      `agy ${version} cannot sign in from the dashboard: update it to ${MIN_AGY_VERSION} or later.`,
      409,
      "agy_too_old"
    );
  }
  return { env, spawnLogin, binary };
}

function launchLoginChild(launch: LoginLaunch, home: string): AgyLoginChild {
  try {
    // Inside the account scope so childEnv hands the CLI that home: the token
    // then lands in tokenFile(home) instead of the shared keyring.
    return inAccount(home, () =>
      launch.spawnLogin({
        binary: launch.binary,
        args: ["acp", "--login"],
        env: childEnv(launch.env, { AGY_CLI_DISABLE_AUTO_UPDATE: "true" }),
      })
    );
  } catch {
    discardHome(home);
    throw new AgyLoginError("Could not start the agy sign-in.", 500, "spawn_failed");
  }
}

/** The error reported when the child ends before printing a sign-in link. */
function exitFailure(output: string, code: number | null): AgyLoginError {
  if (NO_LOGIN.test(output)) {
    return new AgyLoginError(
      "This agy has no `acp --login`; update it and try again.",
      409,
      "agy_too_old"
    );
  }
  return new AgyLoginError(
    `agy exited before printing a sign-in link (exit ${code ?? "unknown"}).`,
    502,
    "no_sign_in_link"
  );
}

/**
 * Read the child until the link appears. The process outlives this promise: the
 * record is already in `pending`, so the operator can paste the code into the
 * same sign-in and a newer start can end it.
 */
function waitForSignInLink(
  login: PendingLogin,
  options: AgyLoginOptions
): Promise<StartedAgyLogin> {
  const { home, child, exit } = login;
  const linkTimeoutMs = options.linkTimeoutMs ?? LINK_TIMEOUT_MS;
  const sessionTtlMs = options.sessionTtlMs ?? SESSION_TTL_MS;

  return new Promise<StartedAgyLogin>((resolve, reject) => {
    let output = "";
    let done = false;
    let quiet: NodeJS.Timeout | undefined;

    const stopWatching = () => {
      clearTimeout(timer);
      if (quiet) clearTimeout(quiet);
      quiet = undefined;
      login.onCancel = undefined;
    };

    const fail = (error: AgyLoginError) => {
      if (done) return;
      done = true;
      stopWatching();
      login.settled = true;
      pending.delete(login.id);
      killQuietly(child);
      discardHome(home, exit);
      reject(error);
    };

    const settle = (url: string) => {
      if (done) return;
      done = true;
      stopWatching();
      // The sign-in stays usable until the operator finishes it or the TTL
      // takes it away; the child is what keeps it alive, not this request.
      login.ttl = setTimeout(() => cancelAgyLogin(login.id), sessionTtlMs);
      login.ttl.unref?.();
      resolve({ loginId: login.id, url });
    };

    // A newer start (or the operator's cancel) takes this record away while it
    // is still waiting for the link: answer this caller instead of leaving it
    // open until the timeout.
    login.onCancel = () => {
      if (done) return;
      done = true;
      stopWatching();
      reject(
        new AgyLoginError(
          "This sign-in was replaced by a newer one. Start again and use its link.",
          409,
          "login_cancelled"
        )
      );
    };

    const timer = setTimeout(
      () => fail(new AgyLoginError("agy printed no sign-in link.", 504, "no_sign_in_link")),
      linkTimeoutMs
    );

    const onData = (chunk: unknown) => {
      if (done) return;
      output += textOf(chunk);
      if (output.length > MAX_OUTPUT_BYTES) {
        fail(new AgyLoginError("agy printed too much output.", 502, "output_too_large"));
        return;
      }
      const link = signInLinkIn(output);
      if (!link) return;
      // A link followed by whitespace is complete. One that ends the buffer may
      // still be growing, and handing it out truncated sends the operator to a
      // broken Google page: wait for the stream to go quiet instead.
      if (link.complete) {
        settle(link.url);
        return;
      }
      if (quiet) clearTimeout(quiet);
      quiet = setTimeout(() => settle(link.url), LINK_QUIET_MS);
      quiet.unref?.();
    };

    child.stdout?.on("data", onData);
    child.stderr?.on("data", onData);

    void exit.then((code) => {
      if (!done) fail(exitFailure(output, code));
    });
  });
}

/**
 * Start `agy acp --login` for a brand-new account home and resolve with the
 * link the operator has to open. The home is removed again when the sign-in is
 * cancelled, times out, or fails.
 */
export async function startAgyLogin(options: AgyLoginOptions = {}): Promise<StartedAgyLogin> {
  const launch = await resolveLoginLaunch(options);

  // One sign-in at a time, in-flight starts included. The record is registered
  // before the link arrives (below), so a second start — from another tab — ends
  // the first instead of leaving two CLIs waiting for a code. The loop is
  // synchronous with the registration, so a start cannot slip between them.
  for (const existing of [...pending.values()]) cancelAgyLogin(existing.id);

  const { id, home } = newHome(launch.env);
  const child = launchLoginChild(launch, home);
  const exit = new Promise<number | null>((resolve) => {
    child.once("exit", (code) => resolve(code));
    child.once("error", () => resolve(null));
  });

  const login: PendingLogin = {
    id: randomUUID(),
    homeId: id,
    home,
    child,
    exit,
    settled: false,
  };
  pending.set(login.id, login);
  return waitForSignInLink(login, options);
}

/** The code the sign-in page shows, or a refusal the route returns as a 400. */
function normalizeLoginCode(code: string): string {
  const value = String(code ?? "").trim();
  if (!value || value.length > MAX_CODE_BYTES || /[\r\n]/.test(value)) {
    throw new AgyLoginError("Paste the code the sign-in page shows.", 400, "code_rejected");
  }
  return value;
}

/** Turn the code the sign-in page shows into a stored sign-in for the account. */
export async function finishAgyLogin(
  loginId: string,
  code: string,
  options: AgyLoginOptions = {}
): Promise<FinishedAgyLogin> {
  const login = pending.get(loginId);
  if (!login || login.settled) {
    throw new AgyLoginError(
      "This sign-in is over (its link waits 15 minutes). Start it again.",
      410,
      "login_expired"
    );
  }
  const value = normalizeLoginCode(code);

  login.settled = true;
  clearTimeout(login.ttl);
  const finishTimeoutMs = options.finishTimeoutMs ?? FINISH_TIMEOUT_MS;

  try {
    if (!login.child.stdin) {
      throw new AgyLoginError("agy has no input to hand the code to.", 502, "sign_in_failed");
    }
    login.child.stdin.write(`${value}\n`);
    const outcome = await Promise.race([
      login.exit,
      new Promise<"timeout">((resolveTimeout) => {
        setTimeout(() => resolveTimeout("timeout"), finishTimeoutMs).unref?.();
      }),
    ]);

    if (outcome === "timeout") {
      killQuietly(login.child);
      forget(login, { dropHomeFolder: true });
      throw new AgyLoginError("agy did not finish the sign-in in time.", 504, "sign_in_timeout");
    }
    if (outcome !== 0) {
      forget(login, { dropHomeFolder: true });
      throw new AgyLoginError(
        `agy rejected the code (exit ${outcome ?? "unknown"}).`,
        502,
        "sign_in_failed"
      );
    }

    const raw = readAccountToken(login.home);
    const signIn = raw ? parseAgySignIn(raw) : null;
    if (!signIn) {
      forget(login, { dropHomeFolder: true });
      throw new AgyLoginError(
        "agy finished the sign-in but stored no renewable token for this account.",
        502,
        "token_not_stored"
      );
    }
    forget(login, { dropHomeFolder: false });
    return { email: signIn.email, homeId: login.homeId };
  } catch (error) {
    if (error instanceof AgyLoginError) throw error;
    forget(login, { dropHomeFolder: true });
    throw new AgyLoginError("The agy sign-in failed.", 502, "sign_in_failed");
  }
}
