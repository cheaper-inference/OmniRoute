import assert from "node:assert/strict";
import { spawn, spawnSync, type SpawnSyncReturns } from "node:child_process";
import { once } from "node:events";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { createServer, type IncomingMessage, type RequestListener, type Server } from "node:http";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import test, { type TestContext } from "node:test";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../../scripts/release/reach-facts.mjs", import.meta.url));
const loopbackFetch = `data:text/javascript,${encodeURIComponent(`
  const fetch = globalThis.fetch;
  globalThis.fetch = (input, options) => {
    if (new URL(input).hostname !== "127.0.0.1") throw new Error("Expected a local test URL");
    return fetch(input, options);
  };
  const warmupUrl = process.env.REACH_TEST_WARMUP_URL;
  if (warmupUrl) {
    const response = await globalThis.fetch(warmupUrl, { signal: AbortSignal.timeout(20_000) });
    await response.arrayBuffer();
  }
`)}`;
const now = "2026-11-28T00:00:00Z";
const collectedAt = "2026-11-27T08:45:33Z";
const token = "fixture-read-token";
const limit = 1024 * 1024;
const values = {
  creators: 1950,
  discordMembers: 240,
  dockerPulls: 3000,
  instagramVideos: 200,
  instagramViews: 2000,
  npmDownloads30d: 500,
  releaseDownloads: 5000,
  repoViews14d: 600,
  telegramMembers: 180,
  tiktokVideos: 300,
  tiktokViews: 3000,
  videoViews: 40903073,
  videos: 100,
  whatsappFollowers: 120,
  youtubeVideos: 400,
  youtubeViews: 4000,
};
const baseline = {
  schema: 1,
  collectedOn: "2026-11-27",
  metrics: Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      { value, collectedAt: key === "creators" ? "2026-11-26T23:59:59Z" : collectedAt },
    ])
  ),
};
const baselineBytes = Buffer.from(JSON.stringify(baseline, null, 2) + "\n");
const staleOptionalMetric = {
  key: "youtubeSubscribers",
  value: 100,
  collectedAt: "2026-11-23T00:00:00Z",
  source: "fixture",
};

function source() {
  return {
    schema: 1,
    generatedAt: now,
    metrics: Object.entries(baseline.metrics)
      .reverse()
      .map(([key, metric]) => ({ key, ...metric, source: "fixture" })),
  };
}

function changedMetric(key: string, changes: Record<string, unknown>) {
  const input = source();
  return {
    ...input,
    metrics: input.metrics.map((metric) =>
      metric.key === key ? { ...metric, ...changes } : metric
    ),
  };
}

function setup(t: TestContext, previous: Buffer | string | null = baselineBytes) {
  const dir = mkdtempSync(join(tmpdir(), "reach-facts-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  const bin = join(dir, "bin");
  const out = join(dir, "snapshot.json");
  const fixture = join(dir, "source.json");
  const calls = join(dir, "gh-calls.jsonl");
  mkdirSync(bin);
  if (previous !== null) writeFileSync(out, previous);
  writeFileSync(
    join(bin, "gh"),
    `#!/usr/bin/env node
const { appendFileSync, readFileSync } = require("node:fs");
const { GH_TOKEN, REACH_TEST_CALLS, REACH_TEST_FIXTURE, REACH_TEST_GH_FAIL } = process.env;
const call = { args: process.argv.slice(2), token: GH_TOKEN };
appendFileSync(REACH_TEST_CALLS, JSON.stringify(call) + "\\n");
if (REACH_TEST_GH_FAIL === "1") {
  process.stdout.write(GH_TOKEN + " private response");
  process.stderr.write(GH_TOKEN + " private diagnostic");
  process.exitCode = 1;
} else {
  process.stdout.write(readFileSync(REACH_TEST_FIXTURE));
}
`,
    { mode: 0o755 }
  );

  function invocation(args: string[], env?: NodeJS.ProcessEnv) {
    const argv = ["--import", loopbackFetch, cli, "--now", now, "--out", out, ...args];
    const options = {
      cwd: dir,
      env: {
        ...process.env,
        PATH: [bin, process.env.PATH].join(delimiter),
        GH_TOKEN: "ambient-gh-token",
        GITHUB_TOKEN: "ambient-github-token",
        TRACKER_EXPORT_READ_TOKEN: token,
        TRACKER_EXPORT_REPOSITORY: repository,
        REACH_TEST_CALLS: calls,
        REACH_TEST_FIXTURE: fixture,
        REACH_TEST_GH_FAIL: undefined,
        REACH_TEST_WARMUP_URL: undefined,
        ...env,
      },
    };
    return { argv, options };
  }

  function run(args: string[] = [], env?: NodeJS.ProcessEnv) {
    const { argv, options } = invocation(args, env);
    const result = spawnSync(process.execPath, argv, { ...options, encoding: "utf8" });
    assert.ifError(result.error);
    return result;
  }

  async function runAsync(args: string[], env?: NodeJS.ProcessEnv): Promise<CliResult> {
    const { argv, options } = invocation(args, env);
    const child = spawn(process.execPath, argv, { ...options, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk: string) => (stdout += chunk));
    child.stderr.setEncoding("utf8").on("data", (chunk: string) => (stderr += chunk));
    const [status] = await once(child, "close");
    return { status, stdout, stderr };
  }

  return {
    dir,
    out,
    fixture,
    run,
    runAsync,
    useSource(input: unknown = source()) {
      writeFileSync(fixture, typeof input === "string" ? input : JSON.stringify(input));
    },
    calls() {
      return existsSync(calls)
        ? readFileSync(calls, "utf8")
            .trimEnd()
            .split("\n")
            .map((line) => JSON.parse(line))
        : [];
    },
  };
}

type CliResult = Pick<SpawnSyncReturns<string>, "status" | "stdout" | "stderr">;

async function stopServer(server: Server) {
  if (!server.listening) return;
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
    server.closeAllConnections();
  });
}

async function serve(t: TestContext, handler: RequestListener) {
  const requests: IncomingMessage[] = [];
  const server = createServer((request, response) => {
    requests.push(request);
    handler(request, response);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => stopServer(server));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  return { server, requests, url: `http://127.0.0.1:${address.port}/reach.json` };
}

function assertUnchanged(
  result: CliResult,
  out: string,
  reason: string,
  previous: Buffer | string = baselineBytes
) {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, `reach-facts: unchanged (${reason})\n`);
  assert.equal(result.stderr, "");
  assert.deepEqual(readFileSync(out), Buffer.from(previous));
}

function assertUsageError(result: CliResult, reason: string) {
  assert.equal(result.status, 2);
  assert.equal(result.stdout, "");
  assert.equal(result.stderr, `reach-facts: ${reason}\n`);
}

function readMetrics(out: string): typeof baseline.metrics {
  return JSON.parse(readFileSync(out, "utf8")).metrics;
}

const rawHeader = ["--header", "Accept: application/vnd.github.raw+json"];
const repository = "example-org/reach-export";

test("fetches raw reach.json once and saves the exact first snapshot", (t) => {
  const h = setup(t, null);
  h.useSource();
  const result = h.run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: updated 16 metric(s), collected on 2026-11-27\n");
  assert.equal(result.stderr, "");
  assert.deepEqual(h.calls(), [
    {
      args: ["api", `repos/${repository}/contents/reach.json`, ...rawHeader],
      token,
    },
  ]);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
  assert.deepEqual(Object.keys(readMetrics(h.out)), Object.keys(values));
  assert.match(readFileSync(h.out, "utf8"), /}\n$/);
  assert.deepEqual(readdirSync(h.dir).sort(), [
    "bin",
    "gh-calls.jsonl",
    "snapshot.json",
    "source.json",
  ]);
});

for (const credentialState of ["absent", "token only", "both present"]) {
  test(`fetches the exact public snapshot with export credentials ${credentialState}`, async (t) => {
    const h = setup(t, null);
    const { url, requests } = await serve(t, (_request, response) => {
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify(source()));
    });
    const result = await h.runAsync(["--source-url", url], {
      TRACKER_EXPORT_REPOSITORY: credentialState === "both present" ? repository : undefined,
      TRACKER_EXPORT_READ_TOKEN: credentialState === "absent" ? undefined : token,
      GH_TOKEN: credentialState === "absent" ? undefined : "ambient-gh-token",
      GITHUB_TOKEN: credentialState === "absent" ? undefined : "ambient-github-token",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "reach-facts: updated 16 metric(s), collected on 2026-11-27\n");
    assert.equal(result.stderr, "");
    assert.deepEqual(readFileSync(h.out), baselineBytes);
    assert.deepEqual(h.calls(), []);
    assert.equal(requests.length, 1);
    const [request] = requests;
    assert.equal(request.method, "GET");
    assert.equal(request.url, "/reach.json");
    assert.equal(request.headers.accept, "application/json");
    assert.equal(request.headers.authorization, undefined);
    assert.equal(request.headers.cookie, undefined);
  });
}

for (const status of [404, 500, 302]) {
  test(`preserves the snapshot when the public source returns HTTP ${status}`, async (t) => {
    const h = setup(t);
    const { url, requests } = await serve(t, (request, response) => {
      if (request.url === "/redirected") {
        response.end(JSON.stringify(source()));
        return;
      }
      response.writeHead(status, { Location: "/redirected" });
      response.end("external response");
    });
    assertUnchanged(await h.runAsync(["--source-url", url]), h.out, "source-unavailable");
    assert.deepEqual(
      requests.map(({ url }) => url),
      ["/reach.json"]
    );
    assert.deepEqual(h.calls(), []);
  });
}

test("preserves the snapshot when the public source refuses the connection", async (t) => {
  const h = setup(t);
  const { url, server } = await serve(t, (_request, response) => response.end());
  await stopServer(server);
  assertUnchanged(await h.runAsync(["--source-url", url]), h.out, "source-unavailable");
});

test("times out while reading an unfinished public response", async (t) => {
  const h = setup(t);
  const { url, requests } = await serve(t, (request, response) => {
    if (request.url === "/warmup") {
      response.end("ready");
      return;
    }
    response.writeHead(200);
    response.write(JSON.stringify(source()));
  });
  // Initialize Node's HTTP client before measuring a short timeout under load.
  assertUnchanged(
    await h.runAsync(["--source-url", url, "--timeout-ms", "200"], {
      REACH_TEST_WARMUP_URL: new URL("/warmup", url).href,
    }),
    h.out,
    "source-unavailable"
  );
  assert.deepEqual(
    requests.map(({ url }) => url),
    ["/warmup", "/reach.json"]
  );
});

for (const hasContentLength of [true, false]) {
  const mode = hasContentLength ? "with Content-Length" : "without Content-Length";
  test(`stops at one MiB plus one byte for a public response ${mode}`, async (t) => {
    const h = setup(t);
    const { url } = await serve(t, (_request, response) => {
      if (hasContentLength) {
        response.writeHead(200, { "Content-Length": limit + 1 });
      }
      response.write(Buffer.alloc(limit));
      response.write(" ");
    });
    assertUnchanged(await h.runAsync(["--source-url", url]), h.out, "source-too-large");
  });
}

test("rejects an oversized Content-Length before the public source sends a body", async (t) => {
  const h = setup(t);
  const { url } = await serve(t, (_request, response) => {
    response.writeHead(200, { "Content-Length": limit + 1 });
    response.flushHeaders();
  });
  assertUnchanged(await h.runAsync(["--source-url", url]), h.out, "source-too-large");
});

test("accepts a public response of exactly one MiB", async (t) => {
  const h = setup(t, null);
  const { url } = await serve(t, (_request, response) => {
    const input = JSON.stringify(source());
    response.writeHead(200, { "Content-Length": limit });
    response.end(input + " ".repeat(limit - Buffer.byteLength(input)));
  });
  const result = await h.runAsync(["--source-url", url]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

for (const [body, reason] of [
  ["{", "invalid-json"],
  [JSON.stringify({ ...source(), schema: 2 }), "unsupported-schema"],
]) {
  test(`preserves the snapshot when the public response yields ${reason}`, async (t) => {
    const h = setup(t);
    const { url } = await serve(t, (_request, response) => response.end(body));
    assertUnchanged(await h.runAsync(["--source-url", url]), h.out, reason);
  });
}

for (const [name, invalidUrl] of [
  ["FTP", (url: string) => url.replace("http:", "ftp:")],
  ["HTTP outside loopback", () => "http://example.com/reach.json"],
  ["embedded credentials", (url: string) => url.replace("http://", "https://user:pass@")],
  ["an empty URL", () => ""],
  ["a malformed URL", () => "https://[invalid/reach.json"],
] as const) {
  test(`rejects ${name} as an invalid source URL without a request`, async (t) => {
    const h = setup(t);
    const { url, requests } = await serve(t, (_request, response) => response.end());
    assertUsageError(await h.runAsync(["--source-url", invalidUrl(url)]), "invalid-source-url");
    assert.deepEqual(requests, []);
    assert.deepEqual(h.calls(), []);
    assert.deepEqual(readFileSync(h.out), baselineBytes);
  });
}

test("rejects a source URL combined with a source file without a request", async (t) => {
  const h = setup(t);
  h.useSource();
  const { url, requests } = await serve(t, (_request, response) => {
    response.end(JSON.stringify(source()));
  });
  assertUsageError(
    await h.runAsync(["--source-url", url, "--source-file", h.fixture]),
    "invalid-arguments"
  );
  assert.deepEqual(requests, []);
  assert.deepEqual(h.calls(), []);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
  assertUnchanged(await h.runAsync(["--source-url", url]), h.out, "same-values");
  assert.equal(requests.length, 1);
});

test("rejects invalid timeouts and accepts both boundaries", (t) => {
  const h = setup(t);
  h.useSource();
  for (const timeout of ["0", "-1", "1.5", "text", "60001"]) {
    assertUsageError(h.run([`--timeout-ms=${timeout}`]), "invalid-arguments");
  }
  for (const timeout of ["1", "60000"]) {
    assertUnchanged(
      h.run(["--timeout-ms", timeout, "--source-file", h.fixture]),
      h.out,
      "same-values"
    );
  }
  assert.deepEqual(h.calls(), []);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

test("selects the default public URL when both export settings are missing or blank", async () => {
  const { DEFAULT_SOURCE_URL, resolveSource } =
    await import("../../scripts/release/reach-facts.mjs");
  assert.equal(DEFAULT_SOURCE_URL, "https://www.omniroute.online/data/reach.json");
  for (const env of [{}, { TRACKER_EXPORT_REPOSITORY: "", TRACKER_EXPORT_READ_TOKEN: "" }]) {
    assert.deepEqual(resolveSource({}, env), { kind: "url", url: DEFAULT_SOURCE_URL });
  }
});

test("selects an explicit public URL without reading environment variables", async () => {
  const { resolveSource } = await import("../../scripts/release/reach-facts.mjs");
  const env = new Proxy(
    {},
    {
      get() {
        assert.fail("Explicit URLs must not read the environment");
      },
    }
  );
  for (const url of [
    "https://example.com/reach.json",
    "http://127.0.0.1/reach.json",
    "http://localhost/reach.json",
    "http://[::1]/reach.json",
  ]) {
    assert.deepEqual(resolveSource({ "source-url": url }, env), { kind: "url", url });
  }
});

for (const readToken of [undefined, ""]) {
  const tokenState = readToken === undefined ? "missing" : "blank";
  test(`leaves the snapshot intact with a ${tokenState} token`, (t) => {
    const h = setup(t);
    h.useSource(changedMetric("videos", { value: 101 }));
    assertUnchanged(h.run([], { TRACKER_EXPORT_READ_TOKEN: readToken }), h.out, "no-read-token");
    assert.deepEqual(h.calls(), []);
  });
}

for (const name of [undefined, ""]) {
  const nameState = name === undefined ? "missing" : "blank";
  test(`leaves the snapshot intact with a ${nameState} repository name`, (t) => {
    const h = setup(t);
    h.useSource(changedMetric("videos", { value: 101 }));
    assertUnchanged(h.run([], { TRACKER_EXPORT_REPOSITORY: name }), h.out, "no-repository");
    assert.deepEqual(h.calls(), []);
  });
}

test("keeps the export repository name out of the script source", () => {
  const text = readFileSync(cli, "utf8");
  assert.doesNotMatch(text, /repos\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/contents/);
  assert.doesNotMatch(text, /["'`][A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]*export[A-Za-z0-9_.-]*["'`]/i);
});

test("suppresses private gh stdout and stderr when gh fails", (t) => {
  const h = setup(t);
  assertUnchanged(h.run([], { REACH_TEST_GH_FAIL: "1" }), h.out, "source-unavailable");
  assert.equal(h.calls().length, 1);
});

test("reads from the configured repository", (t) => {
  const h = setup(t);
  h.useSource();
  assertUnchanged(
    h.run([], { TRACKER_EXPORT_REPOSITORY: "other-org/project.export" }),
    h.out,
    "same-values"
  );
  assert.deepEqual(h.calls(), [
    { args: ["api", "repos/other-org/project.export/contents/reach.json", ...rawHeader], token },
  ]);
});

test("rejects an invalid repository before invoking gh", (t) => {
  const h = setup(t);
  assertUsageError(
    h.run([], { TRACKER_EXPORT_REPOSITORY: "owner/name/extra" }),
    "invalid-repository"
  );
  assert.deepEqual(h.calls(), []);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

test("uses a local source without a token or a gh call", (t) => {
  const h = setup(t);
  h.useSource(changedMetric("videos", { value: 101 }));
  const originalInode = statSync(h.out).ino;
  const result = h.run(["--source-file", "source.json"], { TRACKER_EXPORT_READ_TOKEN: undefined });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: updated 1 metric(s), collected on 2026-11-27\n");
  assert.equal(readMetrics(h.out).videos.value, 101);
  assert.notEqual(statSync(h.out).ino, originalInode);
  assert.deepEqual(h.calls(), []);
});

test("leaves the snapshot intact when the local source cannot be read", (t) => {
  const h = setup(t);
  assertUnchanged(h.run(["--source-file", h.fixture]), h.out, "source-unavailable");
  assert.deepEqual(h.calls(), []);
});

const rejectedInputs: Array<[string, unknown, string]> = [
  ["invalid JSON", "{", "invalid-json"],
  ["null root", null, "unsupported-schema"],
  ["array root", [], "unsupported-schema"],
  ["unknown schema", { ...source(), schema: 2 }, "unsupported-schema"],
  ["non-array metrics", { ...source(), metrics: {} }, "malformed-metrics"],
  ["empty metrics", { ...source(), metrics: [] }, "malformed-metrics"],
  ["non-object metric", { ...source(), metrics: [null] }, "malformed-metrics"],
  ["non-string key", changedMetric("videos", { key: 23 }), "malformed-metrics"],
  ["malformed key", changedMetric("videos", { key: "Videos" }), "malformed-metrics"],
  [
    "duplicate key",
    { ...source(), metrics: [...source().metrics, source().metrics[0]] },
    "duplicate-key:youtubeViews",
  ],
  [
    "duplicate key after a stale optional metric",
    {
      ...source(),
      metrics: [...source().metrics, staleOptionalMetric, { ...staleOptionalMetric, collectedAt }],
    },
    "duplicate-key:youtubeSubscribers",
  ],
  [
    "missing required key",
    { ...source(), metrics: source().metrics.filter(({ key }) => key !== "videos") },
    "missing-key:videos",
  ],
  [
    "missing required Telegram count",
    { ...source(), metrics: source().metrics.filter(({ key }) => key !== "telegramMembers") },
    "missing-key:telegramMembers",
  ],
  ["numeric string", changedMetric("videos", { value: "101" }), "invalid-value:videos"],
  ["zero", changedMetric("videos", { value: 0 }), "invalid-value:videos"],
  ["negative", changedMetric("videos", { value: -1 }), "invalid-value:videos"],
  ["decimal", changedMetric("videos", { value: 100.5 }), "invalid-value:videos"],
  [
    "above MAX_SAFE_INTEGER",
    changedMetric("videos", { value: Number.MAX_SAFE_INTEGER + 1 }),
    "invalid-value:videos",
  ],
  [
    "invalid optional value",
    changedMetric("repoViews14d", { value: 0 }),
    "invalid-value:repoViews14d",
  ],
  [
    "date without Z",
    changedMetric("videos", { collectedAt: "2026-11-27T08:45:33" }),
    "invalid-date:videos",
  ],
  [
    "impossible calendar date",
    changedMetric("videos", { collectedAt: "2026-02-30T00:00:00Z" }),
    "invalid-date:videos",
  ],
  [
    "rolled-over hour",
    changedMetric("videos", { collectedAt: "2026-11-27T24:00:00Z" }),
    "invalid-date:videos",
  ],
  [
    "72 hours and one second old",
    changedMetric("videos", { collectedAt: "2026-11-24T23:59:59Z" }),
    "stale:videos",
  ],
  [
    "stale required Discord count",
    changedMetric("discordMembers", { collectedAt: staleOptionalMetric.collectedAt }),
    "stale:discordMembers",
  ],
  [
    "one hour and one second in the future",
    changedMetric("videos", { collectedAt: "2026-11-28T01:00:01Z" }),
    "future-date:videos",
  ],
  [
    "submillisecond past the future boundary",
    changedMetric("videos", { collectedAt: "2026-11-28T01:00:00.0001Z" }),
    "future-date:videos",
  ],
  ["21 percent cumulative drop", changedMetric("videos", { value: 79 }), "drop:videos"],
];

for (const [name, input, reason] of rejectedInputs) {
  test(`refuses ${name} and preserves the prior bytes`, (t) => {
    const h = setup(t);
    h.useSource(input);
    assertUnchanged(h.run(["--source-file", h.fixture]), h.out, reason);
  });
}

const acceptedDates = [
  ["exactly 72 hours old", "2026-11-25T00:00:00Z", "2026-11-27", []],
  ["exactly one hour ahead", "2026-11-28T01:00:00Z", "2026-11-28", []],
  [
    "fractional UTC seconds",
    "2026-11-28T01:00:00.12345Z",
    "2026-11-28",
    ["--now", "2026-11-28T00:00:00.123450Z"],
  ],
] as const;

for (const [name, date, day, args] of acceptedDates) {
  test(`accepts ${name} and updates the date without counting a value change`, (t) => {
    const h = setup(t);
    h.useSource(changedMetric("videos", { collectedAt: date }));
    const result = h.run(["--source-file", h.fixture, ...args]);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, `reach-facts: updated 0 metric(s), collected on ${day}\n`);
    assert.equal(readMetrics(h.out).videos.collectedAt, date);
  });
}

for (const [key, value, args] of [
  ["videos", 80, ["--allow-drop", "creators"]],
  ["npmDownloads30d", 1, []],
  ["repoViews14d", 1, []],
  ["videos", 1, ["--allow-drop", "videos"]],
] as const) {
  test(`accepts ${key} dropping to ${value} with options [${args.join(", ")}]`, (t) => {
    const h = setup(t);
    h.useSource(changedMetric(key, { value }));
    const result = h.run(["--source-file", h.fixture, ...args]);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "reach-facts: updated 1 metric(s), collected on 2026-11-27\n");
    assert.equal(readMetrics(h.out)[key].value, value);
  });
}

test("checks all drops and honors repeatable allowances", (t) => {
  const h = setup(t);
  const input = changedMetric("videos", { value: 1 });
  h.useSource({
    ...input,
    metrics: input.metrics.map((metric) =>
      metric.key === "creators" ? { ...metric, value: 1 } : metric
    ),
  });
  const args = ["--source-file", h.fixture, "--allow-drop", "videos"];
  assertUnchanged(h.run(args), h.out, "drop:creators");
  const result = h.run([...args, "--allow-drop", "creators"]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: updated 2 metric(s), collected on 2026-11-27\n");
  assert.equal(readMetrics(h.out).videos.value, 1);
  assert.equal(readMetrics(h.out).creators.value, 1);
});

test("drops an absent optional key and includes an unknown valid key in sorted order", (t) => {
  const h = setup(t);
  const input = source();
  h.useSource({
    ...input,
    metrics: [
      ...input.metrics.filter(({ key }) => key !== "repoViews14d"),
      { key: "newMetric", value: 200, collectedAt },
    ],
  });
  const result = h.run(["--source-file", h.fixture]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: updated 1 metric(s), collected on 2026-11-27\n");
  const metrics = readMetrics(h.out);
  assert.deepEqual(metrics.newMetric, { value: 200, collectedAt });
  assert.equal(Object.hasOwn(metrics, "repoViews14d"), false);
  assert.deepEqual(Object.keys(metrics), Object.keys(metrics).sort());
});

test("reports a skipped stale optional metric on both update and unchanged runs", (t) => {
  const h = setup(t, null);
  const input = source();
  h.useSource({ ...input, metrics: [...input.metrics, staleOptionalMetric] });
  const args = ["--source-file", h.fixture];
  const result = h.run(args);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(
    result.stdout,
    "reach-facts: updated 16 metric(s), collected on 2026-11-27 (skipped stale optional: youtubeSubscribers)\n"
  );
  assert.equal(result.stderr, "");
  assert.deepEqual(readFileSync(h.out), baselineBytes);

  const unchanged = h.run(args);
  assert.equal(unchanged.status, 0, unchanged.stderr);
  assert.equal(
    unchanged.stdout,
    "reach-facts: unchanged (same-values) (skipped stale optional: youtubeSubscribers)\n"
  );
  assert.equal(unchanged.stderr, "");
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

test("ignores changed metadata without rewriting the snapshot or changing its mtime", (t) => {
  const h = setup(t);
  const input = source();
  h.useSource({
    ...input,
    generatedAt: "2026-11-28T02:00:00Z",
    metrics: input.metrics.map((metric) => ({ ...metric, source: "changed fixture" })),
  });
  utimesSync(h.out, 1_700_000_000, 1_700_000_000);
  const originalMtime = statSync(h.out).mtimeMs;
  assertUnchanged(h.run(["--source-file", h.fixture]), h.out, "same-values");
  assert.equal(statSync(h.out).mtimeMs, originalMtime);
});

for (const [name, previous] of [
  ["corrupted JSON", "{not JSON"],
  ["unsupported schema", JSON.stringify({ ...baseline, schema: 0 })],
  ["bad metric", JSON.stringify({ ...baseline, metrics: { videos: { value: -1, collectedAt } } })],
  ["inconsistent date", JSON.stringify({ ...baseline, collectedOn: "2026-11-28" })],
]) {
  test(`preserves an unreadable snapshot with ${name}`, (t) => {
    const h = setup(t, previous);
    h.useSource();
    assertUnchanged(h.run(["--source-file", h.fixture]), h.out, "unreadable-snapshot", previous);
  });
}

test("dry run reports a real change without creating a snapshot", (t) => {
  const h = setup(t, null);
  h.useSource();
  const result = h.run(["--source-file", h.fixture, "--dry-run"]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: would update 16 metric(s), collected on 2026-11-27\n");
  assert.equal(existsSync(h.out), false);
});

test("dry run preserves the prior snapshot on a valid update", (t) => {
  const h = setup(t);
  h.useSource(changedMetric("videos", { value: 101 }));
  const result = h.run(["--source-file", h.fixture, "--dry-run"]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "reach-facts: would update 1 metric(s), collected on 2026-11-27\n");
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

test("reports an output failure with a fixed message", (t) => {
  const h = setup(t);
  h.useSource();
  const result = h.run(["--source-file", h.fixture, "--out", "absent/snapshot.json"]);
  assertUsageError(result, "output-unwritable");
  assert.equal(existsSync(join(h.dir, "absent")), false);
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

test("reports an output failure when the parent is a regular file", (t) => {
  const h = setup(t);
  h.useSource();
  const result = h.run(["--source-file", h.fixture, "--out", "source.json/snapshot.json"]);
  assertUsageError(result, "output-unwritable");
  assert.deepEqual(readFileSync(h.out), baselineBytes);
});

for (const transport of ["gh", "file"]) {
  test(`refuses a ${transport} source above one MiB and accepts the exact limit`, (t) => {
    const h = setup(t);
    const input = JSON.stringify(changedMetric("videos", { value: 101 }));
    // Multibyte metadata means counting string length would undercount the input.
    const fullSize = input.replaceAll("fixture", "é".repeat(50));
    const paddedInput = fullSize + " ".repeat(limit - Buffer.byteLength(fullSize));
    const args = transport === "file" ? ["--source-file", h.fixture] : [];
    h.useSource(paddedInput + " ");
    assertUnchanged(h.run(args), h.out, "source-too-large");
    h.useSource(paddedInput);
    const result = h.run(args);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "reach-facts: updated 1 metric(s), collected on 2026-11-27\n");
  });
}

for (const [args, reason] of [
  [["--unknown-option"], "invalid-arguments"],
  [["--now", "yesterday"], "invalid-now"],
  [["--allow-drop", "invalid-key"], "invalid-allow-drop"],
] as const) {
  test(`rejects ${args.join(" ")} as a usage error`, (t) => {
    const h = setup(t);
    assertUsageError(h.run([...args]), reason);
    assert.deepEqual(h.calls(), []);
    assert.deepEqual(readFileSync(h.out), baselineBytes);
  });
}

test("exports pure validation and rendering without running the CLI on import", async () => {
  const { validateReach, renderSnapshot } = await import("../../scripts/release/reach-facts.mjs");
  const result = validateReach(source(), { now: Date.parse(now) });
  assert.equal(result.ok, true);
  assert.deepEqual(result.snapshot, baseline);
  assert.equal(renderSnapshot(result.snapshot), baselineBytes.toString());
  assert.deepEqual(validateReach(null, { now: Date.parse(now) }), {
    ok: false,
    reason: "unsupported-schema",
  });
});

test("skips stale optional metrics and derives the snapshot date from accepted metrics", async () => {
  const { validateReach } = await import("../../scripts/release/reach-facts.mjs");
  const input = source();
  const result = validateReach(
    { ...input, metrics: [...input.metrics, staleOptionalMetric] },
    { now }
  );
  assert.equal(result.ok, true);
  assert.deepEqual(result.snapshot, baseline);
  assert.deepEqual(result.skipped, ["youtubeSubscribers"]);
});

test("skips a stale optional metric even when it fell more than 20 percent", async () => {
  const { validateReach } = await import("../../scripts/release/reach-facts.mjs");
  const input = source();
  const previous = {
    ...baseline,
    metrics: { ...baseline.metrics, youtubeSubscribers: { value: 150, collectedAt } },
  };
  const result = validateReach(
    { ...input, metrics: [...input.metrics, staleOptionalMetric] },
    { now, previous }
  );
  // The snapshot leaves the metric out, so its drop must not freeze the update.
  assert.equal(result.ok, true);
  assert.equal(Object.hasOwn(result.snapshot.metrics, "youtubeSubscribers"), false);
  assert.deepEqual(result.skipped, ["youtubeSubscribers"]);
});
