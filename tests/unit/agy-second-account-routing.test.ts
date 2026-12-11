/**
 * agy-second-account-routing.test.ts — the claim the second-account feature
 * makes, proven without a Google account.
 *
 * "Adding a second agy account from the dashboard" is only correct if the
 * connection routing picks is the sign-in the CLI actually runs under. This
 * block runs the real `getProviderCredentials()` selector, the real executor
 * and the real ACP transport against a fake `agy` that answers with the HOME it
 * was started in — so a router that picks B while the chat runs as A fails
 * here, even though both turns return 200.
 *
 * The fake never learns which account it is supposed to be: it reports its own
 * environment, and the assertions compare that with the connection the selector
 * returned.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-second-"));
process.env.DATA_DIR = DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const acp = await import("../../open-sse/services/agyCliAcp.ts");

/**
 * A fake agy: a model catalog, a usage envelope, and an ACP session whose reply
 * names the home the process was started in. `--version` answers the gate.
 */
const FAKE_AGY = `import fs from "node:fs";
import readline from "node:readline";
const args = process.argv.slice(2);
const home = process.env.HOME || process.env.USERPROFILE || "";
const write = (message) => process.stdout.write(JSON.stringify(message) + "\\n");
const reply = (id, result) => write({ jsonrpc: "2.0", id, result });
if (args.includes("--version")) {
  process.stdout.write("agy 1.5.24\\n");
  process.exit(0);
}
if (args[0] === "models") {
  process.stdout.write("gemini-3-pro\\tGemini 3 Pro\\n");
  process.exit(0);
}
if (args[0] === "usage") {
  // The quota comes from a file inside the home the read ran in, so a bucket can
  // be traced back to the account that produced it: each home answers with its
  // own number, and no id ever travels through the envelope.
  let fraction = 1;
  try {
    fraction = Number(fs.readFileSync(home + "/quota.txt", "utf8").trim());
  } catch {}
  process.stdout.write(JSON.stringify({
    status: "SUCCESS",
    command: {
      name: "usage",
      data: {
        groups: [{
          name: "Gemini Models",
          buckets: [{
            id: "gemini-5h",
            name: "Five Hour Limit Remaining",
            window: "5h",
            remaining_fraction: fraction,
            reset_time: "2030-01-01T00:00:00Z",
          }],
        }],
      },
    },
  }));
  process.exit(0);
}
const chunk = (sessionId, text) =>
  write({ jsonrpc: "2.0", method: "session/update", params: { sessionId, update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } } } });
const sessionId = "session-home";
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  let message;
  try { message = JSON.parse(line); } catch { return; }
  if (message.method === "initialize") {
    reply(message.id, { protocolVersion: 1, agentCapabilities: { sessionCapabilities: { resume: {} } }, agentInfo: { name: "fake-agy", version: "1.5.24" } });
    return;
  }
  if (message.method === "session/new" || message.method === "session/resume") {
    reply(message.id, { sessionId, models: { currentModelId: "gemini-3-pro" }, configOptions: [] });
    return;
  }
  if (message.method === "session/prompt") {
    chunk(sessionId, "home=" + Buffer.from(home).toString("base64"));
    reply(message.id, { stopReason: "end_turn" });
    return;
  }
  if (!message.method) return;
  reply(message.id, {});
});
`;

function installFakeAgy(): { launcher: string; cleanup: () => void } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-second-bin-"));
  const file = path.join(dir, "agy.mjs");
  fs.writeFileSync(file, FAKE_AGY);
  const launcher = path.join(dir, process.platform === "win32" ? "agy.cmd" : "agy");
  if (process.platform === "win32") {
    fs.writeFileSync(launcher, `@echo off\r\n"${process.execPath}" "${file}" %*\r\n`);
  } else {
    fs.writeFileSync(launcher, `#!/bin/sh\nexec "${process.execPath}" "${file}" "$@"\n`, {
      mode: 0o700,
    });
  }
  return { launcher, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

/** Account homes live under this directory, one folder per account. */
const HOMES = fs.mkdtempSync(path.join(os.tmpdir(), "agy-second-homes-"));
const HOME_A = path.join(HOMES, "aaaaaaaa");
const HOME_B = path.join(HOMES, "bbbbbbbb");
fs.mkdirSync(HOME_A, { recursive: true });
fs.mkdirSync(HOME_B, { recursive: true });
// Distinct quota per account: a reading can only produce this number by running
// in that account's home.
fs.writeFileSync(path.join(HOME_A, "quota.txt"), "0.25\n");
fs.writeFileSync(path.join(HOME_B, "quota.txt"), "0.75\n");

// The ambient home the first account runs in. It stands in for agy's own
// installation, which is exactly what a legacy connection uses.
const AMBIENT = fs.mkdtempSync(path.join(os.tmpdir(), "agy-second-ambient-"));

const savedEnv = new Map<string, string | undefined>();
function setEnv(values: Record<string, string | undefined>): void {
  for (const [key, value] of Object.entries(values)) {
    if (!savedEnv.has(key)) savedEnv.set(key, process.env[key]);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

const fake = installFakeAgy();
setEnv({
  AGY_CLI_TRANSPORT: "acp",
  AGY_PATH: fake.launcher,
  AGY_CLI_ACCOUNTS_DIR: HOMES,
  AGY_BRIDGE_START_TIMEOUT_MS: "15000",
  HOME: AMBIENT,
  USERPROFILE: AMBIENT,
  LOCALAPPDATA: AMBIENT,
});

test.after(async () => {
  await acp.shutdownAgyPool();
  for (const [key, value] of savedEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  core.resetDbInstance();
  for (const dir of [DATA_DIR, HOMES, AMBIENT]) {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  fake.cleanup();
});

const userMessage = (text: string) => ({
  request: {
    contents: [{ role: "user", parts: [{ text }] }],
    systemInstruction: { role: "system", parts: [{ text: "be brief" }] },
  },
});

/** The home the turn actually ran in, as the CLI reported it. */
async function runTurn(credentials: Record<string, unknown>): Promise<string> {
  const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
  const executor = new AntigravityExecutor();
  const result = await executor.execute({
    model: "gemini-3-pro",
    body: userMessage("where am I?"),
    stream: true,
    credentials: credentials as never,
  });
  const response = "response" in result ? result.response : result;
  assert.equal(response.status, 200, "the ACP turn answered");
  const body = await response.text();
  // Base64: the reply travels through JSON, so a Windows path would otherwise be
  // cut at its first backslash (and an escaping bug would look like a wrong home).
  const match = /home=([A-Za-z0-9+/=]+)/.exec(body);
  assert.ok(match, `the CLI reported the home it ran in: ${body.slice(0, 200)}`);
  return path.resolve(Buffer.from(match[1], "base64").toString("utf8"));
}

function credentialsFor(connectionId: string, homeId?: string) {
  return {
    accessToken: "",
    connectionId,
    provider: "agy",
    providerSpecificData: homeId ? { transport: "acp", agyHome: homeId } : { transport: "acp" },
  };
}

/** The quota the CLI reported, read through the connection's own account home. */
async function readQuota(connection: Record<string, unknown>): Promise<number> {
  const { getAgyCliUsage, clearAgyUsageBackoff } =
    await import("../../open-sse/services/usage/agyCli.ts");
  clearAgyUsageBackoff();
  const usage = await getAgyCliUsage(connection as never);
  const window = Object.values(usage.quotas as Record<string, { remainingPercentage: number }>)[0];
  assert.ok(window, "the CLI reported a window");
  return window.remainingPercentage;
}

// ── The transport isolates by construction ──────────────────────────────────

test("a connection with an account home runs the CLI inside that home", async () => {
  const ranIn = await runTurn(credentialsFor("conn-b", "bbbbbbbb"));
  assert.equal(ranIn, path.resolve(HOME_B));
});

test("a connection without an account home keeps using agy's own home", async () => {
  const ranIn = await runTurn(credentialsFor("conn-a"));
  assert.equal(ranIn, path.resolve(AMBIENT), "the legacy account runs in agy's own home");
  assert.notEqual(ranIn, path.resolve(HOME_B), "the legacy account must not borrow ACP's home");
});

test("two accounts asked at the same time never read each other's home", async () => {
  // The scope is per async context: interleaved turns must not swap homes, which
  // is the failure a process-wide current-account variable would produce.
  const [first, second] = await Promise.all([
    runTurn(credentialsFor("conn-b", "bbbbbbbb")),
    runTurn(credentialsFor("conn-a")),
  ]);
  assert.equal(first, path.resolve(HOME_B));
  assert.notEqual(second, path.resolve(HOME_B));
});

// ── The selector and the executor agree ─────────────────────────────────────

test("the connection the strategy picks is the home the chat runs in", async () => {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const first = (await providersDb.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    name: "Antigravity first",
    email: "first@example.test",
    isActive: true,
    testStatus: "active",
    priority: 1,
    providerSpecificData: { transport: "acp", agyHome: "aaaaaaaa", clientProfile: "cli" },
  })) as { id: string };
  const second = (await providersDb.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    name: "Antigravity second",
    email: "second@example.test",
    isActive: true,
    testStatus: "active",
    priority: 2,
    providerSpecificData: { transport: "acp", agyHome: "bbbbbbbb", clientProfile: "cli" },
  })) as { id: string };

  await settingsDb.updateSettings({ fallbackStrategy: "fill-first", providerStrategies: {} });

  // Fill-first takes the highest-priority account: the chat must run in its home.
  const selectedFirst = (await getProviderCredentials("agy", null, null, "gemini-3-pro")) as {
    connectionId: string;
    providerSpecificData?: { agyHome?: string };
  } | null;
  assert.ok(selectedFirst, "the first account is selectable");
  assert.equal(selectedFirst.connectionId, first.id);
  assert.equal(selectedFirst.providerSpecificData?.agyHome, "aaaaaaaa");
  assert.equal(await runTurn(selectedFirst as unknown as Record<string, unknown>), HOME_A);

  // Failing that account over moves the turn — and the home — to the second one.
  const selectedSecond = (await getProviderCredentials("agy", first.id, null, "gemini-3-pro")) as {
    connectionId: string;
    providerSpecificData?: { agyHome?: string };
  } | null;
  assert.ok(selectedSecond, "the second account is the failover target");
  assert.equal(selectedSecond.connectionId, second.id);
  assert.equal(selectedSecond.providerSpecificData?.agyHome, "bbbbbbbb");
  assert.equal(await runTurn(selectedSecond as unknown as Record<string, unknown>), HOME_B);

  // And the quota read for each row comes from that row's home: the numbers are
  // per-account, so a shared home would report one account's quota twice.
  assert.equal(await readQuota(selectedFirst as unknown as Record<string, unknown>), 25);
  assert.equal(await readQuota(selectedSecond as unknown as Record<string, unknown>), 75);
});

// ── The strategies apply to agy like to any other provider ──────────────────
//
// An ACP connection is a connection: it enters the pool and obeys the global
// strategy and the provider override. Nothing about the transport filters or
// reorders it, which is what makes "add a second account" enough to spread load.

test("the provider override beats the global strategy, and each pick keeps its home", async () => {
  await settingsDb.updateSettings({
    fallbackStrategy: "fill-first",
    providerStrategies: { agy: { fallbackStrategy: "round-robin", stickyRoundRobinLimit: 1 } },
  });

  const seen = new Set<string>();
  const homes = new Set<string>();
  for (let turn = 0; turn < 4; turn++) {
    const selected = (await getProviderCredentials("agy", null, null, "gemini-3-pro")) as {
      connectionId: string;
      providerSpecificData?: { agyHome?: string };
    } | null;
    assert.ok(selected, `turn ${turn} selected an account`);
    const home = await runTurn(selected as unknown as Record<string, unknown>);
    // The home the chat ran in is the one the selected row points at, every turn.
    assert.equal(
      home,
      path.resolve(path.join(HOMES, selected.providerSpecificData?.agyHome as string)),
      `turn ${turn}: the chat ran as the selected account`
    );
    seen.add(selected.connectionId);
    homes.add(home);
  }
  assert.equal(seen.size, 2, "round-robin rotated through both accounts");
  // Two rows that pointed at the same home would satisfy the equality above while
  // routing every turn into one account: the homes have to differ too.
  assert.deepEqual([...homes].sort(), [path.resolve(HOME_A), path.resolve(HOME_B)].sort());

  await settingsDb.updateSettings({ providerStrategies: {} });
});

test("a pin keeps its account and its home across turns", async () => {
  const connections = (await providersDb.getProviderConnections({ provider: "agy" })) as Array<{
    id: string;
    providerSpecificData?: { agyHome?: string };
  }>;
  const pinned = connections.find((c) => c.providerSpecificData?.agyHome === "bbbbbbbb");
  assert.ok(pinned, "the second account exists");

  for (let turn = 0; turn < 3; turn++) {
    const selected = (await getProviderCredentials("agy", null, [pinned.id], "gemini-3-pro")) as {
      connectionId: string;
      providerSpecificData?: { agyHome?: string };
    } | null;
    assert.ok(selected);
    assert.equal(selected.connectionId, pinned.id, "the pin holds");
    assert.equal(await runTurn(selected as unknown as Record<string, unknown>), HOME_B);
  }
});
