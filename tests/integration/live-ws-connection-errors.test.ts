// How the live dashboard server answers unexpected input. Each test starts the real server, opens
// connections with that input, checks the answer, and then that a signed-in client gets its
// welcome from the same server.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { SignJWT } from "jose";
import WebSocket from "ws";

const ORIGIN = "http://localhost";
const JWT_SECRET = "test-live-ws-connection-errors-jwt-secret";
/** A masked, empty frame with opcode 15, which RFC 6455 reserves. */
const INVALID_FRAME = Buffer.from([0x8f, 0x80, 0, 0, 0, 0]);

type LiveServer = { port: number; output: () => string; exited: () => boolean };

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address() as net.AddressInfo;
      probe.close(() => resolve(port));
    });
  });
}

async function waitFor(condition: () => boolean, timeoutMs: number): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;
  while (!condition()) {
    if (Date.now() > deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  return true;
}

async function withLiveServer(run: (server: LiveServer) => Promise<void>): Promise<void> {
  const port = await getFreePort();
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-live-ws-errors-"));
  const child = spawn(process.execPath, ["scripts/start-ws-server.mjs"], {
    cwd: process.cwd(),
    detached: process.platform !== "win32",
    env: {
      ...process.env,
      NODE_ENV: "test",
      DATA_DIR: dataDir,
      JWT_SECRET,
      API_KEY_SECRET: "test-live-ws-connection-errors-key-secret",
      // With a password the server asks every client to sign in.
      INITIAL_PASSWORD: "test-live-ws-connection-errors",
      LIVE_WS_HOST: "127.0.0.1",
      LIVE_WS_PORT: String(port),
      LIVE_WS_ALLOWED_ORIGINS: ORIGIN,
    },
  });
  let output = "";
  child.stdout.setEncoding("utf8").on("data", (chunk) => (output += chunk));
  child.stderr.setEncoding("utf8").on("data", (chunk) => (output += chunk));
  const exited = () => child.exitCode !== null || child.signalCode !== null;

  try {
    await waitFor(() => exited() || output.includes("WebSocket server listening"), 60_000);
    assert.ok(output.includes("WebSocket server listening") && !exited(), output);
    await run({ port, output: () => output, exited });
  } finally {
    if (!exited()) {
      const closed = new Promise((resolve) => child.once("close", resolve));
      try {
        process.kill(-child.pid!, "SIGKILL");
      } catch {
        child.kill("SIGKILL");
      }
      await closed;
    }
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

function connect(port: number, cookie: string): WebSocket {
  return new WebSocket(`ws://127.0.0.1:${port}/live-ws`, {
    origin: ORIGIN,
    headers: cookie ? { cookie } : {},
  });
}

async function sessionCookie(): Promise<string> {
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("5m")
    .sign(new TextEncoder().encode(JWT_SECRET));
  return `auth_token=${token}`;
}

/** Runs `onOpen` and resolves with the frames received and the close code. */
function converse(
  ws: WebSocket,
  onOpen: () => void,
  onFrame: (frame: Record<string, unknown>) => void = () => {}
): Promise<{ frames: Record<string, unknown>[]; code: number }> {
  return new Promise((resolve, reject) => {
    const frames: Record<string, unknown>[] = [];
    const timer = setTimeout(() => {
      ws.terminate();
      reject(new Error(`No answer from the live server, frames: ${JSON.stringify(frames)}`));
    }, 10_000);
    ws.on("open", onOpen);
    ws.on("message", (data) => {
      const frame = JSON.parse(String(data));
      frames.push(frame);
      onFrame(frame);
    });
    ws.on("error", () => {});
    ws.on("close", (code) => {
      clearTimeout(timer);
      resolve({ frames, code });
    });
  });
}

/** A signed-in client gets its welcome from the server the test started. */
async function assertStillServing(server: LiveServer): Promise<void> {
  assert.equal(await waitFor(server.exited, 500), false, server.output());
  const ws = connect(server.port, await sessionCookie());
  const { frames } = await converse(
    ws,
    () => ws.send(JSON.stringify({ type: "subscribe", channels: ["requests"] })),
    () => ws.close()
  );
  assert.equal(frames[0]?.type, "welcome", server.output());
}

test("a session cookie that cannot be decoded is treated as no session", { timeout: 90_000 }, () =>
  withLiveServer(async (server) => {
    const { frames, code } = await converse(connect(server.port, "auth_token=%"), () => {});
    assert.equal(frames[0]?.code, "UNAUTHORIZED");
    assert.equal(code, 4001);
    await assertStillServing(server);
  })
);

test("an invalid frame closes the connection that sent it", { timeout: 90_000 }, () =>
  withLiveServer(async (server) => {
    // Without a session: the frame arrives before the sign-in check ends, or after the refusal.
    for (const cookie of ["", await sessionCookie()]) {
      const ws = connect(server.port, cookie);
      await converse(ws, () => {
        (ws as unknown as { _socket: net.Socket })._socket.write(INVALID_FRAME);
      });
    }
    await assertStillServing(server);
  })
);

test("a message that is not an object is answered as invalid", { timeout: 90_000 }, () =>
  withLiveServer(async (server) => {
    const cookie = await sessionCookie();
    for (const message of ["null", "7", '"subscribe"']) {
      const ws = connect(server.port, cookie);
      const { frames } = await converse(
        ws,
        () => ws.send(message),
        () => ws.close()
      );
      assert.equal(frames[0]?.code, "PARSE_ERROR", message);
    }
    await assertStillServing(server);
  })
);

test("a client that leaves before the sign-in check ends is not kept", { timeout: 90_000 }, () =>
  withLiveServer(async (server) => {
    const cookie = await sessionCookie();
    for (let i = 0; i < 5; i++) {
      const ws = connect(server.port, cookie);
      await converse(ws, () => ws.terminate());
    }
    await assertStillServing(server);
    const totals = [...server.output().matchAll(/Client connected: .* \[(\d+) total\]/g)];
    assert.equal(totals.at(-1)?.[1], "1", server.output());
  })
);
