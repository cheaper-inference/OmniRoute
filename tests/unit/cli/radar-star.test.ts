import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";

import { runRadarStarCommand } from "../../../bin/cli/commands/radar.mjs";

const startPath = "/api/radar/star/start";
const pollPath = "/api/radar/star/poll";
const devicePrompt = {
  flowId: "f",
  userCode: "WDJB-MJHT",
  verificationUri: "https://github.com/login/device",
  expiresInSeconds: 900,
  intervalSeconds: 5,
};
const unlocked = {
  state: "unlocked",
  login: "octo",
  expiresAt: "2026-12-31T00:00:00.000Z",
};

type Step = [path: string, status: number, body: unknown];

function scripted(steps: Step[]) {
  const calls: { path: string; init: { method?: string; body?: unknown } }[] = [];
  const output: string[] = [];
  const sleeps: number[] = [];
  const deps = {
    api: async (path: string, init = {}) => {
      calls.push({ path, init });
      const [expectedPath, status, body] = steps[calls.length - 1];
      assert.equal(path, expectedPath);
      return { status, body };
    },
    write: (line: string) => output.push(line),
    sleep: async (ms: number) => {
      sleeps.push(ms);
    },
  };
  return { calls, output, sleeps, deps };
}

test("radar star shows the device prompt and respects pending and slow-down intervals", async () => {
  const { calls, output, sleeps, deps } = scripted([
    [startPath, 200, devicePrompt],
    [pollPath, 200, { state: "pending" }],
    [pollPath, 200, { state: "slow_down", intervalSeconds: 10 }],
    [pollPath, 200, unlocked],
  ]);

  assert.equal(await runRadarStarCommand({}, deps), 0);
  assert.ok(
    output.some(
      (line) =>
        line.trim() === "Unlock with GitHub. Enter WDJB-MJHT at https://github.com/login/device."
    )
  );
  assert.equal(output.at(-1), "Unlocked as @octo. Thank you for the star.");
  assert.deepEqual(sleeps, [5000, 5000, 10000]);
  assert.deepEqual(
    calls.map(({ path, init }) => [path, init.method, init.body]),
    [
      [startPath, "POST", {}],
      [pollPath, "POST", { flowId: "f" }],
      [pollPath, "POST", { flowId: "f" }],
      [pollPath, "POST", { flowId: "f" }],
    ]
  );
});

const outcomes = [
  ["not_starred", 2, /We could not find your star yet\. Star the repository, then check again\./],
  ["expired", 3, /authorization expired/i],
  ["denied", 3, /authorization was denied/i],
  ["rate_limited", 4, /try again later/i],
  ["unavailable", 4, /try again later/i],
  ["token_invalid", 1, /authorize GitHub again/i],
  ["unexpected", 1, /could not complete/i],
] as const;

for (const [state, code, expectedMessage] of outcomes) {
  test(`radar star reports ${state} with exit code ${code}`, async () => {
    const { output, calls, deps } = scripted([
      [startPath, 200, devicePrompt],
      [pollPath, 200, { state }],
    ]);
    assert.equal(await runRadarStarCommand({}, deps), code);
    assert.match(output.at(-1) ?? "", expectedMessage);
    assert.equal(calls.length, 2);
  });
}

for (const [name, opts, path] of [
  ["radar star", {}, startPath],
  ["radar star --recheck", { recheck: true }, "/api/radar/star/recheck"],
] as const) {
  test(`${name} says the star is not required without asking for a GitHub login`, async () => {
    const notRequired = { error: { code: "star_not_required" } };
    const { calls, output, sleeps, deps } = scripted([
      [path, 409, notRequired],
      [path, 409, notRequired],
    ]);
    assert.equal(await runRadarStarCommand(opts, deps), 0);
    assert.deepEqual(output, ["Radar currently does not require a GitHub star."]);
    assert.equal(await runRadarStarCommand({ ...opts, json: true }, deps), 0);
    assert.deepEqual(JSON.parse(output[1]), { state: "not_required" });
    assert.equal(calls.length, 2);
    assert.deepEqual(sleeps, []);
  });
}

test("radar star stops polling at expiry even if the local server keeps returning pending", async () => {
  const { calls, output, sleeps, deps } = scripted([
    [startPath, 200, { ...devicePrompt, expiresInSeconds: 8 }],
    [pollPath, 200, { state: "pending" }],
  ]);
  assert.equal(await runRadarStarCommand({}, deps), 3);
  assert.match(output.at(-1) ?? "", /authorization expired/i);
  assert.equal(calls.length, 2);
  assert.equal(sleeps.length, 2);
  assert.equal(sleeps[0], 5000);
  assert.ok(sleeps[1] > 0 && sleeps[1] <= 3000);
});

test("radar star JSON keeps the device prompt separate from the single result", async (t) => {
  const deviceCode = randomUUID();
  const githubToken = randomUUID();
  const { output, deps } = scripted([
    [startPath, 200, { ...devicePrompt, deviceCode }],
    [pollPath, 200, { ...unlocked, githubToken }],
  ]);
  const diagnostics: string[] = [];
  t.mock.method(process.stderr, "write", (chunk: string) => {
    diagnostics.push(chunk);
    return true;
  });

  assert.equal(await runRadarStarCommand({ json: true }, deps), 0);
  assert.equal(output.length, 1);
  assert.deepEqual(JSON.parse(output[0]), unlocked);
  assert.equal(diagnostics.length, 1);
  assert.deepEqual(JSON.parse(diagnostics[0]), {
    userCode: devicePrompt.userCode,
    verificationUri: devicePrompt.verificationUri,
    expiresInSeconds: devicePrompt.expiresInSeconds,
  });
});

test("radar star --status reads only the public star fields and never starts login", async () => {
  const star = { ...unlocked, enforceAfter: null };
  const githubToken = randomUUID();
  const { calls, output, sleeps, deps } = scripted([
    ["/api/radar/status", 200, { star: { ...star, githubToken } }],
  ]);
  assert.equal(await runRadarStarCommand({ status: true, json: true }, deps), 0);
  assert.deepEqual(
    output.map((line) => JSON.parse(line)),
    [star]
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.method, "GET");
  assert.deepEqual(sleeps, []);
});

test("radar star --forget deletes local authorization without starting login", async () => {
  const { calls, output, sleeps, deps } = scripted([["/api/radar/star", 200, { ok: true }]]);
  assert.equal(await runRadarStarCommand({ forget: true }, deps), 0);
  assert.match(output.join("\n"), /cleared/i);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.method, "DELETE");
  assert.deepEqual(sleeps, []);
});

test("radar star --recheck checks for the star using the saved login", async () => {
  const { calls, output, sleeps, deps } = scripted([["/api/radar/star/recheck", 200, unlocked]]);
  assert.equal(await runRadarStarCommand({ recheck: true }, deps), 0);
  assert.deepEqual(output, ["Unlocked as @octo. Thank you for the star."]);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.method, "POST");
  assert.deepEqual(sleeps, []);
});
