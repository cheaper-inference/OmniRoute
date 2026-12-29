import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { load } from "js-yaml";

import * as marketplace from "../../../scripts/ci/digitalocean-marketplace.mjs";

const { guard, smoke, snapshotIdFromManifest, snapshots, submissionBody, submit, verify } =
  marketplace;

const root = fileURLToPath(new URL("../../../", import.meta.url));
const scriptPath = join(root, "scripts/ci/digitalocean-marketplace.mjs");
const kitPath = join(root, "deploy/digitalocean");
const workflowPath = join(root, ".github/workflows/digitalocean-marketplace.yml");
const digest = `sha256:${"a".repeat(64)}`;
const otherDigest = `sha256:${"b".repeat(64)}`;
const imageId = "257826876";
const token = "test-credential";
const smokeEnv = { IMAGE_ID: imageId, DIGITALOCEAN_API_TOKEN: token, TIMEOUT_SECONDS: "20" };
const submitEnv = { ...smokeEnv, DO_MARKETPLACE_APP_ID: "marketplace-app_1", VERSION: "v3.8.55" };
const snapshotsEnv = { VERSION: submitEnv.VERSION, DIGITALOCEAN_API_TOKEN: token };
const snapshotsUrl = "https://api.digitalocean.com/v2/snapshots?resource_type=droplet&per_page=200";
const listingUrl = "https://marketplace.digitalocean.com/apps/omniroute";
const dropletsUrl = "https://api.digitalocean.com/v2/droplets";
const dropletUrl = `${dropletsUrl}/123`;
const healthUrl = "https://203.0.113.42/api/health";
const keysUrl = "https://api.digitalocean.com/v2/account/keys";
const keyUrl = `${keysUrl}/77`;
const submittedTag = "omniroute-submitted";
const publicKey = "ssh-ed25519 AAAATESTKEY omniroute";
const activeDroplet = {
  droplet: {
    status: "active",
    networks: { v4: [{ ip_address: "203.0.113.42", type: "public" }] },
  },
};

function captureLog() {
  const lines = [];
  return { lines, log: (line) => lines.push(line) };
}

function fakeDocker(digests) {
  const calls = [];
  const run = (command, args) => {
    calls.push({ command, args });
    const found = digests[args[3].split(":").at(-1)];
    return found
      ? { status: 0, stdout: JSON.stringify({ digest: found }) }
      : { status: 1, stdout: "" };
  };
  return { calls, run };
}

function response(status, body) {
  const text = typeof body === "string" ? body : JSON.stringify(body);
  return new Response(text ?? null, { status });
}

function fakeNetwork(...replies) {
  const calls = [];
  const fetch = async (url, { method = "GET", ...options }) => {
    calls.push({ url, method, ...options });
    const reply = replies.shift();
    if (reply instanceof Error) throw reply;
    return reply;
  };
  return { calls, fetch };
}

function fakeClock() {
  let time = 0;
  return {
    now: () => time,
    sleep: async (milliseconds) => {
      time += milliseconds;
    },
  };
}

// A runner without ssh-keygen: the smoke test must still run, only without log collection.
const noSsh = () => ({ status: 1, stdout: "", stderr: "" });

// Writes the key pair like ssh-keygen and answers ssh with the given result.
function fakeSsh(result) {
  const calls = [];
  const run = (command, args) => {
    calls.push({ command, args });
    if (command !== "ssh-keygen") return result;
    const path = args[args.indexOf("-f") + 1];
    writeFileSync(path, "private");
    writeFileSync(`${path}.pub`, `${publicKey}\n`);
    return { status: 0, stdout: "", stderr: "" };
  };
  return { calls, run };
}

function routes(calls) {
  return calls.map(({ method, url }) => [method, url]);
}

function assertRequestTimeouts(calls) {
  for (const { signal, redirect } of calls) {
    assert.ok(signal instanceof AbortSignal);
    assert.equal(redirect, "error");
  }
}

test("guard checks the version and latest indexes and normalizes the v prefix", () => {
  const docker = fakeDocker({ "3.8.55": digest, latest: digest });
  const result = guard({ VERSION: "v3.8.55" }, { ...docker, ...captureLog() });
  assert.equal(result.exitCode, 0);
  assert.deepEqual(result.outputs, { proceed: true, version: "3.8.55", digest });
  assert.deepEqual(
    docker.calls,
    ["3.8.55", "latest"].map((tag) => ({
      command: "docker",
      args: [
        "buildx",
        "imagetools",
        "inspect",
        `cheaperinference/omniroute:${tag}`,
        "--format",
        "{{json .Manifest}}",
      ],
    }))
  );
  assert.equal(result.summary.length, 1);
});

test("guard skips when a digest differs or either tag is missing", () => {
  for (const digests of [
    { "3.8.55": digest, latest: otherDigest },
    { latest: digest },
    { "3.8.55": digest },
  ]) {
    const logger = captureLog();
    const result = guard({ VERSION: "3.8.55" }, { ...fakeDocker(digests), ...logger });
    assert.equal(result.exitCode, 0);
    assert.deepEqual(result.outputs, { proceed: false, version: "3.8.55", digest: "" });
    assert.match(logger.lines[0], /^::notice::.*skipped/);
    assert.equal(result.summary.length, 1);
  }
});

test("guard skips prereleases and invalid versions before calling Docker", () => {
  const docker = fakeDocker({});
  for (const VERSION of ["3.8.55-rc.1", "garbage", "3.8", "3.8.55+1", ""]) {
    const result = guard({ VERSION }, { ...docker, ...captureLog() });
    assert.equal(result.exitCode, 0);
    assert.deepEqual(result.outputs, { proceed: false, version: "", digest: "" });
  }
  assert.deepEqual(docker.calls, []);
});

test("manifest selects the snapshot ID from the last Packer build", () => {
  const builds = [{ artifact_id: "nyc3:1" }, { artifact_id: `nyc3:${imageId}` }];
  assert.equal(snapshotIdFromManifest({ builds }), imageId);
  for (const manifest of [null, {}, { builds: [] }, { builds: [{ artifact_id: "abc:1:2" }] }]) {
    assert.throws(() => snapshotIdFromManifest(manifest), /artifact_id/);
  }
});

test("CLI writes GitHub outputs and rejects missing or malformed manifests", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "omniroute-marketplace-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const output = join(directory, "output");
  const summary = join(directory, "summary");
  const manifestPath = join(directory, "manifest.json");
  const run = (command, env) =>
    spawnSync(process.execPath, [scriptPath, command], {
      env: { ...env, GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
      encoding: "utf8",
    });

  const skipped = run("guard", { VERSION: "3.8.55-rc.1" });
  assert.equal(skipped.status, 0);
  assert.match(skipped.stdout, /^::notice::/);
  assert.equal(readFileSync(output, "utf8"), "proceed=false\nversion=\ndigest=\n");
  assert.match(readFileSync(summary, "utf8"), /Marketplace build skipped/);

  assert.equal(run("manifest", {}).status, 1);
  assert.equal(run("manifest", { MANIFEST_PATH: manifestPath }).status, 1);
  writeFileSync(manifestPath, "not JSON");
  assert.equal(run("manifest", { MANIFEST_PATH: manifestPath }).status, 1);
  writeFileSync(manifestPath, JSON.stringify({ builds: [{ artifact_id: `nyc3:${imageId}` }] }));
  assert.equal(run("manifest", { MANIFEST_PATH: manifestPath }).status, 0);
  assert.match(readFileSync(output, "utf8"), new RegExp(`^image_id=${imageId}$`, "m"));
});

test("CLI lists all six commands when invoked without a command", () => {
  const result = spawnSync(process.execPath, [scriptPath], { env: {}, encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(
    result.stdout,
    /Expected a command: guard, manifest, smoke, submit, snapshots or verify\./
  );
});

function teamSnapshot(id, name, day, tags = []) {
  return { id, name, created_at: `2026-12-${day}T12:00:00Z`, tags };
}

test("snapshots use only GET, follow trusted pages and list the older OmniRoute images by date", async () => {
  const next = `${snapshotsUrl}&page=2`;
  const net = fakeNetwork(
    response(200, {
      snapshots: [
        teamSnapshot("10", "omniroute-3.8.50-100", "01"),
        teamSnapshot("40", "omniroute-3.8.55-102", "04"),
        teamSnapshot("60", "other-project", "06"),
      ],
      links: { pages: { next } },
    }),
    response(200, {
      snapshots: [
        teamSnapshot("50", "omniroute-3.8.55-104", "05"),
        teamSnapshot("20", "omniroute-3.8.51-101\nolder", "02"),
        teamSnapshot("30", "omniroute-3.8.52-103", "03"),
      ],
      links: { pages: { next: "https://other.example/v2/snapshots?page=3" } },
    })
  );
  const result = await snapshots(snapshotsEnv, { ...net, ...captureLog() });
  assert.equal(result.exitCode, 0);
  assert.deepEqual(result.outputs, {
    proceed: true,
    existing: "omniroute-3.8.55-104",
    older_count: 2,
  });
  assert.match(result.summary[0], /5 .*snapshots.*3.*manual review.*never deletes/i);
  assert.deepEqual(result.summary.slice(1), [
    "- omniroute-3.8.51-101 older (ID 20, created 2026-12-02T12:00:00Z)",
    "- omniroute-3.8.50-100 (ID 10, created 2026-12-01T12:00:00Z)",
  ]);
  assert.deepEqual(routes(net.calls), [
    ["GET", snapshotsUrl],
    ["GET", next],
  ]);
  for (const { headers } of net.calls) assert.equal(headers.Authorization, `Bearer ${token}`);
  assertRequestTimeouts(net.calls);
});

test("snapshots skip an existing exact version only when requested and honor KEEP", async () => {
  const found = teamSnapshot("50", "omniroute-3.8.55-104", "05", [submittedTag]);
  for (const [VERSION, proceed, existing] of [
    ["v3.8.55", false, found.name],
    ["3.8.5", true, ""],
  ]) {
    const net = fakeNetwork(
      response(200, { snapshots: [found, teamSnapshot("20", "omniroute-3.8.51-101", "02")] })
    );
    const logger = captureLog();
    const result = await snapshots(
      { ...snapshotsEnv, VERSION, SKIP_EXISTING: "true", KEEP: "1" },
      { ...net, ...logger }
    );
    assert.equal(result.exitCode, 0);
    assert.deepEqual(result.outputs, { proceed, existing, older_count: 1 });
    if (!proceed) assert.match(logger.lines[0], /^::notice::.*omniroute-3\.8\.55-104.*skip/i);
  }
});

test("snapshots fail an automatic run when no run submitted the existing version", async () => {
  // Re-running a failed automatic run used to skip every later step and end green.
  for (const tags of [[], null, undefined, ["omniroute-1click-smoke"]]) {
    const found = { ...teamSnapshot("50", "omniroute-3.8.55-104", "05"), tags };
    const net = fakeNetwork(response(200, { snapshots: [found] }));
    const logger = captureLog();
    const result = await snapshots(
      { ...snapshotsEnv, SKIP_EXISTING: "true" },
      { ...net, ...logger }
    );
    assert.equal(result.exitCode, 1);
    // proceed=false would make the run summary say the build was skipped.
    assert.deepEqual(result.outputs, { existing: found.name, older_count: 0 });
    assert.match(logger.lines[0], /^::error::.*omniroute-3\.8\.55-104 \(ID 50\)/);
    assert.match(logger.lines[0], /version=3\.8\.55.*submit=true/);
    // Accepted by the Marketplace, but the tag is missing: submitting again would be wrong.
    assert.match(logger.lines[0], /in review.*tag it omniroute-submitted instead/);
    assert.deepEqual(routes(net.calls), [["GET", snapshotsUrl]]);
  }
});

test("snapshots skip when an older snapshot of the version was submitted", async () => {
  const net = fakeNetwork(
    response(200, {
      snapshots: [
        teamSnapshot("60", "omniroute-3.8.55-105", "06"),
        teamSnapshot("50", "omniroute-3.8.55-104", "05", [submittedTag]),
        teamSnapshot("40", "omniroute-3.8.54-103", "04", [submittedTag]),
      ],
    })
  );
  const logger = captureLog();
  const result = await snapshots({ ...snapshotsEnv, SKIP_EXISTING: "true" }, { ...net, ...logger });
  assert.equal(result.exitCode, 0);
  assert.equal(result.outputs.existing, "omniroute-3.8.55-104");
  assert.match(logger.lines[0], /^::notice::.*omniroute-3\.8\.55-104.*skip/i);
});

test("snapshots rebuild an unsubmitted version on a manual run", async () => {
  const net = fakeNetwork(
    response(200, { snapshots: [teamSnapshot("50", "omniroute-3.8.55-104", "05")] })
  );
  const result = await snapshots(
    { ...snapshotsEnv, SKIP_EXISTING: "false" },
    { ...net, ...captureLog() }
  );
  assert.equal(result.exitCode, 0);
  assert.equal(result.outputs.proceed, true);
});

test("snapshots stop after ten pages", async () => {
  const net = fakeNetwork(
    ...Array.from({ length: 11 }, (_, index) =>
      response(200, {
        snapshots: [],
        links: { pages: { next: `${snapshotsUrl}&page=${index + 2}` } },
      })
    )
  );
  const result = await snapshots(snapshotsEnv, { ...net, ...captureLog() });
  assert.equal(result.exitCode, 0);
  assert.deepEqual(
    routes(net.calls),
    Array.from({ length: 10 }, (_, index) => [
      "GET",
      index === 0 ? snapshotsUrl : `${snapshotsUrl}&page=${index + 1}`,
    ])
  );
});

test("snapshots fail on HTTP errors and redact echoed credentials", async () => {
  const net = fakeNetwork(response(403, `denied ${token}`));
  const logger = captureLog();
  const result = await snapshots(snapshotsEnv, { ...net, ...logger });
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*HTTP 403.*\[redacted\]/);
  assert.ok(![...logger.lines, ...result.summary].join("\n").includes(token));
  assert.deepEqual(routes(net.calls), [["GET", snapshotsUrl]]);
});

test("snapshots reject a missing token, invalid VERSION or invalid KEEP before making requests", async () => {
  const net = fakeNetwork();
  for (const [name, value] of [
    ["DIGITALOCEAN_API_TOKEN", ""],
    ["VERSION", "3.8.55-rc.1"],
    ["KEEP", "0"],
    ["KEEP", "1.5"],
    ["KEEP", "abc"],
  ]) {
    const logger = captureLog();
    const result = await snapshots({ ...snapshotsEnv, [name]: value }, { ...net, ...logger });
    assert.equal(result.exitCode, 1);
    assert.match(logger.lines[0], new RegExp(`^::error::.*${name}`));
  }
  assert.deepEqual(net.calls, []);
});

test("verify reads the public listing from custom_data or the visible Version label", async () => {
  for (const html of [
    '<script>{"custom_data":{"version":"3.8.55"}}</script><strong>Version</strong> 3.8.54',
    "<strong>Version</strong> <!-- -->3.8.55",
  ]) {
    const net = fakeNetwork(response(200, html));
    const logger = captureLog();
    const result = await verify(snapshotsEnv, { ...net, ...logger });
    assert.equal(result.exitCode, 0);
    assert.deepEqual(result.outputs, { listed_version: "3.8.55", current: true });
    assert.deepEqual(logger.lines, ["Marketplace listing shows OmniRoute 3.8.55."]);
    assert.deepEqual(routes(net.calls), [["GET", listingUrl]]);
    assert.equal(net.calls[0].headers, undefined);
    assertRequestTimeouts(net.calls);
  }
});

test("verify warns without failing when the listing is older", async () => {
  const net = fakeNetwork(response(200, "<strong>Version</strong> 3.8.53"));
  const logger = captureLog();
  const result = await verify(snapshotsEnv, { ...net, ...logger });
  assert.equal(result.exitCode, 0);
  assert.deepEqual(result.outputs, { listed_version: "3.8.53", current: false });
  assert.deepEqual(logger.lines, [
    "::warning::Marketplace listing shows OmniRoute 3.8.53, expected 3.8.55.",
  ]);
});

test("verify warns with a short detail when the listing cannot be read", async () => {
  for (const [reply, detail] of [
    [response(500, `Unavailable ${token} ${"x".repeat(500)}`), /HTTP 500.*\[redacted\]/],
    [new Error(`Network unavailable ${token}`), /Network unavailable \[redacted\]/],
    [response(200, "<strong>OmniRoute</strong>"), /version not found/i],
  ]) {
    const net = fakeNetwork(reply);
    const logger = captureLog();
    const result = await verify(snapshotsEnv, { ...net, ...logger });
    assert.equal(result.exitCode, 0);
    assert.deepEqual(result.outputs, { listed_version: "", current: false });
    assert.match(logger.lines[0], /^::warning::/);
    assert.match(logger.lines[0], detail);
    assert.ok(logger.lines[0].length < 430);
    assert.ok(![...logger.lines, ...result.summary].join("\n").includes(token));
  }
});

test("verify reads a Version label split by whitespace and scans long whitespace in linear time", async () => {
  const split = fakeNetwork(
    response(200, "<strong>Version</strong>\n      <!-- -->\n      3.8.55")
  );
  const splitResult = await verify(snapshotsEnv, { ...split, ...captureLog() });
  assert.deepEqual(splitResult.outputs, { listed_version: "3.8.55", current: true });

  const html = `<strong>Version</strong>${" ".repeat(50_000)}x`;
  const net = fakeNetwork(response(200, html));
  const logger = captureLog();
  const started = performance.now();
  const result = await verify(snapshotsEnv, { ...net, ...logger });
  const elapsed = performance.now() - started;
  assert.deepEqual(result.outputs, { listed_version: "", current: false });
  assert.match(logger.lines[0], /version not found/i);
  assert.ok(elapsed < 1000, `verify took ${Math.round(elapsed)} ms on 50,000 spaces`);
});

test("verify rejects an invalid VERSION before making a request", async () => {
  const net = fakeNetwork();
  const logger = captureLog();
  const result = await verify({ VERSION: "v3.8.55-rc.1" }, { ...net, ...logger });
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*VERSION/);
  assert.deepEqual(net.calls, []);
});

test("smoke waits for an active public IP and trusted HTTPS before deleting the Droplet", async () => {
  const net = fakeNetwork(
    response(202, { droplet: { id: 123 } }),
    response(200, { droplet: { status: "new" } }),
    response(200, {
      droplet: {
        status: "active",
        networks: { v4: [{ type: "private", ip_address: "10.0.0.2" }] },
      },
    }),
    response(200, activeDroplet),
    new Error("Certificate not available yet"),
    response(200),
    response(204)
  );
  const result = await smoke(
    { ...smokeEnv, TIMEOUT_SECONDS: undefined },
    {
      ...net,
      ...fakeClock(),
      ...captureLog(),
      run: noSsh,
    }
  );
  assert.equal(result.exitCode, 0);
  assert.deepEqual(routes(net.calls), [
    ["POST", dropletsUrl],
    ["GET", dropletUrl],
    ["GET", dropletUrl],
    ["GET", dropletUrl],
    ["GET", healthUrl],
    ["GET", healthUrl],
    ["DELETE", dropletUrl],
  ]);
  assert.deepEqual(JSON.parse(net.calls[0].body), {
    name: `omniroute-1click-smoke-${imageId}`,
    region: "nyc3",
    size: "s-2vcpu-4gb",
    image: Number(imageId),
    tags: ["omniroute-1click-smoke"],
  });
  assert.equal(net.calls[0].headers.Authorization, `Bearer ${token}`);
  assert.equal(net.calls[4].headers, undefined);
  assertRequestTimeouts(net.calls);
});

test("smoke deletes the Droplet after the HTTPS health budget expires", async () => {
  const net = fakeNetwork(
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    response(503),
    response(204)
  );
  const logger = captureLog();
  const result = await smoke(
    { ...smokeEnv, TIMEOUT_SECONDS: "5" },
    { ...net, ...fakeClock(), ...logger, run: noSsh }
  );
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*Timed out.*HTTPS health.*123.*Last attempt: HTTP 503/);
  assert.deepEqual(routes(net.calls), [
    ["POST", dropletsUrl],
    ["GET", dropletUrl],
    ["GET", healthUrl],
    ["DELETE", dropletUrl],
  ]);
});

test("smoke does not delete a Droplet when creation fails", async () => {
  const net = fakeNetwork(response(403, `denied ${token}`));
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: noSsh });
  assert.equal(result.exitCode, 1);
  assert.deepEqual(routes(net.calls), [["POST", dropletsUrl]]);
  assert.match(logger.lines[0], /^::error::.*HTTP 403.*\[redacted\]/);
  assert.ok(!logger.lines[0].includes(token));
});

test("smoke names the Droplet to look for when the create response has no ID", async () => {
  const net = fakeNetwork(response(202, { droplet: {} }));
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: noSsh });
  assert.equal(result.exitCode, 1);
  assert.deepEqual(routes(net.calls), [["POST", dropletsUrl]]);
  assert.match(logger.lines[0], new RegExp(`^::error::.*omniroute-1click-smoke-${imageId}`));
});

test("smoke reports why HTTPS was not ready when the request itself fails", async () => {
  const net = fakeNetwork(
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    new TypeError("fetch failed", { cause: { code: "ECONNREFUSED" } }),
    response(204)
  );
  const logger = captureLog();
  const result = await smoke(
    { ...smokeEnv, TIMEOUT_SECONDS: "5" },
    { ...net, ...fakeClock(), ...logger, run: noSsh }
  );
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /Last attempt: ECONNREFUSED/);
  assert.deepEqual(routes(net.calls).at(-1), ["DELETE", dropletUrl]);
});

test("smoke reports the Droplet ID when deletion fails after health passes", async () => {
  const net = fakeNetwork(
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    response(200),
    response(403)
  );
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: noSsh });
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*delete smoke Droplet 123.*HTTP 403/);
  assert.deepEqual(routes(net.calls).at(-1), ["DELETE", dropletUrl]);
});

const rateLimited =
  "HTTP 429 urn:ietf:params:acme:error:rateLimited - too many certificates (5) already issued " +
  "for this exact set of identifiers in the last 168h0m0s";

// Network replies for a smoke test whose HTTPS check fails once with a TLS alert.
function failedSmoke({ droplet = response(204), key = response(204) } = {}) {
  return fakeNetwork(
    response(201, { ssh_key: { id: 77 } }),
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    new TypeError("fetch failed", { cause: { code: "ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR" } }),
    droplet,
    key
  );
}

async function runFailedSmoke(net, ssh) {
  const logger = captureLog();
  const result = await smoke(
    { ...smokeEnv, TIMEOUT_SECONDS: "5" },
    { ...net, ...fakeClock(), ...logger, run: ssh.run }
  );
  return { result, lines: logger.lines, output: [...logger.lines, ...result.summary].join("\n") };
}

test("smoke that passes never opens SSH and removes its temporary key", async () => {
  const net = fakeNetwork(
    response(201, { ssh_key: { id: 77 } }),
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    response(200),
    response(204),
    response(204)
  );
  const ssh = fakeSsh({ status: 0, stdout: "", stderr: "" });
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: ssh.run });
  assert.equal(result.exitCode, 0);
  assert.equal(logger.lines.length, 1);
  assert.deepEqual(
    ssh.calls.map(({ command }) => command),
    ["ssh-keygen"]
  );
  assert.deepEqual(routes(net.calls), [
    ["POST", keysUrl],
    ["POST", dropletsUrl],
    ["GET", dropletUrl],
    ["GET", healthUrl],
    ["DELETE", dropletUrl],
    ["DELETE", keyUrl],
  ]);
  assert.deepEqual(JSON.parse(net.calls[0].body), {
    name: `omniroute-1click-smoke-${imageId}`,
    public_key: publicKey,
  });
  assert.deepEqual(JSON.parse(net.calls[1].body).ssh_keys, [77]);
  assertRequestTimeouts(net.calls);
  const args = ssh.calls[0].args;
  assert.equal(existsSync(args[args.indexOf("-f") + 1]), false);
});

test("smoke reads only the Caddy journal, before deleting the Droplet", async () => {
  const net = failedSmoke();
  const ssh = fakeSsh({ status: 0, stdout: "", stderr: "" });
  let callsBeforeSsh;
  const run = (command, args) => {
    if (command === "ssh") callsBeforeSsh = routes(net.calls);
    return ssh.run(command, args);
  };
  await runFailedSmoke(net, { run });
  assert.deepEqual(callsBeforeSsh.at(-1), ["GET", healthUrl]);
  const sessions = ssh.calls.filter(({ command }) => command === "ssh");
  assert.equal(sessions.length, 1);
  const { args } = sessions[0];
  // A fixed command: .env, omniroute_info.txt and the cloud-init output hold generated passwords.
  assert.deepEqual(args.slice(-2), [
    "root@203.0.113.42",
    "journalctl -u caddy -o cat -n 200 --no-pager",
  ]);
  for (const option of ["BatchMode=yes", "ConnectTimeout=10", "ConnectionAttempts=1"]) {
    assert.ok(args.includes(option), option);
  }
  assert.deepEqual(routes(net.calls).slice(-2), [
    ["DELETE", dropletUrl],
    ["DELETE", keyUrl],
  ]);
});

test("smoke prints the certificate error and nothing else from the Caddy journal", async () => {
  const entry = (fields) => JSON.stringify({ ts: 1, logger: "tls.obtain", ...fields });
  const net = failedSmoke();
  const ssh = fakeSsh({
    status: 0,
    stderr: "",
    stdout: [
      "INITIAL_PASSWORD=planted-password",
      entry({ level: "info", msg: "obtaining certificate", identifier: "planted-field" }),
      entry({
        level: "error",
        msg: "could not get certificate from issuer",
        error: `[203.0.113.42] ${rateLimited}\n::error::forged ${token}`,
        account: "planted-account",
      }),
    ].join("\n"),
  });
  const { result, lines, output } = await runFailedSmoke(net, ssh);
  assert.equal(result.exitCode, 1);
  assert.match(lines[0], /^::error::.*HTTPS health.*ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR/);
  assert.match(lines[1], /^Caddy log: showing 2 of 2 .*Skipped 1 other line\.$/);
  assert.ok(lines[2].startsWith("Caddy error: could not get certificate from issuer: "));
  assert.ok(lines[2].includes(rateLimited));
  assert.equal(lines[3], "Caddy info: obtaining certificate");
  assert.equal(lines.length, 4);
  for (const text of ["planted", "203.0.113.42", token]) assert.ok(!output.includes(text), text);
  for (const line of lines.slice(1)) assert.doesNotMatch(line, /^(?:::|##)|[\r\n]/);
});

test("smoke caps the Caddy output, newest errors first, and folds repeated lines", async () => {
  const entries = Array.from({ length: 60 }, (_, index) =>
    JSON.stringify({ level: "error", msg: `failure ${index}`, error: "x".repeat(300) })
  );
  const repeated = JSON.stringify({ level: "error", msg: "same", error: rateLimited });
  const net = failedSmoke();
  const ssh = fakeSsh({
    status: 0,
    stderr: "",
    stdout: [
      ...entries,
      repeated,
      repeated,
      repeated,
      JSON.stringify({ level: "info", msg: "last" }),
    ].join("\n"),
  });
  const { lines } = await runFailedSmoke(net, ssh);
  const printed = lines.slice(2);
  assert.match(printed[0], /^Caddy error \(3 times\): same: HTTP 429/);
  assert.match(printed[1], /^Caddy error: failure 59: /);
  assert.ok(printed.length <= 20);
  assert.ok(printed.join("\n").length <= 4096);
});

test("smoke keeps the HTTPS error when the Caddy journal cannot be read", async () => {
  for (const [answer, expected] of [
    [
      { status: 255, stdout: "", stderr: "root@203.0.113.42: Permission denied" },
      /ssh failed.*Permission denied/,
    ],
    [{ status: null, error: new Error("spawnSync ssh ETIMEDOUT") }, /ssh failed.*ETIMEDOUT/],
    [
      { status: 0, stdout: "Please wait while we get your droplet ready...\n", stderr: "" },
      /first boot had not finished/,
    ],
    [{ status: 0, stdout: "", stderr: "" }, /empty/],
  ]) {
    const net = failedSmoke();
    const { result, lines, output } = await runFailedSmoke(net, fakeSsh(answer));
    assert.equal(result.exitCode, 1);
    assert.match(lines[0], /^::error::.*HTTPS health.*ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR/);
    assert.match(lines[1], /^::warning::/);
    assert.match(lines[1], expected);
    assert.ok(!output.includes("203.0.113.42"));
    assert.deepEqual(routes(net.calls).slice(-2), [
      ["DELETE", dropletUrl],
      ["DELETE", keyUrl],
    ]);
  }
});

test("smoke deletes the Droplet and the key independently and names what is left", async () => {
  const ssh = () => fakeSsh({ status: 0, stdout: "", stderr: "" });
  const keyLeft = await runFailedSmoke(failedSmoke({ key: response(403) }), ssh());
  assert.match(keyLeft.lines[0], /^::error::.*HTTPS health/);
  assert.match(keyLeft.output, /::warning::.*SSH key 77.*HTTP 403/);

  const net = failedSmoke({ droplet: response(500) });
  const dropletLeft = await runFailedSmoke(net, ssh());
  assert.equal(dropletLeft.result.exitCode, 1);
  assert.match(dropletLeft.lines[0], /^::error::.*delete smoke Droplet 123.*HTTP 500/);
  // The deletion failure must not hide why the smoke test failed.
  assert.match(dropletLeft.lines[0], /HTTPS health/);
  assert.deepEqual(routes(net.calls).at(-1), ["DELETE", keyUrl]);
});

test("smoke runs without log collection when the key cannot be registered", async () => {
  const net = fakeNetwork(
    response(403, `denied ${token}`),
    response(202, { droplet: { id: 123 } }),
    response(200, activeDroplet),
    response(200),
    response(204)
  );
  const ssh = fakeSsh({ status: 0, stdout: "", stderr: "" });
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: ssh.run });
  assert.equal(result.exitCode, 0);
  assert.match(logger.lines[0], /passed HTTPS health/);
  assert.match(logger.lines[1], /^::warning::.*SSH key.*HTTP 403.*\[redacted\]/);
  assert.equal(JSON.parse(net.calls[1].body).ssh_keys, undefined);
  assert.deepEqual(routes(net.calls).at(-1), ["DELETE", dropletUrl]);
});

test("smoke removes the key when the Droplet cannot be created", async () => {
  const net = fakeNetwork(
    response(201, { ssh_key: { id: 77 } }),
    response(422, "no capacity"),
    response(204)
  );
  const ssh = fakeSsh({ status: 0, stdout: "", stderr: "" });
  const logger = captureLog();
  const result = await smoke(smokeEnv, { ...net, ...fakeClock(), ...logger, run: ssh.run });
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*HTTP 422/);
  assert.deepEqual(routes(net.calls), [
    ["POST", keysUrl],
    ["POST", dropletsUrl],
    ["DELETE", keyUrl],
  ]);
});

test("smoke uses HTTPS and leaves TLS verification enabled", () => {
  const source = readFileSync(scriptPath, "utf8");
  assert.match(source, /https:\/\/\$\{ip\}\/api\/health/);
  assert.doesNotMatch(source, /NODE_TLS_REJECT_UNAUTHORIZED|rejectUnauthorized\s*:\s*false/);
});

test("submit constructs the Vendor API body with optional OS and reason fields", () => {
  assert.deepEqual(submissionBody(submitEnv), {
    imageId: Number(imageId),
    version: "3.8.55",
    reasonForUpdate: "OmniRoute 3.8.55",
  });
  assert.deepEqual(
    submissionBody({ ...submitEnv, REASON: "Stable release", OS_VERSION: "Ubuntu 24.04" }),
    {
      imageId: Number(imageId),
      version: "3.8.55",
      reasonForUpdate: "Stable release",
      osVersion: "Ubuntu 24.04",
    }
  );
});

test("submit dry run prints its request and never calls the Vendor API", async () => {
  const net = fakeNetwork();
  const logger = captureLog();
  const result = await submit({ ...submitEnv, DRY_RUN: "true" }, { ...net, ...logger });
  assert.equal(result.exitCode, 0);
  assert.equal(result.outputs.status, "dry-run");
  assert.match(logger.lines[0], new RegExp(`"imageId":${imageId}`));
  assert.deepEqual(net.calls, []);
});

test("submit skips missing credentials with a warning and summary", async () => {
  for (const field of ["DIGITALOCEAN_API_TOKEN", "DO_MARKETPLACE_APP_ID"]) {
    const net = fakeNetwork();
    const logger = captureLog();
    const result = await submit({ ...submitEnv, [field]: "" }, { ...net, ...logger });
    assert.equal(result.exitCode, 0);
    assert.equal(result.outputs.status, "skipped");
    assert.match(logger.lines[0], /^::warning::.*skipped/);
    assert.match(result.summary[0], /skipped/);
    assert.deepEqual(net.calls, []);
  }
});

test("submit patches the listing and reports the returned status", async () => {
  const net = fakeNetwork(
    response(200, { status: { value: "pending" } }),
    response(201, { tag: { name: submittedTag } }),
    response(204)
  );
  const result = await submit(submitEnv, { ...net, ...captureLog() });
  assert.equal(result.exitCode, 0);
  assert.equal(result.outputs.status, "pending");
  assert.match(result.summary[0], /Status: pending/);
  assert.deepEqual(routes(net.calls), [
    ["PATCH", "https://api.digitalocean.com/api/v1/vendor-portal/apps/marketplace-app_1"],
    ["POST", "https://api.digitalocean.com/v2/tags"],
    ["POST", `https://api.digitalocean.com/v2/tags/${submittedTag}/resources`],
  ]);
  assert.deepEqual(JSON.parse(net.calls[1].body), { name: submittedTag });
  assert.deepEqual(JSON.parse(net.calls[2].body), {
    resources: [{ resource_id: imageId, resource_type: "image" }],
  });
  assert.deepEqual(JSON.parse(net.calls[0].body), submissionBody(submitEnv));
  assert.equal(net.calls[0].headers.Authorization, `Bearer ${token}`);
  assertRequestTimeouts(net.calls);
});

test("submit stays accepted with a warning when the snapshot cannot be marked", async () => {
  for (const replies of [
    [response(201, {}), response(403, `denied ${token}`)],
    [new Error(`Network failed for ${token}`)],
  ]) {
    const net = fakeNetwork(response(200, { status: { value: "pending" } }), ...replies);
    const logger = captureLog();
    const result = await submit(submitEnv, { ...net, ...logger });
    assert.equal(result.exitCode, 0);
    assert.equal(result.outputs.status, "pending");
    assert.match(logger.lines[0], /submission accepted/);
    assert.match(logger.lines[1], new RegExp(`^::warning::.*${imageId}.*${submittedTag}`));
    assert.ok(![...logger.lines, ...result.summary].join("\n").includes(token));
  }
});

test("submit reports a 400 for an app pending or in review as blocked", async () => {
  for (const state of ["pending", "in review", "in-review"]) {
    const net = fakeNetwork(response(400, { message: `The app is already ${state}.` }));
    const logger = captureLog();
    const result = await submit(submitEnv, { ...net, ...logger });
    assert.equal(result.exitCode, 0);
    assert.equal(result.outputs.status, "blocked-by-review");
    assert.match(logger.lines[0], /^::warning::.*blocked/);
    // Not submitted, so the snapshot must not be marked.
    assert.equal(net.calls.length, 1);
  }
});

test("submit rejects other errors and redacts echoed credentials before truncating", async () => {
  for (const status of [400, 403, 404, 429, 500]) {
    const net = fakeNetwork(
      response(
        status,
        `Snapshot missing for this app because of a pending upload ${token} ${"x".repeat(500)}`
      )
    );
    const logger = captureLog();
    const result = await submit(submitEnv, { ...net, ...logger });
    assert.equal(result.exitCode, 1);
    assert.match(logger.lines[0], new RegExp(`^::error::.*HTTP ${status}.*\\[redacted\\]`));
    assert.ok(logger.lines[0].length < 430);
    assert.ok(![...logger.lines, ...result.summary].join("\n").includes(token));
  }
});

test("submit fails on network errors without logging credentials or stacks", async () => {
  const net = fakeNetwork(new Error(`Network failed for ${token}`));
  const logger = captureLog();
  const result = await submit(submitEnv, { ...net, ...logger });
  assert.equal(result.exitCode, 1);
  assert.match(logger.lines[0], /^::error::.*Network failed for \[redacted\]$/);
  assert.ok(!result.summary[0].includes(token));
});

test("smoke and submit reject invalid inputs before sending requests", async () => {
  const net = fakeNetwork();
  const deps = { ...net, ...captureLog() };
  for (const IMAGE_ID of ["123abc", "0", "9007199254740993"]) {
    assert.equal((await smoke({ ...smokeEnv, IMAGE_ID }, deps)).exitCode, 1);
    assert.equal((await submit({ ...submitEnv, IMAGE_ID }, deps)).exitCode, 1);
  }
  assert.equal((await submit({ ...submitEnv, VERSION: "3.8.55-rc.1" }, deps)).exitCode, 1);
  assert.equal(
    (await submit({ ...submitEnv, DO_MARKETPLACE_APP_ID: "bad/app" }, deps)).exitCode,
    1
  );
  assert.deepEqual(net.calls, []);
});

test("workflow supports an opt-in successful Docker publish and manual dispatch with read-only permissions and pinned actions", () => {
  const workflow = load(readFileSync(workflowPath, "utf8"));
  const upstream = load(readFileSync(join(root, ".github/workflows/docker-publish.yml"), "utf8"));
  assert.deepEqual(Object.keys(workflow.on), ["workflow_run", "workflow_dispatch"]);
  assert.deepEqual(workflow.on.workflow_run, {
    workflows: ["Publish to Docker Hub"],
    types: ["completed"],
  });
  assert.equal(workflow.on.workflow_run.workflows[0], upstream.name);
  assert.equal(workflow.on.workflow_dispatch.inputs.submit.default, false);
  assert.deepEqual(workflow.permissions, { contents: "read" });
  assert.deepEqual(Object.keys(workflow.jobs), ["marketplace"]);
  const job = workflow.jobs.marketplace;
  assert.equal(job.environment, "digitalocean-marketplace");
  assert.match(job.if, /github\.repository == 'cheaper-inference\/OmniRoute' &&/);
  assert.match(job.if, /github\.event_name == 'workflow_dispatch' \|\|/);
  assert.ok(job.if.includes(`contains(fromJSON('["build","submit"]'), vars.DO_MARKETPLACE_AUTO)`));
  assert.match(job.if, /github\.event\.workflow_run\.conclusion == 'success'/);
  assert.match(
    job.if,
    /github\.event\.workflow_run\.head_repository\.id == github\.event\.repository\.id/
  );
  assert.ok(
    job.if.includes(`contains(fromJSON('["push","release"]'), github.event.workflow_run.event)`)
  );
  assert.match(job.if, /startsWith\(github\.event\.workflow_run\.head_branch, 'v'\)/);
  assert.deepEqual(job.concurrency, {
    group: "digitalocean-marketplace",
    "cancel-in-progress": false,
  });
  for (const step of job.steps) {
    if (step.uses) assert.match(step.uses, /@[a-f0-9]{40}$/);
    if (step.run) assert.ok(!step.run.includes("${{"));
  }
  const ids = job.steps.map((step) => step.id).filter(Boolean);
  assert.deepEqual(ids, ["guard", "snapshots", "build", "manifest", "smoke", "submit", "verify"]);
  const checkout = job.steps.find((step) => step.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout.with["persist-credentials"], false);
  assert.equal(checkout.with.ref, undefined);
});

test("workflow skips duplicate snapshots only for automatic runs and submits only when opted in", () => {
  const { steps } = load(readFileSync(workflowPath, "utf8")).jobs.marketplace;
  const byId = (id) => steps.find((step) => step.id === id);
  assert.equal(
    byId("guard").env.VERSION,
    "${{ inputs.version || github.event.workflow_run.head_branch }}"
  );
  const listing = byId("snapshots");
  assert.equal(listing.env.SKIP_EXISTING, "${{ github.event_name == 'workflow_run' }}");
  assert.equal(listing.env.DIGITALOCEAN_API_TOKEN, "${{ secrets.DO_MARKETPLACE_TOKEN }}");
  assert.equal(listing.env.VERSION, "${{ steps.guard.outputs.version }}");
  assert.equal(listing.if, "steps.guard.outputs.proceed == 'true'");
  assert.equal(listing.run, "node scripts/ci/digitalocean-marketplace.mjs snapshots");
  assert.equal(
    byId("submit").env.DRY_RUN,
    "${{ ((github.event_name == 'workflow_dispatch' && inputs.submit) || (github.event_name == 'workflow_run' && vars.DO_MARKETPLACE_AUTO == 'submit')) && 'false' || 'true' }}"
  );
  for (const name of [
    "Set up Packer",
    "Install the DigitalOcean Packer plugin",
    "Validate the Packer template",
    "Build the snapshot",
    "Read the snapshot ID",
    "Smoke test the snapshot over HTTPS",
    "Submit the snapshot or preview the request",
  ]) {
    const step = steps.find((step) => step.name === name);
    assert.ok(steps.indexOf(step) > steps.indexOf(listing), name);
    assert.equal(step?.if, "steps.snapshots.outputs.proceed == 'true'", name);
  }
  const verification = byId("verify");
  assert.equal(verification.if, "${{ !cancelled() && steps.guard.outputs.proceed == 'true' }}");
  assert.deepEqual(verification.env, { VERSION: "${{ steps.guard.outputs.version }}" });
  assert.equal(verification.run, "node scripts/ci/digitalocean-marketplace.mjs verify");
  const summary = steps.at(-1);
  assert.equal(steps.at(-2), verification);
  assert.equal(summary.env.TRIGGER, "${{ github.event_name }}");
  assert.equal(summary.env.SNAPSHOT_SKIP, "${{ steps.snapshots.outputs.existing }}");
  assert.equal(summary.env.LISTING, "${{ steps.verify.outputs.listed_version }}");
  assert.match(summary.run, /- Trigger:.*- Listing version:/);
});

test("workflow keeps the token out of validation and stops when Packer leaves resources behind", () => {
  const { steps } = load(readFileSync(workflowPath, "utf8")).jobs.marketplace;
  const named = (pattern) => steps.find((step) => pattern.test(step.name));
  const secret = "${{ secrets.DO_MARKETPLACE_TOKEN }}";

  const credential = named(/credential/i);
  assert.equal(credential.env.DIGITALOCEAN_API_TOKEN, secret);
  assert.match(credential.run, /::error::.*DO_MARKETPLACE_TOKEN/);
  assert.ok(steps.indexOf(credential) < steps.indexOf(named(/Set up Packer/)));
  assert.equal(steps[steps.indexOf(credential) + 1]?.id, "snapshots");

  // packer validate needs a non-empty token but never calls the API.
  assert.notEqual(named(/Validate the Packer template/).env.DIGITALOCEAN_API_TOKEN, secret);

  // Packer exits 0 with the snapshot built even when it could not delete its build Droplet.
  const build = named(/Build the snapshot/);
  assert.match(build.run, /set -o pipefail/);
  assert.match(build.run, /Error \(destroying droplet\|cleaning up ssh key\)/);
  assert.match(build.run, /exit 1/);
});

test("kit has all local Packer inputs and the upstream license", () => {
  const template = JSON.parse(readFileSync(join(kitPath, "template.json"), "utf8"));
  const inputs = template.provisioners.flatMap(({ source, script, scripts }) =>
    [source, script, ...(scripts ?? [])].filter(Boolean)
  );
  assert.ok(inputs.length > 0);
  for (const input of inputs) {
    assert.ok(existsSync(join(kitPath, input)), `Missing Packer input: ${input}`);
  }
  assert.ok(existsSync(join(kitPath, "LICENSE.digitalocean")));
});

test("kit files reference the current Docker Hub organization", () => {
  for (const entry of readdirSync(kitPath, { recursive: true })) {
    const path = join(kitPath, entry);
    if (!statSync(path).isFile()) continue;
    assert.doesNotMatch(readFileSync(path, "utf8"), /diegosouzapw\/omniroute/i, entry);
  }
});
