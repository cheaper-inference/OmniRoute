/**
 * The standalone MITM proxy must keep running when one request goes wrong:
 *  - a client that drops the connection while it is still sending the body;
 *  - a Host that cannot be resolved (the proxy answers 502).
 *
 * The test starts the real src/mitm/server.cjs on a free loopback port with a throwaway
 * self-signed certificate in a temporary data directory. The unresolvable Host is `bad..host`:
 * the resolver refuses an empty label locally, so no DNS query leaves the machine.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import https from "node:https";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SERVER = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/mitm/server.cjs"
);
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function freePort(): Promise<number> {
  const probe = net.createServer();
  await new Promise<void>((resolve) => probe.listen(0, "127.0.0.1", resolve));
  const { port } = probe.address() as net.AddressInfo;
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

async function startProxy() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mitm-resilience-"));
  fs.mkdirSync(path.join(dir, "mitm"), { recursive: true });
  execFileSync(
    "openssl",
    [
      ...["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1", "-subj", "/CN=localhost"],
      ...[
        "-keyout",
        path.join(dir, "mitm", "server.key"),
        "-out",
        path.join(dir, "mitm", "server.crt"),
      ],
    ],
    { stdio: "ignore" }
  );
  const port = await freePort();
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    ROUTER_API_KEY: "test-only-placeholder",
    OMNIROUTE_BASE_URL: "http://127.0.0.1:9",
    DATA_DIR: dir,
    MITM_LOCAL_PORT: String(port),
  };
  delete env.MITM_CERT_MODE;
  const child = spawn(process.execPath, [SERVER], { env, stdio: ["ignore", "pipe", "pipe"] });
  const state = { exited: false, code: null as number | null, output: "" };
  child.stdout?.on("data", (chunk) => (state.output += String(chunk)));
  child.stderr?.on("data", (chunk) => (state.output += String(chunk)));
  child.on("exit", (code) => {
    state.exited = true;
    state.code = code;
  });
  for (let i = 0; i < 200 && !state.output.includes("MITM ready on"); i++) {
    assert.equal(state.exited, false, `proxy exited before it was ready: ${state.output}`);
    await sleep(100);
  }
  assert.ok(state.output.includes("MITM ready on"), `proxy did not start: ${state.output}`);
  const stop = async () => {
    if (!state.exited) child.kill("SIGKILL");
    for (let i = 0; i < 50 && !state.exited; i++) await sleep(50);
    fs.rmSync(dir, { recursive: true, force: true });
  };
  return { port, state, stop };
}

function statusFor(port: number, host: string): Promise<number | string> {
  return new Promise((resolve) => {
    // Loopback only, to a throwaway self-signed certificate: the check is about the proxy's
    // survival, not about its certificate chain.
    const req = https.request(
      {
        host: "127.0.0.1",
        port,
        method: "GET",
        path: "/",
        headers: { host },
        rejectUnauthorized: false,
      },
      (res) => {
        res.resume();
        resolve(res.statusCode ?? "no-status");
      }
    );
    req.on("error", (err: NodeJS.ErrnoException) => resolve(err.code || "error"));
    req.setTimeout(8000, () => {
      req.destroy();
      resolve("timeout");
    });
    req.end();
  });
}

test("the proxy keeps running and keeps serving when a client drops the connection mid-body", async () => {
  const proxy = await startProxy();
  try {
    await new Promise<void>((resolve) => {
      const req = https.request(
        {
          host: "127.0.0.1",
          port: proxy.port,
          method: "POST",
          path: "/v1/chat/completions",
          headers: {
            host: "api.example.test",
            "content-type": "application/json",
            "content-length": "100000",
          },
          rejectUnauthorized: false,
        },
        () => {}
      );
      req.on("error", () => resolve());
      req.write('{"x":');
      setTimeout(() => {
        req.destroy();
        resolve();
      }, 300);
    });
    await sleep(700);
    assert.equal(
      proxy.state.exited,
      false,
      `the proxy exited (code ${proxy.state.code}) after an aborted body: ${proxy.state.output.slice(-400)}`
    );
    assert.equal(await statusFor(proxy.port, "bad..host"), 502, "the proxy still answers requests");
  } finally {
    await proxy.stop();
  }
});

test("a Host that cannot be resolved gets 502 and the proxy keeps running", async () => {
  const proxy = await startProxy();
  try {
    assert.equal(await statusFor(proxy.port, "bad..host"), 502);
    await sleep(300);
    assert.equal(
      proxy.state.exited,
      false,
      `the proxy exited (code ${proxy.state.code}) after an unresolvable Host: ${proxy.state.output.slice(-400)}`
    );
    assert.equal(
      await statusFor(proxy.port, "bad..host"),
      502,
      "a second request is still answered"
    );
  } finally {
    await proxy.stop();
  }
});
