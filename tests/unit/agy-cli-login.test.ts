/**
 * agyCliLogin.ts — the `agy acp --login` session another account is added with.
 *
 * The process is faked: these tests cover the handshake (link out, code in,
 * token read back), the failure paths, and the home that must not be left
 * behind. A real sign-in needs a Google account and is covered by the manual
 * check recorded on the pull request.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";

import {
  AgyLoginError,
  cancelAgyLogin,
  clearAgyLogins,
  finishAgyLogin,
  parseAgySignIn,
  pendingLoginIds,
  signInLinkIn,
  startAgyLogin,
  type AgyLoginChild,
  type AgyLoginSpawn,
} from "../../open-sse/services/agyCliLogin.ts";
import {
  accountsDir,
  dropHome,
  homeOf,
  readAccountToken,
  writeAccountToken,
} from "../../open-sse/services/agyCliPlatform.ts";

const BINARY = path.join(os.tmpdir(), "fake-agy");
const LINK = "https://accounts.google.com/o/oauth2/auth?client_id=x&code_challenge=y";

type Listener = (value: never) => void;

function makeChild() {
  const stdout = new PassThrough();
  const stderr = new PassThrough();
  const stdin = new PassThrough();
  const writes: string[] = [];
  const exits: Array<(code: number | null) => void> = [];
  stdin.on("data", (chunk: Buffer) => writes.push(chunk.toString("utf8")));

  const child = {
    stdout,
    stderr,
    stdin,
    writes,
    killed: false,
    once(event: "exit" | "error", listener: Listener) {
      if (event === "exit") exits.push(listener as (code: number | null) => void);
      return child;
    },
    kill() {
      child.killed = true;
      return true;
    },
    exit(code: number | null) {
      for (const listener of exits) listener(code);
    },
  };
  return child;
}

type FakeChild = ReturnType<typeof makeChild>;

/** A spawner that records the call and hands the fake back. */
function makeSpawner(child: FakeChild) {
  const calls: Array<{ binary: string; args: string[]; env: Record<string, string | undefined> }> =
    [];
  const spawn: AgyLoginSpawn = (input) => {
    calls.push(input);
    return child as unknown as AgyLoginChild;
  };
  return { spawn, calls };
}

function tempEnv() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-login-"));
  return {
    dir,
    env: { ...process.env, AGY_CLI_ACCOUNTS_DIR: dir },
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}

function onlyHome(dir: string): { id: string; home: string } {
  const ids = fs.readdirSync(dir);
  assert.equal(ids.length, 1, "exactly one account home");
  const home = homeOf(ids[0], { AGY_CLI_ACCOUNTS_DIR: dir } as NodeJS.ProcessEnv);
  assert.ok(home);
  return { id: ids[0], home };
}

test.after(() => clearAgyLogins());

test("start spawns `agy acp --login` in a new home and returns the link", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn, calls } = makeSpawner(child);
  try {
    setTimeout(() => child.stdout.write(`Open the following link: ${LINK}\n`), 5);
    const started = await startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 500 });

    assert.equal(started.url, LINK);
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0].args, ["acp", "--login"]);
    const { home } = onlyHome(dir);
    assert.equal(calls[0].env.HOME, home);
    if (process.platform === "win32") {
      assert.equal(calls[0].env.SSH_CONNECTION, undefined);
    } else {
      assert.equal(calls[0].env.SSH_CONNECTION, "127.0.0.1 0 127.0.0.1 0");
    }
    assert.equal(calls[0].env.AGY_CLI_DISABLE_AUTO_UPDATE, "true");

    cancelAgyLogin(started.loginId);
  } finally {
    cleanup();
  }
});

test("finish hands over the code and reports the account from the stored token", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  let home = "";
  try {
    setTimeout(() => child.stdout.write(LINK), 5);
    const started = await startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 500 });
    home = onlyHome(dir).home;

    writeAccountToken(home, {
      token: { access_token: "a", refresh_token: "r" },
      id_token_email: "second@example.com",
    });
    setTimeout(() => child.exit(0), 10);

    const done = await finishAgyLogin(started.loginId, "4/0AbCdEf", { finishTimeoutMs: 500 });
    assert.equal(done.email, "second@example.com");
    assert.equal(child.writes.join(""), "4/0AbCdEf\n");
    // A successful sign-in keeps its home: the account lives there.
    assert.equal(fs.existsSync(home), true);
    assert.ok(readAccountToken(home));
  } finally {
    if (home) dropHome(home);
    cleanup();
  }
});

test("a code with a line break is refused before it reaches agy", async () => {
  const { env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    setTimeout(() => child.stdout.write(LINK), 5);
    const started = await startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 500 });
    await assert.rejects(
      () => finishAgyLogin(started.loginId, "code\nrm -rf /", { finishTimeoutMs: 500 }),
      (error: unknown) => error instanceof AgyLoginError && error.code === "code_rejected"
    );
    assert.equal(child.writes.length, 0);
    cancelAgyLogin(started.loginId);
  } finally {
    cleanup();
  }
});

test("an unknown or finished login is reported as expired", async () => {
  await assert.rejects(
    () => finishAgyLogin("nope", "code", { finishTimeoutMs: 50 }),
    (error: unknown) => error instanceof AgyLoginError && error.code === "login_expired"
  );
});

test("an agy that exits without a link fails and leaves no home behind", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    setTimeout(() => {
      child.stderr.write('unexpected argument "acp"\nUsage: agy\n');
      child.exit(1);
    }, 5);
    await assert.rejects(
      () => startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 500 }),
      (error: unknown) => error instanceof AgyLoginError && error.code === "agy_too_old"
    );
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    cleanup();
  }
});

test("agy exiting 0 without storing a token is a failure, not an account", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    setTimeout(() => child.stdout.write(LINK), 5);
    const started = await startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 500 });
    setTimeout(() => child.exit(0), 10);
    await assert.rejects(
      () => finishAgyLogin(started.loginId, "code", { finishTimeoutMs: 500 }),
      (error: unknown) => error instanceof AgyLoginError && error.code === "token_not_stored"
    );
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    cleanup();
  }
});

test("the session timeout drops the home it was made for", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    setTimeout(() => child.stdout.write(LINK), 5);
    const started = await startAgyLogin({
      env,
      binary: BINARY,
      spawn,
      linkTimeoutMs: 500,
      sessionTtlMs: 20,
    });
    await new Promise((resolve) => setTimeout(resolve, 60));
    assert.equal(child.killed, true);
    assert.deepEqual(fs.readdirSync(dir), []);
    await assert.rejects(
      () => finishAgyLogin(started.loginId, "code", { finishTimeoutMs: 50 }),
      (error: unknown) => error instanceof AgyLoginError && error.code === "login_expired"
    );
  } finally {
    cleanup();
  }
});

test("parseAgySignIn accepts agy's nested shape and refuses one without a refresh token", () => {
  assert.deepEqual(
    parseAgySignIn(JSON.stringify({ token: { refresh_token: "r" }, id_token_email: " a@b.test " })),
    { email: "a@b.test" }
  );
  assert.deepEqual(parseAgySignIn(JSON.stringify({ refresh_token: "r", email: "c@d.test" })), {
    email: "c@d.test",
  });
  assert.equal(parseAgySignIn(JSON.stringify({ token: { access_token: "a" } })), null);
  assert.equal(parseAgySignIn("not json"), null);
});

// The account directory is created per test and read back through the same
// helper the service uses, so a home id that is not ours would fail here too.
test("accountsDir honours AGY_CLI_ACCOUNTS_DIR", () => {
  const env = { AGY_CLI_ACCOUNTS_DIR: "/tmp/x" } as NodeJS.ProcessEnv;
  assert.equal(accountsDir(env), "/tmp/x");
});

// ── The link has to be whole ────────────────────────────────────────────────

test("a link split across chunks is handed over complete, never truncated", async () => {
  const { dir, env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    // The first chunk ends mid-URL — the shape that used to reach the dashboard
    // as `...auth?client_id=x&code_` and open a broken Google page.
    setTimeout(() => {
      child.stdout.write("Open this link: https://accounts.google.com/o/oauth2/auth?client_id=x");
    }, 5);
    setTimeout(() => child.stdout.write("&code_challenge=y\n"), 40);

    const started = await startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 2_000 });
    assert.equal(started.url, LINK);

    cancelAgyLogin(started.loginId);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    cleanup();
  }
});

test("a link that never ends waits for silence instead of cutting the URL", async () => {
  const { env, cleanup } = tempEnv();
  const child = makeChild();
  const { spawn } = makeSpawner(child);
  try {
    // No trailing newline at all: the quiet window is what closes it.
    setTimeout(() => child.stdout.write(LINK), 5);
    const started = await startAgyLogin({
      env,
      binary: BINARY,
      spawn,
      linkTimeoutMs: 2_000,
    });
    assert.equal(started.url, LINK);
    cancelAgyLogin(started.loginId);
  } finally {
    cleanup();
  }
});

test("signInLinkIn only closes a link that ended in the output", () => {
  const cut = signInLinkIn("https://accounts.google.com/o/oauth2/auth?client_id=x&cod");
  assert.deepEqual(cut, {
    url: "https://accounts.google.com/o/oauth2/auth?client_id=x&cod",
    complete: false,
  });
  const whole = signInLinkIn(`${LINK}\nPaste the code:`);
  assert.deepEqual(whole, { url: LINK, complete: true });
  assert.equal(signInLinkIn("no link here\n"), null);
});

// ── One sign-in at a time, in-flight starts included ────────────────────────

test("a second start ends the first, in-flight start included", async () => {
  const { dir, env, cleanup } = tempEnv();
  const children: FakeChild[] = [];
  const spawn: AgyLoginSpawn = () => {
    const child = makeChild();
    children.push(child);
    return child as unknown as AgyLoginChild;
  };
  try {
    // Both tabs press the button before either has a link: the second start
    // must not leave the first CLI waiting for a code nobody will send.
    const first = startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 2_000 });
    await new Promise((resolve) => setTimeout(resolve, 10));
    const second = startAgyLogin({ env, binary: BINARY, spawn, linkTimeoutMs: 2_000 });

    await assert.rejects(
      () => first,
      (error: unknown) => error instanceof AgyLoginError && error.code === "login_cancelled"
    );

    setTimeout(() => children[1].stdout.write(`${LINK}\n`), 10);
    const started = await second;

    assert.equal(children.length, 2, "the second start spawned its own CLI");
    assert.equal(children[0].killed, true, "the first CLI was stopped");
    assert.equal(children[1].killed, false);
    assert.equal(fs.readdirSync(dir).length, 1, "only the live sign-in keeps a home");

    cancelAgyLogin(started.loginId);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    cleanup();
  }
});

test("cancelling a start still waiting for its link answers its caller", async () => {
  const { env, cleanup } = tempEnv();
  const child = makeChild();
  const started = startAgyLogin({
    env,
    binary: BINARY,
    spawn: () => child as unknown as AgyLoginChild,
    linkTimeoutMs: 5_000,
  });
  // Let the child exist, then take the sign-in away before any output arrives.
  await new Promise((resolve) => setTimeout(resolve, 10));
  const loginId = pendingLoginIds()[0];
  assert.ok(loginId, "the in-flight start is registered before its link arrives");
  assert.equal(cancelAgyLogin(loginId), true);

  await assert.rejects(
    () => started,
    (error: unknown) => error instanceof AgyLoginError && error.code === "login_cancelled"
  );
  assert.equal(child.killed, true);
  cleanup();
});
